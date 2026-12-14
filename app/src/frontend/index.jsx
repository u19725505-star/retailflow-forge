import React, { useEffect, useState } from 'react';
import ForgeReconciler, {
  Button,
  Heading,
  Inline,
  Link,
  Lozenge,
  Select,
  Stack,
  Text,
  useProductContext,
} from '@forge/react';
import { invoke } from '@forge/bridge';

const DEFAULT_ORDER_ID = 'RF-10428';

const STATUS_APPEARANCE = {
  reconciled: 'success',
  pending_settlement: 'inprogress',
  evidence_review: 'moved',
  investigate: 'removed',
};

const formatMoney = (amount, currency = 'USD') =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(Number(amount ?? 0));

const StatusLozenge = ({ status, label }) => (
  <Lozenge appearance={STATUS_APPEARANCE[status] ?? 'default'}>{label}</Lozenge>
);

const OrderDetail = ({ orderId, issueKey, onInvestigationChange }) => {
  const [order, setOrder] = useState(null);
  const [error, setError] = useState(null);
  const [creating, setCreating] = useState(false);
  const [investigation, setInvestigation] = useState(null);
  const [alreadyExisted, setAlreadyExisted] = useState(false);
  const [createError, setCreateError] = useState(null);

  useEffect(() => {
    let active = true;

    invoke('getOrderAssurance', { orderId, issueKey })
      .then((result) => {
        if (!active) return;
        setOrder(result);
        if (result?.investigation) {
          setInvestigation(result.investigation);
          setAlreadyExisted(true);
        }
      })
      .catch((reason) => {
        if (active) setError(reason?.message ?? 'Unable to load this order.');
      });

    return () => {
      active = false;
    };
  }, [orderId, issueKey]);

  const createInvestigation = async () => {
    setCreating(true);
    setCreateError(null);
    try {
      const result = await invoke('createInvestigation', { orderId, issueKey });
      if (result?.ok) {
        setInvestigation(result);
        setAlreadyExisted(Boolean(result.existing));
        if (onInvestigationChange) onInvestigationChange();
      } else {
        const detail = result?.detail ? ` ${result.detail}` : '';
        setCreateError(`${result?.message ?? 'Could not create the issue.'}${detail}`);
      }
    } catch (reason) {
      setCreateError(reason?.message ?? 'Could not create the issue.');
    } finally {
      setCreating(false);
    }
  };

  if (error) {
    return (
      <Stack space="space.100">
        <Text>We could not load order {orderId}.</Text>
        <Text>{error}</Text>
      </Stack>
    );
  }

  if (!order) {
    return <Text>Loading order {orderId}…</Text>;
  }

  const adjustments = order.adjustments ?? [];

  return (
    <Stack space="space.200">
      <Stack space="space.050">
        <Heading size="medium">
          {order.orderId} · {order.orderType}
        </Heading>
        <StatusLozenge status={order.status} label={order.statusLabel} />
      </Stack>

      <Stack space="space.050">
        <Inline spread="space-between">
          <Text>Checkout estimate</Text>
          <Text>{formatMoney(order.checkoutEstimate, order.currency)}</Text>
        </Inline>
        {adjustments.map((adjustment) => (
          <Inline key={adjustment.id} spread="space-between">
            <Text>
              {adjustment.label}
              {adjustment.verified ? '' : ' (no evidence yet)'}
            </Text>
            <Text>{formatMoney(adjustment.amount, order.currency)}</Text>
          </Inline>
        ))}
        <Inline spread="space-between">
          <Text>Expected final total</Text>
          <Text>{formatMoney(order.expectedFinalTotal, order.currency)}</Text>
        </Inline>
      </Stack>

      <Stack space="space.050">
        <Heading size="small">Payment verification</Heading>
        <Inline spread="space-between">
          <Text>Recorded captured charge</Text>
          <Text>{formatMoney(order.capturedCharge, order.currency)}</Text>
        </Inline>
        {order.authorizationHold > 0 ? (
          <Inline spread="space-between">
            <Text>Authorization hold (not a charge)</Text>
            <Text>{formatMoney(order.authorizationHold, order.currency)}</Text>
          </Inline>
        ) : null}
        <Inline spread="space-between">
          <Text>Variance</Text>
          <Text>
            {order.varianceApplicable
              ? formatMoney(order.unexplainedVariance, order.currency)
              : 'Nothing captured yet'}
          </Text>
        </Inline>
        <Text>{order.explanation}</Text>
        <Text>Settlement status: {order.settlementStatus}</Text>
      </Stack>

      <Text>
        {order.dataMode}. This is not a confirmed customer overcharge.
        Authorization holds, captured charges, and settlement must be
        evaluated separately.
      </Text>

      {order.reviewRequired ? (
        <Stack space="space.100">
          <Heading size="small">Investigation</Heading>
          {investigation ? (
            <Stack space="space.050">
              <Text>
                {alreadyExisted
                  ? 'An investigation already exists for this order:'
                  : 'Investigation issue created:'}
              </Text>
              <Link href={investigation.url} openNewTab>
                {investigation.key}
              </Link>
              <Text>
                {investigation.linked
                  ? `Linked to ${investigation.linkedFrom ?? 'the source issue'}.`
                  : 'Not linked to a source issue.'}
              </Text>
            </Stack>
          ) : (
            <Button
              appearance="primary"
              isDisabled={creating}
              onClick={createInvestigation}
            >
              {creating ? 'Creating issue…' : 'Create investigation issue'}
            </Button>
          )}
          {createError ? <Text>{createError}</Text> : null}
        </Stack>
      ) : null}
    </Stack>
  );
};

const IssuePanel = ({ issueKey }) => {
  const [orders, setOrders] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  const [matchedId, setMatchedId] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;

    Promise.all([
      invoke('listOrders'),
      invoke('getOrderForIssue', { issueKey }),
    ])
      .then(([list, match]) => {
        if (!active) return;
        setOrders(list?.orders ?? []);
        setSelectedId(match?.orderId ?? DEFAULT_ORDER_ID);
        setMatchedId(match?.matched ? match.orderId : null);
      })
      .catch((reason) => {
        if (active) setError(reason?.message ?? 'Unable to load orders.');
      });

    return () => {
      active = false;
    };
  }, [issueKey]);

  if (error) {
    return (
      <Stack space="space.100">
        <Text>We could not load RetailFlow.</Text>
        <Text>{error}</Text>
      </Stack>
    );
  }

  if (!orders || !selectedId) {
    return <Text>Loading RetailFlow…</Text>;
  }

  const options = orders.map((order) => ({
    label: `${order.orderId} · ${order.statusLabel}`,
    value: order.orderId,
  }));

  return (
    <Stack space="space.200">
      <Stack space="space.050">
        <Text>Grocery order, fulfillment and payment assurance</Text>
        <Text>Jira issue {issueKey}</Text>
        {matchedId ? (
          <Text>This issue is the investigation for order {matchedId}.</Text>
        ) : null}
      </Stack>

      <Select
        options={options}
        defaultValue={options.find((option) => option.value === selectedId)}
        onChange={(option) => {
          if (option?.value) setSelectedId(option.value);
        }}
      />

      <OrderDetail key={selectedId} orderId={selectedId} issueKey={issueKey} />
    </Stack>
  );
};

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [selectedId, setSelectedId] = useState(DEFAULT_ORDER_ID);
  const [refreshCount, setRefreshCount] = useState(0);
  const [detailVersion, setDetailVersion] = useState(0);
  const [resetting, setResetting] = useState(false);
  const [resetMessage, setResetMessage] = useState(null);

  useEffect(() => {
    let active = true;
    invoke('listOrders')
      .then((result) => {
        if (active) setData(result);
      })
      .catch((reason) => {
        if (active) setError(reason?.message ?? 'Unable to load orders.');
      });
    return () => {
      active = false;
    };
  }, [refreshCount]);

  const resetRecords = async () => {
    setResetting(true);
    setResetMessage(null);
    try {
      const result = await invoke('resetDemoRecords');
      setResetMessage(
        result?.ok
          ? 'Demo records cleared. Jira issues were not deleted.'
          : 'Some records could not be cleared. Please try again.',
      );
      setRefreshCount((count) => count + 1);
      setDetailVersion((count) => count + 1);
    } catch (reason) {
      setResetMessage(reason?.message ?? 'Could not reset demo records.');
    } finally {
      setResetting(false);
    }
  };

  if (error) {
    return (
      <Stack space="space.100">
        <Text>We could not load the order list.</Text>
        <Text>{error}</Text>
      </Stack>
    );
  }

  if (!data) {
    return <Text>Loading orders…</Text>;
  }

  const orders = data.orders ?? [];
  const needsReview = orders.filter((order) => order.reviewRequired).length;
  const reconciled = orders.filter((order) => order.status === 'reconciled').length;

  return (
    <Stack space="space.300">
      <Stack space="space.050">
        <Text>Grocery order, fulfillment and payment assurance</Text>
        <Text>{data.dataMode}</Text>
        <Text>
          {orders.length} orders · {reconciled} reconciled · {needsReview} need review
        </Text>
      </Stack>

      <Stack space="space.150">
        {orders.map((order) => (
          <Inline key={order.orderId} spread="space-between" alignBlock="center">
            <Stack space="space.050">
              <Text>
                {order.orderId} · {order.orderType}
              </Text>
              <StatusLozenge status={order.status} label={order.statusLabel} />
            </Stack>
            <Stack space="space.050">
              <Text>
                {order.varianceApplicable
                  ? `Variance ${formatMoney(order.variance)}`
                  : 'Nothing captured yet'}
              </Text>
              {order.investigationKey ? (
                <Link href={order.investigationUrl} openNewTab>
                  {order.investigationKey}
                </Link>
              ) : null}
            </Stack>
            <Button onClick={() => setSelectedId(order.orderId)}>View</Button>
          </Inline>
        ))}
      </Stack>

      <OrderDetail
        key={`${selectedId}-${detailVersion}`}
        orderId={selectedId}
        issueKey={null}
        onInvestigationChange={() => setRefreshCount((count) => count + 1)}
      />

      <Stack space="space.100">
        <Heading size="small">Demo tools</Heading>
        <Button isDisabled={resetting} onClick={resetRecords}>
          {resetting ? 'Resetting…' : 'Reset demo records'}
        </Button>
        <Text>
          Clears RetailFlow’s saved investigation links so the create flow can
          be repeated. Jira issues are not deleted.
        </Text>
        {resetMessage ? <Text>{resetMessage}</Text> : null}
      </Stack>
    </Stack>
  );
};

const App = () => {
  const context = useProductContext();

  if (!context) {
    return <Text>Loading…</Text>;
  }

  const issueKey = context?.extension?.issue?.key ?? null;

  return issueKey ? <IssuePanel issueKey={issueKey} /> : <Dashboard />;
};

ForgeReconciler.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
