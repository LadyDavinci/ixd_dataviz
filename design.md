# LadyD Is Online

## Design direction

The page uses an editorial portfolio language: oversized serif typography, strict rules, generous margins, and a restrained paper-like background. The visual tone is closer to a printed contents page than a conventional portfolio grid. Red is reserved for the opening statement so the page has one clear point of emphasis.

## Visual system

- **Background:** warm paper `#eee9df`
- **Ink:** near-black `#191817`
- **Accent:** editorial red `#c82f24`
- **Display type:** Georgia or Times New Roman for a literary headline and section titles
- **Interface type:** Arial or Helvetica for compact, uppercase navigation labels
- **Spacing:** fluid spacing uses `clamp()` so the composition breathes on large screens while remaining usable on small ones
- **Rules:** one-pixel black borders create the page's grid without adding card-heavy decoration

## Layout decisions

The existing HTML is treated as a sequence of editorial sections. The navigation is a five-column index on larger screens and becomes a two-column index on narrow screens. Each content section pairs a small title column with a wider media column. The SVG chart and YouTube iframe share the same media treatment: full width, square corners, and a quiet border.

The inline styles on the video section are intentionally normalized in `style.css` so the page keeps one consistent visual system without requiring a structural HTML rewrite.

## Responsive behavior

At widths below `700px`, the navigation becomes a two-column grid and content sections stack vertically. The video maintains a `16 / 9` aspect ratio, while the chart retains its intrinsic proportions through `height: auto`.

## Accessibility notes

- The reset preserves visible focus behavior for keyboard users.
- Links keep underlines and gain the accent color on hover or focus.
- The layout uses semantic `nav`, `section`, headings, and the iframe's existing title.
- Color is used as emphasis, not as the only way to identify the navigation link.