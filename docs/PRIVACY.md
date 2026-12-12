# RetailFlow Privacy Notice

RetailFlow is a demonstration Atlassian Forge app built for Codegeist 2026.

## Data used
- **Order data is synthetic.** The grocery orders shown in the app are fictional and built into the app. No real retailer, customer or payment data is used.
- **Investigation records.** When a user selects "Create investigation issue", the app creates a Jira issue using that user's Jira permissions and stores a small record in Forge storage: the order ID, the Jira issue key and link, the source issue key, and a timestamp.
- **No personal data.** The app does not collect or store names, email addresses, Atlassian account IDs, payment card details or any other personal data.

## Where data goes
All data stays within Atlassian's Forge platform and your Jira site. RetailFlow does not send data to any third-party service and does not use analytics or tracking.

## Permissions used
- `read:jira-work` and `write:jira-work`: to read site details and create and link investigation issues.
- `storage:app`: to remember which orders already have an investigation.

## Removal
Uninstalling the app removes it from your site. Stored data is handled under Atlassian's Forge platform policies.

## Contact
Questions: https://github.com/u19725505-star/retailflow-forge/issues
