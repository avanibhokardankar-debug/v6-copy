# Educator Report Design System: Table & UI Specification

> **Strict System Requirements:**
> 1. **Framework:** 100% Bootstrap 5.3 (Utility-first, standard grid, native components, CSS variables).
> 2. **Typography:** Exclusively the **Inter** font family (`wght@400;500;600;700`).

---

## 1. Typography & Font System

All elements (body, headings, tables, form controls, badges, tooltips) strictly inherit the **Inter** font stack.

```css
/* Global Typography Definition */
*,
*::before,
*::after,
body,
table,
th,
td,
button,
input,
select,
textarea,
.card,
.btn,
.badge,
.nav,
.dropdown-menu {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif !important;
}
```

### Updated Platform Typography Rules

These rules supersede conflicting sizes in the older examples below:

- Modal titles: 20px, weight 600 (`fs-5 fw-semibold`).
- Text buttons: 16px (`fs-6`), including compact buttons. Retain existing padding where appropriate. Icon-only controls retain their compact sizing.
- Helper/instruction text: 12px (`ui-helper-text`). This explicit role does not include learner metadata, table data, or secondary values.
- Use Bootstrap typography utilities where available. Exact 12px helper text uses the shared minimal CSS override.

### Font Size & Weight Tokens

| Token / Class | Pixel Equivalent | Font Weight | Typical Use Case |
| :--- | :--- | :--- | :--- |
| `h4`, `fs-5 fw-bold` | 20px / 1.25rem | `700` (`fw-bold`) | Report headers, KPI numbers |
| `h5`, `fs-6 fw-semibold` | 16px / 1.0rem | `600` (`fw-semibold`) | Card titles, Primary table headings |
| Default Body | 14.5px – 15px | `400` (`fw-normal`) | Standard text, table rows |
| `small`, `.small` | 13.5px – 14px | `400` / `500` (`fw-medium`) | Subheaders, filter labels, table cell data |
| Micro / Badge | 11px – 12px | `600` (`fw-semibold`) | Category headers, badges, avatar initials |

---

## 2. Spacing Scale & Strict Bootstrap Utilities

Bootstrap 5 provides an 8-point based rem spacing scale. Arbitrary non-standard utility classes (e.g. `gap-1.5`, `me-1.5`, `p-2.5`) **must never be used**.

### Standard Spacing Scale

| Bootstrap Class | Rem Value | Pixel Equivalent | Allowed Applications |
| :--- | :--- | :--- | :--- |
| `0` (e.g. `p-0`, `m-0`, `gap-0`) | `0` | `0px` | Resetting margins/padding on tables & badges |
| `1` (e.g. `p-1`, `mb-1`, `gap-1`) | `0.25rem` | `4px` | Micro gaps between icons and labels, compact badge padding |
| `2` (e.g. `py-2`, `px-2`, `gap-2`) | `0.5rem` | `8px` | Standard table cell vertical padding, icon-to-text spacing |
| `3` (e.g. `p-3`, `mb-3`, `gap-3`) | `1.0rem` | `16px` | Card internal padding, form row gutters (`g-3`) |
| `4` (e.g. `mb-4`, `gap-4`) | `1.5rem` | `24px` | Section margins, spacing between legend groups |
| `5` (e.g. `py-5`, `mb-5`) | `3.0rem` | `48px` | Empty state vertical spacing |

---

## 3. Global Page Layout & Containers

On desktop viewports (≥992px), reports maintain consistent side margins of exactly **60px** (120px total horizontal gutter):

```css
@media (min-width: 992px) {
  .container,
  .container-lg,
  .container-md,
  .container-sm,
  .container-xl,
  .container-xxl {
    max-width: calc(100% - 120px) !important;
    width: calc(100% - 120px) !important;
    margin-left: 60px !important;
    margin-right: 60px !important;
  }
}
```

---

## 4. Table Architecture & Wrapping Structure

Every data table in the reporting suite follows a standard structural hierarchy:

```html
<!-- 1. Report Subtitle / Context Header -->
<div class="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3">
  <div>
    <h4 class="fs-5 fw-bold text-dark mb-0">Report Title</h4>
    <p class="text-secondary small mb-0 mt-1">Descriptive subtitle explaining report diagnostics.</p>
  </div>
</div>

<!-- 2. Controls & Filter Card (4-Column Responsive Grid) -->
<div class="card shadow-sm border rounded-1 p-3 mb-3 bg-white">
  <div class="row g-3 align-items-end">
    <!-- Filter inputs here -->
  </div>
</div>

<!-- 3. Legend Bar (When Applicable) -->
<div class="d-flex align-items-center justify-content-end gap-4 text-secondary small mb-2 px-1">
  <!-- Legend items here -->
</div>

<!-- 4. Table Container Card -->
<div class="card shadow-sm border rounded-1 mb-4 bg-white overflow-hidden">
  <div class="table-responsive">
    <table class="table table-hover align-middle mb-0 text-center w-100" id="reportTable">
      <colgroup>
        <!-- Explicit column widths -->
      </colgroup>
      <thead class="table-light border-bottom text-secondary small">
        <!-- Header rows -->
      </thead>
      <tbody>
        <!-- Data rows -->
      </tbody>
      <!-- Optional tfoot for totals -->
    </table>
  </div>
  
  <!-- 5. Table Pagination Footer -->
  <div class="d-flex align-items-center justify-content-between flex-wrap gap-2 p-3 border-top bg-light bg-opacity-25 text-secondary small">
    <!-- Pagination controls -->
  </div>
</div>
```

---

## 5. Table Header Specifications

### A. Single-Tier Headers (Roster, Assessments, Proctoring Overview)
- **Target Height:** `71px` (or uniform `57px` for standard single-row tables).
- **Background:** `table-light` / `bg-body-secondary` (`var(--bs-secondary-bg, #f8f9fa)`).
- **Typography:** `fw-semibold text-dark text-nowrap`.
- **Vertical Alignment:** `align-middle`.

### B. Two-Tier Headers (Gradebook, Course Lessons, Attendance)
- **Target Height:** `46px` per tier (total 92px).
- **Tier 1 (Category Groups):** Spans multiple columns using `colspan`. Centered category label with optional quick navigation controls.
- **Tier 2 (Specific Metrics / Days):** `py-1 px-1`, secondary label on top (e.g. Day name, `text-secondary fw-medium`), bold primary indicator on bottom (e.g. Date number, `text-dark fw-bold`).

### C. Column Dividers & Borders
To provide clean separation without harsh outlines:
- Vertical column boundaries: `border-start` with `#cbd5e1` (1px solid).
- Outer card borders: 1px subtle Bootstrap border (`border rounded-1`).

```css
.table th.border-start,
.table td.border-start {
  border-left: 1px solid #cbd5e1 !important;
}
.table th.border-end,
.table td.border-end {
  border-right: 1px solid #cbd5e1 !important;
}
```

### D. Sticky Frozen Columns (Index & Learner Identity)
- **First Column (`#` Index):** `width: 60px; min-width: 60px; max-width: 60px; position: sticky; left: 0; z-index: 4;`
- **Second Column (Learner Name):** `width: 250px - 300px; min-width: 250px; position: sticky; left: 60px (or 0); z-index: 3;`
- **Background Sync:** Must specify `background-color: var(--bs-body-bg)` on `td` and `var(--bs-secondary-bg)` on `th` to prevent underlying cell contents from showing through during horizontal scroll.

---

## 6. Table Cell & Row Formatting

### Row Heights & Paddings
- **Standard Body Row:** `height: 57px;` (Detailed Roster rows: `height: 72px;`).
- **Data Cell Padding:** `py-2 px-2` or `py-2 px-3`.
- **Text Alignment:** 
  - Learner Name / Title columns: `text-start ps-3 align-middle`.
  - Metrics, scores, dates, status badges: `text-center align-middle`.
  - Action buttons: `text-center align-middle pe-3`.

### Row Hover & Highlight States
- **Hover State:** Standard Bootstrap `.table-hover` with sticky column override:
  ```css
  table tbody tr:hover > td:first-child,
  table tbody tr:hover > td:nth-child(2) {
    background-color: #f4f6f8 !important;
  }
  ```
- **Summary / Class Average Row:**
  - Class: `<tr class="table-primary border-top border-bottom border-2">`
  - Sticky identity cell: `<td class="bg-primary-subtle border-end ...">`
  - Score data: Plain numeric formatting matching body rows (e.g. `146`, **no redundant `pts` suffix in rows**).

---

## 7. Status Badges, Icons & Legend Guidelines

### A. Binary Attendance Status Badges
Status indicators use 18px circle badges with centered Bootstrap Icons:

```html
<!-- Present: Green Check -->
<span class="badge rounded-circle bg-success-subtle text-success border border-success-subtle p-0 d-inline-flex align-items-center justify-content-center" 
      style="width: 18px; height: 18px;">
  <i class="bi bi-check-lg fw-bold" style="font-size: 11px;"></i>
</span>

<!-- Absent: Grey Cross -->
<span class="badge rounded-circle bg-light text-secondary border border-secondary-subtle p-0 d-inline-flex align-items-center justify-content-center opacity-50" 
      style="width: 18px; height: 18px;">
  <i class="bi bi-x" style="font-size: 11px;"></i>
</span>
```

### B. Attendance Legend Component
Positioned right-aligned above the table card with generous breathing room:

```html
<div class="d-flex align-items-center justify-content-end gap-4 text-secondary small mb-2 px-1">
  <span class="d-inline-flex align-items-center gap-2" title="Logged in and active in LMS">
    <span class="badge rounded-circle bg-success-subtle text-success border border-success-subtle p-0 d-inline-flex align-items-center justify-content-center" style="width: 18px; height: 18px;">
      <i class="bi bi-check-lg fw-bold" style="font-size: 11px;"></i>
    </span>
    <span class="text-dark fw-medium">Present</span>
  </span>
  
  <span class="d-inline-flex align-items-center gap-2" title="No LMS session recorded">
    <span class="badge rounded-circle bg-light text-secondary border border-secondary-subtle p-0 d-inline-flex align-items-center justify-content-center opacity-50" style="width: 18px; height: 18px;">
      <i class="bi bi-x" style="font-size: 11px;"></i>
    </span>
    <span class="text-secondary fw-medium">Absent</span>
  </span>
</div>
```

> **Key Spacing Rules:**
> - Icon to Text: `gap-2` (8px standard Bootstrap flex gap).
> - Present group to Absent group: `gap-4` (24px).
> - Typography: Both labels share `fw-medium`.

---

## 8. Interactive KPI Summary Cards

KPI cards at the top of report sections utilize standard Bootstrap 5 flex layout with squircle icon containers:

```html
<div class="col-12 col-sm-6 col-lg-3">
  <div class="card p-3 shadow-sm h-100 d-flex flex-row align-items-center gap-3 border rounded-1 bg-white">
    <!-- Squircle Icon Box -->
    <div class="d-flex align-items-center justify-content-center rounded-2" 
         style="width: 48px; height: 48px; background-color: #eff6ff;">
      <i class="bi bi-mortarboard text-primary fs-4"></i>
    </div>
    
    <!-- KPI Metrics -->
    <div class="d-flex flex-column justify-content-center">
      <div class="d-flex align-items-baseline gap-1 lh-1 mb-1">
        <span class="fs-3 fw-bold text-dark lh-1">146</span>
        <span class="text-secondary small fw-medium">pts</span>
      </div>
      <div class="small fw-semibold text-dark text-truncate">Class average</div>
    </div>
  </div>
</div>
```

---

## 9. Form Controls & Filter Standard

To ensure dropdowns and text searches align cleanly across reports, all filter controls adhere to:
- Sizing: `form-select-sm` / `form-control-sm`.
- Borders: `border-secondary-subtle rounded-1`.
- Interaction: `shadow-none`.
- Padding: `py-2 px-3` (providing a uniform ~38px computed height).

```html
<div class="col-12 col-sm-6 col-lg-3">
  <label class="form-label small text-secondary fw-semibold mb-1" for="sectionFilter">Section</label>
  <select class="form-select form-select-sm border-secondary-subtle rounded-1 shadow-none py-2" id="sectionFilter">
    <option value="all">All sections (352 Total Enrolled)</option>
    <option value="sec-a">Section A (Morning)</option>
    <option value="sec-b">Section B (Evening)</option>
  </select>
</div>
```

---

## 10. Table Pagination & Footer Standard

Footers are pinned inside the table card directly below the scrollable viewport:

```html
<div class="d-flex align-items-center justify-content-between flex-wrap gap-2 p-3 border-top bg-light bg-opacity-25 text-secondary small">
  <!-- Record Count & Page Size Selector -->
  <div class="d-flex align-items-center gap-2">
    <span>Showing <strong>1</strong> to <strong>25</strong> of <strong>352</strong> learners</span>
    <span class="mx-1 text-muted">|</span>
    <label class="d-flex align-items-center gap-2 mb-0">
      <span>Rows:</span>
      <select class="form-select form-select-sm border-secondary-subtle py-1 px-2 shadow-none small w-auto">
        <option value="25" selected>25</option>
        <option value="50">50</option>
        <option value="100">100</option>
        <option value="all">All</option>
      </select>
    </label>
  </div>

  <!-- Pagination Controls -->
  <div class="d-flex align-items-center gap-1">
    <button type="button" class="btn btn-sm btn-outline-secondary py-1 px-2 rounded-1 shadow-none" disabled>
      <i class="bi bi-chevron-left"></i>
    </button>
    <span class="mx-2 small fw-medium">Page 1 of 15</span>
    <button type="button" class="btn btn-sm btn-outline-secondary py-1 px-2 rounded-1 shadow-none">
      <i class="bi bi-chevron-right"></i>
    </button>
  </div>
</div>
```

---

## 11. Quick Audit Checklist for New Tables

Before shipping or modifying report tables, verify against this checklist:
- [ ] Only **Inter** font family is loaded and used.
- [ ] No arbitrary non-Bootstrap spacing classes (use only `gap-0` through `gap-5`, `p-0` through `p-5`, `m-0` through `m-5`).
- [ ] Every table is enclosed within `.card.shadow-sm.border.rounded-1.overflow-hidden` > `.table-responsive`.
- [ ] First column (`#` Index) is fixed to `60px` with `box-sizing: border-box`.
- [ ] Frozen / sticky columns declare `position: sticky; left: 0` with an explicit solid background color (`bg-white` or `bg-body-secondary`).
- [ ] Subtle column separators use `.border-start` with `#cbd5e1`.
- [ ] All action buttons and dropdown triggers declare `.shadow-none`.
- [ ] Row hover states seamlessly transition across sticky and non-sticky cells.

