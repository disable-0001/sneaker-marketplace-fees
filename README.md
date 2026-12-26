# Sneaker marketplace fees and seller payouts

What a sneaker seller keeps after a sale on StockX, Alias / GOAT, eBay, POIZON and WeTheNew, for sellers in Spain, Germany, France, Italy, the Netherlands, the United Kingdom and the United States.
The figures come from the official fee pages of each marketplace.
[RestocksAIO](https://restock.gg/tools/marketplace-fee-index), software for resellers, makes the index and maintains this repository.

**[Compare your own prices in the browser](https://disable-0001.github.io/sneaker-marketplace-fees/)**: type the price that each site offers and see where you keep the most.

[Deutsch](README.de.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md)

![Calculator: StockX or GOAT, which one pays the seller more](docs/img/en.png)

## Payout of a 250 EUR sale, in EUR

| Marketplace | ES | DE | FR | IT | NL | GB | US |
|---|---|---|---|---|---|---|---|
| StockX (Level 1) | 212.00 | 215.00 | 213.00 | 213.00 | 215.00 | 215.23 | 215.53 |
| StockX (Level 3) | 214.50 | 217.50 | 215.50 | 215.50 | 217.50 | 217.73 | 218.03 |
| Alias / GOAT (Rating 90+) | 211.85 | 214.53 | 213.64 | 211.85 | 213.64 | 214.53 | 214.53 |
| eBay (Business seller) | 226.18 | 232.05 | 218.78 | 230.28 | - | 231.15 | 230.00 |
| POIZON (US company scheme) | - | - | - | - | - | - | 229.91 |
| WeTheNew (Bank transfer) | 247.50 | 247.50 | 247.50 | 247.50 | 247.50 | - | - |

A dash means that the index has no figure. The column `note` in the CSV file gives the reason.
The WeTheNew row starts from an offer that WeTheNew accepts, not from a price that a buyer pays. Do not compare it directly with the other rows.

The file [data.csv](data.csv) also holds the payouts for sales of 150 EUR and 500 EUR.

## StockX or GOAT: which one pays more?

For the same sale price, the answer depends on the country of the seller, the seller level and the price of the pair.
StockX Level 1 takes 9% plus 3% for the payment. Alias (the seller app of GOAT) takes 9.5% plus 2.9% for the cash-out, for a seller with a rating of 90 or more. Both add a fixed amount that depends on the country.

| Seller in | StockX Level 1 takes | GOAT / Alias takes | Which one pays more (sales of 150 to 500 EUR) |
|---|---|---|---|
| Spain | 12% + 8.00 EUR | 12.4% + 7.15 EUR | GOAT below 212.50 EUR, StockX above |
| Germany | 12% + 5.00 EUR | 12.4% + 4.47 EUR | StockX |
| France | 12% + 7.00 EUR | 12.4% + 5.36 EUR | GOAT below 410 EUR, StockX above |
| Italy | 12% + 7.00 EUR | 12.4% + 7.15 EUR | StockX |
| Netherlands | 12% + 5.00 EUR | 12.4% + 5.36 EUR | StockX |
| United Kingdom | 12% + 4.77 EUR | 12.4% + 4.47 EUR | StockX |
| United States | 12% + 4.47 EUR | 12.4% + 4.47 EUR | StockX |

We calculated the fixed amounts and the turning points from [data.csv](data.csv). Amounts in pounds and dollars are converted to EUR at the ECB rate of 26 October 2026.
The difference is small: at most 1.04 EUR on a pair of 150 EUR and 2.36 EUR on a pair of 500 EUR. The price that a buyer pays on each site usually matters more than the fee, so compare the highest offers too.

StockX Level 3 takes one point less (11%). With Level 3, StockX pays more than GOAT in all seven countries for sales of 150 to 500 EUR.

## Compare the payouts of your own sale

[payout.py](payout.py) needs Python 3.8 or later and no packages:

```sh
python payout.py 220 --country ES --cost 160
```

```
WeTheNew (Bank transfer)            217.50 EUR  profit    57.50  fees checked 2026-09-28
eBay (Business seller)              198.99 EUR  profit    38.99  fees checked 2026-10-09
StockX (Level 3)                    187.80 EUR  profit    27.80  fees checked 2026-11-18
StockX (Level 1)                    185.60 EUR  profit    25.60  fees checked 2026-11-18
Alias / GOAT (Rating 90+)           185.57 EUR  profit    25.57  fees checked 2026-09-28
eBay: you pay the postage on top. WeTheNew: the price is an offer that WeTheNew accepts, not a buyer price.
```

It covers sales of 150 to 500 EUR. Below that, minimum fees change the result: use the calculators for [GOAT and Alias](https://restock.gg/tools/goat-fee-calculator) and [all marketplaces](https://restock.gg/tools/marketplace-fee-index).

The same comparison as a skill for Claude Code, Cursor and other AI assistants:

```sh
npx skills add disable-0001/sneaker-marketplace-fees
```

## Columns

| Column | Meaning |
|---|---|
| `seller_country` | Country of the seller (ISO code) |
| `marketplace`, `variant` | Marketplace, and the seller level or type |
| `sale_price_eur` | Sale price in EUR |
| `payout_eur`, `fees_eur`, `kept_pct` | Amount that the seller keeps, total fees, and share of the price that the seller keeps |
| `fees_checked` | Date of the last check of the official fee page |
| `fx_date` | Date of the exchange rate |
| `note` | Reason for an empty figure |

## Limits

- Fees change. Read `fees_checked` before you use a figure, and check the marketplace before you list.
- The index does not include income tax, VAT returns or the cost of the pair. For the VAT under the EU margin scheme, use [vat-margin-scheme-calculator](https://github.com/disable-0001/vat-margin-scheme-calculator).
- KLEKT is not in this copy. Its operator has been in administration since 27 October 2026 ([The Gazette, notice 5242152](https://www.thegazette.co.uk/notice/5242152)).
- The method is on the [methodology page](https://restock.gg/tools/marketplace-fee-index/methodology).

## Record your own sales

The free spreadsheet [reseller-inventory-tracker](https://github.com/disable-0001/reseller-inventory-tracker) (Google Sheets, Excel) calculates payout, profit and ROI for each pair from the fees of the order.

To see the current StockX and GOAT asks for each size, use the script [stockx-goat-price-compare](https://github.com/disable-0001/stockx-goat-price-compare) (it needs a Barcodes.gg API token).

## Use and citation

You can use the figures for free in articles and other editorial work, with a link to RestocksAIO.

> RestocksAIO marketplace fee index, https://restock.gg/tools/marketplace-fee-index

Corrections: open an issue or write to hello@restock.gg.
