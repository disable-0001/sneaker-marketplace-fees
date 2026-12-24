# Sneaker marketplace fees and seller payouts

What a sneaker seller keeps after a sale on StockX, Alias / GOAT, eBay, POIZON and WeTheNew, for sellers in Spain, Germany, France, Italy, the Netherlands, the United Kingdom and the United States.
The figures come from the official fee pages of each marketplace.
[RestocksAIO](https://restock.gg/tools/marketplace-fee-index), software for resellers, makes the index and maintains this repository.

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

## How to compare StockX and GOAT payouts

1. Take the same sale price on both sites.
2. Subtract the transaction fee of your seller level, the payment fee and the shipping fee for your country.
3. Compare the amount that you receive, not the fee percentage. A fixed shipping fee weighs more on a cheap pair.

At 250 EUR, a StockX Level 1 seller in Spain keeps 212.00 EUR, and an Alias seller with a rating of 90 or more keeps 211.85 EUR.
Calculators for other prices: [GOAT and Alias](https://restock.gg/tools/goat-fee-calculator) and [all marketplaces](https://restock.gg/tools/marketplace-fee-index).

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
- The index does not include income tax, VAT returns or the cost of the pair.
- KLEKT is not in this copy. Its operator has been in administration since 27 October 2026 ([The Gazette, notice 5242152](https://www.thegazette.co.uk/notice/5242152)).
- The method is on the [methodology page](https://restock.gg/tools/marketplace-fee-index/methodology).

## Use and citation

You can use the figures for free in articles and other editorial work, with a link to RestocksAIO.

> RestocksAIO marketplace fee index, https://restock.gg/tools/marketplace-fee-index

Corrections: open an issue or write to hello@restock.gg.
