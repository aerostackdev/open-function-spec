---
name: New Function Proposal
about: Propose a new example function for the registry
title: "[Function] <your-function-name>"
labels: new-function
---

## Module Name
<!-- Slug-style: notes, stripe-checkout, send-email -->

## Category
<!-- auth | payments | storage | ai | utilities | productivity | notifications -->

## Description
<!-- One sentence: what does this do? -->

## Compliance Level
- [ ] OFS-Full (schema + core + adapter)
- [ ] OFS-Utility (core only)

## API Endpoints (if OFS-Full)
| Method | Path | Description |
|---|---|---|
| GET | /... | ... |

## Required Environment Variables
| Name | Description |
|---|---|
| `MY_KEY` | Used for ... |

## Database Tables (if OFS-Full)
| Table | Key Columns |
|---|---|
| `my_table` | `id`, `user_id`, ... |

## npm Dependencies
<!-- e.g. stripe, zod, @sendgrid/mail -->

## Additional Context
<!-- Any background on why this function is useful -->
