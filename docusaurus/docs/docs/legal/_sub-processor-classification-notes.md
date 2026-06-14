# Internal notes: sub-processor classification

**Internal reference only. Not published.** This file backs [`annex-sub-processors.md`](./annex-sub-processors.md) (Annex 3). It records *why* each vendor is listed or omitted, so the public Annex stays clean and the reasoning is not exposed on the website or in the DPA export.

The `_` filename prefix keeps this file out of the Docusaurus build (it is excluded from both routing and the generated `.md`/llms output). Keep internal-only legal notes in `_`-prefixed files like this one rather than inline `{/* ... */}` comments in the published docs (raw Markdown comments still leak through the llms-generated `.md` files).

## When is a vendor a Holistics sub-processor?

The deciding factor is **whose account / credentials the data flows under.**

- **Holistics' own account/keys → Holistics sub-processor.** Article 28 flow-down applies, and the vendor is listed in Annex 3. For example, Mailgun stays under "Customer Database Sub-processors" because it sends via Holistics' own Mailgun account.
- **Customer connects its own account** (Slack, Google Sheets, dbt, git, etc.) **→ not a Holistics sub-processor.** We deliberately do **not** list these: they aren't sub-processors, any enumerated list would be incomplete, and most vendors don't list them. They are governed by the customer's own relationship with the provider, not by this Annex.

## Specific calls

1. **GitHub (AMQL/analytics source control): confirmed both ways.** AMQL is stored in Holistics-managed git by default (Holistics' own account, so a genuine sub-processor, correctly listed in Annex 3). Customers may optionally connect their own git repo, which is customer-connected and not listed (per the rule above).

2. **LLM provider keys (BYOK).** The default is Holistics-managed LLM keys, so the providers (OpenAI, Anthropic) are sub-processors and are listed. If a customer supplies its own key, the customer engages the provider directly and it is not a Holistics sub-processor for that processing. This is also stated publicly in the "LLM provider keys (bring-your-own-key)" section of Annex 3.
