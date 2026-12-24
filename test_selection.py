import csv
import unittest
from pathlib import Path
from selection import CATALOG, shortlist


def choose(*args):
    return [m["sku"] for m in shortlist(*args)["models"]]


class SelectionTests(unittest.TestCase):
    def test_inventory(self):
        items = CATALOG["models"]
        self.assertEqual(len(items), 87)
        self.assertEqual(len({m["sku"] for m in items}), 87)
        for series in ("One", "Comfort", "Optima"):
            for variant in ("standard", "MK"):
                powers = [3, 4, 5, 6, 7.5, 9, 12, 15, 18, 21, 24]
                if variant == "standard":
                    powers += [27, 36, 42, 48, 54, 63, 72]
                self.assertEqual(sorted(m["model_power_kw"] for m in items
                                        if m["series"] == series and m["variant"] == variant), powers)

    def test_every_model_selectable_at_rating(self):
        for m in CATALOG["models"]:
            kw = m["model_power_kw"]
            if kw in (42, 48, 63, 72):
                self.assertEqual(m["selection"], "manual_only")
                self.assertIsNone(m["supply_v"])
                self.assertEqual(choose(kw, 380, kw), [])
                continue
            self.assertIn(m["sku"], choose(kw, m["supply_v"], kw, m["variant"]))

    def test_cascades_separate(self):
        with Path(__file__).with_name("cascades.csv").open(encoding="utf-8", newline="") as f:
            items = list(csv.DictReader(f))
        self.assertEqual(len(set(x["sku"] for x in items)), 18)
        self.assertTrue(all(x["selection"] == "manual_only" for x in items))
        self.assertFalse(set(x["sku"] for x in items) & {m["sku"] for m in CATALOG["models"]})

    def test_retail_list(self):
        def read_rows(name):
            with Path(__file__).with_name(name).open(encoding="utf-8", newline="") as src:
                return list(csv.DictReader(src))

        prices = read_rows("prices.csv")
        self.assertEqual(len(prices), 107)
        amounts = {row["sku"]: int(row["rrp_rub"]) for row in prices}
        self.assertEqual(len(amounts), len(prices))
        self.assertEqual(amounts.pop("ST9"), 1500)
        self.assertEqual(amounts.pop("GSM99"), 15900)
        products = CATALOG["models"] + read_rows("cascades.csv")
        self.assertEqual(amounts, {m["sku"]: int(m["rrp_rub"]) for m in products})
        self.assertTrue(all(int(m["model_power_kw"]) not in (45, 68) for m in products))
        self.assertEqual([amounts[x + "54"] for x in ["N", "CF", "PM"]], [89900, 99900, 109900])
        self.assertEqual([amounts[x + "54KS"] for x in ["N", "PM"]], [92900, 112900])

    def test_controls(self):
        self.assertEqual(choose(8, 380, 12, "MK", ["dhw_valve_control"]), ["CF09MK", "PM09MK"])
        self.assertEqual(choose(11, 380, 15, "MK", ["night_tariff_mode"]), ["PM12MK"])

    def test_power_and_supply(self):
        self.assertEqual(choose(6, 220, 6, "standard"), ["N06", "CF06", "PM06"])
        self.assertEqual(choose(7.5, 380, 7.5, "MK"), ["N07MK", "CF07MK", "PM07MK"])
        self.assertEqual(choose(6.01, 220, 15), [])
        self.assertEqual(choose(9.01, 380, 11.99), [])
        self.assertEqual(choose(24.1, 380, 27, "MK"), [])
        self.assertEqual(choose(69, 380, 100), [])

    def test_mk_extension(self):
        self.assertEqual(choose(21, 380, 27, "MK"), ["N21MK", "CF21MK", "PM21MK"])
        self.assertEqual(choose(22, 380, 24, "MK", ["daily_schedule"]), ["PM24MK"])
        self.assertEqual(choose(21, 220, 24, "MK"), [])
        self.assertEqual(choose(21.1, 380, 23.9, "MK"), [])
        expected = {"N21MK": 74900, "N24MK": 77900, "CF21MK": 85900,
                    "CF24MK": 88900, "PM21MK": 94900, "PM24MK": 97900}
        new = [m for m in CATALOG["models"] if m["variant"] == "MK" and m["model_power_kw"] > 18]
        self.assertEqual({m["sku"]: m["rrp_rub"] for m in new}, expected)
        for m in new:
            self.assertIsNone(m["manual_url"])
            self.assertIn("electrical_design", m["verify"])

    def test_missing_data(self):
        by_sku = {x["sku"]: x for x in CATALOG["models"]}
        self.assertIsNone(by_sku["PM09MK"]["vessel_l"])
        self.assertEqual(by_sku["CF09MK"]["heating_setpoint_c"], [5, 80])
        self.assertEqual(by_sku["CF09MK"]["max_operating_c"], 85)

    def test_invalid(self):
        for val in [0, -1, float("nan"), float("inf"), True, "9"]:
            with self.assertRaises(ValueError):
                shortlist(val, 380, 12)
        with self.assertRaises(ValueError):
            shortlist(6, 230, 15)
        with self.assertRaises(ValueError):
            shortlist(9, 380, 9, "MK", ["wrong"])


if __name__ == "__main__":
    unittest.main()
