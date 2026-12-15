# Corp — Media Buyer Toolkit

Free, local-first open-source decision tools for media buyers and performance marketers. No account, API keys, external dependencies or backend required.

## Features

- Campaign performance: net profit, ROAS, ROI on ad spend, CPA, CPC, CPM, CTR, CVR and break-even metrics.
- Profit planner: model the conversions and ad budget needed for a profit target.
- UTM builder: build tracking URLs while preserving existing unrelated query parameters.
- Campaign/creative CSV comparison: rank rows by profit and calculate weighted aggregate metrics.
- Budget pacing: planned spend, remaining budget, projected spend and required daily spend.
- Export campaign metrics as CSV.

## Run locally

Clone this repository, then run:

```sh
python -m http.server 8000
```

Open http://localhost:8000. The static app can also be hosted on GitHub Pages from the main branch root. No build step is needed.

## CSV input

Download [example.csv](example.csv). Required columns: name, spend, impressions, clicks, conversions, revenue, variableCost. Use one currency, comparable attribution windows and plain numeric values without currency symbols or thousands separators. Raw ad platform exports must be mapped to this format first. Maximum 2 MB and 10,000 data rows. Examples are fictional.

## Tests

Node.js 18+: run `node --test`.

## Assumptions

Profit = revenue − variable costs − ad spend. ROI = profit / ad spend, not return on total invested capital. Break-even CPA = contribution / conversions; break-even ROAS = revenue / contribution when contribution is positive. Undefined ratios display a dash. Fixed overhead, taxes and refunds are not automatically calculated. The planner assumes constant net payout and CPA. Pacing assumes linear allocation and unchanged daily average. These tools do not predict future performance.

## Privacy

Campaign data is processed in the browser, not uploaded to a backend. No analytics or account connection is included. Hosting providers may collect normal access logs. UTM links are generated but not visited automatically.

## Contribute

See [CONTRIBUTING.md](CONTRIBUTING.md). Please use fictional examples when reporting bugs.

## Roadmap

Native Meta/Google export mapping, saved local scenarios, additional conversion funnel metrics and accessible charts. These are planned, not implemented.

## License

MIT. See [LICENSE](LICENSE).
