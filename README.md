# RentalCar

RentalCar — вебзастосунок для пошуку та оренди автомобілів. Користувач може
переглядати каталог авто, фільтрувати результати, відкривати деталі автомобіля
та надсилати заявку на оренду.

## Demo

- GitHub репозиторій:
  [orest-yarych/rental-car](https://github.com/orest-yarych/rental-car)
- Жива сторінка:
  [rental-car-virid-zeta.vercel.app](https://rental-car-virid-zeta.vercel.app/)

## Основний функціонал

- hero-секція на домашній сторінці;
- перехід до каталогу через кнопку `View Catalog`;
- список автомобілів із бекенду;
- фільтрація за брендом, ціною та пробігом;
- backend-фільтрація з підтримкою мінімального та максимального пробігу;
- пагінація у форматі `Load More`;
- відкриття сторінки деталей автомобіля в новій вкладці;
- детальна інформація про автомобіль: рік випуску, локація, пробіг, ціна, тип, двигун і витрата пального;
- форма бронювання автомобіля;
- відправка заявки на API;
- toast-повідомлення про успішні та невдалі запити;
- loader під час асинхронних запитів;
- обробка помилок завантаження каталогу, фільтрів і деталей автомобіля.

## Технології

- Next.js 16;
- React 19;
- TypeScript;
- Next.js App Router;
- TanStack Query;
- Formik та Yup;
- Axios;
- React Select;
- React Hot Toast;
- CSS Modules;
- modern-normalize.

## Сторінки

| URL                | Опис                                      |
| ------------------ | ----------------------------------------- |
| `/`                | Домашня сторінка з hero-секцією           |
| `/catalog`         | Каталог автомобілів, фільтри та пагінація |
| `/catalog/[carId]` | Деталі автомобіля та форма бронювання     |

На сторінці деталей відображаються фотографія автомобіля, рік випуску, локація, пробіг, ціна оренди, технічні характеристики, умови оренди та доступні функції.

## API

Застосунок використовує Rental Car API:

`https://car-rental-api.goit.study`

Основні endpoints:

- `GET /cars` — отримання списку автомобілів;
- `GET /cars/filters` — отримання доступних фільтрів;
- `GET /cars/{carId}` — отримання деталей автомобіля;
- `POST /cars/{carId}/booking-requests` — створення заявки на бронювання.

Документація API:
[car-rental-api.goit.study/api-docs](https://car-rental-api.goit.study/api-docs/).

## Встановлення та запуск

### Вимоги

- Node.js 20 або новіше;
- npm.

### Встановлення залежностей

```bash
npm install
```

### Запуск у режимі розробки

```bash
npm run dev
```

Відкрийте [http://localhost:3000](http://localhost:3000).

### Перевірка production build

```bash
npm run build
npm start
```

### Перевірка lint

```bash
npm run lint
```

## Структура проєкту

```text
app/
├── catalog/
│   ├── [carId]/       # сторінка деталей автомобіля
│   ├── Catalog.client.tsx
│   └── page.tsx
├── page.tsx           # домашня сторінка
└── layout.tsx

components/            # UI-компоненти
lib/api/               # API-сервіс та HTTP-клієнт
lib/queries/           # TanStack Query конфігурація
types/                 # TypeScript-типи
public/                # зображення, логотип та SVG-спрайт
```

## Автор

Orest Yarych
