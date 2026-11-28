# black-friday-deal-finder-01

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/0xcharlo/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/0xcharlo/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

**Black Friday Beacon** — a deal finder for real Black Friday 2026 deals, checked on the day.

29 deals across TVs, laptops, headphones, earbuds, watches, home, smart home, kitchen, gaming, fashion, toys, reading and accessories — from Amazon, Walmart and Best Buy. Every deal shows the sale price, the usual price, the discount, the store link, and the date the price was checked. Each deal also carries an honest verdict — **new low**, **strong price**, or **routine sale** — with the evidence behind it (for example, a price-history note or a "same price as last year" caveat where the usual price does not hold up).

Search by name or brand, filter by category, store, discount (30%+ / 50%+) or verdict, and sort by best deals first, biggest % off, biggest $ saving, or lowest price. Every deal has a detail page with the full evidence, the sale end date, and a link to the store.

## How deals were verified

Every price was read on **27 November 2026** (Black Friday) on the store's own product page or in a deals roundup that names the store and the price. The source of each price is listed on the deal's detail page under "Price read in" (for example: "Walmart product page, via SVR Deals", "9to5Toys, 26 Nov", "Product Bible, Sony Black Friday sale"). Prices were checked against the store pages and roundups published for Black Friday 2026; where a roundup's claimed "was" price did not hold up, the deal says so instead of repeating it (see the Astercook knife set).

No price was invented: if a price could not be verified, the product is not listed. Prices can change or sell out — the price on the store's page is the one that counts.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080. No build step, no network requests at runtime — the whole site is static files under `app/`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=7n8phv37&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>

Play make.fun with my referral code: https://make.fun/r/7n8phv37
