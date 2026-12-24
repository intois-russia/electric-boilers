# Схемы и рендеры для проектов

**[Скачать весь комплект](https://github.com/intois-russia/electric-boilers/archive/refs/heads/main.zip)** · [Индекс JSON](media.json) · [95 отдельных PDF в ZIP](https://github.com/intois-russia/electric-boilers/releases/download/v0.3.0/intois-wiring-A3-v0.3.0.zip) · [Условия использования](MEDIA-TERMS.md)

Галерея содержит 85 актуальных и 10 архивных схем. Сверяйте доступные к заказу артикулы по [розничному прайсу](prices.csv). Для моделей 42, 48, 63 и 72 кВт схемы пока не опубликованы.

В распакованном архиве откройте [media.html](media.html) и введите артикул. Нажмите миниатюру для смены ракурса, схему для увеличения или ссылку PDF для печати. Если просмотрщик открывает сборник с первой страницы, перейдите к указанному номеру листа.

## Вставить карточку в HTML

Скопируйте [intois-boiler.js](intois-boiler.js) и папки [renders](renders) и [wiring](wiring) на свой сайт. Сохраните расположение папок относительно файла скрипта. Вызовите компонент с заводским артикулом.

```html
<script src="./intois-boiler.js"></script>
<intois-boiler sku="CF24MK"></intois-boiler>
```

Скрипт подключается один раз. Чтобы показать другой котёл, поменяйте атрибут `sku`. Компонент включает подпись со ссылкой на ИНТОИС. Для неизвестного артикула он покажет сообщение об ошибке.

## Вставить только изображение или схему

Пример для миникотельной Comfort MK 24 кВт. Путь до файлов можно задать относительно страницы своего проекта.

```html
<figure>
  <img src="./renders/comfort-mk-front.jpg" alt="Intois Comfort MK" width="240" height="300">
  <a href="./wiring/CF24MK.webp">
    <img src="./wiring/CF24MK.webp" alt="Электрическая схема CF24MK" style="max-width:100%;height:auto">
  </a>
  <figcaption>Источник <a href="https://github.com/intois-russia/electric-boilers">ИНТОИС</a></figcaption>
</figure>
```

## Выбрать материал по артикулу

Ключом в [media.json](media.json) служит точный артикул `sku` из [boilers.json](boilers.json) или [cascades.csv](cascades.csv). Для 85 действующих моделей со схемами доступны ссылки в полях `render_url`, `wiring_diagram_url`, `wiring_pdf_url` и номер страницы `wiring_pdf_page`.

```js
const url = 'https://raw.githubusercontent.com/intois-russia/electric-boilers/refs/heads/main/media.json'
const response = await fetch(url)
if (!response.ok) throw new Error('Каталог недоступен')
const index = await response.json()
const item = index.models['CF24MK']
if (!item) throw new Error('Неизвестный артикул')
const views = index.galleries[item.gallery].map(v => new URL(v.path, index.base_url).href)
const diagram = new URL(item.diagram, index.base_url).href
const pdf = new URL(item.pdf, index.base_url).href + '#page=' + item.page
```

Индекс хранит относительные пути. При локальной поставке используйте их от корня проекта. Поле `base_url` закреплено за v0.3.0. Для регулярного обновления загружайте [актуальный индекс из main](https://raw.githubusercontent.com/intois-russia/electric-boilers/refs/heads/main/media.json) и используйте базовый адрес из полученной версии.

| Серия | Вид спереди | Ракурсов | Пример артикула | Лист |
| --- | --- | ---: | --- | --- |
| One | [<img src="renders/one-front.jpg" width="80" alt="One">](renders/one-front.jpg) | 7 | N09 | [Схема](wiring/N09.webp) |
| Comfort | [<img src="renders/comfort-front.png" width="80" alt="Comfort">](renders/comfort-front.png) | 6 | CF09 | [Схема](wiring/CF09.webp) |
| Optima | [<img src="renders/optima-front.jpg" width="80" alt="Optima">](renders/optima-front.jpg) | 6 | PM09 | [Схема](wiring/PM09.webp) |
| One MK | [<img src="renders/one-mk-front.jpg" width="80" alt="One MK">](renders/one-mk-front.jpg) | 8 | N21MK | [Схема](wiring/N21MK.webp) |
| Comfort MK | [<img src="renders/comfort-mk-front.jpg" width="80" alt="Comfort MK">](renders/comfort-mk-front.jpg) | 8 | CF24MK | [Схема](wiring/CF24MK.webp) |
| Optima MK | [<img src="renders/optima-mk-front.jpg" width="80" alt="Optima MK">](renders/optima-mk-front.jpg) | 6 | PM24MK | [Схема](wiring/PM24MK.webp) |
| One Каскад | [<img src="renders/one-cascade-front.jpg" width="80" alt="One Каскад">](renders/one-cascade-front.jpg) | 6 | N36KS | [Схема](wiring/N36KS.webp) |
| Optima Каскад | [<img src="renders/optima-cascade-front.jpg" width="80" alt="Optima Каскад">](renders/optima-cascade-front.jpg) | 5 | PM36KS | [Схема](wiring/PM36KS.webp) |

Одна и та же панель One встречается в трёх галереях. В комплекте 50 разных изображений 600 × 750 пикселей. Ракурсы показывают исполнение серии. Конструктивные детали могут зависеть от мощности и ревизии котла.

## Печать схем

| Файл | Страницы | Модели |
| --- | --- | --- |
| [Редакция 6 от 15.10.2026](wiring/intois-89-r6.pdf) | 1–89 | 48 стандартных, 27 МК до 18 кВт и 14 каскадных |
| [Дополнение от 21.12.2026](wiring/intois-mk-21-24.pdf) | 1–6 | One MK, Comfort MK, Optima MK по 21 и 24 кВт |

Нумерация начинается с единицы внутри каждого сборника. Файлы WebP содержат полный лист схемы. Для печати используйте A3 PDF и проверяйте артикул и редакцию по конкретному изделию. Подробности приведены в [описании данных](DATA.md).

## English

Use the manufacturer SKU to look up `models[sku]` in [media.json](media.json). Resolve `front`, `diagram` and `pdf` against `base_url`. The PDF page is one-based. Resolve all views through `galleries[item.gallery]`. Product views represent a series. Wiring sheets are SKU-specific. Extract the archive and open `media.html` to browse offline. [Read the embedding terms](MEDIA-TERMS.md) before distribution.
