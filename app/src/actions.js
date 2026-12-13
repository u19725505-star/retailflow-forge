import { DATA_MODE, ORDERS, assess, money, readInvestigation, toDollars } from './core';

// Rovo agent actions. These read the same reconciliation engine as the panel
// and dashboard. They never change data.

// Accepts "RF-10441", "rf-10441", "RF 10441" or just "10441".
const normalizeOrderId = (raw) => {
  const text = String(raw ?? '')
    .trim()
    .toUpperCase()
    .replace(/[\s_]+/g, '-');
  if (/^\d{4,6}$/.test(text)) {
    return `RF-${text}`;
  }
  return text;
};

const lookupOrderForAction = (payload) => {
  const orderId = normalizeOrderId(payload?.orderId);
  const order = ORDERS.find((entry) => entry.orderId === orderId) ?? null;
  return { orderId, order };
};

const unknownOrderMessage = (orderId) =>
  `Order ${orderId || '(none given)'} was not found. Known orders: ${ORDERS.map((entry) => entry.orderId).join(', ')}.`;

const adjustmentSummary = (order) =>
  order.adjustments
    .map((adjustment) => `${adjustment.label.toLowerCase()} (${money(adjustment.amount)})`)
    .join('; ');

// Deterministic, careful customer wording. Never accuses anyone of overcharging.
const customerMessage = (order, result) => {
  const id = order.orderId;
  const unverified = order.adjustments
    .filter((adjustment) => !adjustment.verified)
    .map((adjustment) => adjustment.label.toLowerCase())
    .join('; ');

  switch (result.status) {
    case 'reconciled':
      return order.adjustments.length === 0
        ? `Hello, here is an update on order ${id}. Your final total of ${money(order.capturedCharge)} matches your checkout estimate, and there were no adjustments.`
        : `Hello, here is an update on order ${id}. Your final total of ${money(order.capturedCharge)} differs from your checkout estimate of ${money(order.checkoutEstimate)} because of these verified adjustments: ${adjustmentSummary(order)}.`;
    case 'pending_settlement':
      return `Hello, here is an update on order ${id}. The ${money(order.authorizationHold)} you may see on your card is a temporary authorization hold, not a charge. Nothing has been captured yet. Once the order settles, the final amount is expected to be ${money(result.expected)}, after these adjustments: ${adjustmentSummary(order)}.`;
    case 'evidence_review':
      return `Hello, here is an update on order ${id}. Your charge of ${money(order.capturedCharge)} matches the expected total. We are still confirming one adjustment (${unverified}) and will let you know once it is confirmed. No action is needed from you.`;
    default:
      return `Hello, here is an update on order ${id}. The amount charged, ${money(order.capturedCharge)}, differs from the ${money(result.expected)} we expected for this order. We are reviewing it now and will update you once we have confirmed what happened. No action is needed from you right now.`;
  }
};

export const listOrderStatuses = async (payload) => {
  const filter = String(payload?.statusFilter ?? '')
    .trim()
    .toLowerCase();

  const rows = await Promise.all(
    ORDERS.map(async (order) => {
      const result = assess(order);
      const investigation = await readInvestigation(order.orderId);
      return {
        orderId: order.orderId,
        orderType: order.orderType,
        status: result.statusLabel,
        statusCode: result.status,
        needsReview: result.reviewRequired,
        varianceUsd: result.varianceApplicable ? toDollars(result.variance) : null,
        varianceNote: result.varianceApplicable ? null : 'Nothing captured yet',
        investigation: investigation?.key ?? null,
      };
    }),
  );

  const orders = filter
    ? rows.filter(
        (row) =>
          row.status.toLowerCase().includes(filter) || row.statusCode.includes(filter),
      )
    : rows;

  return { dataMode: DATA_MODE, count: orders.length, orders };
};

export const explainOrder = async (payload) => {
  const { orderId, order } = lookupOrderForAction(payload);
  if (!order) {
    return unknownOrderMessage(orderId);
  }

  const result = assess(order);
  const investigation = await readInvestigation(order.orderId);

  return {
    dataMode: DATA_MODE,
    orderId: order.orderId,
    orderType: order.orderType,
    status: result.statusLabel,
    checkoutEstimateUsd: toDollars(order.checkoutEstimate),
    adjustments: order.adjustments.map((adjustment) => ({
      label: adjustment.label,
      amountUsd: toDollars(adjustment.amount),
      evidenceAttached: adjustment.verified,
    })),
    expectedFinalTotalUsd: toDollars(result.expected),
    capturedChargeUsd: toDollars(order.capturedCharge),
    authorizationHoldUsd: toDollars(order.authorizationHold),
    varianceUsd: result.varianceApplicable ? toDollars(result.variance) : null,
    varianceNote: result.varianceApplicable ? null : 'Nothing captured yet',
    settlementStatus: order.settlementStatus,
    explanation: result.explanation,
    investigation: investigation ? { key: investigation.key, url: investigation.url } : null,
    guidance:
      'A difference is not by itself an overcharge or a loss. Keep authorization holds, captured charges and settlement separate, and only use the numbers above.',
  };
};

export const draftCustomerExplanation = async (payload) => {
  const { orderId, order } = lookupOrderForAction(payload);
  if (!order) {
    return unknownOrderMessage(orderId);
  }

  const result = assess(order);

  return {
    dataMode: DATA_MODE,
    orderId: order.orderId,
    status: result.statusLabel,
    draftMessage: customerMessage(order, result),
    reminder:
      'Draft only. A person should review this message before it is sent to a customer.',
  };
};
