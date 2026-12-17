# Зерно (React) — design system

Uses the same design system as the «Зерно» landing page: light mode, terracotta primary
`#A8432E`, dark brown secondary `#2B1D14`, green accent `#3F7D58`, Manrope + JetBrains Mono,
4px spacing grid, radius scale sm/md/lg/pill.

The tokens are mapped to CSS custom properties at the top of `src/index.css`; components
reference semantic variables only. White `on-primary` text passes WCAG AA on the dark
terracotta fill (≈ 6:1). All buttons, chips, inputs and steppers define hover, active,
focus-visible and disabled states; motion is turned off under `prefers-reduced-motion`.
