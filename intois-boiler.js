/* Intois boiler media | v0.3.0 | https://github.com/intois-russia/electric-boilers
   The compact index is generated from media.json so file:// works offline. */
(() => {
  'use strict'
  if (customElements.get('intois-boiler')) return
  const root = new URL('.', document.currentScript.src)
  const { models, galleries } = {
  "models": {
    "N03": [
      "INTOIS ONE · 3 кВт",
      "one",
      "wiring/intois-89-r6.pdf",
      1,
      "Редакция 6 от 15.10.2026"
    ],
    "N04": [
      "INTOIS ONE · 4 кВт",
      "one",
      "wiring/intois-89-r6.pdf",
      2,
      "Редакция 6 от 15.10.2026"
    ],
    "N05": [
      "INTOIS ONE · 5 кВт",
      "one",
      "wiring/intois-89-r6.pdf",
      3,
      "Редакция 6 от 15.10.2026"
    ],
    "N06": [
      "INTOIS ONE · 6 кВт",
      "one",
      "wiring/intois-89-r6.pdf",
      4,
      "Редакция 6 от 15.10.2026"
    ],
    "N07": [
      "INTOIS ONE · 7,5 кВт",
      "one",
      "wiring/intois-89-r6.pdf",
      5,
      "Редакция 6 от 15.10.2026"
    ],
    "N09": [
      "INTOIS ONE · 9 кВт",
      "one",
      "wiring/intois-89-r6.pdf",
      6,
      "Редакция 6 от 15.10.2026"
    ],
    "N12": [
      "INTOIS ONE · 12 кВт",
      "one",
      "wiring/intois-89-r6.pdf",
      7,
      "Редакция 6 от 15.10.2026"
    ],
    "N15": [
      "INTOIS ONE · 15 кВт",
      "one",
      "wiring/intois-89-r6.pdf",
      8,
      "Редакция 6 от 15.10.2026"
    ],
    "N18": [
      "INTOIS ONE · 18 кВт",
      "one",
      "wiring/intois-89-r6.pdf",
      9,
      "Редакция 6 от 15.10.2026"
    ],
    "N21": [
      "INTOIS ONE · 21 кВт",
      "one",
      "wiring/intois-89-r6.pdf",
      10,
      "Редакция 6 от 15.10.2026"
    ],
    "N24": [
      "INTOIS ONE · 24 кВт",
      "one",
      "wiring/intois-89-r6.pdf",
      11,
      "Редакция 6 от 15.10.2026"
    ],
    "N27": [
      "INTOIS ONE · 27 кВт",
      "one",
      "wiring/intois-89-r6.pdf",
      12,
      "Редакция 6 от 15.10.2026"
    ],
    "N36": [
      "INTOIS ONE · 36 кВт",
      "one",
      "wiring/intois-89-r6.pdf",
      13,
      "Редакция 6 от 15.10.2026"
    ],
    "N45": [
      "INTOIS ONE · 45 кВт",
      "one",
      "wiring/intois-89-r6.pdf",
      14,
      "Редакция 6 от 15.10.2026"
    ],
    "N54": [
      "INTOIS ONE · 54 кВт",
      "one",
      "wiring/intois-89-r6.pdf",
      15,
      "Редакция 6 от 15.10.2026"
    ],
    "N68": [
      "INTOIS ONE · 68 кВт",
      "one",
      "wiring/intois-89-r6.pdf",
      16,
      "Редакция 6 от 15.10.2026"
    ],
    "CF03": [
      "INTOIS COMFORT · 3 кВт",
      "comfort",
      "wiring/intois-89-r6.pdf",
      17,
      "Редакция 6 от 15.10.2026"
    ],
    "CF04": [
      "INTOIS COMFORT · 4 кВт",
      "comfort",
      "wiring/intois-89-r6.pdf",
      18,
      "Редакция 6 от 15.10.2026"
    ],
    "CF05": [
      "INTOIS COMFORT · 5 кВт",
      "comfort",
      "wiring/intois-89-r6.pdf",
      19,
      "Редакция 6 от 15.10.2026"
    ],
    "CF06": [
      "INTOIS COMFORT · 6 кВт",
      "comfort",
      "wiring/intois-89-r6.pdf",
      20,
      "Редакция 6 от 15.10.2026"
    ],
    "CF07": [
      "INTOIS COMFORT · 7,5 кВт",
      "comfort",
      "wiring/intois-89-r6.pdf",
      21,
      "Редакция 6 от 15.10.2026"
    ],
    "CF09": [
      "INTOIS COMFORT · 9 кВт",
      "comfort",
      "wiring/intois-89-r6.pdf",
      22,
      "Редакция 6 от 15.10.2026"
    ],
    "CF12": [
      "INTOIS COMFORT · 12 кВт",
      "comfort",
      "wiring/intois-89-r6.pdf",
      23,
      "Редакция 6 от 15.10.2026"
    ],
    "CF15": [
      "INTOIS COMFORT · 15 кВт",
      "comfort",
      "wiring/intois-89-r6.pdf",
      24,
      "Редакция 6 от 15.10.2026"
    ],
    "CF18": [
      "INTOIS COMFORT · 18 кВт",
      "comfort",
      "wiring/intois-89-r6.pdf",
      25,
      "Редакция 6 от 15.10.2026"
    ],
    "CF21": [
      "INTOIS COMFORT · 21 кВт",
      "comfort",
      "wiring/intois-89-r6.pdf",
      26,
      "Редакция 6 от 15.10.2026"
    ],
    "CF24": [
      "INTOIS COMFORT · 24 кВт",
      "comfort",
      "wiring/intois-89-r6.pdf",
      27,
      "Редакция 6 от 15.10.2026"
    ],
    "CF27": [
      "INTOIS COMFORT · 27 кВт",
      "comfort",
      "wiring/intois-89-r6.pdf",
      28,
      "Редакция 6 от 15.10.2026"
    ],
    "CF36": [
      "INTOIS COMFORT · 36 кВт",
      "comfort",
      "wiring/intois-89-r6.pdf",
      29,
      "Редакция 6 от 15.10.2026"
    ],
    "CF45": [
      "INTOIS COMFORT · 45 кВт",
      "comfort",
      "wiring/intois-89-r6.pdf",
      30,
      "Редакция 6 от 15.10.2026"
    ],
    "CF54": [
      "INTOIS COMFORT · 54 кВт",
      "comfort",
      "wiring/intois-89-r6.pdf",
      31,
      "Редакция 6 от 15.10.2026"
    ],
    "CF68": [
      "INTOIS COMFORT · 68 кВт",
      "comfort",
      "wiring/intois-89-r6.pdf",
      32,
      "Редакция 6 от 15.10.2026"
    ],
    "PM03": [
      "INTOIS OPTIMA · 3 кВт",
      "optima",
      "wiring/intois-89-r6.pdf",
      33,
      "Редакция 6 от 15.10.2026"
    ],
    "PM04": [
      "INTOIS OPTIMA · 4 кВт",
      "optima",
      "wiring/intois-89-r6.pdf",
      34,
      "Редакция 6 от 15.10.2026"
    ],
    "PM05": [
      "INTOIS OPTIMA · 5 кВт",
      "optima",
      "wiring/intois-89-r6.pdf",
      35,
      "Редакция 6 от 15.10.2026"
    ],
    "PM06": [
      "INTOIS OPTIMA · 6 кВт",
      "optima",
      "wiring/intois-89-r6.pdf",
      36,
      "Редакция 6 от 15.10.2026"
    ],
    "PM07": [
      "INTOIS OPTIMA · 7,5 кВт",
      "optima",
      "wiring/intois-89-r6.pdf",
      37,
      "Редакция 6 от 15.10.2026"
    ],
    "PM09": [
      "INTOIS OPTIMA · 9 кВт",
      "optima",
      "wiring/intois-89-r6.pdf",
      38,
      "Редакция 6 от 15.10.2026"
    ],
    "PM12": [
      "INTOIS OPTIMA · 12 кВт",
      "optima",
      "wiring/intois-89-r6.pdf",
      39,
      "Редакция 6 от 15.10.2026"
    ],
    "PM15": [
      "INTOIS OPTIMA · 15 кВт",
      "optima",
      "wiring/intois-89-r6.pdf",
      40,
      "Редакция 6 от 15.10.2026"
    ],
    "PM18": [
      "INTOIS OPTIMA · 18 кВт",
      "optima",
      "wiring/intois-89-r6.pdf",
      41,
      "Редакция 6 от 15.10.2026"
    ],
    "PM21": [
      "INTOIS OPTIMA · 21 кВт",
      "optima",
      "wiring/intois-89-r6.pdf",
      42,
      "Редакция 6 от 15.10.2026"
    ],
    "PM24": [
      "INTOIS OPTIMA · 24 кВт",
      "optima",
      "wiring/intois-89-r6.pdf",
      43,
      "Редакция 6 от 15.10.2026"
    ],
    "PM27": [
      "INTOIS OPTIMA · 27 кВт",
      "optima",
      "wiring/intois-89-r6.pdf",
      44,
      "Редакция 6 от 15.10.2026"
    ],
    "PM36": [
      "INTOIS OPTIMA · 36 кВт",
      "optima",
      "wiring/intois-89-r6.pdf",
      45,
      "Редакция 6 от 15.10.2026"
    ],
    "PM45": [
      "INTOIS OPTIMA · 45 кВт",
      "optima",
      "wiring/intois-89-r6.pdf",
      46,
      "Редакция 6 от 15.10.2026"
    ],
    "PM54": [
      "INTOIS OPTIMA · 54 кВт",
      "optima",
      "wiring/intois-89-r6.pdf",
      47,
      "Редакция 6 от 15.10.2026"
    ],
    "PM68": [
      "INTOIS OPTIMA · 68 кВт",
      "optima",
      "wiring/intois-89-r6.pdf",
      48,
      "Редакция 6 от 15.10.2026"
    ],
    "N03MK": [
      "INTOIS ONE МК · 3 кВт",
      "one-mk",
      "wiring/intois-89-r6.pdf",
      49,
      "Редакция 6 от 15.10.2026"
    ],
    "N04MK": [
      "INTOIS ONE МК · 4 кВт",
      "one-mk",
      "wiring/intois-89-r6.pdf",
      50,
      "Редакция 6 от 15.10.2026"
    ],
    "N05MK": [
      "INTOIS ONE МК · 5 кВт",
      "one-mk",
      "wiring/intois-89-r6.pdf",
      51,
      "Редакция 6 от 15.10.2026"
    ],
    "N06MK": [
      "INTOIS ONE МК · 6 кВт",
      "one-mk",
      "wiring/intois-89-r6.pdf",
      52,
      "Редакция 6 от 15.10.2026"
    ],
    "N07MK": [
      "INTOIS ONE МК · 7,5 кВт",
      "one-mk",
      "wiring/intois-89-r6.pdf",
      53,
      "Редакция 6 от 15.10.2026"
    ],
    "N09MK": [
      "INTOIS ONE МК · 9 кВт",
      "one-mk",
      "wiring/intois-89-r6.pdf",
      54,
      "Редакция 6 от 15.10.2026"
    ],
    "N12MK": [
      "INTOIS ONE МК · 12 кВт",
      "one-mk",
      "wiring/intois-89-r6.pdf",
      55,
      "Редакция 6 от 15.10.2026"
    ],
    "N15MK": [
      "INTOIS ONE МК · 15 кВт",
      "one-mk",
      "wiring/intois-89-r6.pdf",
      56,
      "Редакция 6 от 15.10.2026"
    ],
    "N18MK": [
      "INTOIS ONE МК · 18 кВт",
      "one-mk",
      "wiring/intois-89-r6.pdf",
      57,
      "Редакция 6 от 15.10.2026"
    ],
    "N21MK": [
      "INTOIS ONE МК · 21 кВт",
      "one-mk",
      "wiring/intois-mk-21-24.pdf",
      1,
      "Дополнение от 21.12.2026"
    ],
    "N24MK": [
      "INTOIS ONE МК · 24 кВт",
      "one-mk",
      "wiring/intois-mk-21-24.pdf",
      2,
      "Дополнение от 21.12.2026"
    ],
    "CF03MK": [
      "INTOIS COMFORT МК · 3 кВт",
      "comfort-mk",
      "wiring/intois-89-r6.pdf",
      58,
      "Редакция 6 от 15.10.2026"
    ],
    "CF04MK": [
      "INTOIS COMFORT МК · 4 кВт",
      "comfort-mk",
      "wiring/intois-89-r6.pdf",
      59,
      "Редакция 6 от 15.10.2026"
    ],
    "CF05MK": [
      "INTOIS COMFORT МК · 5 кВт",
      "comfort-mk",
      "wiring/intois-89-r6.pdf",
      60,
      "Редакция 6 от 15.10.2026"
    ],
    "CF06MK": [
      "INTOIS COMFORT МК · 6 кВт",
      "comfort-mk",
      "wiring/intois-89-r6.pdf",
      61,
      "Редакция 6 от 15.10.2026"
    ],
    "CF07MK": [
      "INTOIS COMFORT МК · 7,5 кВт",
      "comfort-mk",
      "wiring/intois-89-r6.pdf",
      62,
      "Редакция 6 от 15.10.2026"
    ],
    "CF09MK": [
      "INTOIS COMFORT МК · 9 кВт",
      "comfort-mk",
      "wiring/intois-89-r6.pdf",
      63,
      "Редакция 6 от 15.10.2026"
    ],
    "CF12MK": [
      "INTOIS COMFORT МК · 12 кВт",
      "comfort-mk",
      "wiring/intois-89-r6.pdf",
      64,
      "Редакция 6 от 15.10.2026"
    ],
    "CF15MK": [
      "INTOIS COMFORT МК · 15 кВт",
      "comfort-mk",
      "wiring/intois-89-r6.pdf",
      65,
      "Редакция 6 от 15.10.2026"
    ],
    "CF18MK": [
      "INTOIS COMFORT МК · 18 кВт",
      "comfort-mk",
      "wiring/intois-89-r6.pdf",
      66,
      "Редакция 6 от 15.10.2026"
    ],
    "CF21MK": [
      "INTOIS COMFORT МК · 21 кВт",
      "comfort-mk",
      "wiring/intois-mk-21-24.pdf",
      3,
      "Дополнение от 21.12.2026"
    ],
    "CF24MK": [
      "INTOIS COMFORT МК · 24 кВт",
      "comfort-mk",
      "wiring/intois-mk-21-24.pdf",
      4,
      "Дополнение от 21.12.2026"
    ],
    "PM03MK": [
      "INTOIS OPTIMA МК · 3 кВт",
      "optima-mk",
      "wiring/intois-89-r6.pdf",
      67,
      "Редакция 6 от 15.10.2026"
    ],
    "PM04MK": [
      "INTOIS OPTIMA МК · 4 кВт",
      "optima-mk",
      "wiring/intois-89-r6.pdf",
      68,
      "Редакция 6 от 15.10.2026"
    ],
    "PM05MK": [
      "INTOIS OPTIMA МК · 5 кВт",
      "optima-mk",
      "wiring/intois-89-r6.pdf",
      69,
      "Редакция 6 от 15.10.2026"
    ],
    "PM06MK": [
      "INTOIS OPTIMA МК · 6 кВт",
      "optima-mk",
      "wiring/intois-89-r6.pdf",
      70,
      "Редакция 6 от 15.10.2026"
    ],
    "PM07MK": [
      "INTOIS OPTIMA МК · 7,5 кВт",
      "optima-mk",
      "wiring/intois-89-r6.pdf",
      71,
      "Редакция 6 от 15.10.2026"
    ],
    "PM09MK": [
      "INTOIS OPTIMA МК · 9 кВт",
      "optima-mk",
      "wiring/intois-89-r6.pdf",
      72,
      "Редакция 6 от 15.10.2026"
    ],
    "PM12MK": [
      "INTOIS OPTIMA МК · 12 кВт",
      "optima-mk",
      "wiring/intois-89-r6.pdf",
      73,
      "Редакция 6 от 15.10.2026"
    ],
    "PM15MK": [
      "INTOIS OPTIMA МК · 15 кВт",
      "optima-mk",
      "wiring/intois-89-r6.pdf",
      74,
      "Редакция 6 от 15.10.2026"
    ],
    "PM18MK": [
      "INTOIS OPTIMA МК · 18 кВт",
      "optima-mk",
      "wiring/intois-89-r6.pdf",
      75,
      "Редакция 6 от 15.10.2026"
    ],
    "PM21MK": [
      "INTOIS OPTIMA МК · 21 кВт",
      "optima-mk",
      "wiring/intois-mk-21-24.pdf",
      5,
      "Дополнение от 21.12.2026"
    ],
    "PM24MK": [
      "INTOIS OPTIMA МК · 24 кВт",
      "optima-mk",
      "wiring/intois-mk-21-24.pdf",
      6,
      "Дополнение от 21.12.2026"
    ],
    "N21KS": [
      "INTOIS ONE Каскад · 21 кВт",
      "one-cascade",
      "wiring/intois-89-r6.pdf",
      76,
      "Редакция 6 от 15.10.2026"
    ],
    "N24KS": [
      "INTOIS ONE Каскад · 24 кВт",
      "one-cascade",
      "wiring/intois-89-r6.pdf",
      77,
      "Редакция 6 от 15.10.2026"
    ],
    "N27KS": [
      "INTOIS ONE Каскад · 27 кВт",
      "one-cascade",
      "wiring/intois-89-r6.pdf",
      78,
      "Редакция 6 от 15.10.2026"
    ],
    "N36KS": [
      "INTOIS ONE Каскад · 36 кВт",
      "one-cascade",
      "wiring/intois-89-r6.pdf",
      79,
      "Редакция 6 от 15.10.2026"
    ],
    "N45KS": [
      "INTOIS ONE Каскад · 45 кВт",
      "one-cascade",
      "wiring/intois-89-r6.pdf",
      80,
      "Редакция 6 от 15.10.2026"
    ],
    "N54KS": [
      "INTOIS ONE Каскад · 54 кВт",
      "one-cascade",
      "wiring/intois-89-r6.pdf",
      81,
      "Редакция 6 от 15.10.2026"
    ],
    "N68KS": [
      "INTOIS ONE Каскад · 68 кВт",
      "one-cascade",
      "wiring/intois-89-r6.pdf",
      82,
      "Редакция 6 от 15.10.2026"
    ],
    "PM21KS": [
      "INTOIS OPTIMA Каскад · 21 кВт",
      "optima-cascade",
      "wiring/intois-89-r6.pdf",
      83,
      "Редакция 6 от 15.10.2026"
    ],
    "PM24KS": [
      "INTOIS OPTIMA Каскад · 24 кВт",
      "optima-cascade",
      "wiring/intois-89-r6.pdf",
      84,
      "Редакция 6 от 15.10.2026"
    ],
    "PM27KS": [
      "INTOIS OPTIMA Каскад · 27 кВт",
      "optima-cascade",
      "wiring/intois-89-r6.pdf",
      85,
      "Редакция 6 от 15.10.2026"
    ],
    "PM36KS": [
      "INTOIS OPTIMA Каскад · 36 кВт",
      "optima-cascade",
      "wiring/intois-89-r6.pdf",
      86,
      "Редакция 6 от 15.10.2026"
    ],
    "PM45KS": [
      "INTOIS OPTIMA Каскад · 45 кВт",
      "optima-cascade",
      "wiring/intois-89-r6.pdf",
      87,
      "Редакция 6 от 15.10.2026"
    ],
    "PM54KS": [
      "INTOIS OPTIMA Каскад · 54 кВт",
      "optima-cascade",
      "wiring/intois-89-r6.pdf",
      88,
      "Редакция 6 от 15.10.2026"
    ],
    "PM68KS": [
      "INTOIS OPTIMA Каскад · 68 кВт",
      "optima-cascade",
      "wiring/intois-89-r6.pdf",
      89,
      "Редакция 6 от 15.10.2026"
    ]
  },
  "galleries": {
    "one": [
      [
        "Вид спереди",
        "renders/one-front.jpg"
      ],
      [
        "Ракурс слева",
        "renders/one-left.jpg"
      ],
      [
        "Ракурс справа",
        "renders/one-right.jpg"
      ],
      [
        "Без кожуха",
        "renders/one-open.jpg"
      ],
      [
        "Клеммник",
        "renders/one-terminals.jpg"
      ],
      [
        "Без кожуха, сбоку",
        "renders/one-open-angle.jpg"
      ],
      [
        "Панель управления",
        "renders/one-panel.jpg"
      ]
    ],
    "comfort": [
      [
        "Вид спереди",
        "renders/comfort-front.png"
      ],
      [
        "Ракурс слева",
        "renders/comfort-left.png"
      ],
      [
        "Ракурс справа",
        "renders/comfort-right.png"
      ],
      [
        "Без кожуха, сбоку",
        "renders/comfort-open-angle.png"
      ],
      [
        "Без кожуха",
        "renders/comfort-open.png"
      ],
      [
        "Панель управления",
        "renders/comfort-panel.png"
      ]
    ],
    "optima": [
      [
        "Вид спереди",
        "renders/optima-front.jpg"
      ],
      [
        "Ракурс слева",
        "renders/optima-left.jpg"
      ],
      [
        "Ракурс справа",
        "renders/optima-right.jpg"
      ],
      [
        "Без кожуха",
        "renders/optima-open.jpg"
      ],
      [
        "Без кожуха, сбоку",
        "renders/optima-open-angle.jpg"
      ],
      [
        "Панель управления",
        "renders/optima-panel.jpg"
      ]
    ],
    "one-mk": [
      [
        "Вид спереди",
        "renders/one-mk-front.jpg"
      ],
      [
        "Ракурс слева",
        "renders/one-mk-left.jpg"
      ],
      [
        "Ракурс справа",
        "renders/one-mk-right.jpg"
      ],
      [
        "Подключения снизу",
        "renders/one-mk-bottom.jpg"
      ],
      [
        "Без кожуха",
        "renders/one-mk-open.jpg"
      ],
      [
        "Без кожуха, сбоку",
        "renders/one-mk-open-angle.jpg"
      ],
      [
        "Панель управления",
        "renders/one-panel.jpg"
      ],
      [
        "Насос и бак",
        "renders/one-mk-pump.jpg"
      ]
    ],
    "comfort-mk": [
      [
        "Вид спереди",
        "renders/comfort-mk-front.jpg"
      ],
      [
        "Ракурс слева",
        "renders/comfort-mk-left.jpg"
      ],
      [
        "Ракурс справа",
        "renders/comfort-mk-right.jpg"
      ],
      [
        "Подключения снизу",
        "renders/comfort-mk-bottom.jpg"
      ],
      [
        "Без кожуха",
        "renders/comfort-mk-open.jpg"
      ],
      [
        "Без кожуха, сбоку",
        "renders/comfort-mk-open-angle.jpg"
      ],
      [
        "Блок управления",
        "renders/comfort-mk-controller.jpg"
      ],
      [
        "Панель управления",
        "renders/comfort-mk-panel.jpg"
      ]
    ],
    "optima-mk": [
      [
        "Вид спереди",
        "renders/optima-mk-front.jpg"
      ],
      [
        "Ракурс слева",
        "renders/optima-mk-left.jpg"
      ],
      [
        "Подключения снизу",
        "renders/optima-mk-bottom.jpg"
      ],
      [
        "Без кожуха, сбоку",
        "renders/optima-mk-open-angle.jpg"
      ],
      [
        "Без кожуха",
        "renders/optima-mk-open.jpg"
      ],
      [
        "Блок управления",
        "renders/optima-mk-controller.jpg"
      ]
    ],
    "one-cascade": [
      [
        "Вид спереди",
        "renders/one-cascade-front.jpg"
      ],
      [
        "Ракурс слева",
        "renders/one-cascade-left.jpg"
      ],
      [
        "Ракурс справа",
        "renders/one-cascade-right.jpg"
      ],
      [
        "Без кожуха",
        "renders/one-cascade-open.jpg"
      ],
      [
        "Без кожуха, сбоку",
        "renders/one-cascade-open-angle.jpg"
      ],
      [
        "Панель управления",
        "renders/one-panel.jpg"
      ]
    ],
    "optima-cascade": [
      [
        "Вид спереди",
        "renders/optima-cascade-front.jpg"
      ],
      [
        "Ракурс слева",
        "renders/optima-cascade-left.jpg"
      ],
      [
        "Ракурс справа",
        "renders/optima-cascade-right.jpg"
      ],
      [
        "Без кожуха",
        "renders/optima-cascade-open.jpg"
      ],
      [
        "Без кожуха, сбоку",
        "renders/optima-cascade-open-angle.jpg"
      ]
    ]
  }
}
  const source = 'https://github.com/intois-russia/electric-boilers'
  const asset = path => new URL(path, root).href
  const link = (url, name, cls = '') => {
    const a = document.createElement('a')
    a.href = url
    a.target = '_blank'
    a.rel = 'noopener noreferrer'
    a.textContent = name
    a.className = cls
    return a
  }
  const styles = `
    :host{display:block;color:#182a3d;font:15px/1.45 system-ui,Arial,sans-serif;container-type:inline-size}
    *{box-sizing:border-box} h2,p,figure{margin:0} a{color:inherit;text-underline-offset:3px}
    a:focus-visible,button:focus-visible{outline:3px solid #2273bc;outline-offset:3px}
    article{border-radius:18px;background:#fff;border:1px solid #d6dee6;overflow:hidden}
    header,footer,.title{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
    header{padding:21px 26px;border-bottom:1px solid #e1e7eb}
    h2{font-size:clamp(20px,3.2cqw,26px);font-weight:680;line-height:1.24;letter-spacing:-.03em}
    .sku{font:650 15px/1.5 ui-monospace,monospace;color:#ac1820;background:#fff1f1;padding:5px 12px;border-radius:6px}
    .body{display:grid;grid-template-columns:29% 1fr;align-items:start;gap:24px;padding:24px}
    img{display:block;width:100%;height:auto}.hero{max-width:330px;margin:auto}.hero img{aspect-ratio:4/5;object-fit:contain;border-radius:9px}
    .views{display:grid;grid-template-columns:repeat(4,1fr);gap:7px;margin-top:12px}
    button{min-width:0;background:#fff;cursor:pointer;border:1px solid #d5dfe6;padding:2px;border-radius:6px}
    button:hover{border-color:#536979}button[aria-pressed=true]{border:2px solid #b0141c;padding:1px}
    button img{width:100%;aspect-ratio:4/5;object-fit:contain;border-radius:3px}
    .title{margin-bottom:14px;font-size:16px}.sheet{display:block;border:1px solid #dce1e6;border-radius:9px;overflow:hidden;cursor:zoom-in}
    .sheet img{aspect-ratio:2143/1516;object-fit:contain}.notes,footer,.view{color:#4a6072;font-size:13px}
    .notes{margin-top:14px}.view{text-align:center;margin-top:8px}.file{font-weight:630;font-size:14px;color:#a60c14}
    footer{border-top:1px solid #dfe6eb;padding:15px 24px;background:#f8fafc}
    @container(max-width:680px){.body{grid-template-columns:1fr;padding:16px;gap:20px} header,footer{padding:16px}.views{grid-template-columns:repeat(6,1fr)}.hero{max-width:275px}.title{font-size:14px}}
    @media print{.body{display:block;padding:0}.hero,.file{display:none}header,footer{padding:7px}article{border:0}.sheet img{max-height:68vh}}
  `
  class IntoisBoiler extends HTMLElement {
    static get observedAttributes() { return ['sku'] }
    static get catalog() {
      return Object.entries(models).map(([sku, [label, group]]) => ({ sku, label, group }))
    }
    constructor() { super(); this.attachShadow({ mode: 'open' }) }
    connectedCallback() { this.render() }
    attributeChangedCallback() { if (this.isConnected) this.render() }
    render() {
      const sku = (this.getAttribute('sku') || '').trim().toUpperCase()
      const box = this.shadowRoot
      if (!Object.prototype.hasOwnProperty.call(models, sku)) {
        box.textContent = 'Артикул ИНТОИС не найден. Проверьте код модели.'
        return
      }
      const [name, group, file, page, edition] = models[sku]
      const views = galleries[group]
      box.innerHTML = `<style>${styles}</style><article>
        <header><h2></h2><span class="sku"></span></header>
        <div class="body">
          <figure class="hero"><a class="full" target="_blank" rel="noopener noreferrer"><img width="600" height="750"></a>
            <figcaption class="view" aria-live="polite"></figcaption><div role="group" aria-label="Ракурсы" class="views"></div>
          </figure>
          <div class="right"><div class="title"><strong>Схема электрических соединений</strong></div>
          <p class="notes"></p></div>
        </div><footer><span>Изображения и схема © </span><span>Сверьте исполнение и паспорт конкретного котла.</span></footer>
      </article>`
      const get = selector => box.querySelector(selector)
      get('h2').textContent = name
      get('.sku').textContent = sku
      const buttons = views.map(([title, path], i) => {
        const b = document.createElement('button')
        b.type = 'button'
        b.title = title
        b.setAttribute('aria-label', title)
        const im = new Image()
        im.alt = ''
        im.src = asset(path)
        b.append(im)
        b.addEventListener('click', () => show(i))
        get('.views').append(b)
        return b
      })
      const show = i => {
        const [title, path] = views[i]
        get('.full').href = asset(path)
        get('.full img').alt = name + '. ' + title
        get('.full img').src = asset(path)
        get('.view').textContent = title
        buttons.forEach((b, j) => b.setAttribute('aria-pressed', String(i === j)))
      }
      show(0)
      const st = link(asset('wiring/' + sku + '.webp'), '', 'sheet')
      const im = new Image()
      im.alt = 'Электрическая схема ' + name + ', ' + sku
      im.src = st.href
      st.append(im)
      get('.right').insertBefore(st, get('.notes'))
      get('.title').append(link(asset(file) + '#page=' + page, 'PDF A3 · лист ' + page + ' ↗', 'file'))
      get('.notes').textContent = edition + ' · Лист ' + page + '. Нажмите на схему, чтобы открыть её целиком. Изображения показывают серию.'
      get('footer span').append(link(source, 'ИНТОИС'))
    }
  }
  customElements.define('intois-boiler', IntoisBoiler)
})()
