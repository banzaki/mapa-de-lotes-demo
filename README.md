# Mapa de Lotes (demo)

**A land development's site plan as a clickable map for phones.** Brokers send one link on
WhatsApp; buyers tap a lot to see its size, price and instalments, then message the broker with
the lot number already filled in. Green is available, yellow reserved, red sold.

**Live demo:** https://banzaki.github.io/mapa-de-lotes-demo/ (fictional development and data;
interface in Brazilian Portuguese)

| Landing page | The map on a phone |
|---|---|
| ![Landing page](docs/landing-desktop.png) | ![Clickable site plan](docs/map-phone.png) |

## What's in the demo

- **Three views of the same development:** an illustrated model, the site plan and a list.
- **Filters** by status and maximum price, sorting by price or area, and live counts of
  available, reserved and sold lots.
- **Admin panel** (`/admin/`) where the developer changes each lot's status and price, sees a
  sales summary and exports the data. In the demo, changes stay in that browser only.
- No app to install: a static page that opens straight from a WhatsApp link.

## About this repository

Built site only, with demo data. The source is private.
