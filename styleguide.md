# Platform UI style guide — Roster and Course

Version 1.17 · 16 December 2026 · Source: `index.html` and the latest approved design decisions.

This is the authoritative specification for shared components, Roster and Course. Each component has one current specification; historical decisions are explicitly separated below.

**Status key**

- **Approved / implemented:** explicitly agreed and represented in source.
- **Current:** measured from source or Bootstrap defaults; not a separate design approval.
- **Standard / pending:** a fixed recommendation where the prototype lacks a reliable rule. Not implemented by this document.

Dimensions are CSS pixels at a 16px root size, not screenshot pixels. Bootstrap responsive typography, browser zoom and font loading can affect measured rendering. This document is a source audit; a full browser measurement audit has not been completed.

## 1. Framework and typography foundations

| Property | Fixed specification | Implementation |
| --- | --- | --- |
| Framework | Bootstrap 5.3.3 | Existing CDN stylesheet and native components |
| Icons | Bootstrap Icons 1.11.3 | `bi bi-*`; decorative icons use `aria-hidden="true"` |
| Font | Inter | Loaded weights 400, 500, 600, 700 |
| Fallback | System sans-serif | `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif` |
| Normal | 400 | `fw-normal` |
| Medium | 500 | `fw-medium` |
| Semibold | 600 | `fw-semibold` |
| Body | 16px / 400 / 24px line-height | Default body, `fs-6 fw-normal` |
| Primary text | `#212529` | `text-dark` / `--bs-body-color` |
| Secondary text | `#6c757d` | `text-secondary` |
| Brand/action | `#0d6efd` | `text-primary`, `btn-primary` |
| Error/destructive | `#dc3545` | `text-danger`, `btn-danger` |
| Success | `#198754` | `text-success` |
| Warning emphasis | Bootstrap warning-emphasis token | `text-warning-emphasis` |

Use Bootstrap classes first. Exact 12px, 13px, 29.4px and fixed component dimensions require small, scoped overrides. Bootstrap does not supply exact utilities for all of these. Do not invent classes such as `fs-7`, `p-2.5` or `gap-1.5`.

### Typography by purpose

| Purpose | Size | Weight | Line-height | Classes / exception |
| --- | ---: | ---: | ---: | --- |
| Modal title | 20px | 600 | 24px | `fs-5 fw-semibold lh-sm mb-0` |
| Modal header metadata | 14px | 400 | 17.5px | `small text-secondary lh-sm`; shared header rule forces 14px |
| Modal section heading | 14px | 600 | 16.8px | `<h6 class="small fw-semibold text-secondary mb-2">` |
| Modal form label | 16px | 400 | 24px | `form-label fs-6 fw-normal mb-2` |
| Standard input/select text | 16px | 400 | 24px | `form-control` / `form-select` |
| Secondary text button | 14px | 400 | 21px | `btn btn-link`; scoped 14px rule, e.g. + Add email |
| Tab | 16px | 400; active tab 600 | 24px | `fs-6`; active `fw-semibold` |
| Helper/instruction | 12px | 400 | 18px standard | `.ui-helper-text`; existing code fixes size, not every line-height |
| Table header | 16px | 600 | 24px | `fw-semibold`; existing global header rule |
| Roster table sub-header | 13px | 400 | 19.5px standard | Scoped header override; not the modal metadata size |
| Course activity sub-header | 14px | 400 | 21px | Sentence case; Course-specific exception |
| Primary table cell data | 16px | 400 | Dates: 22.4px | Existing scoped date/global table rules |
| Roster secondary cell data | 13px | 400 | 17.55px | Existing Roster `.small` / `.text-secondary` overrides |
| Learner name | 16px | **500** | 24px | `fw-medium` + high-specificity Roster rule; supersedes earlier 600 |
| Circular score value | Existing dial size retained (14px in table SVGs) | **500** | SVG alignment | `.score-dial-value`; static and generated values |
| Play time / primary text | **16px** | **400** | 24px | `.play-time-value`; includes class-average time |
| Row number | **14px** | 400 | 18.9px current | Scoped `.row-number` 14px rule; stale inline sizes removed |
| Attribute badge | **12px** | 400 current | 12px standard | Scoped `.badges-container .badge`; ancestor rules can affect computed line-height |
| Never logged in pill | **12px** | 400 current | 16.2px | Scoped `.badge.rounded-pill` rule |
| KPI title | **16px** | **500** | 24px | `fs-6 fw-medium` |
| KPI description | **13px** | **400** | 19.5px | `.gb-kpi-description fw-normal` |
| KPI value | **29.4px** | **600** | 29.4px | `.gb-kpi-value fw-semibold lh-1`; exact CSS, not responsive `fs-2` |
| Expanded reset options | 14px | 400 | 19.6px in matrix | `small fw-normal`; reset matrix scoped rules |
| Reset category heading | 16px | 500 | 24px | `form-check-label fw-medium fs-6` |

`small` is relative (0.875em). Never nest `small` merely to get a smaller size: 14px inside a 14px parent becomes 12.25px. Use a role class for exact sizes. Keep size, weight and line-height separate.

## 2. Layout, spacing and borders

| Component rule | Specification | Bootstrap |
| --- | --- | --- |
| Desktop workspace | At ≥992px, 60px left and right margins | Existing `.container` override |
| KPI section top/bottom gap | 16px each | Gradebook/Roster top override; KPI `mb-3` |
| Form / card column gutter | 16px | `g-3`, `gap-3` |
| Label to input | 8px | `mb-2` |
| Section heading to fields | 8px | `mb-2` |
| Between profile sections | 24px | `mb-4` |
| Modal header/body/footer padding | 16px each side | `p-3` |
| Footer action gap | 8px | `gap-2` |
| Metadata below title | 4px | `mt-1` |
| Compact option gap | 8px | `gap-2` |
| Small icon/text gap | 4px or 8px by component | `gap-1`, `gap-2` |
| Input/card/modal radius | 4px | `rounded-1` |
| Default form border | 1px `#dee2e6` | `border`, `--bs-border-color` |
| Report table dividers | 1px `#cbd5e1` current | Existing report separator overrides |
| Modal dividers | 1px Bootstrap border color | `border-bottom`, `border-top` |

## 3. Navigation and toolbar

- Roster navigation text is **16px** in the prototype. The demo screenshot used 18px; that difference was not approved for implementation.
- Main navigation: `nav nav-underline gap-2 m-0`.
- Active: `active text-primary fw-semibold`; inactive: weight 400 and current `#54595e` override.
- Underline: native `nav-underline`, 2px currentColor. Baseline: surrounding navigation bottom border.
- Search icon appears immediately **before Roster**. Preserve `searchToggleBtn`, `searchBtnIcon`, `data-bs-toggle="collapse"`, `data-bs-target="#searchFilterBar"`.
- Analytics stays at the right. Current screen includes Discussions; Assignments visibility differs from the demo.
- Expanded toolbar order: **Search by email → Advanced Search → Attributes → Clear all when active**.
- Current toolbar search, Attributes and Advanced Search use 38px height and 16px text.
- **Implemented:** toolbar controls now use 38px height and 16px text, matching the standard control sizing.

## 4. Roster KPI cards

### Fixed visual specifications

| Property | Value | Class / CSS |
| --- | --- | --- |
| Number of cards | 4 | Total learners, No activity, Need attention, Learners on track |
| Grid | One column <576px; two ≥576px; four ≥1200px | `col-12 col-sm-6 col-xl-3` |
| Height | **74px border-box** | Existing `.gb-kpi-card` scoped rule |
| Internal padding | Vertical 8px; horizontal 16px | `py-2 px-3` |
| Structure | Icon + text left, value right; vertically centered | `d-flex align-items-center justify-content-between gap-2` |
| Icon tile | **44 × 44px**, 8px radius | `rounded-3 flex-shrink-0` + exact dimensions |
| Icon glyph | 24px | `fs-4` |
| Icon-to-text gap | 16px | `gap-3` |
| Title | 16px / 500 | `fs-6 fw-medium` |
| Description | 13px / 400 | `.gb-kpi-description fw-normal` |
| Title-to-description gap | 4px | `mt-1` |
| Value | **29.4px / 600**, line-height 1 | `.gb-kpi-value fw-semibold lh-1` |
| Card border | 1px tinted border, 4px radius | `.gb-kpi-card--*` |
| Selected | Category-colored border plus 1px outer ring | Existing `active-card-*` rules |
| Hover | Subtle shadow, translateY(-1px) | Existing shared rule |
| Interaction | Click / Enter / Space filters roster | `role="button" tabindex="0"`; `aria-pressed` updated |

### Palette

All card gradients run at **110deg**, white at 0% to the listed tint at 100%.

| Card | Tint | Border | Icon tile | Value/icon |
| --- | --- | --- | --- | --- |
| Total learners | `#f0f6ff` | `#cfe2ff` | `#eff6ff` | Primary blue |
| No activity | `#fffbea` | `#f6dda0` | `#fffbeb` | Warning emphasis |
| Need attention | `#fff2f5` | `#f5c2c7` | `#fff1f2` | Danger red |
| Learners on track | `#effaf3` | `#cce8d8` | `#effaf3` | Success green |

### Labels and current data rules

| Heading | Current description | Implemented filter |
| --- | --- | --- |
| Total learners | Enrolled section learners | All section learners |
| No activity | No activity in 3 days | Recorded `data-inactive-days` is finite and ≥3; shared `hasNoRecentRosterActivity` predicate drives count and filter |
| Need attention | Target date overdue | Started learner with target date before today |
| Learners on track | Within target date | Started learner with target date today or later |

No activity is an independent inactivity metric, so it can overlap Need attention or Learners on track. Never-started learners are included when recorded inactivity is ≥3 days, and remain excluded from date-based groups. Missing/invalid inactivity values do not count. Missing/invalid target dates return `unscheduled` and are excluded from the two date-based counts. Card counts are not an additive breakdown of Total learners. Current prototype uses the recorded inactivity dataset, not a live event feed; a production integration must refresh it from the authoritative activity source.

**Overflow rule — implemented:** titles/descriptions are single-line `text-truncate` with full-text title attributes. `.gb-kpi-content` and `.gb-kpi-copy` have `min-width:0`; the text child can shrink without pushing the value outside the 74px card. Browser text-scaling and mobile checks remain outstanding.

## 5. Roster table

| Part | Specification | Classes / current rule |
| --- | --- | --- |
| Wrapper | White card, thin border, 4px radius, subtle shadow | `card shadow-sm border rounded-1 ... bg-white overflow-hidden` |
| Scroll region | Horizontal scrolling on constrained widths | `table-responsive` |
| Table | Middle vertical alignment, no bottom margin | `table table-hover align-middle mb-0` |
| Header row | **71px** current fixed height | `#rosterTable thead` rule |
| Header title | 16px / 600 | `fw-semibold text-dark` |
| Header sub-text | **13px / 400** | `text-secondary small fw-normal` + scoped override |
| Header background | Bootstrap secondary background | `bg-body-secondary` |
| Sort affordance | Filled12px triangle; neutral down on hover/focus, active blue up/down | Shared sort-indicator specification in section16; Enter/Space |
| Identity column | Sticky left, white background, border at right | `position-sticky start-0 bg-white border-end z-1` |
| Identity width | 360px fixed: checkbox/number 60px + avatar/name 300px | Existing first-column CSS |
| Body rows | Content-driven height; no new fixed height approved | `py-2` cell padding |
| Learner name | **16px / 500** | `fw-medium`; scoped name rule overrides global table weight |
| Row number | **14px / 400** | `.row-number`; old inline 16px removed |
| Primary date | **16px / 400 / 1.4** | Existing date rule |
| Secondary count / relative login | **13px / 400 / 1.35** | Roster secondary text rules |
| Date format | **DD-MMM-YY**, uppercase month | `28-OCT-26`; only displayed values formatted |
| Underlying dates | ISO `YYYY-MM-DD` | `data-*-date` values preserved for filtering/sorting |
| Readiness dial | 39 × 39px interactive wrapper | `.roster-readiness-trigger` |
| Attribute badge | **12px**, current weight 400 | `.badges-container .badge` |
| Never logged in | **12px / 400**, 3px vertical / 10px horizontal padding, pill radius | `.badge.rounded-pill` override |
| Row actions | Vertical ellipsis, neutral icon, no visible border | `btn btn-sm btn-link ... p-1`; `bi-three-dots-vertical fs-5` |

### Column alignment

- Learner, Enrolled On, Start, Target, Estimated and Last Login: left-aligned.
- Readiness numeric graphic: centered.
- Actions: centered.
- Header and body for the same column use the same alignment.
- Keep title and sort indicator together without wrapping the icon alone. Learner-name label uses a shrinkable flex row with an8px gap and a fixed12px icon **inside the learner column**. Long label text truncates before the icon; the icon must not cross into Readiness.
- Readiness title, Score % sub-text and dial share the column center; left-aligned date headings align with their body data.

### Badges and avatars

| Component | Specification | Implementation status |
| --- | --- | --- |
| Attribute badge | 12px / 400; 4px radius; tinted status background/border | Implemented 12px/400, line-height 1, padding 3px 6px |
| Attribute colors | At Risk: danger-subtle; Behind Schedule: warning-subtle; Honors: primary-subtle | Bootstrap `bg-*-subtle text-*-emphasis border border-*-subtle` |
| Login status | Never logged in: 12px danger pill | Implemented |
| Roster avatar | **36 × 36px**, circle, initials 13px / 500 | Implemented `.roster-avatar`; content-driven `p-2` removed from all 30 Roster avatars |
| Profile summary avatar | **48 × 48px**, circle, initials 20px / 500, white on blue | Implemented exact dimensions + `rounded-circle bg-primary text-white fs-5 fw-medium` |
| Avatar photo | Fill circle with `object-fit-cover`; preserve accessible learner name elsewhere | Standard when photos become available |

Avatar initials are identity content, not status badges. Do not apply the global 12px attribute-badge rule to them.

**Learner identity alignment — every report:** Use an `align-items-center` identity row with the avatar and name group as flex siblings. When a learner has no visible badge or secondary metadata, the name line's vertical midpoint must coincide with the avatar circle's midpoint. Use block name links/text (`d-block`) to avoid inline baseline spacing. Hide empty badge rows, including their top margin; the Roster rule detects actual visible badge children, not whitespace, so adding/removing attributes updates alignment automatically. With visible badges or email/status metadata, retain those details and vertically center the entire name-and-metadata group. Do not introduce an avatar into reports that intentionally show only the learner name.

## 6. Shared modal shell

### Size map

| Modal | Current class | Desktop max-width |
| --- | --- | ---: |
| Advanced Search | `modal-lg` | 800px |
| Add Attribute | Default | 500px |
| Change Section | Default | 500px |
| Edit Learner Profile / Change Password | `modal-lg` | 800px |
| Reset Course | `modal-lg` | 800px |
| Unlink Learner | Default | 500px |
| Message Learner | `modal-lg` | 800px |
| View Section List | `modal-sm` | 300px |
| Study Planner / Metric Detail | Default current | 500px |

Bootstrap breakpoints matter: `modal-lg` reaches 800px at ≥992px. At 576–991px the default modal max-width is 500px. Below 576px the dialog uses available viewport width with 8px margins. Do not force 800px on mobile.

### Shell specifications

```html
<div class="modal fade" tabindex="-1" aria-labelledby="exampleTitle" aria-hidden="true">
  <div class="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
    <div class="modal-content shadow border-0 rounded-1">
      <div class="modal-header p-3 bg-white">
        <div class="flex-grow-1 me-3">
          <h5 class="modal-title fs-5 fw-semibold lh-sm mb-0" id="exampleTitle">Modal title</h5>
          <p class="small text-secondary lh-sm mt-1 mb-0">Learner: …</p>
        </div>
        <button type="button"
          class="btn-close shadow-none align-self-start mx-0 mb-0 mt-1 p-0 flex-shrink-0"
          data-bs-dismiss="modal" aria-label="Close"></button>
      </div>
      <div class="modal-body p-3">…</div>
      <div class="modal-footer p-3 gap-2 bg-white">…</div>
    </div>
  </div>
</div>
```

- White header/body/footer; 4px outer radius; Bootstrap shadow and backdrop.
- Title 20px/600; metadata 14px/400 with 4px top gap. Metadata is not 12px helper text.
- Cross glyph 16px. With a 24px title line, top offset 4px centers it against the title. Remove Bootstrap negative margins explicitly.
- Long content scrolls **inside body**; header/footer remain visible. Add `pb-3` after the last long-form row to prevent a clipped-looking scroll end.
- Footer: Cancel left of primary action, action group right-aligned, 8px gaps. Left-side secondary controls use `me-auto`; group right-side buttons in `d-flex ... gap-2 ms-auto m-0`.
- Retain keyboard focus indication. `shadow-none` must not result in every focus affordance disappearing; custom fields need an equivalent visible state.
- Preserve Escape dismissal and Bootstrap focus management. Do not nest modal dialogs.

## 7. Buttons and icon actions

| Type | Font | Base classes | Behavior |
| --- | --- | --- | --- |
| Primary | 16px / 400 | `btn btn-primary fs-6 rounded-1 px-3` | Main action |
| Secondary / Cancel | 16px / 400 | `btn btn-outline-primary fs-6 rounded-1 px-3` | Dismiss / secondary action |
| Destructive | 16px / 400 | `btn btn-danger fs-6 rounded-1 px-3` | Final Reset Course / Unlink Learner |
| Back / neutral | 16px / 400 | `btn btn-outline-secondary fs-6 rounded-1` | Back to editing |
| Secondary inline text | **14px / 400** | `btn btn-link text-decoration-none p-0`; scoped font-size 14px, no `fs-6` | Contextual text actions such as + Add email. Other modal buttons remain 16px / 400. |
| Icon only | Icon 14–20px by role | `btn ... p-1`, accessible label | Compact control, not a text-button size exception to be copied blindly |
| Modal cross | 16px | `btn-close p-0` | Dismiss modal |
| Cc/Bcc row cross | 14px current | `btn-close small p-0 mt-1` | Only dismisses an empty row |

Standard text button height: **38px** = 24px text line + 6px top/bottom padding + 2px borders. `px-3` supplies 16px horizontal padding. This is a baseline, not a forced pixel height: text wrapping and user font scaling must remain possible.

Existing `btn-sm fs-6` combinations retain compact padding while restoring 16px text; they are not equivalent to a standard 38px button. Keep only for intentional compact controls; modal footer buttons should use the standard combination.

States: normal, hover, focus-visible, active and disabled. Use native `disabled` for unavailable buttons. An action that has not connected to a backend must not claim success.

### Selection status chip — reusable component

**Purpose:** Display whether a related item is included through its parent selection. For example, selecting a lesson includes its Quiz and Cards. The chip reports state; it is not a button, checkbox, or independently selectable control.

| Property | Exact specification | Bootstrap classes / implementation |
| --- | --- | --- |
| Element | Non-interactive `span` | No `btn`, `role="button"`, `tabindex`, or click handler |
| Typography | **12px / 400**, line-height **18px (1.5)** | Component CSS below; avoid `.badge` default bold weight and line-height |
| Layout | Inline flex, vertically centered; no text wrapping | `d-inline-flex align-items-center text-nowrap` |
| Padding | **4px vertical / 8px horizontal** | `py-1 px-2` |
| Border | **1px solid** | `border` |
| Radius | **4px** | `rounded-1` |
| Icon | **12px**, decorative | Bootstrap Icons; `aria-hidden="true"` |
| Icon–label gap | **4px** | `gap-1` |
| Adjacent chips gap | **8px** | Parent `d-flex gap-2`; use `flex-wrap` where needed |
| Selected | Check icon; text **#0d6efd**, background **#cfe2ff**, border **#9ec5fe** | `bi-check-lg`, `text-primary bg-primary-subtle border-primary-subtle` |
| Unselected | Dash icon; text **#6c757d**, white background, border **#dee2e6** | `bi-dash`, `text-secondary bg-white border-secondary-subtle` |
| Height | **28px natural height**: 18px line + 8px padding + 2px border | Do not force a fixed height or width |
| Interaction | Default cursor; no hover, focus, pressed, or disabled styling | Do not use `aria-pressed`, `aria-checked`, or `disabled` |
| Accessible state | Include state in readable text | Append `visually-hidden` text: “selected with lesson” / “not selected” |

```css
.selection-status-chip {
  font-size: 12px;
  font-weight: 400;
  line-height: 1.5;
}
```

```html
<div class="d-flex flex-wrap gap-2">
  <!-- Selected through the parent lesson -->
  <span class="selection-status-chip d-inline-flex align-items-center text-nowrap gap-1 border rounded-1 px-2 py-1 text-primary bg-primary-subtle border-primary-subtle">
    <i class="bi bi-check-lg" aria-hidden="true"></i>
    <span>Quiz</span><span class="visually-hidden"> selected with lesson</span>
  </span>
  <!-- Not included -->
  <span class="selection-status-chip d-inline-flex align-items-center text-nowrap gap-1 border rounded-1 px-2 py-1 text-secondary bg-white border-secondary-subtle">
    <i class="bi bi-dash" aria-hidden="true"></i>
    <span>Cards</span><span class="visually-hidden"> not selected</span>
  </span>
</div>
```

Update the icon, state classes, and accessible state text together whenever the parent selection changes. Both Quiz and Cards follow their lesson state in Reset Course. Do not add separate chip interactions or an explanatory paragraph. These metrics are separate from attribute badges and from the 14px secondary text-button rule. The current Reset Course implementation uses `.reset-included-state` for this component; `.selection-status-chip` is the reusable class name for new usage.

## 8. Inputs and form states

| Input type | Fixed baseline | Classes / details |
| --- | --- | --- |
| Text/name/organization | 16px/400, minimum normal height 38px | `form-control rounded-1` |
| Email | Same; native email validation | `type="email"`, meaningful label |
| Password | Single outline with integrated eye control | `input-group border border-secondary rounded-1 flex-nowrap`; input `form-control border-0`; eye `btn btn-link text-dark border-0` |
| Select | Standard 16px/400, about 38px | `form-select rounded-1`; native arrow |
| Native date | Standard control height; display follows browser locale | `type="date" class="form-control rounded-1"`; stored ISO value |
| Readiness / duration | Numeric constraints | `type="number" min="0" max="100"` for readiness; duration has its own range |
| Input with unit | One shared group | `input-group`, `input-group-text` |
| Read-only reset URL | Selectable, prefilled, with Copy | `form-control readonly` in `input-group` |
| Multiline emails | Two visible lines current; comma/semicolon/newline parsing | `textarea rows="2" class="form-control rounded-1"` |
| Message body | Seven visible lines current | `textarea rows="7" class="form-control rounded-1"` |
| Required field | Red asterisk plus native `required` | `text-danger`, `aria-hidden="true"` on purely visual star |
| Checkbox | **13 × 13px**, **2px radius**, **1px solid #6c757d** unchecked outline | Native `form-check-input[type="checkbox"]`; shared individual checkbox standard below. Switches and radios excluded. |
| Switch | Default about 32 × 16px at 16px font | `form-check form-switch`, checkbox `role="switch"` |

Normal Bootstrap text-input padding is 6px vertical and 12px horizontal; 1px border, 4px radius. Select uses extra right padding for its arrow. Placeholder text is **#909090 at opacity 1** across all tabs and modals, including search, password, email, number inputs and textareas. This is a fixed shared rule: individual tabs, modals and components must not override the placeholder color or opacity. Use the shared application token `--app-placeholder-color`; Bootstrap has no utility class that targets `::placeholder`. Entered values retain the normal body text color. Empty native select prompts (value="") and date-format hints also use #909090; selected/entered values use #212529. These need value-state styling, since ::placeholder does not target native selects/dates. Preserve native controls and calendar icons.

```css
:root { --app-placeholder-color: #909090; }
input::placeholder,
textarea::placeholder,
.form-control::placeholder {
  color: var(--app-placeholder-color);
  opacity: 1;
}
```

- Label-to-control gap: 8px; ordinary form gutter: 16px.
- Error: `is-invalid`, `invalid-feedback`, `aria-invalid`, `aria-describedby`; show field-specific guidance.
- Password mismatch must block only password update, not Send Link.
- Date-range From must be ≤ To. Minimum readiness must be ≤ Maximum; values 0–100.
- Disabled is unavailable; readonly is readable/copyable. Do not substitute one for the other.
- Native date fields do **not** promise `28-OCT-26` while editing. That approved format belongs to Roster display cells.

### Individual checkbox — approved / implemented across the platform

Applies to every native square checkbox, including learner row and master selections, modal/form checkboxes, filters, Reset Course, Study Planner and dynamically rendered checkboxes. Radio buttons, toggle switches and non-interactive status icons are excluded. This standard styles only the checkbox itself, not its surrounding label, layout or container.

| Property | Approved specification |
| --- | --- |
| Checkbox dimensions | **13 × 13px**, independent of local font size |
| Checkbox corner radius | **2px** in all states |
| Checkbox outline | **1px solid #6c757d** (exact color) when unchecked |
| Unchecked background | White (`--bs-white`) |
| Checked / indeterminate | Existing Bootstrap primary-blue fill and border with white check/dash; retain native state behavior |
| Disabled and focus | Existing Bootstrap disabled opacity and focus behavior; retain component-specific focus indicators |

Implementation: `input.form-check-input[type="checkbox"]:not([role="switch"]):not(.form-switch input)` in `index.html` is the shared checkbox selector. The shared `--square-checkbox-size` token is 13px. Flex items use an automatic basis with no growth or shrinkage so their width cannot diverge from their height. Preserve markup and handlers; no per-component dimension or border overrides.

### Learner-header split checkbox and bulk menu — approved / implemented

Applies only to the master selection control next to **Learner name** in Roster, Course (all activity views) and Assessments. The checkbox itself inherits the individual checkbox standard above; the following specifications apply only to the split container, not to other checkboxes.

| Property | Approved specification |
| --- | --- |
| Split control | 24px total height; white background, 1px secondary-subtle outline, 4px outer radius |
| Target segments | 24 × 22px checkbox label; 20 × 22px dropdown button; thin vertical divider |
| Dropdown icon | `bi bi-chevron-down`, 12px, secondary color |
| Keyboard focus | 2px primary-blue outline, 1px offset |

Implementation: `.learner-bulk-control` scopes the split-container styles to the existing master selection control. Keep checkbox selection, indeterminate state, menu options, sorting, learner-name typography and table geometry unchanged. The left segment toggles selection independently; the right segment opens the original bulk menu. Do not use the split-menu container for individual checkboxes elsewhere. Align row and plain master checkboxes to the exact horizontal centerline of the split-control checkbox: their left inset is calculated from the common 8px outer inset, 1px border, 24px label and 13px checkbox. All sit vertically centered in their row or header tier.

### Shared search input — all tabs, reports, modals and popovers

- Use one Bootstrap `input-group app-search rounded-1` with decorative `input-group-text` / `bi bi-search`, native `input type="search" class="form-control"`, and a clear `button type="button"` labelled “Clear search”.
- Standard height **38px**, 1px **#dee2e6** border, white background, **4px radius**. Input text **16px/400/24px**; padding6px vertical/8px horizontal inside the shared border. Leading icon16px/#6c757d, left inset12px.
- Placeholder **#909090**, opacity1. Input values#212529. No per-tab placeholder overrides.
- Bootstrap focus appearance applies to the whole group: #86b7fe border and 0 0 0 .25rem rgba(13,110,253,.25) ring. Clear action has keyboard focus indication and appears only when input has text; its reserved target is32×36px.
- Width follows its container; mobile fits available width. Do not use `input-group-sm`, `form-control-sm`, local height/padding overrides, or a second trailing search icon. Navigation search-toggle buttons remain separate components.
- Visible labels in filter forms; otherwise visually hidden label or meaningful `aria-label`. Clear dispatches existing filter input/change events. Preserve original input nodes, IDs, values and filtering handlers.
- `assets/search-inputs.js` enhances existing and dynamically rendered search fields; `assets/search-inputs.css` owns the shared appearance. Dropdown and popover searches use the same typography and sizing.

## 9. Tabs, collapsed lists and menus

### Modal tabs

- `nav nav-underline flex-nowrap border-bottom mb-3 gap-2`.
- Tabs use natural widths, left-aligned; **no `nav-fill`, `flex-fill` or `w-100`**.
- Tab button: `nav-link px-3 py-2`; 16px/400 inactive secondary, 16px/600 active primary.
- Continuous light baseline; active blue 2px underline. No raised/bordered-tab or pill appearance.
- Current learner profile has **Personal Info | Change Password**. Default on every open: **Change Password**. Reset Link is a section, not a third tab.
- Use Bootstrap tab roles, selected states, `aria-controls` and keyboard behavior. Styling and footer action track `shown.bs.tab`, including keyboard and programmatic changes.

### Shared three-dot row action menu — Roster baseline

**Platform-wide rule:** `assets/shared-menus.css` owns dropdown menu styling across navigation, report filters, popovers and row actions. Static and dynamically rendered Bootstrap `.dropdown-menu` elements share16px/400/24px items,8px/16px padding,4px radius,#dee2e6 border,white background and Bootstrap `shadow-lg`. No local small-menu typography. Three-dot icons20px with minimum32×32px targets. Preserve selected marks,12px badges, disabled states and embedded form controls. Blue hover/focus; destructive actions use danger hover. Native `<select>` controls remain Bootstrap form fields, not action menus.

- Personal Info: Country, Phone and User status share one responsive row (`col-12 col-sm-6 col-lg-4`), with16px gutters; three columns at ≥992px, stacking on mobile.


- All three-dot row action menus, including Learner Activities, reuse the existing Roster menu appearance. Do not introduce a separate 14px menu style or a sideways `dropstart` panel for Activities.
- Trigger: `bi bi-three-dots-vertical fs-5` (20px), neutral color, 32×32px hit area and meaningful accessible label.
- Current Roster-compatible shell: `dropdown-menu dropdown-menu-end p-0 shadow-lg border rounded-1 overflow-hidden`; fixed Popper strategy inside scrolling tables. Items use `dropdown-item py-2 px-3`, **16px/400/24px**, 8px vertical /16px horizontal padding. Prepend a role-specific Bootstrap icon with `me-2 text-secondary`; destructive item and icon use `text-danger`. Subsequent row actions use `border-top` to match Roster. Preserve keyboard navigation and Escape dismissal.
- Use semantic buttons for actions, disabled states when unavailable, and separators only between meaningful groups.
- Tooltips explain truncated content, icons or selection scope; do not put essential instructions only in a tooltip.

## 10. Modal-specific specifications

### Advanced Search

- Large shell; title 20px/600; labels 16px/400; standard inputs/buttons 16px.
- From992px (`col-lg-6`): Search + Tag share a row; Enrollment + Last login share a row; Readiness is a full-width range group; Sort + Test mode share the final row. Below992px these groups stack so two date ranges do not compete inside a500px modal. From/To stay side by side from576px.
- Date/readiness groups: `fieldset border rounded-1 px-3 pt-1 pb-2`; legend `float-none w-auto fs-6 fw-normal px-1 mb-1`.
- Sub-labels From/To and Minimum/Maximum: 14px secondary. Nested row `g-2`.
- Footer: Show first select left; Cancel/Search grouped right, gap 8px.
- Draft changes apply only on Search. Cancel, close and Escape restore prior filters and sort direction.
- Search and Tag in the modal synchronize to toolbar fields on commit. Validate date and numeric ranges before committing.
- Current footer Show first label is 14px secondary; the count select is 16px.

### Add Attribute

- Default 500px shell; learner metadata 14px below title.
- Attribute label 16px/400; standard select; placeholder Select an option.
- Cancel outline / Save primary; right aligned. Display saved attributes as 12px Roster badges.

### Change Section

- Default shell; 20px/600 title, 14px learner metadata.
- Label: **Move learner to section**, 16px/400.
- Standard select; Cancel / Update Section right-aligned; button text 16px.

### Edit Learner Profile — Personal Info

- Large shell. Profile summary uses 48px circular initials avatar, name 16px/600, email 14px secondary.
- Basic information, Preferences, Address, Contact and status: section headings **14px/600 muted**, 8px heading gap, 24px between groups.
- Grid: `row g-3`; fields `col-12 col-sm-6 col-lg-4`; Street `col-12`. One column below576px, two at576–991px, three from992px. The breakpoint follows the actual large-modal expansion, avoiding three squeezed fields inside Bootstrap’s500px tablet shell.
- Names and email required. Native labels remain 16px/400. No oversized or reduced-font form controls.
- Name/email in summary represent current context. Do not fabricate section membership or real account data.
- Last section `mb-0`, form `pb-3`.

### Edit Learner Profile — Change Password

- Shared fields across all three profile tabs: 1px #dee2e6 border,4px radius,white background. Focus #86b7fe with Bootstrap blue .25rem ring. Joined password/copy fields put border and focus on the outer group only; inner input has no duplicate border/ring. Invalid state #dc3545 with red focus ring; readonly reset link stays copyable with the same styling.


- Reset-link copy field is one joined input group: shared1px #dee2e6 outer border,4px radius, white readonly input and copy button, matching internal divider. Group-level Bootstrap focus ring; no independent input shadow or dark outline-secondary button border. Copy button retains its own keyboard focus indication.


- Password conditions: at least6 characters, uppercase, lowercase, digit and special character (non-alphanumeric, non-whitespace). All five are required. Live checklist13px/400/19.5px; neutral before typing, green check for met and red cross for unmet rules. New/confirm fields are equal-width side-by-side columns at ≥992px (16px gutter), stacked full-width below992px to follow Bootstrap’s modal-lg expansion. Strength label/status icon sits inside the new-password input group before the eye toggle. Thin2px strength bar remains visible in empty state; conditions appear only after typing in a compact two-column checklist (one column on mobile). No separate “Strength” heading. Strength classification: fewer than3 met Weak,3–4 Medium,5 Strong; this is a UI requirements indicator, not a security estimator.
- Confirm-field live matching message13px/400; mismatch sets native custom validity and aria-invalid. Update Password validates requirements and matching; Reset Password Link remains independent. On reopen clear passwords and validation state. Labels/inputs16px/400 unchanged. Preview policy must match backend policy when integrated.


### Edit Learner Profile — Reset Password Link

- Reset URL and Copy icon share the existing joined input group. Keep the registered learner email explanation below at14px/400 secondary.
- Footer reuses the primary action as **Send Reset Link** (solid Bootstrap primary,16px/400) immediately to the right of Cancel. Personal Info retains Save Changes; Change Password retains Update Password. No additional modal or duplicate send trigger.
- Send Reset Link bypasses password-field validation. The destination is the selected learner's registered email from the roster, not an unsaved Personal Info draft. Disable the primary action if that email is unavailable; show the reason in the existing recipient line. Copy remains available.
- On activation, display feedback inline in the existing status region. This local preview does not send email and explicitly says so; only a connected account service can report actual delivery/request success.
- Reset URL precedence: learner `data-reset-link`, configured `window.passwordResetUrl`, then the reference demo reset-page URL. The fallback is **not** a generated learner-token link.


### Reset Course

- Next opens a review state in the same modal: title **Request Course Reset**20px/600 with existing learner metadata14px/400. Left-aligned warning uses16px/500/24px consequence copy and13px/400/19.5px processing metadata;4px gap between lines,16px alert padding,8px icon/text gap,4px radius. Processing metadata (2 business days, per reference); no extra warning heading. Learner identity stays in modal header, not repeated in body. Review body omits the Reset scope heading and selected-items list; selection state is preserved for Go Back. Omit generic scope-applicability notes. Footer: Send email checkbox at left; Go Back outline-secondary and Send Request primary at right,16px/400,8px gap. Request submission is preview-only, not an immediate reset. Back preserves selections and notification state.


- Large shell; editable email textarea with 12px separator instructions.
- Reset All is default. Customize switch exposes selective reset options; default customization has no preselected items.
- Categories: Pre Assessment; Lessons, Quizzes & Flashcards; Labs; Post Assessment; Others; Assignments.
- Single-item assessments have one checkbox, no repeated child label or expand arrow.
- Collapsed header: 16px/500, light background, `px-3 py-2`; separate checkbox and chevron.
- Expanded content: `p-3`; options 14px/400. Category cards 4px radius, 8px gap.
- Show selection count only after a selection; zero counters hidden. Expand arrow follows actual expanded state.
- No Select all / Clear selection links (removed by approval).
- Expanded lessons: a compact checkbox list, 14px/400, with one checkbox per lesson. No Reading column or separate Quiz/Flashcards controls. Each row shows non-interactive Quiz and Cards indicators (12px/400): a muted dash when unselected, blue checked indicators when the lesson is selected. Do not require an explanatory paragraph to communicate inclusion.
- A lesson is one bundled selection: its quiz and flashcards are included automatically and cannot be selected independently. Counts and review list count lessons, not separate activities. Category checkbox supports checked / unchecked / indeterminate states.
- Others: PrepEngine and Bookmarks & annotations.
- Assignments: learner email in 14px metadata; only test-name checkboxes. No attempt-history, rubric or response sub-options.
- Current fallback assignment names: Test 1, Test 02, CSS Manual Selection. Sample badges removed by request; records are still **dummy data** unless integration supplies `window.resetAssignmentRecords`.
- Email changes refresh learner-scoped assignments; preserve selections using email + option identity. New modal opens clear prior selections.
- Next disabled for invalid/empty emails, or customization with no leaves selected.
- Review groups selected leaves by category. Shared selections apply to all recipients; assignments only to their owner. Back preserves selections.
- Footer: email notification left, Cancel/Next right; review exposes Back and destructive Reset Course.

### Unlink Learner

- Default shell; title and learner metadata follow shared rules.
- Body explanation 16px/400: consequence is losing progress tracking in the section.
- Cancel outline; Unlink Learner danger. Never label destructive confirmation merely OK.

### Message Learner

- Large shell, common title/metadata, seven-row body textarea.
- To/Cc/Bcc share **one** 1px bordered, 4px-radius container. Rows `p-2`; Cc/Bcc separated with `border-top`, hidden by default.
- Labels To/Cc/Bcc have equal **32px width**, 16px/400.
- Recipient entry placeholder: Add recipients… for all rows. Entry is borderless, flexible width, wraps naturally with chips.
- Chip: 14px/400, light background, 1px border, 4px radius, `px-2 py-1`, `gap-2`; removal icon must stay subordinate to modal cross.
- Cc/Bcc toggles: 16px text, right side of To, no underline. Expanded toggles remain visible, active color primary.
- Empty optional rows can close via toggle or 14px cross. With recipients/pending text, cross is disabled to prevent silent data loss.
- Bcc accessible explanation: Recipients are hidden from other recipients.
- Subject and message: standard bordered `form-control rounded-1`; visible placeholders, visually hidden labels, 16px vertical separation.
- Footer Cancel / Send, 16px text. Validate recipients and nonempty body; do not report message delivery without backend integration.

### Secondary Roster dialogs

View Section List, Study Planner, Metric Detail and login-history popups can be reached from Roster context. These dialogs now use 20px/600 titles, 16px white shell padding and standard footer buttons. View Section List has no footer; its list-item padding is unchanged. Browser visual certification remains outstanding. Activity/report modals shared by other tabs remain outside the primary scope of this document.

## 11. Responsive and accessibility rules

- Never shrink approved fonts to make a layout fit. Change columns, wrap controls or scroll an actual table.
- Under 576px: stack grouped action controls when needed; modal dialog uses Bootstrap margins. Keep footer actions together whenever space permits.
- Profile uses three columns from 768px. KPI uses four from 1200px; implemented truncation handles long titles and descriptions.
- Modal-lg width is conditional at 992px; validate intermediate widths, not only desktop/mobile extremes.
- Inputs and buttons require persistent accessible labels. Icon-only buttons require `aria-label`.
- Use `aria-expanded`, `aria-controls`, `aria-selected`, `aria-pressed`, native disabled and indeterminate states correctly.
- Color is supplementary: use text, labels, icon and checkbox state as well.
- Keyboard focus must remain visible; Tab order follows visual/document order. Test Shift+Tab, Enter, Space, Escape and tab arrows.
- Respect user text scaling; avoid clipping fixed-height content. The 74px KPI decision is an explicit constraint requiring truncation/responsive handling.

## 12. Implementation status and remaining dependencies

The approved UI fixes below have been applied. Remaining product/data dependencies are explicitly separate; browser visual verification is still incomplete.

| Item | Current source | Required next step |
| --- | --- | --- |
| KPI overflow | Implemented | Min-width-safe flex layout, truncation, full-text titles |
| No activity copy vs count | Implemented and tested | Renamed card; count/filter share ≥3-day inactivity predicate; exactly 3 days included; date-based groups unchanged |
| Roster avatar shape | Implemented | 36px circles, initials13px/500, no content-driven padding |
| Inline row-number size | Implemented | Removed stale inline16px; scoped14px retained |
| Global table typography | Scoped component roles | Primary16px/400; learner name16px/500; score weight500; secondary text, badges and row numbers retain their own tokens |
| Attribute badge metrics | Implemented | Font12px/400, line-height1, padding3px6px |
| Avatar initials weight | Implemented | High-specificity identity role guarantees500 |
| Header/icon containment | Implemented in source | Roster learner-name icon contained in flex label with8px gap; centered labels reserve balanced slots; browser verification pending |
| Profile modal tabs | Implemented and unit-tested | shown.bs.tab updates footer action and active colors |
| Footer button sizing | Implemented in scoped Roster modals | Removed small sizing/custom padding; standard16px text, px-3, rounded-1 |
| Secondary Roster modals | Implemented | p-3 white shell; standard Close actions |
| Reset matrix sizing | Implemented | Scoped component typography; inherited report rule removed for this table |
| Sample/prototype actions | **Backend dependency remains** | Real send/reset/unlink/password services are not present in this repository |
| Reset URL fallback | **Configuration dependency remains** | Generic demo URL retained; no live token/link invented |
| Toolbar styling | Implemented | 38px controls, 16px text |
| Browser verification | **Partial: Roster desktop observed** | Current local Roster screenshot and accessibility tree checked. Modal click/open actions fail with noWindowsAvailable; alternate Chrome access timed out. Computed-font measurements and responsive/modal visual checks remain unverified |

## 13. Reusable implementation tokens

Existing exact-size roles:

```css
/* Names reflect current implementation; consolidate carefully, not globally. */
.gb-kpi-card { height: 74px; box-sizing: border-box; }
.gb-kpi-description { font-size: 13px; font-weight: 400; }
.gb-kpi-value { font-size: 29.4px; font-weight: 600; line-height: 1; }
.ui-helper-text { font-size: 12px; }
```

Scope these to the intended panels/components. Existing high-specificity overrides may still be necessary until global table rules are removed. Do not paste the snippets globally without reviewing the cascade.

**Implemented fixed Roster avatar token:**

```css
.roster-avatar {
  width: 36px;
  height: 36px;
  flex: 0 0 36px;
  font-size: 13px;
  font-weight: 500;
  line-height: 1;
}
```

Combine with `rounded-circle d-inline-flex align-items-center justify-content-center bg-light text-secondary border`; content-driven `p-2` has been removed.

## 14. Acceptance checklist

- [ ] Inter loaded; no accidental system-font fallback in fields, buttons or menus.
- [ ] Roster name 16/500, row number14, date16/400, secondary13/400, attribute badge12, Never logged in12.
- [ ] Table title16/600; Roster sub-header13/400; Course sub-header14/400.
- [ ] Shared primary table text16/400; circular dial values500; learner names16/500.
- [ ] Sort direction correct on every click; active blue filled triangle remains visible; inactive gray triangles appear on header hover or keyboard focus without shifting text.
- [ ] Learner-name sort indicator remains inside its column with8px gap.
- [ ] Course learner column360px in all four views; Practice/Play single-row header48px; Lessons/Labs46px per row.
- [ ] Play Time and all progress circles are display-only; sortable headers remain functional.
- [ ] KPI heading16/500, description13/400, value29.4/600; 74px height without overflow.
- [ ] KPI counts and filtered rows use exactly the same documented definitions.
- [ ] Avatar dimensions are equal; initials do not inherit attribute-badge sizing.
- [ ] In each report, single-line learner names and avatar centers share the same vertical axis; no empty badge-row margin. Existing badges and secondary metadata remain visible.
- [ ] Each native square checkbox, including dynamically rendered modal/filter inputs, inherits the 13 × 13px, 2px-radius, 1px #6c757d unchecked style; radio buttons and switches are excluded.
- [ ] Modal title20/600; header metadata14/400; section heading14/600; label/input/button16.
- [ ] Headers, bodies and footers have16px padding; footer actions gap8px.
- [ ] Profile tabs are natural-width underline tabs with a continuous baseline.
- [ ] Password visibility, reset-link copy, recipient chips, optional rows and validation work by keyboard.
- [ ] Reset category/lesson partial states and learner-specific assignments are preserved through review/back.
- [ ] All text fits at 375px, 768px, 1024px and desktop widths, with browser font scaling checked.
- [ ] Browser computed styles and screenshots verified before declaring visual parity.

## 15. Source references

- `index.html`: font imports, Bootstrap imports, first stylesheet, scoped Roster typography and reset-matrix rules.
- `#mainNavTabs`, `#searchFilterBar`, `#advancedSearchModal`.
- `#rosterPanel`, `#rosterTable`, `.gb-kpi-card`, `.gb-kpi-description`, `.gb-kpi-value`.
- `#addAttributeModal`, `#changeSectionModal`, `#changePasswordModal`.
- `#accountInfoForm`, `#accountSettingsTabs`, `#accountPasswordForm`.
- `#resetCourseModal`, `renderResetCourseGroups`, `syncResetCourseSelection`, `reviewResetCourse`.
- `#unlinkLearnerModal`, `#messageLearnersModal`, `renderMessageRecipients`.
- `getRosterLearnerStatus`, `updatePresetCounts`, `applyAdvanceFilters` for KPI/filter consistency.
- `#coursePanel`, `#courseTable`, `#activityFilterGroup`, `syncCourseTablePresentation`.
- `renderCourseTable`, `renderLabsMatrixTable`, `renderPracticeMatrixTable`, `renderPlayMatrixTable`.
- `sortCourseActivity`, `sortCourseStudents`, `sortPracticeStudents`, `sortPlayStudents`, `syncCourseTablePresentation`.
- `.course-modal`, `.course-report-table`, `.course-sort-label`, `.course-sort-indicator`, `.header-sort-indicator`, `.table-sort-icon`, `.score-dial-value`.

This guide documents approved decisions and source behavior. It is not evidence that all pending standards have already been implemented or browser-verified.

## 16. Course tab — approved specifications

These Course specifications reuse shared Roster typography. The approved Course activity sub-header exception remains14px/400; Roster sub-headers remain13px/400.

| Component | Size / weight | Implementation |
| --- | --- | --- |
| Main navigation |16px; inactive400, active600 | Existing main navigation retained |
| Course sub-tabs | **16px; inactive400, active600** | `#activityFilterGroup .activity-pill`;6px vertical/16px horizontal padding; nowrap horizontal overflow |
| Lesson/group heading | **16px/600** | `fw-semibold`; bounded title block centered across the full lesson group using `margin-inline:auto` and `text-align:center`; ellipsis and native full-title tooltip retained. Width baseline follows the activity-column rules below |
| Activity sub-header | **14px/400** | Sentence case: Reading, Cards, Quiz, Checks, Labs; no uppercase transform or letter-spacing |
| Learner name | **16px/500** | Same identity typography as Roster; scoped rule overrides report-wide sizing |
| Row number | **14px/400** | `.row-number` |
| Avatar | **36×36px**, circle; initials **13px/500**, line-height1 | Same dimensions as Roster; fixed flex basis; no content-driven padding |
| Class average label | **16px/600** | `class-average-label`;60px left track; score columns centered |
| Primary cell data |16px/400 | Course-scoped cell role |
| Table grid |100px minimum activity columns,360px frozen identity column | Existing horizontal-scroll table; sticky learner column retained |
| Sub-tabs to table |16px | Existing `mb-3` |

### Course modals and expanded states

- Activity Report shell covers Reading, Flashcards, Quiz, Checks and Labs reports. Competency Learners, Question Review, Learners Breakdown and Manual Lab Grading reuse the shared modal roles.
- Title20px/600/24px; header metadata14px/400; section heading14px/600; labels/inputs/text buttons16px/400; helpers12px. Shared Bootstrap classes and scoped `.course-modal` rules apply.
- Header/body/footer padding16px; white surfaces;4px shell radius; footer action gap8px, right alignment. Footer metadata stays left and moves to its own row below576px.
- Close actions use `btn-outline-primary`, standard6px vertical/16px horizontal padding. Header close icon16px; compact auxiliary close icons14px where applicable.
- All Course modal shells remain `modal-lg modal-dialog-centered modal-dialog-scrollable`; long content scrolls within the body.
- Quiz attempts table: headers16px/600; primary row details **16px/400**; secondary time **13px/400**; mode badges **12px/400**.600px minimum width inside horizontal-scroll wrapper.
- Re-test date/duration/action fields stack below576px, use two columns at576–991px and four from992px; standard input/button text16px. Helper copy12px. Attempt menu options use the shared neutral16px leading icons with8px text gap: Result (bar chart), Proctoring Result (shield check; enabled; gives a preview-unavailable message if attempt-level proctoring data is not connected), Review (eye) and Delete Test (trash); standalone Review buttons remain removed.
- Flashcard KPI cards use 16px gutters; independent filter buttons use 8px gaps, parenthesized report totals, and an eye-slash icon for Unattempted. Flashcard summary values use29.4px/600; report section headings14px/600; legacy bold700 emphasis normalized to600 within Course report templates.
- Report tables use `.course-report-table` to avoid the broad report descendant typography reset. Intentional report-specific score summaries retain their hierarchy.
- Practice does not reintroduce a report modal. Existing data, scoring and preview-only service actions are unchanged.

### Difference from the original Roster guide

Course sub-tabs now match the general16px tab baseline (inactive400/active600). Course activity sub-headers retain the explicitly approved14px/400 exception to Roster’s13px secondary headers. Names, row numbers, avatars, badge typography, class-average typography and shared modal tokens reuse the approved system.


### Course table geometry and width purposes

| Purpose | Current rule |
| --- | --- |
| Single-row header: Practice/Play |48px baseline;8px vertical padding;16px/600; centered vertically |
| Two-row header: Lessons/Labs |46px per row |
| Roster header |71px retained |
| Frozen learner column |360px fixed across all four Course views; native full-name tooltip |
| Activity-column baseline |100px minimum; lower bound, not a forced final width |
| Content-based sizing |Widest sortable label, balanced icon slots and32px cell padding can increase the baseline; overflow scrolls horizontally |
| Width implementation |Fixed-layout table, explicit360px learner col, flexible activity cols; action col48px. Matching-specificity overrides prevent legacy100px header widths from expanding the learner col |

### Shared table sort indicator

| Purpose | Specification |
| --- | --- |
| Shape and size |Filled `bi-caret-down-fill` / `bi-caret-up-fill`, 12px icon slot |
| Active sort |Always visible; primary blue `#0d6efd`; up=ascending, down=descending; reflects actual sort state |
| Unsorted header |Neutral gray `#adb5bd`, downward triangle on header hover or keyboard focus; reserved space prevents layout shifts. Always visible on devices without hover. |
| Text/icon gap |8px across sortable column labels |
| Centered Course label |Equal20px side slots:8px gap +12px icon; right icon absolutely positioned; text itself centered over the metric |
| Course learner label |Only right20px slot reserved; label remains left-aligned |
| Roster learner-name label |Contained flex label:8px gap,12px non-shrinking icon, static positioning. Text truncates when needed; icon cannot overflow into the next column |
| Other Roster headings |Filled triangle 8px after title with anchored positioning; Readiness title/sub-text/dial share column center |
| Menu controls |Bulk-action, filter and dropdown-menu triggers keep their existing disclosure icons. Assessment test headers use the same disclosure chevron and Rank / Test Analysis dropdown as Quiz and Practice. |

Apply `.table-sort-icon` to sortable column controls only. Roster: Learner name, Readiness, Enrolled On, Start, Target, Estimated, Last Login. Assessments: Learner name only; assessment score headers use action menus. Gradebook: Learner name only. Total, lesson groups, Cards/Quiz, Post and Test Prep A/B/C are non-interactive labels without sort icons or triggers. Analytics: Test Analysis (Section Wise) sortable headings, Class Performance sortable headings and distribution ranges, Class Ranking Performance & Score, Attendance Weekly Rate, and Video Videos Watched plus Overall Rate/Completion Rate. No sort icons in Certification, Proctoring, or non-sortable columns. See the Course interaction matrix for Course sub-tabs.

### Course interaction matrix

| View | Sortable headers | Metric-cell click |
| --- | --- | --- |
| Interactive Lessons |Learner name and Overall group heading retain direct sorting. Read, Cards, Quiz, Checks and Labs (including Overall activity columns) open chevron action menus with Rank; Quiz and Labs also have Test Analysis. |Existing report modals |
| Labs |Learner name only; Score/group/lab-item headers have no sort indicators or sort triggers |Existing lab reports/grading |
| Practice |Learner name retains direct sorting. All standard and custom test headers open the shared Quiz-style menu with Rank and Test Analysis. |No report modal reintroduced |
| Play |Name, Mastered, In Play, Pending, Time and lesson sorting |Display-only: no modal from Time or progress circles; informational tooltips retained |

Interactive Lessons activity menu triggers use a heavier14px neutral `bi-chevron-down` (.65px text stroke) with balanced22px icon slots and centered14px/400 label. Chevrons appear on header hover, keyboard focus and while expanded; reveal by default on touch devices. No filled sort icon or header-click sorting. Reuse the existing Bootstrap `dropdown-menu dropdown-menu-end p-0 shadow-lg border rounded-1 overflow-hidden` and shared 16px/400 menu items; fixed Popper positioning avoids clipping inside the report. Rank orders by the selected lesson/activity or Overall score descending every time, with missing values last and the class average pinned. Quiz and Labs Test Analysis open Analytics using the actual Course lesson and activity context, with the available Course roster's attempt counts and displayed average scores; Overall shows all Course lessons for that activity. Show a clear data-unavailable message for missing question- or item-level records instead of substituting the separate Analytics sample. Practice test headers share the same chevron and dropdown markup while retaining the single-row 16px/600 title typography. Rank is descending per selected test; Test Analysis uses the selected Practice test’s existing roster attempts and class average, with a clear notice that question-level data is unavailable. Normal Analytics navigation retains its existing report.

Direct sorting toggles between directions; the first selection is alphabetical ascending for names/text and descending for numeric metrics and dates. Assessment score menus offer descending Rank and Test Analysis for the selected assessment. Missing/unattempted values stay last in either direction; a real zero is a valid score. Only the active column uses the blue indicator and its matching `aria-sort`. Roster uses the displayed score/date values; Test Analysis uses a distinct key per lesson and sorts displayed competency percentages. Each Course sub-tab, Assessments, and Gradebook retains its own sort state without mutating the source learner array. Preserve learner IDs for drilldowns and LMS sync, selected learners, and pinned class-average rows.

### Circular score/progress values

See the shared typography table in section1 for circular score weight500. This applies to static and generated values, including class averages and modal dials; it does not change KPI typography.

## 17. Study Planner — guided layout and approved button exception

- Readiness displays a prominent score with percent (e.g. **50%**) and a smaller **out of 100%** target. Summary columns: three equal-width columns distribute metric groups edge-to-edge: first group anchored left, middle centred, last anchored right. Labels/icons and values align left in the first group, centre in the middle group and right in the last group, with no divider borders; retain centred alignment when stacked on mobile. Long pace values wrap within their column.
- Lab groups retain a complete1px neutral outer outline including the bottom. Instructor notice uses Bootstrap warning-emphasis text16px/400,not secondary-grey text. Graded assessment columns:#64px,Availability32%,Result14%,Action128px,Name uses the remainder. This prevents Name absorbing all spare width while dates/results wrap unnecessarily. No nested vertical scroll; natural-height tables, horizontal overflow only at narrow widths.
- Dashed connector is drawn between section nodes and ends at the final avatar centre: Certification Test in the modal,Graded Assessments in the seven-section Learner view.

- Planner sections are freely accessible, not a sequential wizard. All section icons, labels and card borders use the same neutral styling; do not automatically highlight Step1 as current/active. The vertical dashed connector uses decorative downward chevrons (10×10px,2px stroke,#cbd5e1) centred on the line between section nodes. They are non-interactive and do not indicate required sequential completion.

- Table framing: Lessons, Practice Tests and Graded Assessments use one1px #dee2e6 outer frame with4px radius; Labs reuse their existing lesson-group border (no double frame). Light-grey headers and horizontal row separators; no vertical cell borders. Lab groups expand to natural height, with no nested vertical scrollbar; narrow screens may scroll horizontally to retain readable columns. Practice Tests use a native table with columns #, Name, Questions and Action. Question count is primary table data16px/400 and centered; password-protection metadata remains beneath Name at13px/400 in red. Action is centered above a72px Start button. Question and Action columns are128px; Name uses remaining space. Print omits the non-functional Action column; both tests and all metadata are retained.

- Overview shows **Readiness once**, as the prominent full-width8px progress bar with selected learner score/100%. Remove duplicate readiness metric and “completed” label. Below: three equal columns **Estimated completion | Time at current pace | Last updated**. Labels13px/400; values16px/500; main score20px/600. Last updated is the record-update date, never page-open time; current fixed demo date15-DEC-26. Missing timestamps display “Not available”.

- Course progress percentage and bar use the same selected-learner readiness score as the Readiness value (e.g.80% and80/100%). Do not display a separate dummy completion percentage. Toolbar: step filter left, Pending checkbox immediately left of compact right-aligned search (280px maximum,38px high); do not stretch search to fill remaining width.

- **Study Planner row numbering — approved / implemented:** Lessons, Labs, Practice Tests and Graded Assessments use plain left-aligned numbers (no circles or borders), **14px/400**, 21px line-height, **#212529** (same primary foreground as the lesson, lab and assessment names), tabular numerals and vertical centering in each row. Reserve a consistent **64px number column** (including spacing/padding; the next name starts 64px after the number's left edge). Use the shared `--sp-number-column-width` token in `assets/study-planner.css`; flex rows reserve the width including their existing inter-item gap, and data tables use fixed first-column sizing. Number cells retain the 8px left inset, use 0px right padding and visible overflow so the longest hierarchical IDs remain legible without clipping or overlapping the next name; the next cell retains its normal 8px inset. Keep all original numbers and full hierarchical lab IDs (e.g. 3.17.1). Apply in the Roster Study Planner modal, Learner → Study Planner and printable PDF. Timeline step circles, row content, controls, data and interactions remain unchanged.

- All Study Planner column headers (Lessons, Labs, Practice Tests and Graded Assessments) share **16px/600**, 24px line-height, vertically centered alignment, light background `#f8f9fa`, text `#212529`, 8px padding and 48px minimum height (allow growth for wrapped labels). Lessons header and body use matching 8px horizontal insets and a shared five-column equal-width activity grid (432px desktop group, 8px gaps, 80px per control) with the full Knowledge Check header centered and allowed to wrap; narrow screens scroll the lesson list horizontally rather than compressing or clipping controls. The PDF uses the same five equal-width columns. Lessons, Labs, Practice Tests and Graded Assessments use **#** as the first-column heading; the Lessons label begins after the same 64px number column as the lesson names. The # heading shares the same 16px/600 typography and vertical center as its adjacent label. Preserve column-specific horizontal alignment (number/name left, result/bookmark center, time spent right). Body row numbers remain 14px/400; this applies to both planner views and printable PDF.

- Step 1 uses one bordered,4px-radius question/value form with three horizontal rows (minimum60px,12px insets, neutral row dividers). Questions use16px/600,24px line-height; answers share a144px right-aligned column and36px minimum control height. Start and expected-finish dates remain **read-only** text fields (no date-picker icon), displayed as DD-MMM-YY at16px/400, centered on a light neutral background. The reference estimate guidance sits beneath the expected-finish question at13px/400. Exam registration uses a keyboard-accessible Bootstrap Yes/No segmented radio group (14px/400), with solid blue selected state. Stack controls below the questions below576px. The Step 1 intro follows the shared step text standard below. Both views share the layout; PDF shows the selected registration value as text.

- Step 4 title: **Complete each lab item** (16px/600). Below the section header, display the exact metadata “Re-take the labs until you get all items correct.” at13px/400 italic secondary grey, left-aligned, with a right-aligned80px Labs button (14px/400, neutral outline matching lesson activity buttons, 32px minimum height) on the same row. The button uses the existing preview launch interaction; hide the button in PDF while retaining the instruction. No lesson search/filter inside this section; all labs remain grouped by lesson. Lab-group lesson headings **16px/600/24px**; lab table headers **16px/600/24px**. These rules apply to both modal and Learner tab.

- Roster Study Planner modal preserves all 9 steps. Learner → Study Planner shows steps 1–7 only (through Graded Assessments); its jump menu and PDF also use 7 steps. Both retain all 21 lessons, 148 labs, 2 practice tests and 3 graded assessments. Learner view omits the redundant top Study Planner title / learner metadata block; No bottom action section or Save as PDF button is shown in the Learner view.
- **Study Planner buttons:14px/400**, including lesson actions, Start, toolbar actions and footer buttons. Scoped to `#studyPlannerModal` and `.study-planner-surface` (Learner tab); **other modal buttons remain16px/400**.
- **Activity-name text actions:** lesson, lab, practice-test and graded-assessment names share the native text-action button class `sp-activity-name`: primary #212529,16px/400/24px, no underline in any interaction state, no border/fill/padding, left-aligned, wrap long names, pointer cursor. Hover and keyboard focus change the name to #0d6efd without underlining; focus-visible has a2px blue outline with2px offset. Numbers remain plain non-clickable primary #212529 and never inherit link state. Metadata and table headings are unchanged. Lesson names trigger Read; lab, practice and graded assessment names use their existing launch preview actions. Keep all activity buttons, Start buttons and assessment menus. PDF renders the same names as plain, non-interactive text. Header close icon retains the shared16px icon role.
- Repeated lesson actions use compact single-line controls:4px vertical/8px horizontal padding,22px line-height,32px minimum height. No activity/data removed.
- Modal title20px/600; learner metadata14px/400; all nine step headings **16px/600/24px**; guidance bullet points **14px/400/21px**; primary content16px/400; secondary metadata13px/400; badges12px/400; standard fields16px/400.
- Shared step text arrangement: 16px card content padding; introductory metadata13px/400 italic #6c757d; when instructions follow, use a subtle1px #dee2e6 divider with8px padding above and8px gap below it. Bullets use14px/400/21px primary #212529,20px list indent and4px between items. Leave16px after the list before tables/actions; omit trailing list margin if the instructions end the step. Step 4 keeps its italic metadata and right-aligned Labs button on the same row (no extra divider;16px before labs); Step 8 begins directly with its list, with no placeholder metadata. Step 3 is **Lessons, Flashcards and Quizzes**, including jump menu and PDF. Preserve all original instructions, controls and records.
- Step-heading and guidance typography is an approved Study Planner-specific exception, shared by the modal, Learner → Study Planner and PDF output. Other modal section headings keep their existing rules. Form labels and inputs remain **16px/400/24px**, except Step 1 question labels at16px/600; step-number labels12px/400 and supporting descriptions13px/400 remain unchanged.
- Guided layout: connected left timeline, white bordered4px-radius cards,16px card padding/gaps; all steps and lab groups initially expanded.
- Summary shows course, completion, readiness/target, estimated completion and pace **once**. No “Reference snapshot” label or duplicate narrative alert.
- Compact toolbar: Search planner, step selector, Pending only and View options share one desktop row. Accessible labels remain; Expand all, Collapse all and Clear filters are available in View options. On mobile controls wrap with search on its own row.
- Search and lab-lesson filtering do not remove source records. Save as PDF prints all steps/rows regardless of screen filtering/collapse state.
- Goal edits/bookmarks are session-local; launch actions remain previews until a service is connected.

## 18. Decision history — retained, not current duplicate specifications

- **Chevrons removed:** earlier requests removed permanent chevrons from Labs, then Practice/Play. Retained as history.
- **Hover chevrons:** later approval restored thin hover/focus sort chevrons; superseded by the filled-triangle style in section16. Labs excludes all non-learner sorting.
- **Original100px width:** retained as the activity-column baseline.
- **Content-based width:** refines that baseline to accommodate labels/icons/padding; these rules serve different purposes and apply together.

## 19. Browser verification record

- Desktop Course/Interactive Lessons screenshot was obtained from the local prototype on14-Dec-2026. It showed the frozen learner column, lesson groups, score circles and identity rows.
- Verification could not complete: accessibility click did not switch to Practice; direct coordinate interaction returned `noWindowsAvailable`. Browser connector inventory was empty.
- Screenshot observation is not a computed-style measurement. Modal, responsive viewport and sort-direction visual checks remain blocked by that automation connection. No visual sign-off is claimed.
- Source validation: inline JavaScript syntax passed; all five lesson activity sorts, reverse direction, Overall sorting and missing-last behavior passed. Eight ascending/descending indicator-state checks passed across Course sort types. These checks do not establish browser layout parity.

## Assessments and Gradebook — approved shared report specifications

- Implementation scope: `assets/assessment-gradebook.css` plus both report renderers and the three dedicated Gradebook modals. Shared search/menu rules continue to apply.
- Primary table data16px/400; learner names16px/500; row numbers14px/400; secondary text13px/400; text badges12px/400. Identity avatars36×36px,initials13px/500. Icon-only LMS status markers retain14px dimensions and role-specific icons.
- Sticky learner column360px, with 60px for checkbox/number and 300px for avatar/name (including padding). Truncate names with full-title tooltips; preserve horizontal scrolling for metric columns. Assessment header48px; Gradebook grouped header rows retain46px each. Lesson/assessment headings16px/600,centred,controlled240px title width and full-title tooltip. Gradebook subheaders Cards/Quiz14px/400,sentence case,normal letter-spacing.
- Class-average row: blue tint,1px separators,label16px/600,centred metric values. Gradebook total-points primary value16px/400; points annotation13px/400. Shared score dial renderer and500-weight values retained.
- Assessments learner-name sort affordance: semantic keyboard button, filled triangle, 8px title gap, reserved 12px icon space. Neutral gray downward triangle appears on hover/focus (always visible on non-hover devices); active triangle is primary blue and reflects direction, with `aria-sort` reporting ascending/descending. Bulk-action disclosure retains its existing chevron; assessment test headers use the shared Rank / Test Analysis menu with a 14px hover chevron and 16px/600 title. Rank sorts highest first with missing results last. Test Analysis uses that assessment’s actual roster scores and attempted count, and returns to Assessments.
- Grade Breakdown & Overrides, Define Gradebook Schema and LMS Grade Synchronization use `.ag-modal`: white header/body/footer,16px padding,4px shell radius,title20px/600,header metadata14px/400,section labels14px/600,field labels/inputs/actions16px/400,metadata13px/400,badges12px/400. Inputs have visible labels or accessible names; footer actions wrap on mobile with8px gaps.
- Course identity uses ICTv3 CyberSecurity Essentials,not CS-101/Section A. Existing1600-point allocation,score calculations,thresholds,override and sync logic remain unchanged. LMS content is prototype data; visual alignment does not establish a backend connection.


### Assessments / Gradebook geometry correction

- Both reports use explicit colgroups and fixed table layout: learner identity360px; Assessment metric columns192px minimum each to accommodate the full title and balanced chevron slots, plus a dedicated48px row-actions column; Gradebook Total120px and activity columns100px minimum each. Horizontal scrolling preserves these widths on narrow screens. Content cannot expand the identity column.
- Body and class-average rows share60px minimum height and8px vertical padding; retain natural growth for enlarged text. Identity track insets: 8px selection, 16px profile right. Assessments single header48px; Gradebook grouped rows46px each.
- Headers and scores share the column centre. Truncated titles fill available width with full-title tooltip. Sticky identity cells have one1px neutral boundary,no extra shadow. Gradebook LMS status markers sit in a symmetric7px score wrapper so overlays do not shift the score centre.

### Assessment scheduling

- Each learner row has the shared 48px three-dot actions column with **Schedule Assessment**. The class average and header retain blank action cells.
- Open **Assign Assessment to [learner name]** using the shared centred large modal, white header/body/footer, 20px title, 16px controls and 8px gaps. Assessment select is full-width above start date, end date and time allowed (minutes); the three fields stack on small screens. Cancel closes without saving; Assign validates required fields, inclusive date range and positive integer duration.
- Default both dates to the current local day and duration to 120 minutes. Use the same assessment options as the report. Save learner/test-specific schedules in this page’s preview state only; close the modal without a visible banner, announce confirmation accessibly, and restore the saved settings when that learner/test is selected again. Do not send actual assignments or alter scores.

### Assessment attempt report
- Assessment score circles reuse the existing Quiz Report (`activityDrilldownModal`) and renderer. Do not create a separate assessment modal. Class averages remain non-interactive.
- Keep the shared Attempts history, Date & Time, Detail, Items, Performance and Actions table, existing three-dot menus, Re-test / New assessment tabs, dates, duration and Close footer.
- Bind learner, assessment title and score to the clicked circle. Unattempted assessments show an empty history and disable Re-test; course quizzes retain their own context.
- Shared modal title20px/600, learner metadata14px/400, table headers14px/600, content16px/400, secondary text13px/400 and buttons16px/400. Close is top-aligned inside the header inset. Assignment choices use one naming system: **Re-test** and **New test**. Their tabs use the underlined account-tab treatment: 16px labels, 600 active weight, 3px blue underline, 24px gap, and one shared bottom rule. The primary New test CTA stays on one line.

### Shared learner identity tracks

All learner roster matrices use a frozen 360px identity area: 60px for selection and numbering, and 300px for the 36px avatar and learner name. The profile starts at the same horizontal position across reports; learner headers are left-aligned at the profile-track start and aligned vertically to the top header tier (Gradebook’s spanning learner header is not centered across both tiers). names truncate with existing full-name tooltips. Gradebook uses a plain select-all checkbox in the header and one checkbox per learner in the 60px selection track; the master checkbox selects visible learners and reflects partial selection, while checked learners remain selected during sorting and filtering. Number-only reports reserve the same 60px track without adding selection controls. Analytics tables with separate index and learner columns use the same 60px and 300px widths and sticky offset. Rank and section metadata retain their own column semantics; learner-only tables use the 300px profile width.

### Learner selection list

Use a Bootstrap list group with one shared 4px-radius outer border and single dividers between adjacent rows; no spacing or individually bordered cards. Rows use 16px text, 16px horizontal and 8px vertical padding. The current learner uses the native Bootstrap list-group active state: solid primary blue background, white regular-weight text, and matching primary border; other rows use normal dark text. Native buttons retain click and keyboard activation; the existing up/down navigation remains.
