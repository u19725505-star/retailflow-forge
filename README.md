# RetailFlow

**Grocery order, fulfillment and payment assurance for Jira.** A Forge app with a Rovo agent, built for Atlassian Codegeist 2026.

RetailFlow helps grocery operations teams answer one question quickly: *why does this order's final charge differ from its checkout estimate, and what should we do about it?* It reconciles each order's adjustments, authorization holds, captured charge and settlement status, flags what needs review, and turns a flagged order into a traceable Jira investigation in one tap.

It never calls a difference an "overcharge". A mismatch is a reason to review the evidence, not proof of a loss.

> All orders in this app are **synthetic demonstration data**. No real retailer, customer or payment data is used.

## Install

Installation link (Jira): https://developer.atlassian.com/console/install/6ebd901c-1cc3-4eef-999a-36c00e2828c6?signature=AYABeNXX7DavAkuhBGGhSMyELxgAAAADAAdhd3Mta21zAEthcm46YXdzOmttczp1cy13ZXN0LTI6NzA5NTg3ODM1MjQzOmtleS83MDVlZDY3MC1mNTdjLTQxYjUtOWY5Yi1lM2YyZGNjMTQ2ZTcAuAECAQB4CxqLTo9l4lqXuFjNim1xJM%2Bp%2F3TVP9xHS2BrU5DRRucBkN6DW5gvP9g5Xn6h%2BYTuwAAAAH4wfAYJKoZIhvcNAQcGoG8wbQIBADBoBgkqhkiG9w0BBwEwHgYJYIZIAWUDBAEuMBEEDGwg3f7Yjc0UD%2BL72QIBEIA7qOw11fcsonRm6Aq%2B%2F%2FNc5nu7NJAIh7zXvNQJSd%2B0abeFERUUdPc1IQGApwPIxDc8Ib7Av9qOhMZK%2FaIAB2F3cy1rbXMAS2Fybjphd3M6a21zOmV1LXdlc3QtMTo3MDk1ODc4MzUyNDM6a2V5LzQ2MzBjZTZiLTAwYzMtNGRlMi04NzdiLTYyN2UyMDYwZTVjYwC4AQICAHi9bVMAkme4qVQX1fQHo6ePw3H40A7cGfz7yrmSfBWMXgH%2FWH0TDpSShd7xb7eWFVJTAAAAfjB8BgkqhkiG9w0BBwagbzBtAgEAMGgGCSqGSIb3DQEHATAeBglghkgBZQMEAS4wEQQMKNClUxaB0s8oKAXUAgEQgDudrKaupHBYBsvlaCjyyQxOZrqF6TWxpaGXTPxLpG26K6%2FW2Ff2%2FNrFDuA28%2FY9FKx9Ui3kYtRy3ukGvgAHYXdzLWttcwBLYXJuOmF3czprbXM6dXMtZWFzdC0xOjcwOTU4NzgzNTI0MzprZXkvNmMxMjBiYTAtNGNkNS00OTg1LWI4MmUtNDBhMDQ5NTJjYzU3ALgBAgIAeDYASx0XCjkny4iLV6vz%2BKtEGSGT6kdt0QRpkn6D%2FlVEAd2yy1PkTl%2BCCsllR6srJcYAAAB%2BMHwGCSqGSIb3DQEHBqBvMG0CAQAwaAYJKoZIhvcNAQcBMB4GCWCGSAFlAwQBLjARBAxBd9cuad4BoTXyXwECARCAO%2Bu%2FoAQAN92wl8aLeNXu7CA833KAKz%2B7kd2wocN39Sf%2BZP2wE6iW2tkxEIqH6v%2ByezHRGCh%2BE3MGtVOoAgAAAAAMAAAQAAAAAAAAAAAAAAAAAHrdmQ61ar%2FWACX2c5BnraX%2F%2F%2F%2F%2FAAAAAQAAAAAAAAAAAAAAAQAAADKNi%2BqHiFEiUwSMV3lSnh4ofXfXY4qJ6ddvpF2T2XPkCcsrEQIAZHl4wc%2FMTwbkQpfD%2BevlEJ2oOHfciOYmBYODMuY%3D&product=jira

You need to be a Jira site admin to install. The consent screen lists the permissions below.

## Try it in 3 minutes

1. **Install** with the link above, then open **Apps > RetailFlow** in Jira's sidebar.
2. **Dashboard.** Six orders, colour-coded: two reconciled, one pending, three that need review. Tap **View** on any order for its full breakdown.
3. **Look at RF-10441.** The captured charge ($140.30) is exactly twice the expected total ($70.15), so RetailFlow flags a possible duplicate capture and says to verify against payment records.
4. **Open any Jira work item.** The RetailFlow panel appears in the issue view. Choose **RF-10428** in its dropdown.
5. **Tap "Create investigation issue".** RetailFlow creates a Jira issue with the full breakdown and links it back to the work item you were viewing. Open the work item's "Linked work items" to see it.
6. **Open the panel again.** It says an investigation already exists. RetailFlow remembers, so there are never duplicates.
7. **Repeat anytime.** On the dashboard, scroll to **Demo tools** and tap **Reset demo records**. This clears RetailFlow's saved links (not your Jira issues).

### Rovo agent (needs a Rovo-enabled site)

The dashboard, panel and issue creation work on any Jira Cloud site. The agent needs Rovo to be enabled on the site.

Open **Rovo**, go to **Agents**, choose **RetailFlow Analyst**, and try:

- *Which orders need review?*
- *Why does order RF-10441 look wrong?*
- *Draft a customer message for order RF-10433*, then *make it more concise* or *add an apology*.

## The six demo orders

| Order | What it demonstrates |
|---|---|
| RF-10421 | Reconciled: weighed produce and a cheaper substitution, both with evidence |
| RF-10428 | $8.50 unexplained variance |
| RF-10433 | Pending: a $62.00 authorization hold is not a charge, nothing captured yet |
| RF-10437 | Totals match, but a substitution has no evidence yet |
| RF-10441 | Captured charge is exactly double the expected total |
| RF-10446 | Reconciled with no adjustments |

## The Rovo agent

**RetailFlow Analyst** answers using three read-only actions that share the same reconciliation engine as the dashboard:

- `list-order-statuses`: which orders are reconciled, pending, or need review, and any linked investigation
- `explain-order`: the full breakdown for one order
- `draft-customer-explanation`: a careful customer message that never accuses anyone of overcharging

Its instructions require it to quote only numbers returned by an action, keep authorization holds, captured charges and settlement separate, and remind the user to review any customer message before sending.

## Permissions

| Scope | Why |
|---|---|
| `read:jira-work` | Read projects and issue types so investigations are created in a project that exists |
| `write:jira-work` | Create the investigation issue and link it to the work item being viewed |
| `storage:app` | Remember which orders already have an investigation |

## Data and privacy

Synthetic data only. RetailFlow stores order IDs, Jira issue keys and links, and timestamps in Forge storage. No personal data. No third-party services. See [docs/PRIVACY.md](docs/PRIVACY.md) and [docs/TERMS.md](docs/TERMS.md).

## How it is built

- **Platform:** Atlassian Forge (Node.js runtime, UI Kit), with Forge key-value storage
- **Modules:** `jira:globalPage` (dashboard), `jira:issueContext` (issue panel), `rovo:agent` and three `action` modules
- **Code:** `app/src/core.js` holds the orders, the reconciliation engine, storage and project selection. `app/src/index.js` has the UI resolvers, `app/src/actions.js` has the Rovo actions, and `app/src/frontend/index.jsx` is the UI.
- **Delivery:** deployed with Forge CLI through GitHub Actions workflows (development, production, and a Rovo-enabled demo site)

## Known limitations

- Orders are built-in synthetic fixtures. Connecting real order, payment and evidence sources is the next step.
- From the dashboard (no work item open), the investigation is created in an available project, preferring a project called ROA, then a software project, then a business project.
- The agent is read-only. It explains and drafts, and a person acts.

## Support

https://github.com/u19725505-star/retailflow-forge/issues
