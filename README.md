# GEN BAAZAR
### Agriculture Resource and Market Network

GEN BAAZAR is a web and mobile application idea developed to make it easier for farmers, buyers and agricultural service providers to connect.

Farmers often have to contact different people to sell their crops, find equipment and arrange transport. Buyers also need a convenient way to find available produce and contact farmers. This project brings these activities together in one place.

The aim is to make agricultural information and services easier to find, while giving farmers another way to reach potential buyers.

## What the project is intended to provide

- **Crop marketplace:** Farmers can list crops with photographs, quantity, price, description and location. Buyers can browse the available listings.
- **Market prices:** Users can check reported agricultural market prices from suitable official data sources. Prices will be shown with their market and reporting date.
- **Maps and locations:** Users can explore crop listings and nearby agricultural services. Sharing a device's exact location will be optional.
- **Farmer and buyer chat:** Buyers can ask farmers about a listing and discuss availability.
- **Machinery rental:** Farmers can find tractors and other agricultural equipment listed by service providers.
- **Agricultural products:** Users can find farming supplies such as seeds, fertilisers and tools.
- **Transport services:** Farmers can find transport providers for moving their produce.
- **User dashboards:** Farmers, buyers and service providers can manage their own activity.

## Technology

The planned technology stack is:

| Area | Technology |
| --- | --- |
| Website | React and Vite |
| Frontend requests | Axios |
| Backend | Node.js and Express |
| Database | MongoDB Atlas with Mongoose |
| Maps | Leaflet and a suitable map tile provider |
| Real-time chat | Socket.IO |
| Android app | React Native with Expo |
| Version control | Git and GitHub |

The website and mobile application are intended to use the same backend and database.

## Project folders

The repository is organised into separate applications:

```text
GEN-BAAZAR/
├── gen-baazar-web/       # React website
├── gen-baazar-backend/   # Express API and database models
├── gen-baazar-mobile/    # React Native / Expo app
├── screenshots/          # Project screenshots
├── README.md
└── .gitignore
```

Some folders or features may be added as development continues.

## Running the website locally

Make sure Node.js is installed. Open a terminal in the project folder and run:

```bash
cd gen-baazar-web
npm install
npm run dev
```

Vite will show a local address in the terminal. Open that address in a browser.

## Running the backend locally

Open another terminal:

```bash
cd gen-baazar-backend
npm install
```

Create a `.env` file in the backend folder. Add the configuration values required by the backend, for example:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
CLIENT_ORIGIN=http://localhost:5173
```

Use your own MongoDB connection string. Do not put real passwords or API keys in this README or commit the `.env` file.

Start the backend:

```bash
npm run dev
```

The exact environment variables and commands may change as the backend is developed.

## Market-price data

The market-price feature is intended to use an appropriate official source, such as AGMARKNET or a dataset available through the Government of India's Open Government Data Platform. The selected dataset's access method, fields and update frequency need to be checked before integration.

A displayed price should include its market and reporting date. It should not be described as a second-by-second live price if the source updates less frequently.

## Development order

The project is being developed in the following order:

1. Website interface and navigation
2. Backend APIs and database
3. Agricultural market-price integration
4. Maps and location features
5. Farmer-buyer chat
6. Android application
7. Testing and deployment

## Current status

GEN BAAZAR is under development. Features should be considered complete only after they have been implemented and tested. Screenshots and setup instructions will be updated as working parts of the project become available.

## Security notes

- Keep `.env` files out of Git.
- Never publish database passwords, API keys or private tokens.
- Passwords should be stored as secure hashes, not plain text.
- Users should only be able to edit their own listings.
- Chat conversations should only be accessible to their participants.
- Location sharing should be controlled by the user.

## Purpose

This project is being developed as an effort to use web and mobile technology to address practical difficulties in agricultural buying, selling and service discovery.

**GEN BAAZAR – bringing farmers, buyers and farming services onto one platform.**
