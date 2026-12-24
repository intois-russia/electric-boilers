"""Shortlist single Intois boilers by model rating. Python 3.9+, no dependencies."""
import argparse
import json
import math
from pathlib import Path

CATALOG = json.loads(Path(__file__).with_name("boilers.json").read_text(encoding="utf-8"))
FEATURES = ("dhw_valve_control", "daily_schedule", "weather_control", "night_tariff_mode")


def shortlist(required_kw, supply_v, max_boiler_kw, variant="any", features=()):
    """Return all tied smallest qualifying ratings, never infer a cascade."""
    for x in (required_kw, max_boiler_kw):
        if type(x) not in (int, float) or not math.isfinite(x) or x <= 0:
            raise ValueError("Укажите положительную конечную мощность в кВт.")
    if supply_v not in (220, 380) or variant not in ("any", "standard", "MK"):
        raise ValueError("Проверьте напряжение конкретной линии и исполнение.")
    requested = set(features)
    if requested.difference(FEATURES):
        raise ValueError("Неизвестная функция.")
    matches = [
        m for m in CATALOG["models"]
        if m.get("selection") != "manual_only" and m["supply_v"] == supply_v
        and (variant == "any" or m["variant"] == variant)
        and required_kw <= m["model_power_kw"] <= max_boiler_kw
        and all(m[key] is True for key in requested)
    ]
    rating = min((m["model_power_kw"] for m in matches), default=None)
    return {
        "status": "preliminary" if matches else "no_match",
        "catalog_version": CATALOG["version"],
        "note": CATALOG["purpose"] if matches else "Нет подтверждённой модели для автоматического подбора. Проверьте ограничения и модели ручного подбора в каталоге.",
        "models": [m for m in matches if m["model_power_kw"] == rating],
    }


def main():
    parser = argparse.ArgumentParser(description=CATALOG["purpose"])
    parser.add_argument("--required-kw", type=float, required=True, help="Требуемый номинал с учётом расчёта проектировщика")
    parser.add_argument("--supply-v", type=int, required=True, choices=(220, 380), help="Напряжение линии котла")
    parser.add_argument("--max-boiler-kw", type=float, required=True, help="Допустимый номинал котла в проекте")
    parser.add_argument("--variant", choices=("any", "standard", "MK"), default="any")
    parser.add_argument("--require", action="append", choices=FEATURES, default=[])
    args = parser.parse_args()
    try:
        result = shortlist(args.required_kw, args.supply_v, args.max_boiler_kw, args.variant, args.require)
    except ValueError as exc:
        parser.error(str(exc))
    print(json.dumps(result, indent=2, ensure_ascii=False))


if __name__ == "__main__":
    main()
