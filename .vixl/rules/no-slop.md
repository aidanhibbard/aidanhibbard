# No slop

Anti-slop rule inspired by https://slopstrap.mikelacher.com/ (a satire framework for making sites look AI-generated). Never ship any of the patterns it mocks:

## Copy
- No hype words: "supercharge", "unleash", "seamless", "revolutionize", "empower", "at unprecedented velocity", "10x", "next-generation".
- No emoji in headings, buttons, badges, or body copy (🚀 ✨ ⚡ 🧩 💎 etc.), no "✨" prefixing anything.
- No buzzword prose: "agentic workflows", "quantum synced", "think really hard", or generic SaaS filler ("Build the future of work", "Ship faster").
- No fake stats: invented uptime percentages, user counts, "▲ +420% YoY" deltas, or animated count-up numbers.
- No fake testimonials, fake logo marquees, or "Trusted by leading companies" sections without real, verifiable logos and quotes.
- Don't overuse em-dashes.

## Visuals
- No gradient text (magenta-to-indigo, purple-to-cyan, rainbow, animated rainbow anything).
- No ambient blurred glow orbs in backgrounds.
- No animated rainbow/RGB anything: borders, beams, conic gradients, rotating border glows, marker underlines, squiggles.
- No colored 4px left-border accent stripes as a decoration scheme.
- No glassmorphism cards, no cards nested inside cards, no spotlight-on-hover glow cards.
- No shimmer badges, "AI-POWERED", "BETA", "MOST POPULAR", "✓ VERIFIED", "EARLY ACCESS" pill badges, or fake status dots ("All Systems Operational" decorations).
- No random serif-italic emphasis dropped into a random word.
- No bento grids or 3-up feature card grids unless the content genuinely needs them.

## General
- Prefer plain, real content over decoration. If a visual effect exists mainly to look impressive, cut it.
- When in doubt, match the existing app's established patterns (shadcn-vue primitives) rather than adding new ornament.