# RetailFlow

**Grocery Order, Fulfillment & Payment Assurance for Jira**

A Forge app with a Rovo agent, built for **Atlassian Codegeist 2026**.

RetailFlow helps grocery operations teams answer one important question:

*Why does an order's final charge differ from its checkout estimate, and what should we do about it?*

RetailFlow reconciles order adjustments, authorization holds, captured charges, and settlement status. It identifies transactions requiring review and turns flagged orders into traceable Jira investigations with a single action.

**A mismatch is a reason to investigate, not proof of an overcharge.**

> **Demo data notice:** All orders in this application are synthetic demonstration data. No real retailer, customer, or payment data is used.

---

## Install RetailFlow

[**Click here to install RetailFlow in Jira**](https://developer.atlassian.com/console/install/6ebd901c-1cc3-4eef-999a-36c00e2828c6?signature=AYABeOHbzN%2FIamYgJh5Lb0eXjvwAAAADAAdhd3Mta21zAEthcm46YXdzOmttczp1cy13ZXN0LTI6NzA5NTg3ODM1MjQzOmtleS83MDVlZDY3MC1mNTdjLTQxYjUtOWY5Yi1lM2YyZGNjMTQ2ZTcAuAECAQB4CxqLTo9l4lqXuFjNim1xJM%2Bp%2F3TVP9xHS2BrU5DRRucBjMnuV%2Bo3ffkDImXMsC5q5wAAAH4wfAYJKoZIhvcNAQcGoG8wbQIBADBoBgkqhkiG9w0BBwEwHgYJYIZIAWUDBAEuMBEEDJEn5RmKpX1R4yPpOQIBEIA7PMNoV%2FjdZYtupfnZUPSPYNEOevRDOHsccZtrMtnPBbUyDtvv%2Fjm1BaXspHRRZyI28lZlr2ZFiyW3gYIAB2F3cy1rbXM4S2Fybjphd3M6a21zOmV1LXdlc3QtMTo3MDk1ODc4MzUyNDM6a2V5LzQ2MzBjZTZiLTAwYzMtNGRlMi04NzdiLTYyN2UyMDYwZTVjYwC4AQICAHi9bVMAkme4qVQX1fQHo6ePw3H40A7cGfz7yrmSfBWMXgE3F4Pw%2BEx1HomAC%2BlRKg37AAAAfjB8BgkqhkiG9w0BBwagbzBtAgEAMGgGCSqGSIb3DQEHATAeBglghkgBZQMEAS4wEQQMjtPbPRg4TqTMy1tuAgEQgDvlci1xd1Wb3xyTf7iaSrV%2FGm%2FSmFNuo0tby6kN5WsR6hnIGCpJJIURhK6AixWkXc%2Bv09dWUNK4NQgLVgAHYXdzLWttcwBLYXJuOmF3czprbXM6dXMtZWFzdC0xOjcwOTU4NzgzNTI0MzprZXkvNmMxMjBiYTAtNGNkNS00OTg1LWI4MmUtNDBhMDQ5NTJjYzU3ALgBAgIAeDYASx0XCjkny4iLV6vz%2BKtEGSGT6kdt0QRpkn6D%2FlVEAVHeaQJc5g3nKXxYmyY4RxUAAAB%2BMHwGCSqGSIb3DQEHBqBvMG0CAQAwaAYJKoZIhvcNAQcBMB4GCWCGSAFlAwQBLjARBAxW1RaO0bdxMg3htYwCARCAOxSfI67TK2uvpFWvLZpt2lPZ75OiMxYX%2BEJsrQwSQ3cRQ5wIZIHy1c4znM8jGKH6oLwKWTnSzATi6PAOAgAAAAAMAAAQAAAAAAAAAAAAAAAAAM2%2BK71hcNhgIN5wpa4adnP%2F%2F%2F%2F%2FAAAAAQAAAAAAAAAAAAAAAQAAADLJKdwSrPlvDNNNGjQBf82tgUwHnzirt8Ivl8Bw1wZdywQQzjR6IMgitd7vwWpAsKfq%2F5DrcSzRGyuQLxLwiObEzO0%3D&product=jira)

You must be a Jira site administrator to install the application. The Atlassian consent screen displays the requested permissions.

## Try RetailFlow in 3 Minutes

1. **Install the app.** Use the installation link above, then navigate to **Apps → RetailFlow** in your Jira sidebar.
2. **Explore the dashboard.** Six demonstration orders are displayed with color-coded reconciliation statuses:
   - Two reconciled.
   - One pending.
   - Three requiring review.
3. **Inspect RF-10441.** Its captured charge ($140.30) is exactly twice the expected total ($70.15). RetailFlow flags a possible duplicate capture and recommends verification against payment records.
4. **Open any Jira work item.** The RetailFlow panel appears in the issue view. Select **RF-10428** from the order dropdown.
5. **Create an investigation.** Select **Create investigation issue**. RetailFlow creates a Jira issue containing the reconciliation breakdown and links it to the work item you were viewing.
6. **Verify duplicate protection.** Open the panel again. RetailFlow recognizes the existing investigation and prevents duplicate creation.
7. **Reset the demonstration.** Return to the dashboard, scroll to **Demo tools**, and select **Reset demo records**. This clears RetailFlow's saved investigation links, not your Jira issues.

## Rovo Agent

**RetailFlow Analyst** brings conversational order investigation to Jira through Atlassian Rovo.

The dashboard, issue panel, and investigation creation features work on Jira Cloud sites. The Rovo agent requires Rovo to be available and AI-powered features to be enabled on the Jira site where RetailFlow is installed.

### Rovo availability and judge setup

**Important: the RetailFlow installation link installs the Forge app; it does not add a Rovo subscription to the receiving Atlassian organization or enable Rovo on that site.** Rovo is an Atlassian platform capability whose availability depends on the receiving organization's Atlassian Cloud plan and site configuration.

According to Atlassian's current documentation:

- Rovo is included with eligible Jira, Confluence, Jira Service Management, and other Atlassian Cloud **Standard, Premium, and Enterprise** subscriptions. A separate Rovo purchase is not required when the organization already has an eligible subscription.
- Rovo Chat and Rovo Agents are AI-powered features. The site's administrator must have **AI-powered LLM features** enabled for the site.
- Atlassian Forge **demo development sites** include enterprise editions of Jira, Confluence, Jira Service Management, and Rovo. These are an Atlassian-provided environment for developing and testing Forge apps with Rovo.

If Rovo Chat is not visible after installing RetailFlow, first check whether the Jira site has an eligible Atlassian Cloud subscription and whether its administrator has enabled AI-powered LLM features. A free Atlassian developer site may not expose Rovo Chat. For a Rovo-enabled Forge test environment, use an Atlassian Forge demo development site, as described in [Atlassian's demo-site documentation](https://developer.atlassian.com/platform/forge/provision-a-demo-development-site/).

**The Codegeist 2026 Official Rules require an installation link and detailed instructions for any configuration or integrations needed in the judges' environment. They do not state that the app installation link itself supplies Rovo access or that every judge site has Rovo enabled.** The Best Agents bonus-prize eligibility specifically includes Forge apps that use the `rovo:agent` module. RetailFlow declares this module in its Forge manifest.

### Find RetailFlow Analyst

Once Rovo Chat is available on the Jira site:

1. Open **Rovo Chat**.
2. Open the agent selector and choose **Browse agents** (the label may vary by Jira experience).
3. Search for **RetailFlow Analyst**.
4. Select the agent and start a conversation.

If the agent is not listed, confirm that the production RetailFlow app is installed on that same Jira site and that Rovo AI features are enabled there. Agent availability can also be subject to Atlassian's Rovo agent safety screening.

### Example prompts

- Which orders need review?
- Why does order RF-10441 look wrong?
- Draft a customer message for order RF-10433.
- Make that customer message more concise.
- Add an apology to the customer message.

The agent uses the same reconciliation engine as the dashboard and provides explanations grounded in application data.

## Six Demonstration Orders

| Order | Demonstration scenario |
|---|---|
| RF-10421 | Reconciled: weighed produce and a cheaper substitution, both supported by evidence |
| RF-10428 | $8.50 unexplained variance requiring investigation |
| RF-10433 | Pending: $62.00 authorization hold, not a captured charge |
| RF-10437 | Totals match, but substitution evidence is missing |
| RF-10441 | Captured charge is exactly double the expected total |
| RF-10446 | Fully reconciled with no adjustments |

## How the Rovo Agent Works

RetailFlow Analyst uses three read-only actions that share the dashboard's reconciliation engine.

| Action | Purpose |
|---|---|
| `list-order-statuses` | Identifies reconciled, pending, and review-required orders, including linked investigations |
| `explain-order` | Provides the complete reconciliation breakdown for an individual order |
| `draft-customer-explanation` | Generates a careful customer-facing explanation without making unsupported accusations |

### Agent Guardrails

The agent is designed to:

- Quote numerical values only when returned by an application action.
- Keep authorization holds, captured charges, and settlement status separate.
- Avoid describing a discrepancy as an overcharge without supporting evidence.
- Recommend verification when payment records require further investigation.
- Remind users to review customer-facing messages before sending.

The agent explains and drafts. A human remains responsible for decisions and actions.

## Jira Permissions

RetailFlow requests only the permissions needed for its demonstrated functionality.

| Permission | Purpose |
|---|---|
| `read:jira-work` | Reads projects and issue types to identify a valid destination for investigation issues |
| `write:jira-work` | Creates investigation issues and links them to the Jira work item being viewed |
| `storage:app` | Remembers which orders already have an associated investigation |

## Data & Privacy

RetailFlow uses synthetic demonstration data exclusively.

The application stores the following information in Atlassian Forge storage:

- Demonstration order IDs.
- Jira issue keys and links.
- Investigation timestamps.

**Privacy commitments:**
- No real customer information.
- No real payment information.
- No real retailer transaction information.
- No third-party services.
- No external payment processing.

Additional documentation:

- [Privacy Policy](docs/PRIVACY.md)
- [Terms of Use](docs/TERMS.md)

## Technical Architecture

**Platform:** Atlassian Forge  
**Runtime:** Node.js  
**Interface:** Forge UI Kit  
**Storage:** Forge key-value storage  
**AI Integration:** Atlassian Rovo

### Forge Modules

| Module | Responsibility |
|---|---|
| `jira:globalPage` | RetailFlow reconciliation dashboard |
| `jira:issueContext` | Contextual RetailFlow panel within Jira issues |
| `rovo:agent` | RetailFlow Analyst conversational agent |
| Three `action` modules | Read-only reconciliation and customer-explanation operations |

### Source Code Organization

| File | Responsibility |
|---|---|
| `app/src/core.js` | Demonstration orders, reconciliation engine, storage, and project selection |
| `app/src/index.js` | UI resolvers and application functionality |
| `app/src/actions.js` | Rovo agent actions |
| `app/src/frontend/index.jsx` | RetailFlow user interface |

### Deployment

RetailFlow is deployed using the Forge CLI through GitHub Actions workflows.

The project includes workflows for:

- Development deployment.
- Production deployment.
- Rovo-enabled demonstration site deployment.

## Known Limitations

- Orders are currently built-in synthetic fixtures. Integration with real order, payment, and supporting evidence sources would be a future development step.
- When an investigation is created from the dashboard without an open Jira work item, RetailFlow selects an available project, preferring a project named `ROA`, followed by a software project, then a business project.
- The Rovo agent is read-only. It explains reconciliation results and drafts customer communications but does not execute payment or refund operations.
- Payment discrepancies require human verification against authoritative payment records.

## Project Support

Found a bug, have a question, or want to suggest an improvement?

[**Report an Issue or Request Support on GitHub**](https://github.com/u19725505-star/retailflow-forge/issues)

## Project Repository

[**Umar's RetailFlow – GitHub Repository**](https://github.com/u19725505-star/retailflow-forge)

---

**RetailFlow — Turning grocery transaction discrepancies into transparent, evidence-based Jira investigations.**
