<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Lead sheet

- Copy donations and story submissions to the owner's Google Sheet only through `sendToLeadSheet` in `src/lib/lead-sheet.server.ts`, from server code, and await it. Why: the receiver's address must stay out of the browser, and serverless functions drop unfinished work.
- Read the receiver's address only from the `LEAD_SHEET_URL` runtime variable, set on Netlify; never write it in code or `.env`. Why: the owner's rule for all sites.
- Build rows in `src/lib/lead-sheet-rows.server.ts`, with field names equal to the sheet's column headers, and test each builder. Why: a renamed field silently loses its column.
