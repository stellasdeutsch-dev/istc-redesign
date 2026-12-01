# ISTC: карта текущего сайта (информационная архитектура)

Основа: локальный обход живого сайта от 01.12.2026 (`data/crawl-index.json`, 914 адресов: 907 ответили 200, 3 ответили 404, 4 тестовые записи пропущены) и сырые HTML в `data/raw/`. К исходному сайту и Strapi за этим документом не обращались. Названия страниц и пунктов меню оставлены на английском, как на сайте.

Обозначения: **[ДУБЛЬ]** одно содержимое по двум адресам, **[404]** тупик, **[ПУСТО]** страница почти без содержимого, **[ФИЛЬТР]** адрес, до которого можно дойти только через фильтр или пагинацию, **[0]** ссылка ведёт на пустую выдачу.

---

## 1. Текущее дерево

### 1.1. Шапка (одинакова на всех страницах)

Логотип → `/`. Поиск в шапке (`/search?q=`) есть на каждой странице, но в обход сайта страница `/search` не попала, работает ли она, отсюда не проверить. Переключателя языков нет, сайт только на английском (`lang="en"`). На узких экранах кнопка «Menu».

| # | Пункт | Тип | Куда ведёт |
|---|---|---|---|
| 1 | About | выпадающий список, у самого пункта ссылки нет | Mission & Mandate `/about/mission-mandate` · Governance & Member States `/about/governance` · Documents & Reports `/about/documents-reports` · Partners & Collaboration `/about/partners-collaboration` · Expert & Consultant Database `/about/expert-database` |
| 2 | Projects | прямая ссылка | `/projects` (внутри вкладка Thematic Areas, в меню её не видно) |
| 3 | Partnerships | прямая ссылка | `/partnerships` **[ДУБЛЬ]** с `/about/partners-collaboration` |
| 4 | Tenders | прямая ссылка | `/tenders` (внутри вкладка Consultants, в меню её не видно) |
| 5 | Calls | прямая ссылка | `/calls` **[ДУБЛЬ]** с `/calls/apply-for-grants` (внутри 4 вкладки, в меню их не видно) |
| 6 | Media | выпадающий список | Newsroom `/media/newsroom` · Communication & Visibility `/media/communication-visibility` |

Посадочных страниц `/about` и `/media` нет: в крошках «About» и «Media» не ссылки.

### 1.2. Подвал

| Колонка | Ссылки |
|---|---|
| About | Mission & Mandate · Governance & Member States · Documents & Reports · Partners & Collaboration · **Test_Page_101126** (внешняя ссылка на старую новость istc.int) |
| Navigation | About (→ `/about/mission-mandate`) · Projects · Partnerships · **Calls · Tenders** (порядок обратный шапке) · Media (→ `/media/newsroom`) |
| Нижняя строка | © 2026 · Disclaimer **[404]** `/legal/disclaimer` · Data Protection **[404]** `/legal/data-protection` · Privacy Policy **[404]** `/legal/privacy-policy` |

В подвале нет адреса, телефона, почты, соцсетей, ссылок на Expert Database, Careers, Thematic Areas и Communication & Visibility.

### 1.3. Полное дерево со вкладками и крошками

Слова в скобках после адреса: число слов основного текста страницы (без меню и вкладок).

```
/  Home (268)
│
├─ About  (посадочной нет)
│  ├─ /about/mission-mandate  Mission & Mandate (468)
│  │    крошки: Home / About / Mission & Mandate · вкладок нет
│  ├─ /about/governance  Governing Board (205)
│  │    вкладки «Governance sections»: Governing Board* | Scientific Advisory Committee | Governance & Member States
│  │    крошки: Home / About / Governance & Member States
│  │  ├─ /about/governance/sac  Scientific Advisory Committee (82)
│  │  │    h1 «Governance & Member States», крошки без SAC
│  │  │  ├─ /about/governance/sac/kenya-suyama (40)
│  │  │  ├─ /about/governance/sac/jean-marie-muylaert (109)
│  │  │  └─ /about/governance/sac/madina-tungatarova (14)
│  │  │       крошки: Home / About / Governance & Member States / <имя>
│  │  └─ /about/governance/member-states  вкладка «Governance & Member States» (36)
│  ├─ /about/documents-reports  h1 «Documentation» (42)
│  │    вкладки «Documentation sections»: Annual and financial reports* | Statutory and Roadmap
│  │    крошки: Home / About / Documentation
│  │  ├─ ?year=2025 · ?type=annual · ?type=financial · ?year=2025&type=annual · ?year=2025&type=financial  [ФИЛЬТР]
│  │  └─ /about/documents-reports/statutory  Statutory and Roadmap (23)  [ПУСТО]
│  ├─ /about/partners-collaboration  Partners & Collaboration (649)  [ДУБЛЬ /partnerships]
│  └─ /about/expert-database  Expert & Consultant Database (51)  [ДУБЛЬ /calls/expert-database]
│
├─ /projects  Projects (список, 12 на страницу, 63 страницы)
│    вкладки «Projects»: Projects* | Thematic Areas
│  ├─ ?page=2 … ?page=63  [ФИЛЬТР] (только по одной странице вперёд/назад, плюс первая и последняя)
│  ├─ ?area=<18 направлений>  [ФИЛЬТР][0] «Showing 0 projects»
│  ├─ ?domain=<4 домена>  [ФИЛЬТР][0]
│  ├─ ?partner=<8 партнёров>  [ФИЛЬТР][0]
│  ├─ /projects/<slug>  карточка проекта, 752 адреса (749 + 3 дубля «-2»)
│  │    крошки: Home / Projects / <название> · вкладка Projects остаётся активной
│  └─ /projects/thematic-areas  Thematic Areas (301)
│       крошки: Home / Projects / Thematic Areas
│     └─ /projects/thematic-areas/<18 направлений> (43–100)  [ПУСТО] у всех «There are no public projects in this area yet»
│          крошки: Home / Projects / Thematic Areas / <направление>
│
├─ /partnerships  Partnerships (647)  [ДУБЛЬ]
│    вкладки «Partnerships sections»: Partners* (одна вкладка)
│    крошки: Home / Partnerships
│
├─ /tenders  Tenders (33)  [ПУСТО] «There are no tenders published at the moment.»
│    вкладки «Tender sections»: Tenders* | Consultants · крошки: Home / Tenders
│  └─ /tenders/consultants  h1 «Tenders», h2 General Conditions of Contract (47)  [ПУСТО] «No documents are available at the moment.»
│       крошки: Home / Tenders (без Consultants)
│
├─ /calls  = Apply for Grants (453)  [ДУБЛЬ]
│    вкладки «Calls»: Apply for Grants | Portal | Expert & Consultant Database | Careers
│    крошки: Home / Calls / Apply for Grants
│  ├─ /calls/apply-for-grants (453)  [ДУБЛЬ /calls]
│  ├─ /calls/portal  Portal (1 слово: только заголовок)  [ПУСТО]
│  ├─ /calls/expert-database (68)  [ДУБЛЬ /about/expert-database]
│  └─ /calls/careers  Careers (13)
│       вторая полоса вкладок «Careers sections»: Job openings* (одна вкладка)
│     ├─ /calls/careers/senior-grid-monitoring-systems-officer (64)
│     └─ /calls/careers/site-logistics-assistant (62)
│
├─ Media  (посадочной нет)
│  ├─ /media/newsroom  Newsroom (142)
│  │    крошки: Home / Media / Newsroom · вкладок нет
│  │  ├─ ?partner=<8 партнёров>  [ФИЛЬТР][0] «Showing 0 results»
│  │  ├─ /media/newsroom/<slug>  6 новостей (166–236)
│  │  └─ 4 тестовые записи: test-pagination-1/2/3, Test999 (видны в списке и на главной)
│  └─ /media/communication-visibility  Communication & Visibility (138)
│
└─ /legal/disclaimer · /legal/data-protection · /legal/privacy-policy  [404]
```

### 1.4. Дубли

| Что | Адреса | Доказательство |
|---|---|---|
| Apply for Grants | `/calls` и `/calls/apply-for-grants` | Текст основной части совпадает символ в символ. Пункт меню Calls ведёт на `/calls`, вкладка на `/calls/apply-for-grants` |
| Партнёры | `/partnerships` и `/about/partners-collaboration` | Тело страницы одинаковое (последние 1500 символов совпадают полностью). Разные только надпись над заголовком, h1, крошки и одиночная вкладка «Partners» на `/partnerships` |
| Expert & Consultant Database | `/about/expert-database` и `/calls/expert-database` | Одна и та же Google-форма, одни и те же 6 чипов направлений, но разный вводный текст (51 и 68 слов) и разные кнопки: «Apply to Join Roster» и «Join the Consultant Database» |
| Проекты-дубли | `pr-145-…-lebanon-2`, `kz-0023-…-2`, `a-976-…-2` | `data/duplicates.json`. KZ-0023 дважды подряд на главной в «Active projects» и дважды на первой странице списка |
| Проект TJ-2409 | три адреса `…-uranium-tailing`, `…-tail-2`, `…-tail-3` | Один код, три записи в `projects.json` |
| Фазы проектов | 33 названия повторяются (A-100 и A-100.2, G-416, G-416.2, G-416.3 …) | В списке карточки с одинаковыми названиями отличаются только кодом |
| Направление R&D | `research-development` и `research-and-development` | В фильтре Projects есть и «Research & Development», и отдельное «R&D» вне групп; в фильтре Newsroom «Research & Development» дважды |
| Название раздела | «Governance & Member States» | Так называется пункт меню, h1 всех трёх вкладок и третья вкладка (на самом деле это Member States) |
| Шапка и подвал | Подвал повторяет шапку | Новых путей подвал почти не даёт, кроме трёх битых юридических ссылок |

### 1.5. Тупики и пустые страницы

| Адрес | Что видит человек |
|---|---|
| `/legal/disclaimer`, `/legal/data-protection`, `/legal/privacy-policy` | 404, ссылки в подвале каждой страницы |
| `/calls/portal` | Только заголовок «Portal», ни ссылки на портал, ни текста |
| `/tenders` | «There are no tenders published at the moment.», при этом 4 фильтра; у Country и Year нет ни одного варианта |
| `/tenders/consultants` | Заголовок General Conditions of Contract и «No documents are available at the moment.» |
| `/about/documents-reports/statutory` | «Documents will appear here once they are published.» |
| `/about/documents-reports` | Обещает архив «from 1998 to the present day», в нём 2 тестовых PDF: `Test_Reports2026` (2026, financial) и `Test_Reports` (2025, annual) |
| 18 страниц `/projects/thematic-areas/<area>` | «There are no public projects in this area yet.» Полный текст (Why it matters to you, ISTC’s Focus) только у Water Safety & Security |
| `/projects?area=…`, `?domain=…`, `?partner=…` (30 адресов) | «Showing 0 projects. No projects match these filters.» Сюда ведут кнопки «Explore projects» на Thematic Areas и «Projects» на каждой карточке партнёра |
| `/media/newsroom?partner=…` (8 адресов) | «Showing 0 results.» Сюда ведёт кнопка «News» на каждой карточке партнёра |
| `/calls/careers` | 13 слов: две карточки «Place of work … More» |
| `/about/governance/sac/madina-tungatarova` | 14 слов: только место работы и чипы |

### 1.6. Страницы, до которых доходят только через фильтр или вкладку

- Все 752 карточки проектов: только через постраничный список `/projects` (63 страницы, кнопки на одну страницу вперёд или назад) и 3 карточки на главной. Ни новости, ни партнёры, ни направления на проекты не ссылаются (исключение: одна новость из GE-2506 в обратную сторону).
- Отчёт за 2025 год: только через кнопку года на `/about/documents-reports?year=2025`.
- Thematic Areas и 18 страниц направлений: только вкладка внутри Projects, в меню и подвале их нет.
- Portal, Expert Database (Calls), Careers и вакансии: только вкладки внутри Calls, в меню нет.
- Consultants: только вкладка внутри Tenders.
- SAC и Member States: только вкладки внутри Governance (Member States ещё через флаги на главной). Биографии SAC: только со страницы SAC.

---

## 2. Отдельные страницы: разделы и типы содержимого

Типы: карточки, шаги, вопросы (раскрывающиеся), документы, флаги, люди, чипы, формы, фильтры, цифры.

| Страница | Слов | Разделы (h2) | Типы содержимого |
|---|---|---|---|
| `/` Home | 268 | (h1 в слайдере: CBRN & Emergency Preparedness) · International Science and Technology Center · «We deliver international projects…» · Active projects · News & events · Our Network | слайдер (2 слайда), 10 флагов стран-членов + список, 5 чипов направлений (не ссылки: CBRN Safety, Research & Innovation, Public Health, Disaster Risk, Nuclear Energy), карусель проектов (KZ-0023 дважды, TJ-0040), фильтры новостей (4 списка), 3 карточки новостей (все тестовые), 3 карточки партнёров + «See more partners» |
| `/about/mission-mandate` | 468 | Our purpose · A mandate built for a changing world · What we work towards | карточки Mission / Vision, текст, 5 чипов Policy Drivers, 6 карточек целей с фото и номерами (в HTML идут 01, 03, 02 …) |
| `/about/governance` | 205 | Governing Board | текст, карточка Chairperson, 10 карточек людей с флагами |
| `/about/governance/sac` | 82 | Scientific Advisory Committee | 3 карточки людей (инициалы вместо фото, должность, чипы экспертизы, «Read full biography») |
| `/about/governance/member-states` | 36 | Member Countries · Organisation structure | 10 флагов, схема: штаб-квартира Astana, Executive Director, 6 отделов чипами, 4 филиала (Dushanbe, Bishkek, Yerevan, Tbilisi) без адресов |
| SAC: 3 биографии | 14–109 | Areas of expertise · Current position · Career timeline & key projects (только у Muylaert) | чипы, текст, хронология |
| `/about/documents-reports` | 42 | Annual and financial reports | кнопки годов (2026, 2025), выпадающий тип, карточки документов с иконкой и размером (1 на год) |
| `/about/documents-reports/statutory` | 23 | — | пустое состояние |
| `/partnerships` и `/about/partners-collaboration` | 647 / 649 | Partner directory · From intent to delivery · Join the ISTC partner network (плюс блок из 6 преимуществ без h2) | определения 3 типов партнёров, поиск + фильтр типа, 8 карточек партнёров (логотип или инициалы, тип, флаг, страна и вид организации, описание, кнопки Projects / News), 4 цифры (30+, $1.5B, 4,700+, 100+), 6 карточек преимуществ, 3 шага. Документы Principles for Partner Participation и Partner Application Form упомянуты, но не приложены |
| `/about/expert-database` | 51 | Join the ISTC Roster of Experts | текст, кнопка на Google-форму, 6 чипов |
| `/calls/expert-database` | 68 | Join the ISTC Roster of Experts | то же с другим текстом и кнопкой |
| `/calls`, `/calls/apply-for-grants` | 453 | Who Can Apply · Funding Mechanisms · Priority Research Areas · Discover Funded Research Projects · Evaluation Process & Governing Board Decision · Mandatory Documentation · Submission Modality | 6 флагов (5 стран CAC + Japan), 4 карточки затрат, 3 карточки направлений (6 подпунктов, «Clean & Renewable Energy» дважды), кнопка на Projects, 3 шага, 3 группы документов (файлов нет), 3 вопроса. Нет: сроков, ссылки на портал, контактов, шаблонов |
| `/calls/portal` | 1 | — | пусто |
| `/calls/careers` | 13 | (2 вакансии как h2) | 2 карточки: название, место работы, More |
| Вакансия (2) | 62–64 | Purpose · Duties · Requirements (h3) | 6 фактов, списки, «Apply by email» на `test.contact@example.org` |
| `/tenders` | 33 | — | 4 фильтра, пустое состояние |
| `/tenders/consultants` | 47 | General Conditions of Contract | пустое состояние |
| `/projects/thematic-areas` | 301 | CBRN & Security · Science & Research · Environment & Energy · Risk & Response | 4 карточки доменов: описание, Why it matters to you, ISTC’s Focus, чипы-ссылки на направления, «Explore projects» **[0]** |
| Направление (18) | 43–100 | Projects in this area | одна фраза описания, пустое состояние, «Explore all projects» **[0]** |
| `/media/newsroom` | 142 | (10 карточек как h2) | поиск, 4 фильтра, 10 карточек (дата, «Read more»), из них 4 тестовые; пагинации нет |
| Новость (6) | 166–236 | — | заголовок, одинаковый для всех подзаголовок (повтор описания Newsroom), дата, текст; фото только у 2 из 6; нет типа, тегов, ссылок на проекты, «поделиться» |
| `/media/communication-visibility` | 138 | Original Logo · "Implemented by" Logo · Guidelines · Media contact · Follow ISTC | 6 ZIP-архивов логотипов, 1 PDF, карточка контакта (press@istc.int), 3 соцсети |
| Карточка проекта (типовая) | ~550 | Project overview · Full title · Participating institutes · Scientific fields · Project Passport | паспорт (5 полей), списки институтов с ролями, чипы научных областей. Фото у всех 749 одно и то же (`hero_projects_57ba52721e.jpg`) |
| Карточка проекта GE-2506 (единственная полная) | 565 | Executive Summary · Objective · Expected Results · Project Passport · Latest Activities · Publication resources · Related News · Testimonials · Project Team | якорные вкладки Overview / Activities / News & Updates / Publication Resources / Team & Contact, 1 документ, 2 ссылки на новости |

---

## 3. Коллекции

### 3.1. Проекты (`src/data/projects.json`)

- **749 записей** (в живом списке 752: ещё 3 дубля «-2»). Статусы в данных: Completed 689, Ongoing 60. В фильтре сайта: Ongoing 62, Completed 690, Closed 0.
- Поля и заполненность:

| Поле | Заполнено | Пример / значения |
|---|---|---|
| code | 749 | «0245-2B»; префиксы A 156, G 143, K 142, KR 87, PR 86, B 77, T 33, TJ 7, GE 5, KZ 5, AM 4, прочие 4 |
| title | 749 | |
| status | 749 | Completed / Ongoing |
| dates | 749 | «Feb 01, 1998 - Sep 02, 1999»; у новых только начало |
| passport | 749 | Project number, Status, Participating countries (736), Start/End date, Implementing partner (664) |
| countries | 736 | 39 стран: United States 333, Kazakhstan 205, Germany 168, Armenia 151, Georgia 150, Kyrgyzstan 93, Belarus 78, United Kingdom 75, France 74, Russia 72, Japan 71, Italy 60 … |
| institutes | 736 | 1 342 разных организации; роли: Lead institute 663, Collaborator 1 351, Supporting institute 477 |
| partner | 664 | ведущий институт (не партнёр из раздела Partnerships) |
| fields | 676 | 98 научных областей: Microbiology 74, Monitoring and Instrumentation 49, Optics and Lasers 48, Biochemistry 46, Disease Surveillance 46 … |
| summary | 560 | |
| sections | 728 | Project overview 560, Full title 689; полный набор разделов только у GE-2506 |
| image | 749 | у всех одна и та же картинка |
| **thematic area** | **0** | ни один проект не привязан к направлению, поэтому все фильтры и ссылки по направлениям пустые |
| funding / donor | 0 | фильтр Funding есть, вариантов нет |

- Годы начала: 1994–2026, пик 2001–2006 (по 52–69 проектов в год), после 2010 от 4 до 25 в год.
- В карточке списка: код, название, полный текст summary (без обрезки), Project number, Start Date, Status, Location, «Read more →».

### 3.2. Новости (`news.json`)

6 настоящих новостей (Sep 2025 – Aug 2026) + 4 тестовых в живом списке. Поля: path, slug, title, lead (у всех одинаковый), date, image (у 2 из 6), html. Тип, направление и страна в данных не хранятся, хотя по ним есть фильтры.

### 3.3. Вакансии (`careers.json`)

2 записи. Факты: Place of work, Eligibility, Work experience, Schedule, Working hours, Application deadline (15 и 17 December 2026). Тело: Purpose, Duties, Requirements, «Apply by email» на тестовый адрес. Содержание похоже на заглушку (сеть электроснабжения, стройплощадки).

### 3.4. Научно-консультативный комитет (`sac.json`)

3 человека: Kenya Suyama (JAEA, Japan), Jean Marie Muylaert (SPAERO, Brussels), Madina Tungatarova (Kazakh-French Geo-Energies Center). Поля: name, photo (у всех null), html (должность, экспертиза, у одного хронология).

### 3.5. Направления (`areas.json`) и 4 домена

18 направлений в 4 доменах (группировка со страницы Thematic Areas и из фильтра Projects):

| Домен | Направления |
|---|---|
| CBRN & Security | Chemical · Biological · Nuclear · Radiological · CBRN-Non-Proliferation Export Control · Nuclear Forensics · Border Security |
| Science & Research | Research & Development · Capacity Building |
| Environment & Energy | Environment · Water Safety & Security (в фильтре «Water») · Energy · Renewable Energy |
| Risk & Response | Critical Infrastructure · Disaster Risk Management · Emergency Response · Waste Management · Seismic Monitoring |
| вне групп | «R&D» (`research-and-development`), лишний дубль |

На сайте одновременно живут ещё четыре списка «направлений», которые не совпадают с этим:

| Где | Список |
|---|---|
| Главная, чипы | CBRN Safety · Research & Innovation · Public Health · Disaster Risk · Nuclear Energy |
| Apply for Grants, Priority Research Areas | CBRN Security and WMD Equipment · Biosafety Biosecurity · Water Safety & Security · Water & Food Security · Clean & Renewable Energy (дважды) |
| Expert Database, чипы | Chemical · Biological · Radiological & Nuclear (CBRN) Security · Environmental Protection & Water Management · Clean Energy & Climate Innovation · International Grant Law & Compliance |
| Проекты, поле fields | 98 научных областей, фильтра по ним нет |

### 3.6. Партнёры (со страницы `/partnerships`)

8 записей. Категории на странице: **Contributing Partner** (финансируют проекты), **Associate Partner** (подписали MOU/MOA), **Implementing Partner** (исполняют проекты; «несколько сотен», поимённо не перечислены). Категорий Strategic нет. Фильтр типа: All partners / Contributing Partner / Associate Partner, плюс поиск по названию; счётчик «8 partners».

| Партнёр | Категория | Страна · вид |
|---|---|---|
| Norwegian Radiation and Nuclear Safety Authority | Associate | Norway · Government agency |
| Michigan State University | Associate | United States · Academic institution |
| VERTIC | Associate | United Kingdom · Research centre (флаг грузится с flagcdn.com) |
| EU CBRN Centres of Excellence | Contributing | European Union · International Organisation |
| NIH — NIAID / OCICB | Contributing | United States · Government agency |
| Ministry of Education, Culture, Sports, Science and Technology (MEXT) | Contributing | Japan · Government |
| Expertise France | Associate | France · Government agency |
| Bundeswehr Institute of Microbiology | Associate | Germany · Research centre |

Поля карточки: логотип (у 3 вместо логотипа инициалы), название со ссылкой на сайт партнёра, категория, флаг, страна, вид организации, описание (у 3 нет), кнопки Projects и News (обе ведут на пустую выдачу).

### 3.7. Прочие наборы

- Члены Governing Board: председатель + 10 представителей (по одному от страны-члена).
- Страны-члены: 10 (Armenia, European Union, Georgia, Japan, Kazakhstan, Kyrgyzstan, Norway, Republic of Korea, Tajikistan, United States).
- Документы: 2 тестовых PDF.
- Тендеры: 0.
- Материалы для прессы: 6 ZIP, 1 PDF.

---

## 4. Фильтры на списках

### 4.1. Projects (`/projects`)

Поиск: «Search projects by title, number or keyword…». Каждый фильтр открывается окном с кнопками Clear и Show results. Счётчика результатов нет («Showing all content»), сортировки нет.

| Фильтр | Варианты (число проектов) |
|---|---|
| Status | Ongoing 62 · Completed 690 · Closed 0 |
| Thematic area | 18 направлений в 4 группах + «R&D»; **у всех 0** |
| Countries | 39 стран: Armenia 152, Austria 27, Belarus 78, Belgium 28, Bulgaria 4, Canada 46, Czechia 6, Denmark 14, Finland 11, France 74, Georgia 150, Germany 168, Greece 24, Hungary 1, Iraq 1, Ireland 4, Italy 60, Japan 71, Jordan 1, Kazakhstan 207, Kyrgyzstan 93, Lithuania 1, Luxembourg 1, Netherlands 13, Norway 4, Poland 5, Portugal 14, Republic of Korea 25, Romania 2, Russia 72, Slovakia 3, Spain 28, Sweden 15, Switzerland 9, Tajikistan 43, Ukraine 1, United Kingdom 75, United States 333, Uzbekistan 2 |
| Start Year | 33 года, выбор одного: 2026 5, 2025 25, 2024 9, 2023 24, 2022 11, 2021 9, 2020 11, 2019 8, 2018 9, 2017 7, 2016 10, 2015 6, 2014 15, 2013 6, 2012 4, 2011 9, 2010 8, 2009 24, 2008 30, 2007 24, 2006 56, 2005 38, 2004 55, 2003 52, 2002 64, 2001 69, 2000 43, 1999 37, 1998 39, 1997 24, 1996 17, 1995 3, 1994 1 |
| Funding | вариантов нет |
| Скрытые параметры адреса | `?area=`, `?domain=`, `?partner=` (из Thematic Areas и карточек партнёров), все дают 0 |

### 4.2. Newsroom (`/media/newsroom`)

Поиск: «Search news, events, publications...». Кнопка «Clear all», активные фильтры чипами.

| Фильтр | Варианты |
|---|---|
| Content type | Project News 2 · Education 2 · Women in Science 1 · Event 2 · Community Impact 1. На главной у этого же фильтра 15 вариантов без чисел: Project News, Education, Scientific Insight, Women in Science, Branch Office Spotlight, Health, Special Day, Video, Event, Community Impact, Careers, Publication, Institutional, Press Release, Announcement |
| Thematic area | 18 направлений + «Research & Development» второй раз; число не ноль только у Nuclear (1) |
| All countries | Armenia 1 · Belgium 1 · Ghana 1 · Japan 1 · Kazakhstan 2 |
| All years | 2026 6 · 2025 4 (в числах учтены тестовые записи) |
| Скрытый параметр | `?partner=`, всегда 0 |

### 4.3. Tenders (`/tenders`)

Кнопки Clear и Apply, чисел нет.

| Фильтр | Варианты |
|---|---|
| Status | Open · Pending · Closed |
| Type | Goods · Services · Works · Consultancy |
| All countries | вариантов нет |
| All years | вариантов нет |

### 4.4. Documents (`/about/documents-reports`)

| Фильтр | Варианты |
|---|---|
| Год (кнопки) | 2026 (по умолчанию) · 2025 |
| Тип (раскрывающийся «Select Document») | All documents · Annual Report · Audited Financial Report |

Фильтры работают ссылками (`?year=`, `?type=`), то есть каждая комбинация отдельный адрес. На вкладке Statutory and Roadmap фильтров нет.

### 4.5. Partnerships

Поиск «Search by name...» и тип: All partners · Contributing Partner · Associate Partner. Счётчик «8 partners — use filters to narrow results».

---

## 5. Проблемы для людей

### 5.1. Навигация

1. **Один и тот же контент в двух местах меню.** Partnerships (пункт шапки) и About → Partners & Collaboration открывают одну страницу. Expert & Consultant Database есть в About и во вкладках Calls с разным текстом и разными кнопками. Человек не понимает, это одна база или две.
2. **Подразделы спрятаны.** Calls, Projects и Tenders в шапке прямые ссылки без выпадающего списка, хотя внутри у них 4, 2 и 2 вкладки. Portal, Careers, Thematic Areas и Consultants не видны ни в меню, ни в подвале.
3. **Careers внутри Calls.** Соискатель работы ищет «Careers» или «Vacancies», а не «Calls». Calls смешивает три разных аудитории: заявитель на грант, эксперт, соискатель.
4. **«Consultants» в Tenders не про консультантов.** Вкладка содержит пустой блок General Conditions of Contract, а реестр консультантов лежит в Expert Database. Слово «consultant» встречается в трёх местах с разным смыслом.
5. **Названия расходятся с заголовками.** Меню «Documents & Reports» → h1 «Documentation» → вкладка «Annual and financial reports». Меню «Governance & Member States» → h1 «Governance & Member States» на всех трёх вкладках, одна из вкладок тоже «Governance & Member States». Tenders / Consultants показывает h1 «Tenders».
6. **Крошки не отражают положение.** На SAC, Member States и Consultants крошки не показывают текущую вкладку; «About» и «Media» в крошках не кликаются, потому что посадочных страниц нет.
7. **Порядок пунктов разный.** Шапка: Projects, Partnerships, Tenders, Calls. Подвал: Projects, Partnerships, Calls, Tenders.
8. **Одиночные вкладки.** «Partners» на `/partnerships` и «Job openings» на Careers: полоса вкладок из одного пункта ничего не переключает.

### 5.2. Тупики и пустота

9. **Главный путь заявителя обрывается.** Apply for Grants не даёт ни сроков, ни ссылки на портал, ни шаблонов документов, ни контакта; вкладка Portal пустая (одно слово «Portal»).
10. **Все связи «по теме» ведут в ноль.** 18 страниц направлений, 4 кнопки «Explore projects», 8 кнопок «Projects» и 8 кнопок «News» у партнёров: 38 ссылок с результатом «Showing 0». Причина в данных: ни один из 749 проектов не привязан к направлению или партнёру.
11. **Пустые разделы в меню.** Tenders (0 тендеров, фильтры Country и Year без вариантов), Consultants (0 документов), Statutory and Roadmap (0 документов), Documents (обещан архив с 1998 года, есть 2 тестовых файла).
12. **Три юридические ссылки в подвале каждой страницы ведут на 404.**

### 5.3. Длинные списки и поиск

13. **Архив проектов 63 страницы по 12 карточек**, листать можно только по одной странице; нет счётчика найденного, нет сортировки. Карточка в списке показывает весь summary целиком, поэтому страница очень длинная (1 061 слово на первой странице).
14. **Научные области (98 штук) не фильтруются**, хотя это самое заполненное классифицирующее поле (676 проектов). Фильтр по направлению есть, но пустой.
15. **Одинаковые названия у фаз проекта** (33 случая) и одинаковая картинка у всех 749 карточек: в списке их не отличить.

### 5.4. Таксономия и тексты

16. **Пять несовпадающих наборов «направлений»** (главная, Thematic Areas, Apply for Grants, Expert Database, научные области проектов). Заявитель не может сопоставить Priority Research Areas гранта с разделом Thematic Areas.
17. **Скопированные тексты.** Подзаголовок Apply for Grants и всех страниц направлений повторяет подзаголовок Thematic Areas. В домене CBRN & Security блок «ISTC’s Focus» говорит про ядерную и возобновляемую энергетику, а «Why it matters» про биологические материалы. У всех новостей одинаковый подзаголовок (описание Newsroom).
18. **Ошибки в данных о людях.** У председателя Governing Board (Mr. Sargis Hayotsyan, он же представитель Армении) биография другого человека (Lawrence Livermore, Chief START Negotiator). У SAC нет фотографий.
19. **Цифры не сходятся.** Partnerships: «4,700+ projects delivered», в архиве 749.
20. **Цели в Mission & Mandate в разметке идут не по порядку** (01, 03, 02 …): либо ошибка нумерации, либо раскладка колонками, при которой экранный порядок не совпадает с порядком чтения. Проверить на экране.

### 5.5. Тестовые записи в продакшене

21. Главная: hero-картинка с alt «Test_Рисунки», в «News & events» 3 из 3 карточек тестовые (Test pagination 1, Test_Timur, Test pagination 2). Newsroom: 4 из 10 карточек тестовые. Подвал: ссылка «Test_Page_101126». Documents: «Test_Reports», «Test_Reports2026». Вакансии: адрес для отклика `test.contact@example.org`.

### 5.6. Чего нет совсем

22. Нет страницы контактов, адресов штаб-квартиры и 4 филиалов, общего телефона и почты (есть только press@istc.int на Communication & Visibility и obry@istc.int внутри одной новости).
23. Нет посадочных страниц About и Media, нет страницы для прессы с пресс-релизами (тип Press Release есть в фильтре главной, записей нет).
24. Нет календаря событий и сроков конкурсов, хотя Event есть в типах новостей.
25. Нет других языков, хотя основная аудитория из Центральной Азии и Кавказа.

---

## 6. Чем проверено

- Скрипты на node + cheerio по `data/raw/*.html` (шапка, подвал, вкладки, крошки, h1/h2, число слов, флаги, раскрывающиеся блоки, документы, формы, варианты фильтров с числами, входящие ссылки) и по `src/data/*.json` (поля, заполненность, распределения, дубли).
- Не проверено: страница поиска `/search` (нет в обходе), мобильное меню, поведение фильтров в браузере (видно только то, что отдал сервер в HTML).
