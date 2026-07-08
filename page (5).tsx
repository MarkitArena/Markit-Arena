@import "tailwindcss";

:root {
  --color-bg: #0F172A;
  --color-sidebar: #111827;
  --color-card: #1E293B;
  --color-card-hover: #253449;
  --color-border: #29394f;
  --color-accent: #00FF87;
  --color-accent-dim: #00b862;
  --color-accent-2: #7C3AED;
  --color-text: #F8FAFC;
  --color-text-muted: #94A3B8;
  --color-danger: #F87171;
  --color-warning: #FBBF24;
}

@theme inline {
  --color-background: var(--color-bg);
  --color-sidebar: var(--color-sidebar);
  --color-card: var(--color-card);
  --color-card-hover: var(--color-card-hover);
  --color-border: var(--color-border);
  --color-accent: var(--color-accent);
  --color-accent-dim: var(--color-accent-dim);
  --color-accent-2: var(--color-accent-2);
  --color-foreground: var(--color-text);
  --color-muted: var(--color-text-muted);
  --color-danger: var(--color-danger);
  --color-warning: var(--color-warning);
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
}

html {
  color-scheme: dark;
}

body {
  background: var(--color-bg);
  color: var(--color-text);
  font-family: var(--font-inter), ui-sans-serif, system-ui, sans-serif;
}

::selection {
  background: var(--color-accent);
  color: #0F172A;
}

.glow-accent {
  box-shadow: 0 0 0 1px rgba(0,255,135,0.15), 0 0 24px -4px rgba(0,255,135,0.25);
}

.glow-violet {
  box-shadow: 0 0 0 1px rgba(124,58,237,0.2), 0 0 24px -4px rgba(124,58,237,0.35);
}

@keyframes pulse-slow {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.55; }
}
.animate-pulse-slow {
  animation: pulse-slow 2.4s ease-in-out infinite;
}

/* thin scrollbar for dark UI */
* {
  scrollbar-color: var(--color-border) transparent;
  scrollbar-width: thin;
}
