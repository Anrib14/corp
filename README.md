# Corp — Media Buyer Toolkit

A small, local-first, open-source toolkit for media buyers and performance marketers. No account, API keys, external dependencies or backend required.

## Features

- Campaign calculator: net profit, ROAS, ROI on ad spend, CPA, CPC, CPM, CTR, conversion rate and break-even metrics.
- Profit planner: estimate the conversions and advertising budget required for a profit target.
- UTM builder: generate tracking links while preserving other URL parameters.
- CSV export of displayed campaign metrics.

## Run locally

```sh
python -m http.server 8000
```

Open http://localhost:8000. You can also deploy the repository root on GitHub Pages. No build step is needed.

## Tests

Requires Node.js 18 or newer. Run `node --test`.

## Calculation assumptions

All amounts use the same currency and attribution/reporting window. Revenue and other variable costs are entered by the user; fixed overhead, taxes and refunds are not automatically calculated. Profit = revenue − variable costs − ad spend. ROI is profit divided by ad spend, not total invested capital. Break-even CPA = (revenue − variable costs) / conversions. Break-even ROAS = revenue / (revenue − variable costs), where contribution is positive. Undefined ratios display a dash. The planner assumes constant CPA and net payout per conversion; it is not a guarantee of future performance.

The app processes entered values locally in the browser and has no analytics or external network requests. The UTM builder creates links but does not visit them.

## Contributing

Issues and pull requests are welcome. Please include reproducible examples and tests for changes to calculations. Do not submit real customer or campaign data.

## Roadmap

Potential future work: multi-campaign import, creative reporting, currency-aware formatting and saved local scenarios.

## License

MIT. See LICENSE.
