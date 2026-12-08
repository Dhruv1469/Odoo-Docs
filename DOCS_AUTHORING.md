# Documentation authoring guide

## Where to write

- There are two separate documentation sets, chosen with the **Nebero | Client** picker in the navbar:
  - `versioned_docs/version-nebero/` is the Nebero docs, served at `/docs/`.
  - `versioned_docs/version-client/` is the Client docs, served at `/docs/client/`.
- There is no top-level `docs/` folder. Each set has its own pages, images and `_category_.json` files.

## Add or update a page

1. Pick the set (`versioned_docs/version-nebero/` or `versioned_docs/version-client/`) and find the module folder inside it.
2. Create or edit a `.md` file there. Use a short, lowercase, hyphenated filename, for example `versioned_docs/version-nebero/hrms/payroll/running-a-payroll.md`. The long-form manual pages such as `Attendance_Regularization.md` keep their original file names so that existing links to them do not change; use the lowercase-hyphenated style for every new page.
3. Start with a single `# Page title`, then write the task, prerequisites, steps, expected result, and any important warnings.
4. Keep screenshots next to the page in its own `images/` folder and reference them relatively, for example `./images/payroll-checks.png`.
5. Run `npm run format` and `npm run build` before handing over the change.

## Page template

Copy this skeleton for a new page and delete the parts you do not need.

```mdx
---
title: Time Off Management — Employee Guide
sidebar_label: Employee Guide # only when the title is long
sidebar_position: 3 # a number, never a quoted string
description: One sentence used by search results and link previews.
---

# Time Off Management — Employee Guide

One or two sentences: what this page does and who it is for.

## At a glance

| Item     | Value          |
| -------- | -------------- |
| Module   | Time Off       |
| Audience | Employees      |
| Covers   | Leave requests |

:::info[Before you start]
Any prerequisite, such as an approved leave allocation.
:::

## Access the Time Off module

**Navigation:** Main menu ▸ Time Off

1. Numbered UI step, one action per step.
2. Another step.

![Time Off menu with My Time Off selected](./images/time-off.png)

**Result:** the Time Off views are available.

## Related pages

- [Employee Records](./employee-records.md)
- [Attendance Regularization — User Manual](../attendance/Attendance_Regularization.md)
```

## Layout rules

Apply these to every page so the documentation looks and reads consistently.

1. **One `# H1` per page.** Numbered sections such as `3. Employee guide` become `## 3. Employee guide`. Never repeat the page title as a section heading.
2. **Use `##` for major sections and `###` for steps.** Write steps as `### Step 1 — Open the record`, using an em dash, not `Step 1: Open the record`.
3. **Sentence case for headings.** `## Configure the LED screen`, not `## Configure The LED Screen`. Product and field names keep their real casing, for example `## Review the ACCESS RIGHTS tab` would be wrong — write the name in bold inside the sentence instead.
4. **Use admonitions, not blockquotes.** `:::note`, `:::tip`, `:::info`, `:::warning`, `:::danger`, with the optional `:::warning[Custom title]` form. A blockquote (`>`) reads as quoted prose and is almost never what a procedure needs.
5. **Do not add a `### Screenshot` heading.** Put the image directly under the step it illustrates. Use `_Figure 1 — what the screenshot shows._` on the next line only when a caption genuinely adds information.
6. **Every image needs descriptive alt text.** Write `![Payroll checks showing the validation results](./images/payroll-checks.png)`. Never leave the alt text empty and never use the original export name, such as `image_mto4b281_86t9.png`, as the alt text or the filename.
7. **Use one bullet character (`-`), one UI-path separator (`▸`), and `→` only in prose flows.** Do not use `→`, `⇒` or `*` for navigation paths.
8. **Use `**Result:**` for an expected outcome.** Follow the step with `**Result:** payslip records are created for each eligible employee.` rather than a second `Expected Result` heading.
9. **Finish with `## Related pages`.** Use a plain bullet list of links. Do not use emoji bullets such as `👉` or a `Next Step` section.
10. **Table headers use one casing style** and describe what the column holds: `Field | Description`, `Task | Navigation`, `Option | Behaviour`.
11. **Keep headings unique.** Two `### Step 1` headings in one page break the table of contents; renumber or use descriptive titles instead.
12. **Avoid long documents with no headings.** Long manual pages need a heading for every numbered section so the right-hand table of contents is usable. Add `import TOCInline from '@theme/TOCInline';` and `<TOCInline toc={toc} minHeadingLevel={2} maxHeadingLevel={2} />` after the intro for a page-length contents list.
13. **Do not hand-write a table of contents.** The theme builds one from the headings; a manually numbered list goes stale.
14. **Use mermaid for flows.** Wrap diagrams in a ` ```mermaid ` block.

## Screenshots

- Keep images in the `images/` folder next to the page they belong to.
- Name files with lowercase hyphenated slugs that describe the screen, for example `payroll-run-new.png`.
- Do not use spaces, `&`, uppercase letters or export identifiers in file names.
- Keep the file reasonably small; crop to the part of the UI the step refers to.

## Add a page to an existing module

- Place it in the right folder. The sidebar is generated automatically; no edit to `sidebars.js` is needed.
- If order matters, set it in the page front matter:

  ```md
  ---
  sidebar_position: 2
  ---
  ```

## Add a sub-topic folder to a module

Larger topics get their own folder inside the module so the module's own pages stay easy to find. Helpdesk Support does this for PBX: `versioned_docs/version-nebero/helpdesk-support/pbx/`.

```text
versioned_docs/version-nebero/helpdesk-support/
├── _category_.json
├── overview.md            # the module-level overview
└── pbx/                   # one folder per topic
    ├── _category_.json
    ├── overview.md
    ├── incoming-calls.md
    └── images/            # screenshots for this topic only
```

1. Create `<module>/<topic>/` inside the docs set (for example `versioned_docs/version-nebero/<module>/<topic>/`) and add `_category_.json`. Set `position` after the existing items, and make the slug the full path so the URL is `/docs/<module>/<topic>`:

   ```json
   {
     "label": "Topic Name",
     "position": 3,
     "link": {
       "type": "generated-index",
       "slug": "/helpdesk-support/topic-name",
       "description": "One sentence explaining what this topic covers."
     }
   }
   ```

2. Add an `overview.md` (`sidebar_position: 1`) and the task pages. Do not repeat the topic in the file name: `pbx/incoming-calls.md`, not `pbx/pbx-incoming-calls.md`.
3. Keep the topic's screenshots in its own `images/` folder and link to them as `./images/name.png`.
4. Link to pages in other folders with relative paths, for example `../../administration/access-rights.md` from inside a topic folder.
5. Repeat the folder in the other set (see `npm run docs:copy` below). Add the topic to the module's homepage card by adding one line to `items` in `src/data/categories.js`:

   ```js
   items: [{ label: 'Topic Name', href: '/docs/helpdesk-support/topic-name' }],
   ```

## Add a new top-level module

1. Create `module-name/` inside the docs set (for example `versioned_docs/version-nebero/module-name/`).
2. Add `module-name/_category_.json` in the same folder:

   ```json
   {
     "label": "Module Name",
     "position": 5,
     "link": {
       "type": "generated-index",
       "slug": "/module-name",
       "description": "One sentence explaining what this module covers."
     }
   }
   ```

3. Add an `overview.md` page and the individual task pages in that folder.
4. Ask the site maintainer to add the module to `src/data/categories.js`; that file controls the homepage card.

## Before you hand over

```bash
npm run format       # apply Prettier to Markdown tables and prose
npm run format:check # must pass; CI enforces this
npm run build        # must pass; broken links and missing images fail the build
```

Checklist:

- [ ] One `# H1`, and the front matter has `title`, a numeric `sidebar_position` and a `description`.
- [ ] No `### Screenshot` headings, no blockquote notes, no `👉` link lists.
- [ ] Every image has descriptive alt text and resolves to a file that exists.
- [ ] Headings are unique so the table of contents is correct.
- [ ] The page ends with `## Related pages`.

## Nebero docs and Client docs: where an edit shows up

Each set is its own folder, so an edit only affects the set whose folder you changed.

| You edit…                                                          | Nebero docs | Client docs |
| ------------------------------------------------------------------ | :---------: | :---------: |
| A file in `versioned_docs/version-nebero/`                         |   changes   |      –      |
| A file in `versioned_docs/version-client/`                         |      –      |   changes   |
| A screenshot inside `version-nebero/.../images/`                   |   changes   |      –      |
| A screenshot inside `version-client/.../images/`                   |      –      |   changes   |
| Homepage, navbar, footer, colours (`src/`, `docusaurus.config.js`) |   changes   |   changes   |

Most pages are the same in both sets. When a change applies to both, make it once and copy it across:

```bash
# copy a page (or a whole folder, with its images) from one set to the other
npm run docs:copy -- nebero client sales/crm/pipeline.md
npm run docs:copy -- nebero client hrms/payroll
```

When only some steps or screenshots differ, edit just that set's file.

### Add a new page to both sets

1. Create the page in one set, for example `versioned_docs/version-nebero/sales/crm/new-page.md`.
2. Run `npm run docs:copy -- nebero client sales/crm/new-page.md`.
3. Adjust the Client copy where its steps or screenshots differ.

### Links between pages

Links written as `/docs/...` point to the Nebero docs. In the Client set, write them as `/docs/client/...`. Relative links (`./other-page.md`) work in both and are the safest choice.

### The homepage

Module cards, the guide tabs and the guide counts follow the visitor's picker choice automatically. Counts are taken from the chosen set's folders. Edit `src/data/categories.js` to change cards and featured guides; its links use `/docs/...` and are re-pointed to the Client docs when Client is selected.
