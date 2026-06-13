# AGENTS.md — Legal documents (`legal/`)

This folder holds Holistics' binding legal documents: the Data Processing Agreement (DPA) and its annexes, Terms of Service, Privacy Policy, and the GDPR statement. Read this before editing any of them.

## What lives here

| File | Public URL (via `slug:`) |
|---|---|
| `data-processing-agreement.md` | `/legal/dpa` |
| `annex-subject-matter.md` | `/legal/annex-subject-matter` (Annex 1) |
| `annex-security-measures.md` | `/legal/annex-security-measures` (Annex 2) |
| `annex-sub-processors.md` | `/legal/annex-sub-processors` (Annex 3) |
| `annex-eu-scc.md` | `/legal/annex-eu-scc` (Annex 4) |
| `annex-uk-scc.md` | `/legal/annex-uk-scc` (Annex 5) |
| `terms-of-service.md` | `/legal/terms` |
| `privacy-policy.md` | `/legal/privacy-policy` |
| `gdpr.md` | `/legal/gdpr` |
| `_dpa.vars.yml` | not a page (token values, see below) |
| `archive/` | `/legal/archive/*` (superseded, point-in-time versions) |

Every page sets its URL with an explicit `slug:`, so the on-disk folder name does not affect the public URL. The folder was renamed from `security-compliance/` to `legal/` purely for discoverability; URLs were unchanged.

Security and compliance pages that are **not** legal agreements (SOC 2, data centers, data retention, data security, IP whitelisting, responsible disclosure, intro) live one folder over in `security-compliance/`.

## Exporting the DPA to a `.docx` (for signing / redlining)

The DPA is authored **once** here in Markdown and assembled into a single Word document on demand. Do not maintain a separate Word copy.

**Preferred: the GitHub Action (no local setup).**
1. GitHub repo → **Actions** tab → **Export DPA** in the sidebar.
2. **Run workflow**, leave `profile = legal`, then **Run workflow** again.
3. When the green check appears, open the run and download the **Holistics-DPA** artifact at the bottom. That `.docx` is the file.
4. To turn it into a Google Doc for redlining, upload to Google Drive and open with Google Docs (or tick `upload_to_drive` when running the workflow).

**Local equivalent** (requires Pandoc on PATH):
```bash
cd docusaurus
node script/export-dpa.mjs                 # -> dpa-export/Holistics-DPA.docx (legal profile)
node script/export-dpa.mjs --profile web   # redacted, matches the public site
node script/export-dpa.mjs --out /tmp/x.docx
```
The script (`docusaurus/script/export-dpa.mjs`) reassembles the DPA body + Annexes 1–3 from this folder, incorporates the EU/UK SCCs **by reference** (it does not reproduce the ~100 KB of Commission/ICO boilerplate), injects the chosen profile's values, strips Docusaurus/MDX syntax, and styles the output from `script/dpa-reference.docx`. Prefer the default `--out` (writes to `docusaurus/dpa-export/`) over writing into Downloads.

## Tokens and profiles (`_dpa.vars.yml`)

Contact and signatory details are tokens (`%%CONTACT%%`, `%%CONTACT_NAME%%`, `%%CONTACT_POSITION%%`, `%%CONTACT_EMAIL%%`, `%%SIGNATORY%%`) resolved per profile:

- **`web`**: injected at build time by `docusaurus.config.ts` (`markdown.preprocessor`, gated on the path containing `/legal/`). Real emails and the signatory are redacted so the public page ships no harvestable details. The contact cells show `(To be added in the final executed agreement)`.
- **`legal`**: injected only by the export script. Carries the real signatory and contact person for the binding `.docx`.

To change the signatory or contact person, edit the `legal:` values in `_dpa.vars.yml`. Never hardcode real names/emails into the Markdown.

## Gotchas when editing

- **Don't paste the SCC text into the export.** The SCCs are incorporated by reference and version-pinned in `export-dpa.mjs` (`sccByReference`). The full text on the site (`annex-eu-scc.md`, `annex-uk-scc.md`) is a convenience copy only.
- **Customer role is determined automatically** in Annex 1.A (no checkbox). Module 2 (C2P) where the Customer is a controller, Module 3 (P2P) where it is a processor. Keep the "by operation of the clause" wording; do not reintroduce a role election checkbox.
- **Moving or renaming a file** changes its Docusaurus doc ID, which is referenced in `docusaurus/sidebars.ts` and (for the DPA pieces) read by `export-dpa.mjs`. Update both and run `yarn build` (it throws on broken links).
- **Cross-links to non-legal docs** (e.g. data centers, data retention) must be absolute (`/docs/security-compliance/...`), since those files are not in this folder. Links between files within `legal/` can stay relative.
- **Always `yarn build`** after edits here. `onBrokenLinks: 'throw'` is the safety net.

## Retention figures: keep these in sync

Retention periods are stated in more than one place by necessity (the DPA export must be self-contained, so it can't just link out). When a retention period changes, update **all** of these so they don't drift:

| Figure | Authoritative prose | Also restated in |
|---|---|---|
| AI conversation data: **30 days**, encrypted at rest | `docs/ai/data-access-and-policy.md` | `annex-subject-matter.md` (Annex 1, retention + categories), `annex-sub-processors.md` (Annex 3, AI sub-processor protections), `security-compliance/data-retention.md` |
| Temporary Cached Query Results: **min 10 minutes** | `annex-subject-matter.md` (Annex 1) | `data-processing-agreement.md` (definitions, Data Transfers), `annex-sub-processors.md` |
| Exported files (Excel/CSV): **24 hours** | `annex-subject-matter.md` (Annex 1) | `annex-sub-processors.md` |
| Metadata & Usage Data / deactivated customers: **180 days** | `annex-subject-matter.md` (Annex 1) | `security-compliance/data-retention.md` |

The product doc (`data-access-and-policy.md`) is the canonical prose for AI specifics; the DPA annexes restate the bare figure and cross-link to it. Vendor-specific settings (ZDR, no-training, no-logging) are worded in Annex 3 as obligations Holistics undertakes with "current configuration" framing, so a provider-side change isn't an automatic misrepresentation — keep that framing.
