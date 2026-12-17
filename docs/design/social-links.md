# Social profiles

Owner-supplied Instagram, YouTube and LinkedIn destinations are centralized in
`data/site.ts`. The Person identity graph uses the same links.

The reusable `SocialLinks` component appears in the shared footer, the homepage
contact shortcuts and About's existing profile-link group. The footer retains
WhatsApp. It uses the portfolio's charcoal surfaces, warm-orange accent, local
inline SVG platform marks and CSS-only hover/focus transitions. Touch targets are
44 × 44 px; accessible names announce the new tab; keyboard focus exposes the
same platform labels as hover; reduced-motion preferences disable transitions.

Pattern reference: [Social Media by ravikatiyar162 on 21st.dev](https://21st.dev/@ravikatiyar162/components/social-media).
Adapted to existing CSS Modules and design tokens, without adding dependencies
or remote icon requests.
