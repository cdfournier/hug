# Spacing and Layout

**Status:** Draft v0.1 — first defined HUG foundation  
**Owns:** spacing scale, layout ownership, responsive composition, containers,
and the rules that keep components portable.

---

## 1. Purpose

Spacing and layout make HUG readable, calm, and responsive before color or
component styling enters the picture. The system uses a small reference scale
for local relationships and semantic layout roles for the parts of a page that
need to breathe differently as available space changes.

The goal is not pixel-perfect sameness at every viewport. It is a coherent
house whose hierarchy and relationships remain clear at every useful width.

## 2. Root sizing

HUG preserves the browser’s root sizing:

```css
html {
  font-size: 100%;
}
```

At a browser default of 16px, `1rem` equals 16px. A person who increases their
browser text size receives an interface that respects that choice. HUG must not
use the `62.5%` root-size convention or other pixel-reset technique that
undermines this behavior.

## 2.1 Margin reset and intentional use

HUG begins from a global margin reset. Margin collapse and browser-default
margins must not become hidden layout inputs.

```css
*,
*::before,
*::after {
  margin: 0;
}
```

Margin is permitted when its specific behavior is wanted, but it is a targeted
tool rather than the default layout mechanism. Prefer `gap` for sibling
relationships and padding for containment. See [Chris Things](./CHRIS_THINGS.md)
for the durable working preference behind this rule.

## 3. Reference spacing scale

The reference scale uses quarter-rem units. Token names represent the number of
quarter-rem units, not an incidental pixel value.

| Token | Value at a 16px browser default | Typical role |
| --- | --- | --- |
| `space.0` | `0` | deliberate reset only |
| `space.1` | `0.25rem` / 4px | tight icon or inline separation |
| `space.2` | `0.5rem` / 8px | compact related elements |
| `space.3` | `0.75rem` / 12px | compact control or card rhythm |
| `space.4` | `1rem` / 16px | default local relationship |
| `space.5` | `1.25rem` / 20px | relaxed local relationship |
| `space.6` | `1.5rem` / 24px | component or panel rhythm |
| `space.8` | `2rem` / 32px | section-adjacent separation |
| `space.10` | `2.5rem` / 40px | roomy separation |
| `space.12` | `3rem` / 48px | section separation |
| `space.16` | `4rem` / 64px | major page separation |

The scale may extend when evidence requires it. New intermediate values do not
enter merely to match a one-off mockup.

## 4. Layout ownership

### Components own internal spacing

A component defines spacing between its own parts: icon-to-label gap, title-to-
metadata gap, or the padding inside a surface.

### Containers own placement

The parent or composition positions components relative to one another using
Grid or Flexbox and `gap`. A shared component must not impose arbitrary
external margins on the next thing in the layout.

This keeps a primitive portable: it can be used in a dense row, a spacious
card, or a drawer without carrying its last context with it.

## 5. Semantic layout roles

Reference tokens are stable. Semantic layout roles may map to different
reference tokens when the available space genuinely changes.

Initial role vocabulary:

| Role | Job | Responsive? |
| --- | --- | --- |
| `layout.gutter.inline` | page or shell inline padding, initially `space.4` | yes |
| `layout.grid.gap` | space between page grid tracks, initially `space.4` | yes |
| `layout.page.block` | page-level top/bottom rhythm | yes |
| `layout.section.block` | separation between major sections | yes |
| `layout.panel.padding` | interior padding for a major surface | sometimes |
| `layout.cluster.gap` | separation of related peer groups | sometimes |
| `layout.control.gap` | local relation between controls | normally no |

The reference grid uses the two initial mappings above. The remaining roles
will map to existing `space.*` tokens as the shell needs them.

## 6. Responsive composition

### Default page grid

Start with **12 equal fluid columns**, a **1rem margin** at each inline edge,
and **1rem gaps**. The grid spans its container. A composition can choose its
own column spans and readable maximum. The web grid caps the column gap at
extremely narrow available widths so the tracks still fit with enlarged text.

The [layout contract](../../design/tokens/layout.contract.json) holds the
numbers used by the web preview at `/design/layout`. The preview shows a
full-width panel, two equal panels, and an equal split nested in one panel.
Each is empty, with optional column guides and the provisional light and dark
surface colors.

### Proportional rows and nesting

An equal split divides the width left after its own gap. A nested split
uses the available width inside its panel. Both stay side by side in the
blank layout preview. Choose an explicit stack or wrap when actual content
needs to reflow, using the space the row has available as the criterion.

### Chat session reference

The chat preview uses the page grid and `space.4` for panel padding. The
composer and message stream sit in equal columns when the canvas has at
least `48rem` of inline space. The composer starts at the leading edge.
Below that provisional threshold, the message stream fills the space above
the composer and scrolls within the layout. The composer occupies its own
row at the bottom of the chat area. The message stream precedes it in the
document order at every width. On very short viewports or with enlarged
text, the page can scroll to keep both regions reachable.

### Code and Figma alignment

Use the repo’s token contracts as the review point for changes. In Figma,
bind a reusable **Stretch** column guide to number variables for the column
count, margin, and gutter. At the standard 16px reference root, the settings
are **12 columns**, **16px margin**, and **16px gutter**. Bind the canvas and
panel fills to matching Light and Dark color variables.

When we pick up the Figma library, review the same narrow and wide reference
frames in Figma and the browser. The browser is where we verify user font
scaling and narrow-width overflow.

### Start fluid

- Prefer intrinsically sized content, Flexbox, Grid, `minmax()`, and `gap`.
- Use fluid containers with a deliberate readable maximum rather than fixed
  device canvases.
- Use logical properties such as `padding-inline` and `margin-block` when
  applicable.

### Adapt only when content asks

Responsive changes are triggered by a real compression or comprehension
problem: controls no longer fit, a reading measure becomes poor, or a pattern
needs a different arrangement to remain understandable. They are not triggered
merely because a device has a familiar name.

Use one of these techniques deliberately:

- `clamp()` for values that should grow smoothly, such as page gutters;
- media queries when a structural layout change has a clear threshold; or
- container queries when a component’s available space matters more than the
  viewport.

The exact thresholds are deferred until representative HUG content exists.

## 7. Implementation rules

- CSS custom properties will be the web adapter for reference and semantic
  spacing roles.
- Components consume semantic roles where they exist; local internal gaps may
  consume the reference scale directly.
- Do not rely on browser-default margins or margin collapse for component or
  page rhythm.
- Do not use raw `px` for spacing, radii, type, or layout dimensions that need
  to respect the root size.
- Avoid `height` constraints that clip text growth. Prefer `min-height` for
  controls with an appropriate interactive target.
- Do not encode a viewport name in a component API.

## 8. Accessibility and validation

Spacing and layout must be checked with:

- browser text zoom and increased default font sizes;
- narrow, intermediate, and wide available space;
- long names, translated-length labels, empty states, and error states;
- keyboard focus rings that remain visible without causing layout shift; and
- touch targets whose usable area remains comfortable at every layout.

## 9. Completion criteria

This foundation is ready for implementation when:

- the reference scale is approved;
- initial semantic layout-role mappings are chosen for the app shell;
- the CSS custom-property naming convention is chosen; and
- one reference surface demonstrates the rules at narrow and wide widths.

