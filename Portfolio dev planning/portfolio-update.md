# Portfolio update: Experience, банер, FAQ, меню, анімація

Опис для Claude Code. Тут є все потрібне: інших обговорень читати не треба.

- **Сайт:** https://marianna-delihioz-portfolio.vercel.app (репозиторій `marianna1410/Portfolio`, Astro, Vercel деплоїть `main` автоматично)
- **Макет:** Figma, файл Portfolio, `https://www.figma.com/design/Md80hD9zZmtUsYs9ZLg8hM/Portfolio?node-id=ID`
- **Асети:** папка `assets/` поруч із цим файлом. З Figma нічого не експортувати.
- **Звірено:** 16 грудня 2026, код на коміті `f24da1c`.

Marianna не розробниця. Пояснюй простою мовою, українською. Тексти інтерфейсу англійською, копіюй їх звідси дослівно.

---

## 0. Що має пріоритет

1. Цей файл.
2. `CLAUDE.md` і файли в `Portfolio dev planning/` (чинні скрізь, де цей файл не каже інакше).
3. Макет у Figma, для візуальної звірки.

**Цей файл змінює три старі правила:**

| Старе правило | Тепер |
|---|---|
| `CLAUDE.md` і `redesign-brief.md` §1.7: не додавати `prefers-reduced-motion` | Для Experience, банера і FAQ **додати** (розділ 8.5). Hero та інші старі анімації не чіпати. |
| `animations.md` §6: Experience без анімацій | Є анімація (розділ 8.1). |
| `interactions.md`: пункт About веде на Behind the Screen | Пункт FAQ веде на `#faq`. |

**Не чіпати:** Hero, Works, футер, сторінки кейсів. Винятки описані в розділах 2 і 6.

---

## 1. Що змінюється

| Де | Зараз на сайті | Має стати | Файл |
|---|---|---|---|
| Experience | Тег Experience, заголовок «2+ years of UX-led design…», таймлайн, 2 роботи, 7 нумерованих пунктів, ширина 868 | Заголовок «Experience & Projects», бенто-сітка: візуал із to-do, 3 картки, рухомі чіпи, ширина на весь контейнер | `Experience.astro` |
| Банер | Дві колонки: «Let's get one step closer…» з рядками чіпів і чат з анімацією друку | Один темний банер: орбіти, 4 чіпи, «Looking for a designer to join your team?», кнопка | `Banner.astro` |
| Behind the Screen | Текст про себе, подорожі, плеєр, папки | Секції немає. Замість неї FAQ «Quick answers» | `BehindTheScreen.astro` → новий `Faq.astro` |
| Меню | Works, Experience, **About** (`#about`) | Works, Experience, **FAQ** (`#faq`) | `Header.astro` |
| Анімація | Чат у банері, рядки чіпів, віяло фото, плеєр, папки | Розділ 8 | |

Порядок секцій у `index.astro`: Hero, Works, Experience, Banner, **Faq**.

Посилання на фрейми:

| Секція | Десктоп 1440 | Мобільний 375 |
|---|---|---|
| Уся головна | `1545-11433` | |
| Experience | `1548-17348` | `1557-19568` |
| Банер | `1549-18754` | `1557-19819` |
| FAQ | `1577-17605` | `1576-16141` |
| FAQ, усі відповіді відкриті | `1576-15944` | `1576-16290` |
| FAQ, компонент зі станами | `1576-15798` | там само |
| Іконки | `311-9643` | |

---

## 2. Розбіжності та рішення

**Розділ 2.1, ширину Works і тег «Coming Soon» Marianna підтвердила 17 грудня 2026, перепитувати не треба.** Орбіти на мобільному, друге кільце навколо «M» і нові токени покажи їй у плані або на localhost.

### 2.1. Макет і правила `mobile-adaptation` (мобільний)

Принцип: **розміри шрифту беремо з правил, щільність вкладених плашок з макета.** Єдиний виняток: чіпи банера лишаються 12 px, бо більші конкурують із кнопкою. Відступи й радіуси з макета вже є серед токенів.

| Елемент | Макет 375 | Правила | Рішення |
|---|---|---|---|
| Заголовок секцій Experience і FAQ | 32 | H2: 40 → 28 | **28**, як у Works |
| Заголовок банера | 24 | H2: 40 → 28 | **28**, два рядки вміщаються |
| Питання FAQ, «To-do list» | 20 | Headline: 20 → 18 | **18** |
| Чіпи банера | 12 | Caption: 14 → 14 | **12** (виняток, рішення Marianna). Чіп 32 px заввишки, іконка 16 |
| Підпис «Mary» у вікні дзвінка | 12 | Caption: 14 → 14 | **12** (рішення Marianna після перегляду: 14 наїжджав на «M») |
| Дати в картках | 14 | Body large: 18 → 16 | **16** |
| Задачі в to-do | 16 | Body medium: 16 → 15 | **15** |
| Вертикальний відступ секції | 48 | `--space-section-block`: 44 | **44**, як в інших секціях |
| Сіра підкладка Experience: відступ, проміжки | 8 | 20 → 16 | **8** (`--space-inset-sm`) |
| Радіус сірої підкладки | 24 | 40 → 32 | **24** (`--radius-3xl`) |
| Відступ у картках Experience | 20 | 32 → 24 | **20** (`--space-inset-2xl`, на мобільному 20) |
| Панель чату FAQ | 16 / 8 | 24 / 16 → 20 / 12 | **16 / 8** (`--space-inset-xl` / `--space-inset-sm`) |
| Орбіти банера | кружечки стоять не на лініях орбіт | | Поставити на орбіту, розділ 4.3 |

### 2.2. Макет і живий сайт

| Розбіжність | Рішення |
|---|---|
| На 1440 Works і банер мають ширину 1280 (відступ 80), а Hero, Behind the Screen і футер 1312 (відступ 64). У макеті скрізь 1312. | Experience, банер, FAQ: `max-width: 1312px`. **Works теж зробити 1312** (одне значення в `.works__inner`), більше в Works нічого не змінювати. `--container-max-width` не змінювати, його використовують кейси. |
| У Works на картці трекера є тег «Coming Soon», у макеті його немає. | **Лишити, як зараз на сайті.** Повного кейсу ще немає, тег це пояснює. З 23 грудня 2026 картка відкриває прототип https://anyway-recap.vercel.app у новій вкладці. |
| У макеті навколо «M» одне кільце, в анімації описано два. | У спокої видно одне. Друге з'являється лише тоді, коли «M» говорить, розділ 8.1. |

### 2.3. Нові токени

Додати в `tokens.css` лише ці три:

```css
--radius-banner: 32px;                               /* mobile: 20px */
--font-size-banner-chip: 14px;                       /* mobile: 12px */
--shadow-todo:
  0 4px 8px 0 rgba(128, 128, 128, 0.05),
  0 15px 15px 0 rgba(128, 128, 128, 0.04),
  0 35px 21px 0 rgba(128, 128, 128, 0.03),
  0 61px 25px 0 rgba(128, 128, 128, 0.01);
```

Решта вже є. Стиль Figma «Small elements» це `--shadow-elevated`.

---

## 3. Experience

### 3.1. Секція (десктоп)

- Фон `--color-bg-white`, радіус `--radius-4xl` лише зверху (знизу його замикає банер).
- Відступи: `--space-section-block` по вертикалі, 64 / 32 / 16 по горизонталі, як у Works.
- Заголовок `h2`, `.text-h2`, `--color-text-black`, ліворуч. До сітки `--space-stack-5xl`.
- Сітка: фон `--color-bg-light-grey`, радіус `--radius-4xl`, відступ `--space-inset-xl`, проміжки 20.
  - Верхній ряд: `minmax(0, 737fr) minmax(0, 515fr)`, `min-height: 560px`, картки однакової висоти.
  - Нижній ряд: дві рівні колонки.
- Усі 4 плашки: фон `--color-bg-white`, радіус `--radius-2xl`.

### 3.2. Тексти

Заголовок: `Experience & Projects`

| | Craft Innovations | Baza Trainee Ukraine | Anyway |
|---|---|---|---|
| Дата | Dec 2023 – Nov 2025 (2 years) | Jul – Dec 2023 (6 months) | Aug 2026 – Present |
| Роль | UX/UI Designer | Junior UX/UI Designer | Pet project |

**Craft Innovations**
> Took 8 projects end to end across banking, e-commerce, and corporate websites. Key contributor to a full e-commerce redesign and a UI kit built from scratch, from user flows to developer handoff. Audited a banking platform and recommended fixes for 125 usability issues. Wrote a 55-rule accessibility guide used by the internal team.

**Важливо про «e-commerce»:** слово не має розриватися між рядками. У Figma там стоїть нерозривний дефіс U+2011, але у веб-шрифті Inter Tight цього символу **немає**, і браузер узяв би його з іншого шрифту. Тому обидва рази: `<span class="nowrap">e-commerce</span>` зі звичайним дефісом і `white-space: nowrap`.

**Baza Trainee Ukraine**
> Designed quiz user flows for a children's e-reading platform on an established design system, working closely with designers and developers.

**Anyway**
> Taking a habit-tracking web app from idea to launch with AI. Currently in development: my own design system is moving into code, and the first prototype is live.

### 3.3. Картки

| Елемент | Стиль | Колір |
|---|---|---|
| Дата | `.text-body-large-regular` | `--color-text-grey-muted` |
| Компанія | `h3`, `.text-h4-semibold` | `--color-text-black` |
| « – » і роль | у тому ж рядку, `.text-h4-medium` | `--color-text-grey-muted` |
| Опис | `.text-body-large-regular` | `--color-text-dark-grey` |

- Відступ картки 32. Дата → назва 8, назва → опис 16.
- Craft: зверху логотип 40 × 40 (`craft-logo.png`), під ним 24. Чіпи притиснуті до низу картки.
- На мобільному роль переходить на окремий рядок під назвою (проміжок 4, `--font-size-body-large`, вага 400), тире ховається.

### 3.4. Чіпи в картці Craft

Два рядки, проміжок 8, виходять за край картки й обрізаються нею (`overflow: hidden` лише на блоці чіпів, на всю ширину картки).

- Рядок 1: In-Depth Research, UX Audit, User Flows, Heuristic Evaluation, Information Architecture, Effortless UX, Prototyping, Developer Handoff
- Рядок 2: Reusable UI Kits, Responsive Layouts, WCAG 2.2 Accessibility, Polished UI, Online Banking, E-commerce

Чіп: висота 36, відступ 8 / 12, проміжок 8, радіус `--radius-m`, фон `--color-bg-light-grey`, `.text-caption-regular`, `--color-text-dark-grey`, іконка `ai-sign-grey.svg` 20 × 20.

### 3.5. Візуал із to-do

Плашка 737 × 560. Уся декоративна: `aria-hidden="true"`. **Форма:** усі плашки й кнопки є заокругленими квадратами, як на першому екрані. Круглі лише аватари з кільцями і доти звуку. Фон білий із крапками: утиліта `.dot-pattern`, `--dot-pattern-color: var(--color-bg-light-grey)`, `--dot-pattern-step: 22px`.

| Елемент | Розташування | Вигляд |
|---|---|---|
| Панель проєкту | зверху праворуч, 24 від країв | Висота 48, `--radius-xl`, `--color-bg-light-grey`, `--shadow-elevated`, відступ 8 / 16 / 8 / 8, проміжок 8. Три круглі аватари 32 з накладанням −4 і білою обводкою 2: «M» `--color-accent-blue`, «A» `--color-accent-light-green`, «+2» `--color-bg-light-grey`. Далі `board-chevron.svg` 12, лінія 1 × 18 `--color-stroke-medium-grey`, «NDA Project». Текст `.text-caption-semibold`. |
| Картка to-do | `left: calc(50% - 232px)`, зверху 94, ширина 328 | Фон `--color-accent-blue`, радіус `--radius-3xl`, `--shadow-todo`. Шапка: відступ 12 / 24, «Notes» `.text-caption-semibold`, «10:10» `.text-caption-regular`, opacity 0.8. |
| Тіло to-do | у картці, під шапкою | Білий фон, радіус 24, обводка 1 `--color-bg-light-grey`, відступ 20 / 24 / 24, проміжок 16. «To-do list» `.text-headline-semibold` і чорна кнопка 32, `--radius-l`, з `todo-plus.svg` 16. Задачі: проміжок 12, чекбокс 18 (радіус 4, уже в SVG), до тексту 12, `.text-body-medium-regular`. |
| Курсор | поверх to-do: ліворуч 32, зверху 246 | `cursor-arrow.svg` 25 × 27 і підпис «Mary» зі зсувом 17 / 22: `--radius-m`, відступ 4 / 12, `--color-accent-dark`, білий `.text-label`. |
| Керування дзвінком | знизу ліворуч, 24 | `--radius-2xl`, відступ 8, проміжок 8, `--color-bg-light-grey`, `--shadow-elevated`. Усі кнопки `--radius-l`. Червона 56 × 40 (`--color-system-error`, `call-end.svg` 20), далі білі 40 × 40: `call-video-off.svg`, `call-speaker.svg`, `call-chat.svg`, по 18. |
| Вікно «Mary» | знизу праворуч, 24 | 196 × 136, радіус `--radius-2xl`, `--color-bg-light-grey`, `--shadow-elevated`. По центру круглий аватар 56 з «M» (`.text-h4-semibold`, `--color-accent-blue`), навколо кільце 70, той самий колір, opacity 0.4. Знизу ліворуч (12) біла плашка «Mary», `--radius-m`, відступ 4 / 8. |
| Доти звуку | у вікні «Mary», 14 від правого і верхнього краю | Три стовпчики по 2, 4 і 3 крапки, вирівняні донизу. Крапка 3 px, крок 5 px, між стовпчиками 4 px, `--color-accent-dark`. |

Задачі: Finish desk research, Analyze user feedback, Build a prototype (виконані, `todo-check.svg`, `--color-text-black`), Prepare developer handoff (невиконана, `todo-unchecked.svg`, `--color-text-grey-muted`).

### 3.6. Мобільний

- Порядок: візуал, Craft, Baza, Anyway. Одна колонка, проміжок 8, відступ підкладки 8.
- Візуал: без панелі проєкту. Відступ 20, колонка з проміжком 32. To-do на всю ширину, шапка 12 / 20, тіло 20. Курсор: ліворуч 29, зверху 247.
- Нижній ряд: керування (відступ 4, проміжок 4, червона 48 × 36, далі чат і динамік по 36, **без** відео; радіуси ті самі токени: плашка `--radius-2xl`, кнопки `--radius-l`) і вікно «Mary» 128 × 92, радіус 16, аватар 36, кільце 44, плашка «Mary» `--radius-s`.

---

## 4. Банер

### 4.1. Секція

- `.banner`: білий фон, без верхнього відступу, знизу `--space-section-block`, радіус `--radius-4xl` лише знизу.
- Плашка: фон `--color-bg-deep-black`, радіус `--radius-banner`, висота 480 (мобільний 440), `overflow: hidden`, `position: relative`.
- По центру: `h2` `.text-h2`, `--color-text-light-on-dark`, два рядки в одному заголовку, між ними `<br />`: `Looking for a designer` / `to join your team?`. Під ним 32 (мобільний 24) і кнопка.
- Кнопка `Chat on Telegram`: нинішній `.banner__tg-btn` з `ArrowSwap` без змін, посилання `CONTACT.telegram`.

### 4.2. Чіпи

Висота 36, відступ 8 / 12, проміжок 8, радіус `--radius-m`, фон `--color-bg-dark-elevated`, `.text-caption-semibold` з розміром `--font-size-banner-chip`, `--color-text-light-on-dark`, іконка 20.

**Мобільний:** текст 12, іконка 16, висота 32, відступи ті самі 8 / 12 (тут `--space-inset-lg` по горизонталі, бо він на мобільному дорівнює 12).

| Текст | Іконка | Десктоп і планшет | Мобільний |
|---|---|---|---|
| Owns it end to end | `chip-loop.svg` | left 15.2%, top 95 | left 20, top 44 |
| Thinks in systems | `chip-grid.svg` | right 15.6%, top 89 | right 20, top 96 |
| Research-backed | `chip-lens.svg` | left 5%, bottom 105 | left 20, bottom 96 |
| Clean handoff | `chip-forward.svg` | right 5.3%, bottom 141 | right 20, bottom 44 |

Навколо кожного чіпа `box-shadow: 0 0 0 4px var(--color-bg-deep-black)`. У спокої його не видно, а коли позаду проїжджає кружечок такого ж кольору, чіп лишається окремим.

### 4.3. Орбіти й кружечки

Центр орбіт збігається з центром плашки. Лінія: крапки Ø 2, крок 8, `--color-stroke-black-on-dark` (SVG `stroke-dasharray="0.1 8"`, `stroke-linecap="round"`).

Кружечок: фон `--color-bg-dark-elevated`, фігурка всередині 5/9 його розміру. Кут рахується за годинниковою стрілкою від напрямку праворуч.

**Десктоп і планшет**, радіуси орбіт 260, 390, 520, 650:

| Орбіта | Кружечок | Розмір | Кут |
|---|---|---|---|
| 1 | `orbit-cross.svg` | 48 | 215° |
| 1 | `orbit-square.svg` | 40 | 42° |
| 2 | `orbit-stairs.svg` | 72 | 152° |
| 3 | `orbit-dice.svg` | 64 | 199° |
| 3 | `orbit-ring.svg` | 72 | 20° |
| 4 | `orbit-steps.svg` | 64 | 168° |
| 4 | `orbit-dice.svg` (замість `orbit-play.svg`, рішення Marianna) | 56 | 351° |
| 2 | `orbit-ring.svg` | 56 | 270° (*) |
| 2 | `orbit-dice.svg` | 48 | 60° (*) |
| 3 | `orbit-cross.svg` | 56 | 90° (*) |
| 3 | `orbit-steps.svg` | 64 | 290° (*) |
| 4 | `orbit-square.svg` | 56 | 75° (*) |
| 4 | `orbit-stairs.svg` | 72 | 255° (*) |

(*) Додано на прохання Marianna: на старті стоять за краєм плашки, тому перший кадр як у макеті, а під час обертання банер не порожніє.

**Мобільний**, радіуси 150, 200, 290, 400. Усі 4 кружечки на орбіті 200: там вони ніколи не торкаються заголовка.

| Кружечок | Розмір | Кут |
|---|---|---|
| `orbit-cross.svg` | 40 | 307° |
| `orbit-ring.svg` | 48 | 30° |
| `orbit-square.svg` | 36 | 123° |
| `orbit-stairs.svg` | 48 | 210° |

Шари знизу вгору: лінії орбіт, кружечки, чіпи, заголовок і кнопка.

---

## 5. FAQ

Новий `src/components/Faq.astro`, клас `.faq`, `id="faq"`.

### 5.1. Секція (десктоп)

- Фон `--color-bg-light-grey`, відступи як у Works.
- Сітка: `minmax(240px, 1fr) minmax(0, 758px)`, проміжок `clamp(64px, 9vw, 130px)`.
- Ліворуч `h2` `.text-h2`: `Quick answers`. Праворуч список, проміжок `--space-stack-md`.

### 5.2. Питання

| Частина | Десктоп | Мобільний |
|---|---|---|
| Плашка | білий фон, `--radius-2xl` | той самий токен (16) |
| Рядок питання | відступ 20 / 24, проміжок 16 | відступ 20 |
| Текст питання | `.text-headline-medium`, чорний | той самий стиль (18), `text-wrap: balance` |
| Кнопка плюс / мінус | 40 × 40, `--radius-l`, іконка 20 | та сама |
| Панель відповіді | відступ від плашки 8 з боків і знизу, `--color-bg-light-grey`, `--radius-l`, всередині 24 / 16, проміжок 12 | відступ 4, всередині 16 / 8, проміжок 8 |
| Фото | 48, pill, `faq-avatar.png` на `--color-accent-blue`, біля **останнього** повідомлення | 32 |
| Повідомлення | білий фон, відступ 12 / 20, `--radius-2xl`, до 632 завширшки, між ними 8 | відступ 12 / 16, радіус 16, до 279 |
| Останнє повідомлення | нижній лівий кут `--radius-s` | так само |
| Текст | `.text-body-large-regular`, `--color-text-black`, `text-wrap: pretty` | той самий стиль (16) |
| Патерн | `faq-pattern.svg` фоном панелі, плитка 192 × 160, `background-position: 8px 0` | `4px -7px` |

Усі мобільні значення вже є серед токенів (розділ 2.1).

### 5.3. Стани

| Стан | Фон кнопки | Іконка |
|---|---|---|
| Закрите | `--color-bg-light-grey` | `faq-plus.svg` |
| Відкрите | `--color-stroke-light` | `faq-minus.svg` |
| Hover на рядку, лише `(hover: hover) and (pointer: fine)` | `--color-bg-black` | `faq-plus-white.svg` або `faq-minus-white.svg` |
| Focus з клавіатури | без змін | Обводка навколо **всієї плашки**: 2 px `--color-bg-black`, відступ 2 px |

### 5.4. Поведінка

- При завантаженні відкрите перше питання (AI), без анімації.
- Відкрита лише одна відповідь: нова відкривається, попередня закривається. Повторний клік закриває.
- Клікабельний увесь рядок питання.
- Коли попередня відповідь над новою згортається, нове питання може виїхати за верхній край, особливо на телефоні. Після анімації перевір: якщо рядок питання вище за хедер, плавно прокрути до нього з відступом 96 (мобільний 84).
- Без JavaScript усі відповіді видно.

### 5.5. Тексти

Кожен абзац нижче є окремим повідомленням. Маркований список стоїть в одному повідомленні.

**1. How do you use AI in your work?**

> Every day, at almost every stage.

> - **Claude** for research, analysis, ideas, and quick prototypes. I also build my own skills for it, so I don't have to explain the same task twice.
> - **Claude Code** for coded prototypes and websites, including this one.
> - **ChatGPT, Midjourney, Recraft** for on-brand images and illustrations.

> My approach is spec-driven: I write down the interactions, logic, and rules before Claude Code builds anything. Right now I'm trying out Storybook for a design system.

**2. What does your design process look like?**

> I start with questions: what problem is the business trying to solve, who are the users, and what are the limits?

> Then comes discovery. I audit the current product, look at competitors, do desk research, and go through reviews or user data if we have them. From there, I pick the main problems and set priorities.

> I show the client user flows and wireframes early, so we can check we're on the right track. After that it's UI, a few rounds of feedback, and a prototype. Developers get clean files with all the states, edge cases, and design system components.

**3. Can you lead a project on your own?**

> Yes, small and mid-sized ones.

> The strongest example is a banking platform: I ran the whole UX audit on my own and recommended a fix for every issue. I've also led the design on a client project. In a team, I can take on separate tasks and handle them independently.

**4. Where can I see more of your visual work?**

> On [Dribbble]. Most of my cases here are redesigns, so they're mainly about UX.

> My shots are where I play with style, color, and composition, and I care about that part just as much.

**5. What kind of work are you open to?**

> Full-time, part-time, or project work. I'm based in Ukraine and work remotely.

> Message me on [Telegram] or [LinkedIn] and tell me about the role.

Слова в квадратних дужках є посиланнями (дужки не виводити): підкреслені, `CONTACT.dribbble`, `CONTACT.telegram`, `CONTACT.linkedin`, нова вкладка, `rel="noopener noreferrer"`, `<span class="sr-only">(opens in new tab)</span>`. Жирний текст: вага 600. Відступ між пунктами списку 8.

**Перед релізом:** Marianna має додати щонайменше 2 нові шоти на Dribbble. Якщо не встигне, вийти без питання 4.

---

## 6. Меню

У `Header.astro` пункт `About` → `FAQ`, `href` `…about` → `…faq`, `data-scroll-target="faq"`. Два місця:

1. Меню в хедері на головній.
2. Мобільне меню. Воно є **і на сторінках кейсів**, там посилання `/#faq` має відкрити головну на секції FAQ.

Хедер кейсів на десктопі («Go Home») без змін. Оновити коментарі в коді, де згадано About.

---

## 7. Адаптація

Межі такі самі, як у коді: до 767, 768–1279, від 1280. Для бенто-сітки та FAQ додатково 1024.

| Ширина | Experience | Банер | FAQ |
|---|---|---|---|
| 375–767 | розділ 3.6 | висота 440, розділи 4.2 і 4.3 | заголовок над списком, проміжок 32 |
| 768–1023 | візуал на всю ширину, `min-height: 480px`; Craft на всю ширину; Baza і Anyway поруч | висота 480, чіпи за відсотками, орбіти ті самі | заголовок над списком, проміжок 48, список на всю ширину |
| 1024–1279 | як десктоп, висота ряду від вмісту | як десктоп | дві колонки |
| від 1280 | розділ 3.1 | розділ 4 | розділ 5.1 |

Планшетного макета немає, ці значення виведені з десктопного. Покажи планшет Marianna окремо.

Горизонтального скролу не має бути на жодній ширині від 320 до 1920.

---

## 8. Анімація

**Загальне**

- Анімувати тільки `transform` і `opacity`. Єдиний виняток: висота відповіді у FAQ.
- Поява, рух за курсором і левітація живуть на **різних вкладених елементах**, щоб `transform` не перебивали один одного: позиція → поява → курсор → левітація → сам чіп.
- Пауза, коли секції не видно: `IntersectionObserver` і клас `.is-visible`, як у нинішньому `Banner.astro`.
- Безкінечні рухи (чіпи, левітація, орбіти) на CSS. Цикл to-do на GSAP timeline, він уже є в проєкті.
- Сторінки перемикаються через Astro View Transitions: запуск на `astro:page-load`, очищення таймлайнів і спостерігачів на `astro:before-swap`.
- Стан без JavaScript дорівнює макету. Початкову прозорість для появи вмикати лише тоді, коли JavaScript працює.

### 8.1. Experience: візуал із to-do (цикл близько 6 с)

| Час | Що відбувається |
|---|---|
| 0–2 с | «M» говорить. Кільце 70 пульсує, масштаб 1 → 1.1. Друге кільце (84 px, той самий колір, opacity 0.2) з'являється і пульсує із затримкою 150 мс. Доти звуку працюють як індикатор рівня: самі не рухаються, верхні спокійно загоряються й гаснуть по одній (приблизно раз на 0,45 с), стовпчики по черзі. У тиші форма з макета: 2, 4, 3 (рішення Marianna після перегляду). |
| 2–2.8 с | Курсор «Mary» підходить до Prepare developer handoff. Стартова точка приблизно 88 px праворуч і 56 px нижче від місця в макеті. |
| 2.8 с | Клік: курсор стискається до 0.92 і назад за 150 мс. З'являється галочка, текст темнішає. Темніший текст зробити двома шарами, які перетікають через `opacity`. |
| 3–4.5 с | Кільця й доти затихають, друге кільце зникає, пауза. |
| 4.5–6 с | Галочка зникає, текст світлішає, курсор повертається. Цикл починається знову. |

### 8.2. Experience: чіпи

- Рядок 1 їде ліворуч, рядок 2 праворуч, `linear`, без розриву: список продубльований, зсув рівно на одну копію.
- Однакова швидкість для обох, близько 30 px/с (приблизно 42 с і 33 с на коло).
- При наведенні на блок чіпів обидва рядки зупиняються.

### 8.3. Банер

- **Появи немає:** прибрана за рішенням Marianna, бо на інших секціях її немає. Можливо, згодом додамо для всіх секцій разом.
- **Левітація чіпів**: ±6 px, на мобільному ±4, `ease-in-out`, туди й назад.
- **Орбіти:** обертається вся орбіта, кружечок стоїть на ній під своїм кутом, а фігурка всередині крутиться у зворотний бік із тією самою швидкістю, тому лишається рівною.
- **Рух за курсором**, лише від 1024 і `(hover: hover) and (pointer: fine)`: чіпи зсуваються за курсором, рух згладжений (наприклад, `gsap.quickTo`, 0.6 с). Коли курсор виходить, повертаються.
- Заголовок і кнопка не рухаються. Чіпи й текст завжди над кружечками.

| Чіп | Левітація | Затримка | За курсором, до |
|---|---|---|---|
| Owns it end to end | 6 с | 0 | 8 px |
| Thinks in systems | 5.4 с | −1.8 с | 6 px |
| Research-backed | 6.8 с | −3.2 с | 5 px |
| Clean handoff | 5.8 с | −4.4 с | 7 px |

| Орбіта | Оберт | Напрямок |
|---|---|---|
| 1 (внутрішня) | 90 с | за годинниковою |
| 2 | 105 с | проти |
| 3 | 120 с | за |
| 4 | 140 с | проти |
| Мобільна з кружечками | 120 с | за |

### 8.4. FAQ

- Висота відповіді: `grid-template-rows: 0fr → 1fr`, `--duration-medium` (250 мс), `--ease-out`.
- Плюс і мінус перетікають через `opacity`, фон кнопки змінюється, 150 мс.
- Повідомлення з'являються по черзі, як у переписці: `opacity` і `translateY(8px)` → 0, 400 мс, зсув 250 мс, фото разом з останнім (рішення Marianna після перегляду). Перша відповідь при завантаженні без анімації. Ефекту друку немає.

### 8.5. `prefers-reduced-motion: reduce`

У `global.css` уже є базове правило, але воно не зупиняє GSAP. Додатково:

- To-do: статичний кадр після кліку. Галочка стоїть, текст темний, курсор на місці, одне кільце.
- Чіпи Experience стоять. Чіпи банера й кружечки стоять на місцях із макета, усе видно одразу, за курсором нічого не рухається.
- FAQ відкривається без руху.

---

## 9. Доступність

- **FAQ:** кожне питання це `<h3><button aria-expanded aria-controls>`, відповідь це `role="region"` з `aria-labelledby`. `Enter` і `Space` працюють, `Tab` іде по питаннях і посиланнях у відкритій відповіді. Закриті відповіді мають `visibility: hidden` або `inert`, щоб їхні посилання не ловили фокус.
- Фото у FAQ: `alt=""`. Патерн є фоном.
- Секції: `aria-labelledby` на свій `h2`. У банері прибрати `aria-label="Let's collaborate"`.
- `aria-hidden="true"`: візуал із to-do, орбіти з кружечками, іконки, друга копія кожного рядка чіпів.
- Чіпи банера й перша копія чіпів Experience є списками `ul`, читаються один раз.
- Фокус на кнопці в темному банері світлий, як зараз. Зона дотику не менша за 44 px.
- **Відоме обмеження:** WCAG 2.2, критерій 2.2.2 просить спосіб зупинити рух, довший за 5 секунд. Зупинка при наведенні й `prefers-reduced-motion` закривають це частково. Окремої кнопки паузи в макеті немає.

---

## 10. Асети

Скопіювати з `assets/` у `src/assets/`. SVG є окремими файлами для кожного кольору, за правилом проєкту.

| Куди | Файли |
|---|---|
| `src/assets/experience/` | `craft-logo.png` (160 × 160, показ 40), `ai-sign-grey.svg`, `call-end.svg`, `call-video-off.svg`, `call-speaker.svg`, `call-chat.svg`, `board-chevron.svg`, `todo-plus.svg`, `todo-check.svg`, `todo-unchecked.svg`, `cursor-arrow.svg` |
| `src/assets/banner/` | `chip-loop.svg`, `chip-lens.svg`, `chip-forward.svg`, `chip-grid.svg`, `orbit-cross.svg`, `orbit-dice.svg`, `orbit-play.svg`, `orbit-ring.svg`, `orbit-square.svg`, `orbit-stairs.svg`, `orbit-steps.svg` |
| `src/assets/faq/` | `faq-avatar.png` (256 × 256, прозорий фон, показ 48), `faq-pattern.svg`, `faq-plus.svg`, `faq-plus-white.svg`, `faq-minus.svg`, `faq-minus-white.svg` |

У SVG може бути службовий блок `<metadata>` (Content Credentials, позначка походження файлу), близько 8 КБ на файл. На вигляд він не впливає. Спитати Marianna, чи лишати його в копіях для сайту.

Кодом, без файлів: крапки на фоні візуалу, лінії орбіт, доти звуку, кільця, кружечки.

---

## 11. Що видалити наприкінці

Перед видаленням кожного файлу перевірити пошуком, що він ніде не використовується.

**Стають зайвими після цього оновлення:**

- `src/components/BehindTheScreen.astro`, папка `src/assets/behind-the-screen/`
- `src/assets/projects/banner-gradient-blue.png`
- `src/assets/icons/`: `banner-file.svg`, `arrow-right-dots-under-accent.svg`, `experience-craft-pattern.svg`, `experience-baza-pattern.svg`, `experience-work-border.svg`
- `scripts/`: `screenshot-behind.mjs`, `screenshot-behind-tablet.mjs`, `screenshot-about-shadow.mjs`, `test-deck.mjs`

**Не видаляти:** `ai-sign.svg` і `arrow-right-dots-active.svg` (є в Hero), `Tag.astro` (є в Hero і кейсах).

**Уже зараз ніде не використовуються** (спитати Marianna, окремий коміт): `experience-card-border-*.svg`, `behind-end-border*.svg`, `behind-paper.svg`, `heart.*`, старі `icon-*.png`, `hero-avatar.png`, `hero-sky-bg.png`, `hero-paper.svg`.

---

## 12. План впровадження

Усі зміни мають вийти в продакшн разом.

1. Прочитати цей файл, `CLAUDE.md`, `Portfolio dev planning/` і код. Поставити питання, показати план. **Код писати після «так» від Marianna.**
2. Створити гілку `feat/home-refresh-faq` від `main`. У `main` нічого не потрапляє до фіналу.
3. Покласти копію цього файлу в `Portfolio dev planning/portfolio-update.md`.
4. Працювати в такому порядку. Після кожного кроку: звірити з макетом на 375 / 768 / 1440, окремий коміт, показати на localhost, дочекатися відповіді.
   1. Experience, статично
   2. Банер, статично
   3. FAQ, з відкриттям і клавіатурою
   4. Меню
   5. Анімація: Experience, потім банер, потім FAQ
5. Прибрати зайве (розділ 11) окремим комітом. Оновити `CLAUDE.md`, `animations.md`, `interactions.md`, `accessibility.md`: нові секції, FAQ замість About, правило про `prefers-reduced-motion`.
6. Спитати дозвіл і запушити гілку. Vercel дасть тестове посилання. Marianna перевіряє його на комп'ютері й телефоні. Якщо телефон просить увійти, потрібен її акаунт Vercel.
7. Після її «так» одне злиття в `main` (`git merge --no-ff`), щоб усе вийшло разом і повернути можна було одним комітом.
8. Перевірити живий сайт за чеклістом.

### Як повернути попередню версію

1. **Швидко:** Vercel → проєкт → Production Deployment → **Instant Rollback** → попередня версія. Займає секунди. На безкоштовному плані можна повернутися лише на одну версію назад.
2. **Після цього** Vercel перестає автоматично публікувати нові зміни з `main`. Щоб увімкнути знову, на виправленій версії натиснути **Promote to Production**.
3. **У коді:** `git revert -m 1 <коміт злиття>` і пуш. Історія лишається цілою, гілку можна виправити й злити ще раз.

Деталі: https://vercel.com/docs/instant-rollback

---

## 13. Чекліст

**Вигляд**
- [ ] Тексти збігаються з розділами 3.2, 3.4, 4 і 5.5 дослівно
- [ ] 320, 375, 768, 1024, 1440, 1920: немає горизонтального скролу, нічого не обрізано
- [ ] Ліві краї заголовків Works, Experience, FAQ і футера на одній лінії
- [ ] «e-commerce» не розривається
- [ ] Hero, футер і кейси не змінилися

**Робота**
- [ ] Меню веде до Works, Experience, FAQ. Мобільне меню на кейсах відкриває головну на FAQ
- [ ] Telegram, LinkedIn, Dribbble, Download CV відкриваються
- [ ] FAQ: перше відкрите, далі лише одне, питання не зникає за верхнім краєм
- [ ] FAQ з клавіатури: `Tab`, `Enter`, `Space`, видно фокус, `aria-expanded` змінюється
- [ ] Перехід у кейс і назад: анімації запускаються знову й не дублюються

**Анімація**
- [ ] Чіпи Experience без стрибка на стику, зупиняються при наведенні
- [ ] Кружечки не закривають чіпи й текст, фігурки рівні
- [ ] Поза екраном усе на паузі
- [ ] З `prefers-reduced-motion` усе статичне й видиме
- [ ] На справжньому телефоні без ривків

**Технічне**
- [ ] `npm run build` проходить
- [ ] Немає помилок у консолі
- [ ] Lighthouse: Accessibility не нижче, ніж на нинішньому сайті
- [ ] Safari на iPhone, Chrome, Firefox
