# Digital Contact Management System (ContactPulse)

A pure HTML5 & CSS3 multi-page web application designed to digitize personal and professional contact diaries. Built with **zero JavaScript**, no external libraries, no CDNs, and no build tools.

---

## 📁 File & Folder Structure

```text
contact-management/
├── index.html                  (Dashboard / Home, the ONLY html file in the root)
├── pages/
│   ├── contacts.html           (All Contacts, includes A-Z jump strip & delete modals)
│   ├── add-contact.html        (Add New Contact form with validation)
│   ├── edit-contact.html       (Edit Contact form pre-filled with sample data)
│   ├── contact-details.html    (Contact Profile, communication cards & delete modal)
│   ├── search.html             (Search Directory, filter chips, results & empty state)
│   └── favorite.html           (favorite cards)
├── css/
│   └── style.css               (Single unified master stylesheet)
└── README.md                   (Documentation, architecture & launch guide)
```

---

## 🚀 How to Open the Project

No web server, Node.js, or build step is required! You can open the project directly from your local file system:

1. **Directly in Browser:**
   - Double-click `index.html` in the root folder, or
   - Right-click `index.html` → **Open with** → **Google Chrome**, **Microsoft Edge**, **Mozilla Firefox**, or **Safari**.
2. **From VS Code / IDE:**
   - Right-click `index.html` and select **Open with Default Browser** or use Live Server if desired.
3. **Navigating Between Pages:**
   - All links between `index.html` and the files in `pages/` use strict relative paths (`pages/...`, `../index.html`, and `filename.html`). Every link, stylesheet, and modal functions seamlessly offline with the `file://` protocol.

---

## 🎨 Design System & The 70 / 20 / 10 Color Rule

The UI strictly follows SaaS ergonomics, keeping the interface calm, professional, and accessible:

- **70% Dominant (Airy & Clean):** `#FFFFFF` surfaces and `#F8FAFC` page background.
- **20% Structural (Borders & Soft Tints):** `#E2E8F0` hairline dividers, `#E0F2FE` soft tints, and `#64748B` neutral text.
- **10% Accent (Purposeful Royal Blue):** `#3B82F6` reserved specifically for primary buttons, active pill navigation, focus rings, and favorite stars.

### Core CSS Variables (`:root`)
| Variable | Value | Purpose |
|---|---|---|
| `--primary` | `#3B82F6` | Soft royal blue (primary actions, links, focus rings) |
| `--primary-hover` | `#2563EB` | Deep blue (hover states) |
| `--secondary` | `#E0F2FE` | Soft sky blue (active nav pill, chips, hover tints) |
| `--bg` | `#F8FAFC` | Page background |
| `--surface` | `#FFFFFF` | Cards, sidebar, top bar, modal surfaces |
| `--text-heading` | `#1E293B` | High-contrast slate for headings and names |
| `--text` | `#64748B` | Slate gray for readable body text |
| `--border` | `#E2E8F0` | Dividers and input borders |
| `--success` | `#22C55E` | Soft green for Save / Update buttons |
| `--danger` | `#EF4444` | Soft red for Delete actions |
| `--danger-soft` | `#FEE2E2` | Pale red for modal warning icons |

> **Light Theme Integrity:** No dark backgrounds or heavy black scrims are used anywhere, including the modal overlay which uses a frosted light sky tint `rgba(224, 242, 254, 0.75)` with `backdrop-filter: blur(6px)`.

---

## ⚙️ CSS-Only Interactive Mechanics (No JavaScript)

1. **Delete Confirmation Modals (`:target`):**
   - Each Delete trigger is an anchor `href="#delete-id"`.
   - The modal overlay `.modal#delete-id` is hidden by default (`opacity: 0; visibility: hidden; pointer-events: none`).
   - Activating the target displays the dialog (`.modal:target { opacity: 1; visibility: visible; pointer-events: auto; }`).
   - Three closing mechanisms:
     - **Cancel Button:** Links to `#` to clear the target.
     - **Top-Right "x" Button:** Links to `#`.
     - **Click-Outside Layer:** An invisible full-screen layer `<a href="#" class="modal-close-layer"></a>` sits behind the card to dismiss the modal on background click.
   - Smooth animated entrance: Card scales up from `translateY(12px) scale(0.98)` to `none` over 0.25s.
2. **Responsive Sidebar Navigation:**
   - Desktop: 260px sticky sidebar with active sky-blue pill.
   - Mobile (`@media (max-width: 860px)`): Pure CSS collapse into a scrollable horizontal top navigation bar.
3. **In-Page A-Z Quick Jump:**
   - Alphabetical jump bar links directly to section anchors (`#letter-A`, `#letter-E`, etc.) with CSS `scroll-behavior: smooth`.
4. **Accessible Form Controls:**
   - Fully styled `<input>`, `<select>`, `<textarea>`, and checkbox cards with custom `:focus-visible` outline rings.

---

## 📋 Page Inventory

1. `index.html`: Dashboard with transition banner, 4 stat cards, quick action buttons, and 5 recently added contacts with in-page delete modals.
2. `pages/contacts.html`: Complete directory of 12 sample contacts, search & category filters, A-Z jump strip, pagination UI, and individual delete modals.
3. `pages/add-contact.html`: 12-field comprehensive contact creation form with validation attributes and cancel/save buttons.
4. `pages/edit-contact.html`: Pre-populated edit form for Aarav Sharma with update/cancel controls.
5. `pages/contact-details.html`: Detailed profile card with large avatar, quick call/email links, communication info, postal address, personal attributes, transcribed diary notes, and delete modal.
6. `pages/search.html`: Large search bar with 5 category filter chips, search result cards with individual delete modals, and a styled "No results found" empty state.
7. `pages/favorite.html`: shows favorite Cards

---

## ♿ Accessibility Standards
- Semantic HTML5 structure (`<aside>`, `<header>`, `<main>`, `<section>`, `<nav>`, `<footer>`).
- Full `<label for="...">` associations for all form inputs.
- ARIA dialog attributes: `role="dialog"`, `aria-modal="true"`, and `aria-labelledby="..."`.
- High text-to-background contrast meeting WCAG AA standards.

