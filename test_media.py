"""Verify the Intois asset index with the Python standard library."""
import csv
import json
from pathlib import Path
import unittest

ROOT = Path(__file__).resolve().parent
CATALOG = json.loads((ROOT / "boilers.json").read_text(encoding="utf-8"))
MEDIA = json.loads((ROOT / "media.json").read_text(encoding="utf-8"))
with (ROOT / "cascades.csv").open(encoding="utf-8", newline="") as src:
    ITEMS = CATALOG["models"] + list(csv.DictReader(src))


class MediaTests(unittest.TestCase):
    def test_sku_mapping(self):
        items = MEDIA["models"]
        self.assertEqual(MEDIA["version"], CATALOG["version"])
        self.assertEqual(len(items), 85)
        self.assertEqual(len(MEDIA["archive"]), 10)
        self.assertFalse(set(MEDIA["archive"]) & {m["sku"] for m in ITEMS})
        pending = {m["sku"] for m in ITEMS if int(m["model_power_kw"]) in (42, 48, 63, 72)}
        self.assertEqual(len(pending), 20)
        self.assertEqual(set(items), {m["sku"] for m in ITEMS} - pending)
        self.assertEqual(MEDIA["base_url"].split("/")[-2], "v" + MEDIA["asset_version"])
        for row in ITEMS:
            sku = row["sku"]
            if sku in pending:
                self.assertTrue(row["render_url"])
                for key in ("wiring_diagram_url", "wiring_pdf_url", "wiring_pdf_page"):
                    self.assertFalse(row[key])
                continue
            item = items[sku]
            with self.subTest(sku=sku):
                suffix = "-mk" if sku.endswith("MK") else "-cascade" if sku.endswith("KS") else ""
                self.assertEqual(item["gallery"], row["series"].lower() + suffix)
                self.assertEqual(item["product_url"], row["product_url"])
                self.assertEqual(item["diagram"], "wiring/" + sku + ".webp")
                self.assertEqual(item["front"], MEDIA["galleries"][item["gallery"]][0]["path"])
                for key, field in (("front", "render_url"), ("diagram", "wiring_diagram_url"),
                                   ("pdf", "wiring_pdf_url")):
                    self.assertEqual(MEDIA["base_url"] + item[key], row[field])
                self.assertEqual(item["page"], int(row["wiring_pdf_page"]))
                self.assertEqual((ROOT / item["diagram"]).read_bytes()[8:12], b"WEBP")

    def test_a3_sheets(self):
        edition = "wiring/intois-89-r6.pdf"
        addendum = "wiring/intois-mk-21-24.pdf"
        mapped = {(m["pdf"], m["page"]) for m in {**MEDIA["models"], **MEDIA["archive"]}.values()}
        expected = {(file, n) for file, count in [(edition, 89), (addendum, 6)]
                    for n in range(1, count + 1)}
        self.assertEqual(mapped, expected)
        for file in (edition, addendum):
            self.assertTrue((ROOT / file).read_bytes().startswith(b"%PDF-"))
        new = ["N21MK", "N24MK", "CF21MK", "CF24MK", "PM21MK", "PM24MK"]
        for page, sku in enumerate(new, 1):
            item = MEDIA["models"][sku]
            self.assertEqual((item["pdf"], item["page"]), (addendum, page))
            self.assertEqual(item["heating_elements_kw"], [7 if "21" in sku else 8] * 3)
            row = next(m for m in ITEMS if m["sku"] == sku)
            self.assertEqual(row["heating_elements_kw"], item["heating_elements_kw"])
            self.assertEqual(sum(row["heating_elements_kw"]), row["model_power_kw"])

    def test_images(self):
        groups = MEDIA["galleries"]
        self.assertEqual(len(groups), 8)
        used = set()
        for views in groups.values():
            self.assertEqual(views[0]["view"], "front")
            for v in views:
                self.assertTrue(v["source_url"].startswith("https://intois.ru/"))
                self.assertEqual((v["width"], v["height"]), (600, 750))
                self.assertTrue((ROOT / v["path"]).read_bytes().startswith((b"\xff\xd8", b"\x89PNG")))
                used.add(v["path"])
        self.assertEqual(len(used), 50)
        self.assertEqual(used, {f.relative_to(ROOT).as_posix() for f in (ROOT / "renders").glob("*")
                                if f.suffix in {".jpg", ".png"}})

    def test_component_index(self):
        script = (ROOT / "intois-boiler.js").read_text(encoding="utf-8")
        index, _ = json.JSONDecoder().raw_decode(script.split("const { models, galleries } = ", 1)[1])
        self.assertEqual(set(index["models"]), set(MEDIA["models"]) | set(MEDIA["archive"]))
        for sku, m in MEDIA["models"].items():
            self.assertEqual(index["models"][sku][:4], [m[k] for k in ("label", "gallery", "pdf", "page")])
        self.assertEqual(index["galleries"], {
            key: [[x["alt"], x["path"]] for x in group] for key, group in MEDIA["galleries"].items()
        })


if __name__ == "__main__":
    unittest.main()
