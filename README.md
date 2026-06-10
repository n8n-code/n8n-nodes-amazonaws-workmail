# @n8n-dev/n8n-nodes-amazonaws-workmail

![amazonaws-workmail Banner](banner.svg)

[![npm version](https://img.shields.io/npm/v/@n8n-dev/n8n-nodes-amazonaws-workmail.svg)](https://www.npmjs.com/package/@n8n-dev/n8n-nodes-amazonaws-workmail)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

**Stop writing amazonaws-workmail API integrations by hand.**

Every time you connect n8n to amazonaws-workmail, you waste hours mapping endpoints, defining parameters, and debugging schemas. You copy-paste from docs, fix edge cases, and pray nothing breaks.

**What if connecting n8n to amazonaws-workmail took 5 minutes, not half a day?**

This node gives you **1+ resources** out of the box: **Default**: with full CRUD operations, typed parameters, and zero manual configuration.

---

## What You Get

- **Zero boilerplate**: Resources, operations, and fields are pre-configured and ready to use
- **Full CRUD**: Create, read, update, and delete support where the API allows it
- **Typed parameters**: No more guessing field types
- **Built-in auth**: API key authentication, ready to go
- **Declarative**: Native n8n performance, no custom execute() overhead

---

## Install

```bash
npm install @n8n-dev/n8n-nodes-amazonaws-workmail
```

**Or in n8n:**
1. **Settings → Community Nodes → Install**
2. Search: `@n8n-dev/n8n-nodes-amazonaws-workmail`
3. Click **Install**

---

## Quick Start

1. Install the node (above)
2. Add credentials: **amazonaws-workmail API** → paste your API key
3. Drag the **amazonaws-workmail** node into your workflow
4. Pick a resource → pick an operation → done.

That's it. No configuration files. No code. It just works.

---

## Resources

<details>
<summary><b>Default</b> (80 operations)</summary>

- Post Associate Delegate To Resource
- Post Associate Member To Group
- Post Assume Impersonation Role
- Post Cancel Mailbox Export Job
- Post Create Alias
- Post Create Availability Configuration
- Post Create Group
- Post Create Impersonation Role
- Post Create Mobile Device Access Rule
- Post Create Organization
- Post Create Resource
- Post Create User
- Post Delete Access Control Rule
- Post Delete Alias
- Post Delete Availability Configuration
- Post Delete Email Monitoring Configuration
- Post Delete Group
- Post Delete Impersonation Role
- Post Delete Mailbox Permissions
- Post Delete Mobile Device Access Override
- Post Delete Mobile Device Access Rule
- Post Delete Organization
- Post Delete Resource
- Post Delete Retention Policy
- Post Delete User
- Post Deregister From Work Mail
- Post Deregister Mail Domain
- Post Describe Email Monitoring Configuration
- Post Describe Group
- Post Describe Inbound Dmarc Settings
- Post Describe Mailbox Export Job
- Post Describe Organization
- Post Describe Resource
- Post Describe User
- Post Disassociate Delegate From Resource
- Post Disassociate Member From Group
- Post Get Access Control Effect
- Post Get Default Retention Policy
- Post Get Impersonation Role
- Post Get Impersonation Role Effect
- Post Get Mail Domain
- Post Get Mailbox Details
- Post Get Mobile Device Access Effect
- Post Get Mobile Device Access Override
- Post List Access Control Rules
- Post List Aliases
- Post List Availability Configurations
- Post List Group Members
- Post List Groups
- Post List Impersonation Roles
- Post List Mail Domains
- Post List Mailbox Export Jobs
- Post List Mailbox Permissions
- Post List Mobile Device Access Overrides
- Post List Mobile Device Access Rules
- Post List Organizations
- Post List Resource Delegates
- Post List Resources
- Post List Tags For Resource
- Post List Users
- Post Put Access Control Rule
- Post Put Email Monitoring Configuration
- Post Put Inbound Dmarc Settings
- Post Put Mailbox Permissions
- Post Put Mobile Device Access Override
- Post Put Retention Policy
- Post Register Mail Domain
- Post Register To Work Mail
- Post Reset Password
- Post Start Mailbox Export Job
- Post Tag Resource
- Post Test Availability Configuration
- Post Untag Resource
- Post Update Availability Configuration
- Post Update Default Mail Domain
- Post Update Impersonation Role
- Post Update Mailbox Quota
- Post Update Mobile Device Access Rule
- Post Update Primary Email Address
- Post Update Resource

</details>

---

## Why This Node?

**Without this node:**
- Hours of manual API integration
- Copy-pasting from amazonaws-workmail docs
- Debugging auth, pagination, error handling
- Maintaining your own client code

**With this node:**
- Install → configure → use. 5 minutes.
- Auto-generated from the official amazonaws-workmail OpenAPI spec
- Always up to date when the API changes
- Native n8n performance

---

## Auto-Generated
This node was auto-generated from the official **amazonaws-workmail** OpenAPI specification using
[@n8n-dev/n8n-openapi-node-ultimate](https://github.com/kelvinzer0/n8n-openapi-node-ultimate),
then validated against the live API so you get accurate types and real parameters, not guesswork.

When the amazonaws-workmail API updates, this node updates too.

---

## Support This Project

If this node saved you hours of work, consider supporting continued development, new APIs, better error handling, and faster updates.

[![Keep It Moving.](https://crypto-donate.insidexofficial.workers.dev/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0/badge)](https://n8n-code.github.io/membership/#/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0)

---

## License

MIT © [kelvinzer0](https://github.com/n8n-code)
