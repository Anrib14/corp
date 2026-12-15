# Corp — Media Buyer Toolkit

Free, local-first open-source decision tools for media buyers and performance marketers. No account, API keys, external dependencies or backend required.

## Preview · Store launch

Select **Performance → Store launch**. The sample uses $1,000 in spend, $1,800 in revenue, $200 in other variable costs, 100,000 impressions, 2,000 clicks and 40 conversions.

| Metric | Calculation | Result |
| --- | --- | ---: |
| Campaign profit | Revenue − variable costs − spend | $600 |
| ROAS | Revenue ÷ spend | 1.8× |
| CPA | Spend ÷ conversions | $25 |
| CPM | 1,000 × spend ÷ impressions | $10 |
| CTR | Clicks ÷ impressions | 2% |
| Conversion rate | Conversions ÷ clicks | 2% |
| Break-even ROAS | Revenue ÷ (revenue − variable costs) | 1.13× |

Switch to **Lead generation** or **Losing campaign** to replace the inputs. Edit values and press **Calculate**. The currency selector formats amounts in USD, EUR, GBP, GEL, AUD, CAD, ZAR, SEK or ILS without exchanging money.

For a budget forecast, open **Budget pacing**. With $600 spent in 10 of 30 days, projected spend is $600 ÷ 10 × 30 = $1,800. A $1,000 cap leaves $400 for 20 days, or $20 per day.

## Features

- Campaign performance: net profit, ROAS, ROI on ad spend, CPA, CPC, CPM, CTR, CVR and break-even metrics.
- Profit planner: model the conversions and ad budget needed for a profit target.
- UTM builder: build tracking URLs while preserving existing unrelated query parameters.
- Campaign/creative CSV comparison: rank rows by profit and calculate weighted aggregate metrics.
- Budget pacing: planned spend, remaining budget, projected spend and required daily spend.
- Export campaign metrics as CSV.

## Run locally

Use Python 3 and a modern browser. For this review build, extract the ZIP and open a terminal inside the `corp` folder. For the published version, run `git clone https://github.com/Anrib14/corp.git` and `cd corp`. Start the local server from that folder.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000. The static app can also be hosted on GitHub Pages from the main branch root. No build step is needed.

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
