# RetailFlow

**Grocery Order, Fulfillment & Payment Assurance for Jira**

[![Atlassian Forge](https://img.shields.io/badge/Platform-Atlassian%20Forge-0052CC?logo=atlassian)](https://developer.atlassian.com/platform/forge/)
[![YouTube Demo](https://img.shields.io/badge/YouTube-Demo-FF0000?logo=youtube&logoColor=white)](https://www.youtube.com/watch?v=GoFF1bkYjHI)
[![Jira Cloud](https://img.shields.io/badge/Integration-Jira%20Cloud-0052CC?logo=jira)](https://www.atlassian.com/software/jira)
[![Rovo Agent](https://img.shields.io/badge/AI-Rovo%20Agent-6554C0)](https://developer.atlassian.com/platform/forge/manifest-reference/modules/rovo-agent/)
[![Codegeist 2026](https://img.shields.io/badge/Hackathon-Codegeist%202026-172B4D)](https://codegeist2026.devpost.com/)

A native Atlassian Forge app with a custom Rovo agent, built for **Atlassian Codegeist 2026**.

RetailFlow helps grocery operations teams answer one important question:

*Why does an order's final charge differ from its checkout estimate, and what should we do about it?*

RetailFlow reconciles checkout estimates, fulfillment adjustments, authorization holds, captured charges, evidence, and settlement status. It identifies orders that need review and turns them into traceable Jira investigations. **RetailFlow treats a mismatch as a reason to investigate—not proof of an overcharge.**

> **Demo data notice:** All six orders are synthetic demonstration fixtures. No real retailer, customer, or payment data is used.

![RetailFlow order assurance overview](docs/images/retailflow-overview.svg)

---

## Contents

- [Project at a glance](#project-at-a-glance)
- [Install RetailFlow](#install-retailflow)
- [Codegeist 2026: requirements and eligibility](#codegeist-2026-requirements-and-eligibility)
- [How RetailFlow maps to the judging criteria](#how-retailflow-maps-to-the-judging-criteria)
- [Judge quick start](#judge-quick-start)
- [Demonstration video and walkthrough](#demonstration-video-and-walkthrough)
- [Rovo availability: important site prerequisite](#rovo-availability-important-site-prerequisite)
- [Product capabilities](#product-capabilities)
- [Demonstration orders and test cases](#demonstration-orders-and-test-cases)
- [Architecture and data flow](#architecture-and-data-flow)
- [Rovo agent design and guardrails](#rovo-agent-design-and-guardrails)
- [Permissions, data, and privacy](#permissions-data-and-privacy)
- [Repository map and deployment](#repository-map-and-deployment)
- [Known boundaries](#known-boundaries)
- [Official references](#official-references)

## Demonstration video and walkthrough

[![Watch the RetailFlow demonstration](https://img.youtube.com/vi/GoFF1bkYjHI/hqdefault.jpg)](https://www.youtube.com/watch?v=GoFF1bkYjHI)

**Watch on YouTube:** [RetailFlow | Jira AI](https://www.youtube.com/watch?v=GoFF1bkYjHI)

This demonstration walks through the live Jira workflow and the RetailFlow Analyst Rovo agent. It covers the same reconciliation logic across the dashboard, Jira work item, and conversational agent.

### Demonstration highlights

1. **Dashboard overview:** Six synthetic orders are presented: two reconciled, one pending, and three requiring review.
2. **RF-10428 reconciliation:** A $140.00 checkout estimate less a verified $1.50 fulfillment adjustment produces an expected total of $138.50. The recorded capture is $147.00, leaving an unexplained $8.50 variance.
3. **Contextual Jira analysis:** The same assessment appears in the Jira work-item context, keeping the investigation where the team already works.
4. **Investigation creation:** A user action creates a Jira investigation containing the order breakdown and evidence context, then links it to the originating work item. The existing investigation reference is retained so the workflow can recognize the issue after a reload and avoid creating a duplicate.
5. **RetailFlow Analyst:** The Rovo agent lists orders requiring review and recognizes that RF-10428 is already linked to a Jira investigation.
6. **RF-10441 explanation:** The agent explains that the $140.30 capture is exactly twice the $70.15 expected total. It flags a possible duplicate-capture signal and recommends checking authoritative payment records rather than declaring an overcharge.
7. **RF-10433 customer-message draft:** The agent drafts a careful message for a pending order, distinguishes the $62.00 authorization hold from a captured charge, and identifies $54.51 as the expected final total. The user can refine the draft, including adding an apology or making it more concise. A person reviews the message; the app does not send it.

### Edited video transcript

> Welcome, judges. Grocery teams sometimes receive orders where the final captured charge does not match the checkout estimate. RetailFlow is a Forge app for Jira that helps teams investigate those differences.
>
> The dashboard contains six demonstration orders: two reconciled, one pending, and three requiring review.
>
> I will open order **RF-10428** and review its breakdown. The checkout estimate is **$140.00**. A verified fulfillment adjustment of **−$1.50** means the expected final total is **$138.50**. The captured charge is **$147.00**, leaving an unexplained **$8.50 variance**. RetailFlow explains that the captured charge differs from the calculated expected final total and recommends reviewing the underlying fulfillment and evidence before drawing a conclusion.
>
> I will now open the Jira board and select **RF-10428** from the RetailFlow dropdown. The same reconciliation message appears in the work-item context. The same analysis is available where the team already works.
>
> Next, I will select **Create investigation issue**. With one action, RetailFlow creates a Jira issue containing the full order breakdown and links it to the originating work item. Opening the issue shows the order identifier, amount, and supporting evidence context. Returning to the board, the dropdown displays the linked investigation key and issue title. After reloading the browser, RetailFlow still recognizes the existing investigation, helping prevent duplicate issue creation.
>
> Next is the **RetailFlow Analyst** Rovo agent. It uses the same reconciliation engine. I will ask which orders need review. The agent returns the review list and recognizes that RF-10428 is already linked to a Jira issue.
>
> I will then ask what caused the variance for **RF-10441**. The agent explains the order using the values returned by its actions. The captured amount is exactly twice the expected total, so it identifies a possible duplicate-capture signal and recommends verifying the payment records. It does not label the situation an overcharge.
>
> Finally, I will ask the agent to draft a customer message for **RF-10433**. The order is pending. The **$62.00 authorization hold is not a captured charge**, and the expected final total is **$54.51**. The agent produces a careful customer-facing draft that remains subject to human review. I can refine it by adding an apology and then make it more concise. The message is not sent automatically.
>
> Thank you for watching.

## Project at a glance

| Item | Implementation |
|---|---|
| Platform requirement | Atlassian Forge |
| Primary Atlassian integration | Jira Cloud |
| Jira modules | `jira:globalPage` dashboard and `jira:issueContext` issue panel |
| Agent integration | Forge `rovo:agent` module: **RetailFlow Analyst** |
| Agent tools | Three Forge action modules |
| Runtime | Node.js 24 on Forge |
| UI | Forge UI Kit |
| Persistence | Forge Key-Value Store (KVS) for investigation references |
| Data source | Six deterministic synthetic grocery-order fixtures |
| External payment integrations | None |
| Real customer/payment data | None |

**Primary category fit:** Apps for Business Teams—specifically grocery and retail operations, order support, and payment reconciliation. The project also has a specialized-industry use case in grocery retail. The category actually selected for the Devpost submission is controlled by the entrant in the submission form.

## Install RetailFlow

[**Click here to install RetailFlow in Jira**](https://developer.atlassian.com/console/install/6ebd901c-1cc3-4eef-999a-36c00e2828c6?signature=AYABeOHbzN%2FIamYgJh5Lb0eXjvwAAAADAAdhd3Mta21zAEthcm46YXdzOmttczp1cy13ZXN0LTI6NzA5NTg3ODM1MjQzOmtleS83MDVlZDY3MC1mNTdjLTQxYjUtOWY5Yi1lM2YyZGNjMTQ2ZTcAuAECAQB4CxqLTo9l4lqXuFjNim1xJM%2Bp%2F3TVP9xHS2BrU5DRRucBjMnuV%2Bo3ffkDImXMsC5q5wAAAH4wfAYJKoZIhvcNAQcGoG8wbQIBADBoBgkqhkiG9w0BBwEwHgYJYIZIAWUDBAEuMBEEDJEn5RmKpX1R4yPpOQIBEIA7PMNoV%2FjdZYtupfnZUPSPYNEOevRDOHsccZtrMtnPBbUyDtvv%2Fjm1BaXspHRRZyI28lZlr2ZFiyW3gYIAB2F3cy1rbXMAS2Fybjphd3M6a21zOmV1LXdlc3QtMTo3MDk1ODc4MzUyNDM6a2V5LzQ2MzBjZTZiLTAwYzMtNGRlMi04NzdiLTYyN2UyMDYwZTVjYwC4AQICAHi9bVMAkme4qVQX1fQHo6ePw3H40A7cGfz7yrmSfBWMXgE3F4Pw%2BEx1HomAC%2BlRKg37AAAAfjB8BgkqhkiG9w0BBwagbzBtAgEAMGgGCSqGSIb3DQEHATAeBglghkgBZQMEAS4wEQQMjtPbPRg4TqTMy1tuAgEQgDvlci1xd1Wb3xyTf7iaSrV%2FGm%2FSmFNuo0tby6kN5WsR6hnIGCpJJIURhK6AixWkXc%2Bv09dWUNK4NQgLVgAHYXdzLWttcwBLYXJuOmF3czprbXM6dXMtZWFzdC0xOjcwOTU4NzgzNTI0MzprZXkvNmMxMjBiYTAtNGNkNS00OTg1LWI4MmUtNDBhMDQ5NTJjYzU3ALgBAgIAeDYASx0XCjkny4iLV6vz%2BKtEGSGT6kdt0QRpkn6D%2FlVEAVHeaQJc5g3nKXxYmyY4RxUAAAB%2BMHwGCSqGSIb3DQEHBqBvMG0CAQAwaAYJKoZIhvcNAQcBMB4GCWCGSAFlAwQBLjARBAxW1RaO0bdxMg3htYwCARCAOxSfI67TK2uvpFWvLZpt2lPZ75OiMxYX%2BEJsrQwSQ3cRQ5wIZIHy1c4znM8jGKH6oLwKWTnSzATi6PAOAgAAAAAMAAAQAAAAAAAAAAAAAAAAAM2%2BK71hcNhgIN5wpa4adnP%2F%2F%2F%2F%2FAAAAAQAAAAAAAAAAAAAAAQAAADLJKdwSrPlvDNNNGjQBf82tgUwHnzirt8Ivl8Bw1wZdywQQzjR6IMgitd7vwWpAsKfq%2F5DrcSzRGyuQLxLwiObEzO0%3D&product=jira)

You must be a Jira site administrator to install the application. Review the Atlassian consent screen and requested permissions before approving.

**Important distinction:** This link installs the RetailFlow Forge app. It does not purchase, provision, or activate Atlassian Rovo for the receiving organization. Rovo is an Atlassian site/org capability and its availability is governed separately by the receiving environment. See [Rovo availability: important site prerequisite](#rovo-availability-important-site-prerequisite).

## Codegeist 2026: requirements and eligibility

This section maps the project to the [Codegeist 2026 Official Rules](https://codegeist2026.devpost.com/rules). It describes the implementation in this repository; it is not a claim that a prize or final eligibility decision is guaranteed. The sponsor and judges make those determinations under the rules.

### Core project requirements

| Official requirement | RetailFlow evidence |
|---|---|
| Build an app using Atlassian Forge | The deployable Forge app is defined in [`app/manifest.yml`](app/manifest.yml), with Forge modules, runtime, resources, and scopes. |
| Integrate with at least one Atlassian product or platform capability | RetailFlow integrates directly with Jira Cloud through a global page, issue context panel, Jira REST API calls, and Jira work-item creation/linking. |
| Be installable in a judge's test environment through an installation link | The site-agnostic Forge distribution link is provided above. A Jira site administrator must approve installation. |
| Run consistently and function as described | The app uses deterministic fixtures and a shared reconciliation engine; the dashboard, issue panel, and Rovo actions use the same order model and assessment rules. |
| Supply detailed setup instructions | This README documents installation, dashboard testing, issue investigation, and the separate Rovo prerequisite. |
| Explain how the project meets the technology requirement | The Forge module map, code links, and architecture diagrams below identify the actual implementation. |
| Provide a demonstration video | The public [RetailFlow demonstration on YouTube](https://www.youtube.com/watch?v=GoFF1bkYjHI) is linked in this README, with an edited transcript and feature-by-feature walkthrough below. The entrant must also provide the video URL in the Devpost submission form and ensure the video meets the official under-five-minute requirement. |
| Provide a text description and category/bonus-prize write-up | This README explains the problem, users, functionality, technical implementation, and the relevant Best Agents module. The selected category and bonus-prize checkboxes must also be set in the Devpost submission. |

### Best Agents — Rovo/Assignable agents bonus

The official [Best Agents bonus-prize rules](https://codegeist2026.devpost.com/rules) explicitly include eligible Forge apps that contain a `rovo:agent` module (or the other qualifying Rovo module combinations described in the rules).

RetailFlow's [Forge manifest](app/manifest.yml) declares:

- Module: `rovo:agent`
- Agent key: `retailflow-analyst`
- Display name: **RetailFlow Analyst**
- Three connected Forge actions: `list-order-statuses`, `explain-order`, and `draft-customer-explanation`

The agent is implemented in the deployed app manifest and its handlers are in [`app/src/actions.js`](app/src/actions.js). The working development demonstration has been used to exercise RetailFlow Analyst.

**Best Agents eligibility:** the manifest's `rovo:agent` declaration is the qualifying implementation element for this bonus category. Atlassian's Forge product team has publicly clarified in the [Codegeist 2026 judge-environment discussion](https://community.developer.atlassian.com/t/codegeist-2026-will-judges-test-sites-have-rovo-enabled-and-is-the-forge-llm-module-available-on-them/103823) that judges will use the same Forge demo sites, which include Rovo, and that the installation link is site-agnostic. Judges can install the app into their assigned test sites; they do not need the entrant to provision Rovo for them. Atlassian's normal agent safety screening still applies.

### Other bonus prizes — scope clarity

- **Best app with Atlassian MCP:** not claimed here; the current manifest does not declare `rovo:mcp`.
- **Best apps with Teamwork Graph integration:** not claimed here; the current implementation does not connect to or consume the Teamwork Graph API.
- **Best Marketplace published app:** not claimed here; this project is distributed through a Forge installation link and is not represented here as Marketplace-listed or submitted for Marketplace review.

This explicit scope statement is intended to make the submission easy to evaluate without implying integrations that are not present.

## How RetailFlow maps to the judging criteria

The official rules weight the five Stage Two judging criteria equally (20% each). The table below identifies the implementation evidence relevant to each criterion; it does not predict a score.

| Judging criterion | What judges can inspect | Why it matters |
|---|---|---|
| **Technological Implementation — 20%** | Forge global page, Jira issue panel, deterministic reconciliation core, KVS-backed investigation references, Jira issue creation/linking, and three Rovo actions | This is a multi-surface Jira app with shared business logic—not only a static mock-up or a single hardcoded conversational response. |
| **Design — 20%** | One order-assurance workflow across dashboard, issue context, and Rovo; six labeled cases; clear statuses and evidence explanations | Users can move from a portfolio-level view to an individual order and then to a traceable Jira investigation. |
| **Potential Impact — 20%** | Grocery-order examples involving weighed produce, substitutions, pending authorizations, missing evidence, and captured-charge variances | Retail and support teams need to distinguish legitimate fulfillment adjustments from issues that require payment evidence and human review. |
| **Innovation / Idea — 20%** | Explicit separation of checkout estimate, fulfillment adjustments, expected total, captured charge, authorization hold, settlement, and evidence state | A difference is not automatically an overcharge. RetailFlow makes the reasoning and uncertainty visible rather than collapsing all amounts into one total. |
| **Presentation — 20%** | This README, the visual architecture, the six repeatable scenarios, the installation link, and the public demonstration video in the Devpost submission | The project can be evaluated through a documented, reproducible path rather than requiring judges to infer how the app works. |

### What the project demonstrates—and what it does not claim

**Demonstrated in the current implementation:**

- A Jira dashboard and contextual issue panel.
- Six synthetic orders with different reconciliation states.
- A deterministic calculation and evidence classification shared across the UI and Rovo actions.
- Jira investigation creation and issue linking.
- KVS-backed duplicate-investigation protection.
- A Rovo agent with three actions for status listing, order explanation, and customer-message drafting.
- Guardrails that distinguish authorization holds from captured charges and avoid unsupported accusations.

**Not implemented or claimed:** live retailer integrations, live payment-processor access, actual refunds or payment changes, real customer data, MCP integration, Teamwork Graph integration, or Marketplace publication.

## Judge quick start

### 1. Install the Forge app

1. Open the [RetailFlow installation link](#install-retailflow).
2. Sign in to the Atlassian account associated with the Jira site to be used for testing.
3. A Jira site administrator approves the app installation and requested permissions.
4. In Jira, open **Apps → RetailFlow**.

### 2. Explore the dashboard

The dashboard loads six synthetic grocery orders. Current expected classification:

- **Two reconciled:** RF-10421 and RF-10446.
- **One pending settlement:** RF-10433.
- **Three requiring review:** RF-10428, RF-10437, and RF-10441.

Open RF-10441 to see the duplicate-capture *signal*: the captured amount is twice the expected amount. RetailFlow recommends checking authoritative payment records; it does not declare fraud or a confirmed duplicate transaction.

### 3. Create a Jira investigation

1. Open a Jira work item.
2. Open the RetailFlow issue panel.
3. Select an order such as **RF-10428**.
4. Select **Create investigation issue**.
5. Review the created Jira issue, which contains the order's reconciliation breakdown and evidence context.
6. Open the panel again. RetailFlow checks its stored investigation reference and returns the existing issue rather than creating a second investigation for the same order.

When launched from an existing work item, RetailFlow also attempts to link the investigation to that source work item.

### 4. Reset the demo state

On the dashboard, scroll to **Demo tools** and select **Reset demo records**. This clears RetailFlow's stored investigation references so the creation flow can be repeated. It does **not** delete Jira issues already created.

## Rovo availability: important site prerequisite

**Installing RetailFlow does not install or activate Rovo as a separate Atlassian service.** RetailFlow contributes the Forge agent module; the receiving Jira/Atlassian organization must provide Rovo access.

Atlassian's current documentation says Rovo is available for apps on eligible **Standard, Premium, and Enterprise** plans. Atlassian also documents that an organization admin must be on a **verified business email domain** to turn on Rovo; generic email domains such as Gmail or Outlook cannot be used for Rovo activation. Government organizations are not supported, and Sandbox environments may require Rovo to be manually enabled.

Useful official guidance:

- [Manage Rovo access](https://support.atlassian.com/organization-administration/docs/manage-rovo-access/)
- [Rovo credits and eligibility](https://support.atlassian.com/rovo/docs/rovo-usage-limits/)
- [Atlassian Forge demo development sites](https://developer.atlassian.com/platform/forge/provision-a-demo-development-site/)

Atlassian Forge demo development sites are provisioned with enterprise editions of Jira, Confluence, Jira Service Management, and Rovo. They are a documented environment for developing and testing Forge apps with Rovo.

### What Atlassian has clarified about Codegeist judging environments

The Atlassian Forge product team's public answer in the [Codegeist judge-environment discussion](https://community.developer.atlassian.com/t/codegeist-2026-will-judges-test-sites-have-rovo-enabled-and-is-the-forge-llm-module-available-on-them/103823) states that **judges will use the same demo sites, which include Rovo**, and that the **installation link is site-agnostic**. Judges will install submissions into their own test sites; the entrant does not need to give judges access to the entrant's personal development tenant or arrange a Rovo subscription for each judge.

This is different from testing the link in an ordinary personal or production Jira tenant. A tenant that reports “Rovo is disabled on this site” does not establish that the Codegeist judge demo sites will have the same restriction. The Rovo-enabled development site remains the appropriate environment for verifying RetailFlow Analyst before submission.

### Find RetailFlow Analyst

After RetailFlow is installed on a site where Rovo is available:

1. Open **Rovo Chat** in Jira.
2. Open the agent selector and choose **Browse agents** (the exact label can vary by Atlassian UI).
3. Search for **RetailFlow Analyst**.
4. Open the agent and start a conversation.

Try:

- `Which orders need review?`
- `Why does order RF-10441 look wrong?`
- `Explain order RF-10428 and its variance.`
- `Draft a customer message for order RF-10433.`

If Rovo Chat is absent, first check the receiving organization's plan, verified-domain eligibility, and Rovo access settings with its Atlassian organization administrator. If Rovo Chat is available but RetailFlow Analyst is missing, verify that RetailFlow is installed on that same site and consult the [Forge Rovo agent documentation](https://developer.atlassian.com/platform/forge/manifest-reference/modules/rovo-agent/). Atlassian may screen Rovo agents before or during availability.

**Judge-environment note:** Atlassian's Forge product team has stated that Codegeist judges will use Forge demo sites that include Rovo. The installation link is site-agnostic, so judges can install RetailFlow into their assigned demo sites and test the Jira workflow and Rovo Analyst there. The Jira dashboard and investigation workflow remain independently useful app surfaces; Rovo is not a prerequisite for the core Codegeist entry, but it is relevant to the Best Agents bonus.

## Product capabilities

### Order reconciliation

RetailFlow calculates:

`Expected final total = checkout estimate + fulfillment adjustments`

It then compares the expected final total with the recorded captured charge, while separately tracking authorization holds, settlement state, and adjustment evidence.

### Jira investigation workflow

For orders requiring review, a user can create a Jira issue containing:

- The synthetic order identifier and order type.
- Checkout estimate and individual adjustments.
- Whether adjustment evidence is attached.
- Expected final total and recorded captured charge.
- Variance and settlement status.
- An explanation that directs the reviewer to verify authoritative evidence.

The app uses the current user's Jira permissions for Jira REST operations. It stores an investigation reference in Forge KVS to reduce duplicate issue creation.

### Rovo conversational workflow

RetailFlow Analyst uses the same reconciliation core as the dashboard and issue panel. Its actions are read-only with respect to the order fixtures and payment information; the agent can explain results and draft customer wording, but it does not process payments, issue refunds, or send messages.

## Demonstration orders and test cases

All amounts below are synthetic USD demonstration values.

| Order | Checkout estimate | Adjustments | Expected total | Captured charge | Hold | Status / test purpose |
|---|---:|---:|---:|---:|---:|---|
| RF-10421 | $86.40 | +$1.15, -$0.80 | $86.75 | $86.75 | $0.00 | Reconciled; verified weighed produce and substitution |
| RF-10428 | $140.00 | -$1.50 | $138.50 | $147.00 | $0.00 | $8.50 variance; settlement not yet verified |
| RF-10433 | $62.00 | -$7.49 | $54.51 expected | $0.00 | $62.00 | Pending; authorization hold is not a captured charge |
| RF-10437 | $45.20 | +$2.30 | $47.50 | $47.50 | $0.00 | Totals match, but substitution evidence is missing |
| RF-10441 | $73.15 | -$3.00 | $70.15 | $140.30 | $0.00 | Captured amount is exactly twice expected; verify payment records |
| RF-10446 | $28.90 | $0.00 | $28.90 | $28.90 | $0.00 | Reconciled; no adjustments |

The fixtures are intentionally varied so the app demonstrates more than one hardcoded happy path: exact reconciliation, an unexplained variance, a pending authorization, missing evidence despite matching totals, and a potential duplicate-capture signal.

## Architecture and data flow

The following diagrams are rendered by GitHub from Mermaid source. The complete source-controlled diagrams are also available in [`docs/architecture/002-system-and-judging-diagrams.md`](docs/architecture/002-system-and-judging-diagrams.md).

### Runtime architecture

```mermaid
flowchart LR
  subgraph Jira["Atlassian Jira Cloud"]
    U["Jira user"] --> GP["Dashboard<br/>jira:globalPage"]
    U --> IP["Issue panel<br/>jira:issueContext"]
    GP --> R["Forge resolver<br/>index.js"]
    IP --> R
    R --> C["Shared reconciliation core<br/>core.js"]
    C --> F["Six synthetic order fixtures"]
    C <--> K[("Forge KVS<br/>investigation references")]
    R --> J["Jira REST API<br/>create / link issue"]
    RC["Rovo Chat"] --> A["RetailFlow Analyst<br/>rovo:agent"]
    A --> AC["Three Forge actions"]
    AC --> H["actions.js"]
    H --> C
  end
```

### Reconciliation and investigation path

```mermaid
flowchart TD
  A["Checkout estimate"] --> B["Add / subtract fulfillment adjustments"]
  B --> C["Calculate expected final total"]
  C --> D["Compare with captured charge"]
  D --> E["Separately inspect authorization hold and settlement"]
  E --> F["Check evidence for each adjustment"]
  F --> G{"What needs attention?"}
  G -->|Amounts reconcile and evidence complete| H["Reconciled"]
  G -->|No capture; authorization pending| I["Pending settlement"]
  G -->|Missing evidence or variance| J["Review / investigate"]
  J --> K["Create traceable Jira investigation"]
  K --> L["Human verifies source records"]
```

**Shared-engine principle:** the UI and Rovo action handlers import the same `core.js` assessment logic. This keeps displayed statuses, amounts, and explanations aligned across the app surfaces.

## Rovo agent design and guardrails

RetailFlow Analyst is declared in [`app/manifest.yml`](app/manifest.yml) and uses three actions:

| Action key | Handler | Purpose |
|---|---|---|
| `list-order-statuses` | `listOrderStatuses` | Lists order statuses, review flags, variances where applicable, and linked investigation keys |
| `explain-order` | `explainOrder` | Returns the order-level calculation, adjustments, evidence state, expected total, captured charge, authorization hold, settlement status, and investigation reference |
| `draft-customer-explanation` | `draftCustomerExplanation` | Produces a careful customer-facing draft for human review |

### Agent guardrails

- Calls an application action before stating an amount.
- Uses the values returned by the action rather than guessing.
- Keeps authorization holds, captured charges, and settlement status separate.
- Does not describe a discrepancy as fraud, an error, or an overcharge without supporting evidence.
- Recommends checking authoritative payment records before drawing a conclusion.
- Identifies synthetic demonstration data when asked about its source.
- Treats customer communication as a draft requiring human review.

The agent explains and drafts; a person remains responsible for operational decisions and any communication to a customer.

## Permissions, data, and privacy

### Forge scopes

| Scope | Purpose |
|---|---|
| `read:jira-work` | Reads Jira project and issue-type information needed to select a valid investigation destination |
| `write:jira-work` | Creates investigation issues and attempts to link them to the Jira work item being viewed |
| `storage:app` | Stores order-to-investigation references used for duplicate protection |

### Data boundaries

- Six synthetic order fixtures are defined in [`app/src/core.js`](app/src/core.js).
- Forge KVS stores investigation references, including Jira issue keys and links.
- No real customer personal information, payment credentials, retailer transactions, or payment processor data are accessed.
- No external payment processing or third-party service is used.
- Jira issue creation is performed only when a user invokes the investigation action and is subject to that user's Jira permissions.

Read the [Privacy Policy](docs/PRIVACY.md) and [Terms of Use](docs/TERMS.md).

## Repository map and deployment

| Path | Responsibility |
|---|---|
| [`app/manifest.yml`](app/manifest.yml) | Forge modules, Rovo agent/actions, runtime, resources, and permissions |
| [`app/src/core.js`](app/src/core.js) | Synthetic fixtures, deterministic reconciliation, Forge KVS helpers, project selection |
| [`app/src/index.js`](app/src/index.js) | Jira UI resolvers, investigation creation/linking, reset behavior |
| [`app/src/actions.js`](app/src/actions.js) | Rovo action handlers |
| [`app/src/frontend/index.jsx`](app/src/frontend/index.jsx) | Dashboard and issue-panel UI |
| [`docs/architecture/001-forge-foundation.md`](docs/architecture/001-forge-foundation.md) | Original Forge architecture decision |
| [`docs/architecture/002-system-and-judging-diagrams.md`](docs/architecture/002-system-and-judging-diagrams.md) | Detailed system, sequence, and decision-flow diagrams |
| [`docs/images/retailflow-overview.svg`](docs/images/retailflow-overview.svg) | Project overview illustration |
| [`.github/workflows/deploy-forge-production.yml`](.github/workflows/deploy-forge-production.yml) | Production Forge deployment workflow |
| [`.github/workflows/provision-demo-site.yml`](.github/workflows/provision-demo-site.yml) | Rovo-enabled demo-site provisioning workflow |
| [`.github/workflows/install-forge-app.yml`](.github/workflows/install-forge-app.yml) | Development-site installation workflow |

The app is built and deployed with the Forge CLI through GitHub Actions. The production distribution link and the Rovo-enabled development demonstration site are distinct environments; installing the production distribution does not turn a receiving site's Rovo service on.

## Known boundaries

- Orders are currently synthetic fixtures, not connected to a live retailer, POS, order-management system, or payment processor.
- No payment capture, refund, void, or settlement operation is performed.
- A variance is not proof of loss, fraud, or an overcharge; authoritative records must be reviewed.
- Customer messages are drafts and are not sent by the app.
- Rovo availability for ordinary customer/entrant sites depends on the receiving Atlassian organization and site. The Forge installation link does not activate Rovo on arbitrary sites. For Codegeist judging specifically, Atlassian's Forge product team has stated that judges use Rovo-enabled Forge demo sites.
- Agent availability can be subject to Atlassian's Rovo safety screening.

## Official references

- [Codegeist 2026 — Official Rules](https://codegeist2026.devpost.com/rules)
- [Codegeist 2026 — Challenge overview and judging criteria](https://codegeist2026.devpost.com/)
- [Atlassian Forge — Distribute your apps](https://developer.atlassian.com/platform/forge/distribute-your-apps/)
- [Atlassian Forge — Rovo agent module reference](https://developer.atlassian.com/platform/forge/manifest-reference/modules/rovo-agent/)
- [Atlassian Forge — Provision a demo development site](https://developer.atlassian.com/platform/forge/provision-a-demo-development-site/)
- [Atlassian Developer Community — Codegeist judge test sites and Rovo (Atlassian Forge product-team response)](https://community.developer.atlassian.com/t/codegeist-2026-will-judges-test-sites-have-rovo-enabled-and-is-the-forge-llm-module-available-on-them/103823)
- [Atlassian Support — Manage Rovo access](https://support.atlassian.com/organization-administration/docs/manage-rovo-access/)
- [Atlassian Support — How Rovo credits work](https://support.atlassian.com/rovo/docs/rovo-usage-limits/)

## Project support

Found a bug, have a question, or want to suggest an improvement?

[**Report an issue or request support on GitHub**](https://github.com/u19725505-star/retailflow-forge/issues)

[**Open the RetailFlow repository**](https://github.com/u19725505-star/retailflow-forge)

---

**RetailFlow — Turning grocery transaction discrepancies into transparent, evidence-based Jira investigations.**
