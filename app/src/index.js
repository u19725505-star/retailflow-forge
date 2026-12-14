import Resolver from '@forge/resolver';
import api, { route } from '@forge/api';
import { kvs } from '@forge/kvs';
import {
  DATA_MODE,
  DEFAULT_ORDER_ID,
  ORDERS,
  assess,
  chooseTarget,
  findOrder,
  investigationTitle,
  money,
  paragraph,
  readInvestigation,
  saveInvestigation,
  toDollars,
} from './core';

const resolver = new Resolver();

resolver.define('listOrders', async () => {
  const rows = await Promise.all(
    ORDERS.map(async (order) => {
      const result = assess(order);
      const investigation = await readInvestigation(order.orderId);
      return {
        orderId: order.orderId,
        orderType: order.orderType,
        status: result.status,
        statusLabel: result.statusLabel,
        reviewRequired: result.reviewRequired,
        expectedFinalTotal: toDollars(result.expected),
        capturedCharge: toDollars(order.capturedCharge),
        variance: toDollars(result.variance),
        varianceApplicable: result.varianceApplicable,
        investigationKey: investigation?.key ?? null,
        investigationUrl: investigation?.url ?? null,
      };
    }),
  );
  return { dataMode: DATA_MODE, orders: rows };
});

// Finds the order an investigation issue belongs to, so the panel can open
// on the right order when it is shown inside that issue.
resolver.define('getOrderForIssue', async ({ payload }) => {
  const issueKey = payload?.issueKey ?? null;
  if (issueKey) {
    const records = await Promise.all(
      ORDERS.map(async (order) => ({
        orderId: order.orderId,
        record: await readInvestigation(order.orderId),
      })),
    );
    const match = records.find((entry) => entry.record?.key === issueKey);
    if (match) {
      return { orderId: match.orderId, matched: true };
    }
  }
  return { orderId: DEFAULT_ORDER_ID, matched: false };
});

resolver.define('getOrderAssurance', async ({ payload }) => {
  const order = findOrder(payload?.orderId);
  if (!order) {
    throw new Error(`Unknown order ${payload?.orderId}`);
  }

  const result = assess(order);
  const investigation = await readInvestigation(order.orderId);

  return {
    orderId: order.orderId,
    orderType: order.orderType,
    currency: 'USD',
    dataMode: DATA_MODE,
    jiraIssueKey: payload?.issueKey ?? null,
    checkoutEstimate: toDollars(order.checkoutEstimate),
    adjustments: order.adjustments.map((adjustment) => ({
      id: adjustment.id,
      label: adjustment.label,
      amount: toDollars(adjustment.amount),
      verified: adjustment.verified,
    })),
    expectedFinalTotal: toDollars(result.expected),
    capturedCharge: toDollars(order.capturedCharge),
    authorizationHold: toDollars(order.authorizationHold),
    settlementStatus: order.settlementStatus,
    unexplainedVariance: toDollars(result.variance),
    varianceApplicable: result.varianceApplicable,
    arithmeticVerified: true,
    evidenceVerified: result.evidenceVerified,
    status: result.status,
    statusLabel: result.statusLabel,
    reviewRequired: result.reviewRequired,
    explanation: result.explanation,
    investigation,
  };
});

resolver.define('createInvestigation', async ({ payload }) => {
  const order = findOrder(payload?.orderId);
  if (!order) {
    return { ok: false, message: `Unknown order ${payload?.orderId}.` };
  }

  const result = assess(order);
  if (!result.reviewRequired) {
    return { ok: false, message: 'No discrepancy to investigate.' };
  }

  // If an investigation already exists for this order, return it instead of
  // creating a duplicate Jira issue.
  const existing = await readInvestigation(order.orderId);
  if (existing) {
    return { ok: true, existing: true, ...existing };
  }

  const sourceKey = payload?.issueKey ?? null;
  const target = await chooseTarget(sourceKey);
  if (!target) {
    return {
      ok: false,
      message:
        'No Jira project is available to create the investigation in. Open an issue in a project you can access and try again from its RetailFlow panel.',
    };
  }

  const adjustmentParagraphs = order.adjustments.map((adjustment) =>
    paragraph(
      `Adjustment: ${adjustment.label}: ${money(adjustment.amount)} (${adjustment.verified ? 'evidence attached' : 'no evidence yet'})`,
    ),
  );

  const body = {
    fields: {
      project: { key: target.projectKey },
      issuetype: { name: target.issueTypeName },
      summary: investigationTitle(result.status, order.orderId, result.variance),
      description: {
        type: 'doc',
        version: 1,
        content: [
          paragraph(
            `RetailFlow flagged order ${order.orderId} (${order.orderType}) for review. This is synthetic demonstration data.`,
          ),
          paragraph(`Status: ${result.statusLabel}`),
          paragraph(`Checkout estimate: ${money(order.checkoutEstimate)}`),
          ...adjustmentParagraphs,
          paragraph(`Expected final total: ${money(result.expected)}`),
          paragraph(`Recorded captured charge: ${money(order.capturedCharge)}`),
          paragraph(`Variance: ${money(result.variance)}`),
          paragraph(`Settlement status: ${order.settlementStatus}`),
          paragraph(result.explanation),
          paragraph(
            'A difference is not by itself an overcharge or a loss. Review the fulfillment and payment evidence, and separate authorization holds, captured charges, and settlement, before drawing a conclusion.',
          ),
        ],
      },
    },
  };

  const response = await api
    .asUser()
    .requestJira(route`/rest/api/3/issue`, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

  if (!response.ok) {
    const detail = await response.text();
    return {
      ok: false,
      message: `Jira rejected the request (${response.status}).`,
      detail: detail.slice(0, 500),
    };
  }

  const created = await response.json();

  // Ask Jira for the real site address. The "self" link in the create
  // response points at the API gateway, which gives a 404 when opened.
  let origin = '';
  try {
    const info = await api
      .asApp()
      .requestJira(route`/rest/api/3/serverInfo`);
    if (info.ok) {
      const serverInfo = await info.json();
      origin = new URL(serverInfo.baseUrl).origin;
    }
  } catch (infoError) {
    origin = '';
  }

  let linked = false;
  if (sourceKey) {
    try {
      const linkResponse = await api
        .asUser()
        .requestJira(route`/rest/api/3/issueLink`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            type: { name: 'Relates' },
            inwardIssue: { key: created.key },
            outwardIssue: { key: sourceKey },
          }),
        });
      linked = linkResponse.ok;
    } catch (linkError) {
      linked = false;
    }
  }

  const record = {
    key: created.key,
    url: `${origin}/browse/${created.key}`,
    linked,
    linkedFrom: sourceKey,
    orderId: order.orderId,
    projectKey: target.projectKey,
    createdAt: new Date().toISOString(),
  };

  // Remember this investigation so the button cannot create a duplicate.
  let remembered = true;
  try {
    await saveInvestigation(order.orderId, record);
  } catch (storageError) {
    console.error('Could not store investigation record', storageError);
    remembered = false;
  }

  return { ok: true, existing: false, remembered, ...record };
});

// Demo tool: clears RetailFlow's saved investigation links so the create flow
// can be repeated. It does not delete any Jira issues. The key format must
// match investigationStorageKey in core.js.
resolver.define('resetDemoRecords', async () => {
  const results = await Promise.all(
    ORDERS.map(async (order) => {
      try {
        await kvs.delete(`investigation-${order.orderId}`);
        return true;
      } catch (deleteError) {
        console.error('Could not clear stored investigation', deleteError);
        return false;
      }
    }),
  );
  return { ok: results.every(Boolean), cleared: results.filter(Boolean).length };
});

export const handler = resolver.getDefinitions();
