# KHLANG

Thai-language candle storefront adapted from the KHLANG Figma Make project. The catalog, cart, checkout, and order tracking can be explored using demo data. The cart is kept in the current browser tab, and checkout runs as a local simulation.

## Development

Install dependencies with `bun install` and run `bun run dev`. Open http://localhost:3000.

## Production export

Run `bun run typecheck` and `bun run build`. The production site is written to `out/` and can be served by a static web host.

Use `KHLANG-DEMO` on the tracking screen to view a sample order status.
