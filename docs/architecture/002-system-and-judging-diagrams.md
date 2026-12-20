# RetailFlow — architecture and judging evidence

This document records the architecture visible in the current repository. The diagrams are source-controlled Mermaid diagrams and render natively on GitHub.

## 1. Runtime architecture

```mermaid
flowchart LR
  subgraph Jira["Atlassian Jira Cloud site"]
    U["Jira user"]
    GP["RetailFlow dashboard<br/>jira:globalPage"]
    IP["RetailFlow issue panel<br/>jira:issueContext"]
    U --> GP
    U --> IP
    GP --> R["Forge resolver<br/>app/src/index.js"]
    IP --> R
    R --> C["Shared reconciliation core<br/>app/src/core.js"]
    C --> F["Six synthetic order fixtures"]
    C <--> K[("Forge KVS<br/>investigation references")]
    R --> J["Jira REST API<br/>create issue / link issue"]
    J --> K
    RC["Rovo Chat"] --> A["RetailFlow Analyst<br/>rovo:agent"]
    A --> AC["Three Forge action modules"]
    AC --> H["app/src/actions.js"]
    H --> C
  end
```

**Design principle:** the dashboard, issue panel, and Rovo agent use the same deterministic reconciliation logic. The agent does not maintain a separate set of financial calculations.

## 2. Investigation workflow

```mermaid
sequenceDiagram
  actor User
  participant UI as Dashboard / Issue Panel
  participant Resolver as Forge Resolver
  participant Core as Reconciliation Core
  participant KVS as Forge KVS
  participant Jira as Jira REST API

  User->>UI: Select Create investigation
  UI->>Resolver: createInvestigation(orderId, issueKey)
  Resolver->>Core: Find order and assess evidence
  Core-->>Resolver: Status, expected total, variance, explanation
  Resolver->>KVS: Check existing investigation
  alt Investigation already exists
    KVS-->>Resolver: Existing Jira issue reference
    Resolver-->>UI: Return existing issue (no duplicate)
  else No investigation exists
    Resolver->>Jira: Select accessible project and create Jira issue
    Jira-->>Resolver: Created issue key
    opt Opened from an existing Jira work item
      Resolver->>Jira: Link new investigation to source work item
      Jira-->>Resolver: Link result
    end
    Resolver->>KVS: Save investigation reference
    KVS-->>Resolver: Saved
    Resolver-->>UI: Return created issue and link
  end
  UI-->>User: Show investigation result
```

## 3. Rovo agent action flow

```mermaid
sequenceDiagram
  actor Judge as Judge / Jira user
  participant Chat as Rovo Chat
  participant Agent as RetailFlow Analyst
  participant Action as Forge Rovo action
  participant Core as Shared reconciliation core
  participant KVS as Forge KVS

  Judge->>Chat: Ask about an order
  Chat->>Agent: Route conversation
  Agent->>Action: Invoke relevant action
  Action->>Core: Assess synthetic order
  Core-->>Action: Reconciliation result
  Action->>KVS: Read linked investigation, if any
  KVS-->>Action: Existing issue reference or none
  Action-->>Agent: Structured, evidence-grounded result
  Agent-->>Chat: Explain result or draft customer wording
  Chat-->>Judge: Display response
```

The three actions are:
- `list-order-statuses` — list and filter the six demonstration orders.
- `explain-order` — return the amount breakdown, evidence state, captured charge, authorization hold, settlement state, and variance.
- `draft-customer-explanation` — return a cautious customer-facing draft for human review.

## 4. Reconciliation decision model

```mermaid
flowchart TD
  S["Read synthetic order fixture"] --> E["Expected total = checkout estimate + adjustments"]
  E --> V["Compare captured charge with expected total"]
  V --> P{"Captured charge is zero<br/>and authorization is pending?"}
  P -- Yes --> PS["Pending settlement<br/>hold is not a captured charge"]
  P -- No --> M{"Variance equals zero?"}
  M -- Yes --> EV{"All adjustment evidence verified?"}
  EV -- Yes --> OK["Reconciled"]
  EV -- No --> ER["Evidence review required"]
  M -- No --> IR["Investigation recommended"]
  PS --> H["Human verifies authoritative payment records"]
  OK --> H
  ER --> H
  IR --> H
```

A variance is a review signal, not proof of an overcharge, fraud, or duplicate payment. The app deliberately keeps authorization holds, captured charges, and settlement status separate.

## 5. Code map

| Concern | Implementation |
|---|---|
| Forge module declarations and permissions | [`app/manifest.yml`](../../app/manifest.yml) |
| Shared deterministic reconciliation and synthetic fixtures | [`app/src/core.js`](../../app/src/core.js) |
| Jira dashboard and issue-panel resolvers, issue creation/linking | [`app/src/index.js`](../../app/src/index.js) |
| Rovo agent actions | [`app/src/actions.js`](../../app/src/actions.js) |
| Jira UI | [`app/src/frontend/index.jsx`](../../app/src/frontend/index.jsx) |
| Production deployment workflow | [`.github/workflows/deploy-forge-production.yml`](../../.github/workflows/deploy-forge-production.yml) |
| Rovo-enabled demo-site workflow | [`.github/workflows/provision-demo-site.yml`](../../.github/workflows/provision-demo-site.yml) |

## 6. Boundaries and non-goals

- The six orders are synthetic fixtures in source code; no live grocery retailer or payment processor is connected.
- The Rovo actions read and explain the same fixture data. They do not create or modify payment transactions.
- Jira investigation creation is performed through the user's Jira permissions. A Jira issue is created only when the user invokes that workflow.
- Forge KVS stores investigation references to help prevent duplicate issue creation.
- Customer-facing text is a draft; a person must review it before sending.
- No external payment service, third-party API, or real customer/payment data is used.
