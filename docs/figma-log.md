# Figma: журнал узлов

Файл: https://www.figma.com/design/dieu0ZpqslBVKxjl3nKJOZ (команда shyngysnar's team)

## Страницы
| Страница | id |
|---|---|
| 00 Cover | (первая страница) |
| 01 Research | 17:3055 |
| 02 Original site | 2:5 |
| 03 Site map & user flows | 2:2 |
| 04 Concepts | 18:3055 |
| 05 Design system | 2:4 |
| 06 Screens | 0:1 |
| 07 Wireframes | 2:3 |
| 99 Archive | 2:6 |

## 06 Screens: кадры (1440 / 834 / 390), сняты с сайта 01.12.2026
| Страница сайта | 1440 | 834 | 390 |
|---|---|---|---|
| Home | 33:1799 | 33:875 | 33:360 |
| Projects | 33:2 | 33:1452 | 33:2382 |
| Project page | 33:2699 | 33:2859 | 33:3010 |
| Thematic Areas | 33:3186 | 33:3490 | 33:3821 |
| Thematic area | 33:4130 | 33:4228 | 33:4321 |
| Mission & Mandate | 33:4409 | 33:4613 | 33:4815 |
| Governing Board | 33:5043 | 33:5259 | 33:5466 |
| Scientific Advisory Committee | 33:5657 | 33:5791 | 33:5916 |
| Member States | 33:6040 | 33:6252 | 33:6448 |
| Documents & Reports | 33:6648 | 33:6745 | 33:6831 |
| Partnerships | 33:6918 | 33:7265 | 33:7626 |
| Expert & Consultant Database | 33:8334 | 33:8082 | 33:8207 |
| Tenders | 33:7975 | 33:8476 | 33:8572 |
| Consultants | 33:8665 | 33:8752 | 33:8828 |
| Apply for Grants | 33:8904 | 33:9264 | 33:9625 |
| Portal | 33:9989 | 33:10090 | 33:10180 |
| Careers | 33:10264 | 33:10380 | 33:10485 |
| Vacancy | 33:10582 | 33:10727 | 33:10867 |
| Newsroom | 33:11001 | 33:11129 | 33:11252 |
| News article | 33:11383 | 33:11507 | 33:11626 |
| Communication & Visibility | 33:11766 | 33:11981 | 33:12211 |

Прототип: 1153 перехода (меню, логотип, плитки ролей, ссылки «View all…», коды проектов). Старт: Home 1440 / 834 / 390.

## Как обновлять
1. `npm run build && npx astro preview --port 4330`
2. `node scripts/figma/export.mjs http://localhost:4330/istc-redesign <out> "Home=/" "Projects=/projects/" …` — SVG на каждую ширину (слои по смыслу, текст со стилем в имени слоя).
3. `upload_assets` на страницу 06 Screens (SVG становятся векторными слоями).
4. `scripts/figma/fix-text.js` в `use_figma` (подставить id кадров) — текст становится настоящими текстовыми слоями Roboto / Roboto Condensed.
5. Старые кадры переносить в 99 Archive с датой, не удалять.

## Журнал
- 01.12.2026, раунд 1: экраны 8 страниц из компонентов (карточки на белом). Отклонено: похоже на исходный сайт. В архиве.
- 01.12.2026, раунд 2: концепции A, B, C главной. Отклонено: слишком близко к раунду 1. В архиве.
- 01.12.2026, раунд 3: исследование 39 сайтов, структура по образцу Bolashak, Concept D «Registry & Atlas» без карт. Одобрено. Сайт собран, все 21 страница сняты в 06 Screens, серые копии в 07 Wireframes.
