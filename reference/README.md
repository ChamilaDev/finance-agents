# Reference designs

Approved Tessera screens exported from the design canvas (light mode; dark mode is the same markup with the `.dark` class).
They use the canvas's own format: `{{themeClass}}` placeholders, `<dc-import name="Sidebar">` for the shared sidebar.
They won't render on their own in a browser. Read them as a spec for layout, content and copy, and rebuild them with React + Tailwind + shadcn.
Class names (box, strip, tag t-neg, agent, glyph, pills, uline, tb…) are defined in tessera-theme.css and map to the components in DESIGN.md.
