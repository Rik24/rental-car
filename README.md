# RentalCar

RentalCar is the frontend of a car rental service. Users can browse the
catalog, filter cars by brand, price and mileage, open a page with full details
about a car and send a booking request.

**Live demo:**
[rental-car-chi-three.vercel.app](https://rental-car-chi-three.vercel.app/)

## Features

- **Home page** with a hero banner and a link to the catalog.
- **Catalog** with cards of available cars.
- **Filters** by brand, maximum price and mileage range. Filtering is done on
  the backend.
- **Load More** pagination that keeps the active filters.
- **Car page** with a photo, rental conditions, specifications and features. It
  opens in a new tab.
- **Booking form** with validation and a notification about the result.
- **Loading, empty and error states** on all pages that request data.

## Tech stack

- [Next.js](https://nextjs.org) (App Router) and TypeScript
- [TanStack Query](https://tanstack.com/query) for requests, caching and
  infinite pagination
- [Axios](https://axios-http.com) for HTTP requests
- [Formik](https://formik.org) and [Yup](https://github.com/jquense/yup) for the
  booking form and its validation
- CSS Modules, React Icons and React Hot Toast

## Getting started

You need [Node.js](https://nodejs.org) 20.9 or newer.

1. Clone the repository:

   ```bash
   git clone https://github.com/Rik24/rental-car.git
   cd rental-car
   ```

2. Install the dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

No environment variables are needed: the backend is public.

## Scripts

| Command         | Description                           |
| --------------- | ------------------------------------- |
| `npm run dev`   | Starts the development server         |
| `npm run build` | Creates an optimized production build |
| `npm start`     | Runs the production build             |
| `npm run lint`  | Checks the code with ESLint           |

## How to use

1. Click **View Catalog** on the home page.
2. Choose a brand, a price or a mileage range and click **Search**. **Clear
   filters** shows all cars again.
3. Click **Load more** to see more cars.
4. Click **Read more** on a card to open the car page in a new tab.
5. Enter your name and email, add a comment if you like, and click **Send**.

## Project structure

```text
app/         pages, layout, loading, error and 404 screens
components/  reusable components with their CSS Modules
lib/         API requests, query options and helpers
types/       TypeScript types
public/      images
```

## API

The app uses the
[Car Rental API](https://car-rental-api.goit.study/api-docs/):

| Method and path                      | Purpose                     |
| ------------------------------------ | --------------------------- |
| `GET /cars`                          | Cars with filters and pages |
| `GET /cars/filters`                  | Brands and price range      |
| `GET /cars/:id`                      | Details of one car          |
| `POST /cars/:carId/booking-requests` | New booking request         |

## Author

**Danylo Linhe** — [GitHub](https://github.com/Rik24)
