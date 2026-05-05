# GYG Franchise Payments Portal

Prototype dashboard for the GYG franchisor payments platform.
Built with vanilla HTML, CSS, and JavaScript — no build step required.

## Files

| File | Purpose |
|---|---|
| `index.html` | Main dashboard shell and all markup |
| `styles.css` | Full GYG-branded stylesheet |
| `dashboard.js` | Modal, chart init, and overlay logic |
| `education.js` | Self-service education overlay content (franchisee + CS) |

## Running locally

Just open `index.html` in a browser — no server needed.

## Brand tokens

| Token | Value | Usage |
|---|---|---|
| GYG Red | `#E8002D` | Primary CTAs, royalty figures, active states |
| GYG Black | `#111111` | Nav bar, headings, modal headers |
| White | `#ffffff` | Page background, card surfaces |

## Features

- **Network KPI bar** — gross sales, royalties, marketing levy, open chargebacks
- **Store royalty table** — per-location status with visual volume bars
- **Royalty flow panel** — waterfall of every split from gross to net
- **Chargeback table** — open cases with urgency indicators
- **Chargeback modal** — four settlement decision options with auto-apply
- **Education overlay** — self-service guide for franchisees and CS teams (5 steps each, no training programme required)

## Extending

- Add new education slides in `education.js` under the relevant mode
- Connect to a real API by replacing static HTML data with `fetch()` calls in `dashboard.js`
- The `Chart.js` bar chart in the mid-panel is ready for live data
