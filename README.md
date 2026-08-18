# BSPPBD Homepage — Static Frontend (Stitch Design Build)

Production-ready, responsive homepage built from the approved Google Stitch design,
using **HTML5 + CSS3 + Bootstrap 5.3 + vanilla JS**. No React/Tailwind/other frameworks.

## Folder structure

```
bsppbd-homepage/
├── index.html              ← homepage markup (semantic, section-by-section)
├── assets/
│   ├── css/style.css       ← all custom styling (brand tokens live at the top as CSS vars)
│   ├── js/main.js          ← mobile-nav close, scroll-spy active link, scroll-to-top button
│   └── img/                ← empty on purpose, see "Images" below
└── README.md
```

## Sections implemented (in order, matching the Stitch design)

1. Header / sticky navigation with logo, menu, "সদস্য হোন" CTA
2. Hero — gradient banner, headline, party name, quote, highlight line, CTA buttons, candidate portrait with badge, bottom ticker strip
3. আমাদের পরিচিতি (About)
4. নেতৃত্বের বার্তা (Leadership message) with founder photo, quote, organization list, Facebook CTA
5. আমাদের কার্যক্রম (Activities grid, 4 cards)
6. আমাদের কমিটি সমূহ (Committees — 3 cards: জাতীয়/থানা/জেলা)
7. আমাদের কার্যক্রমের কিছু ছবি (Photo gallery grid)
8. যোগাযোগ করুন (Contact — info card + embedded map + registration form)
9. Footer (logo, quick links, policy links, socials, copyright)
10. Floating chat button + scroll-to-top button

Every section is wrapped in an HTML comment marking its intended WordPress
template-part name (e.g. `section-hero.php`) so it can be sliced directly into
`template-parts/` when the theme is built.

## Images

To keep this package lightweight and dependency-free, `index.html` currently
points `<img>` tags at the **live images already hosted on bsppbd.com**
(hero portrait, about photo, leadership photo, activity photos, gallery photos,
logo) so the page renders real content immediately in any browser.

**Before going to production / building the WP theme:**
1. Download each referenced image from bsppbd.com (or export fresh files from
   the Stitch design) into `assets/img/`.
2. Swap each `<img src="https://bsppbd.com/...">` for the local
   `assets/img/<file>` path (or, in WordPress, upload to the Media Library and
   use `wp_get_attachment_image()` inside the matching template part).

This avoids hot-linking another server's media in the final production build.

## Fonts & icons

- **Hind Siliguri** (body) + **Baloo Da 2** (display/headings) via Google Fonts —
  both render Bengali cleanly and are free to swap for any licensed brand fonts.
- **Bootstrap Icons** via CDN for all UI icons (phone, map pin, envelope,
  socials, committee icons, chat bubble).

## Responsiveness

Built mobile-first on the Bootstrap 5.3 grid with additional custom breakpoints
in `style.css` for the hero, gallery grid, and leadership quote block. Tested
visually at 375px (mobile), 768px (tablet), and 1280px+ (desktop) viewports.

## Converting to a WordPress theme (next step)

- `index.html` → split into `header.php`, `footer.php`, and `front-page.php`
  (or `page-templates/homepage.php`), pulling each `<!-- ===== SECTION ===== -->`
  block into its own file under `template-parts/`.
- Wrap repeatable content (activities, gallery, committees) in ACF repeater
  fields or WP loops so editors can manage them without touching code.
- Register the main menu (`প্রচ্ছদ / আমাদের সম্পর্কে / আমাদের কথা / কমিটি / খবর ও কার্যক্রম / যোগাযোগ`)
  via `register_nav_menu()` and replace the hardcoded `<ul class="main-menu">`
  with `wp_nav_menu()`.
- Register the contact form as a Contant Form 7 / WPForms / Fluent Forms
  instance, or wire the existing markup to `admin-post.php` for a custom handler.
- Enqueue `style.css` and `main.js` via `wp_enqueue_style()` /
  `wp_enqueue_script()` in `functions.php` rather than linking directly.
