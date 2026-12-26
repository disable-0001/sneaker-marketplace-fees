"""python test_payout.py"""
import csv
from pathlib import Path

from payout import payouts

here = Path(__file__).parent
for name in ("payout.py", "data.csv"):
    assert (here / name).read_bytes() == (here / "skills/compare-sneaker-payouts/scripts" / name).read_bytes(), f"copy {name} into the skill"

# Each published figure comes back unchanged.
for row in csv.DictReader(open(here / "data.csv", encoding="utf-8")):
    if row["payout_eur"]:
        found = {(s, v): p for s, v, p, _ in payouts(float(row["sale_price_eur"]), row["seller_country"])}
        assert found[row["marketplace"], row["variant"]] == float(row["payout_eur"]), row

# The turning points of the StockX and GOAT table in the README.
for country, price in {"ES": 212.5, "FR": 410}.items():
    values = {(s, v): p for s, v, p, _ in payouts(price, country)}
    assert abs(values["StockX", "Level 1"] - values["Alias / GOAT", "Rating 90+"]) <= 0.02, country
for wrong in (149, 501):
    try:
        payouts(wrong, "ES")
    except ValueError:
        continue
    raise AssertionError("no guess outside the table")
print("ok")
