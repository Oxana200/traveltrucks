# 🚐 TravelTrucks — Frontend

Client-side part of the camper rental web application.  
Implemented: home page, catalog with filters & pagination, camper details page with gallery, specifications, reviews, and booking form.

**Tech stack:** Vite ⚡ | React ⚛️ | Redux Toolkit 🛠 | React Router 🧭 | Axios 🌐

---

## ✨ Features

- **Routing**:  
  `/` (Home) · `/catalog` (Catalog) · `/catalog/:id` (Camper details)

- **Backend filtering**:

  - 📍 Location (`Ukraine, <City>`)
  - 🚙 Camper type (`panelTruck | fullyIntegrated | alcove`)
  - ⚙️ Features (`AC, bathroom, kitchen, TV, radio, refrigerator, microwave, gas, water`)  
    👉 Results reset before every new request

- **Pagination**: Load more cards with **Load More** button, respecting active filters

- **Favorites**: Persistent state in `localStorage`

- **Camper details**:

  - 🖼 Photo gallery (universal URL extractor)
  - 📑 **Features/Details** sections
  - ⭐ Reviews with 5-star rating
  - 📝 Booking form with validation & success notification

- **Price format**: `8000.00`

---

## ⚡ Installation & Setup

Requirements: **Node.js 18+**

```bash
# install dependencies
npm install

# start in development mode
npm run dev

# build for production
npm run build

# preview production build locally
npm run preview
```

🚀 Usage

Open / and click View Now to navigate to the catalog
On /catalog, select filters and click Apply filters → results update from backend
Load more campers with Load More button; add/remove favorites
Click Show more on a card → camper details (/catalog/:id) open in a new tab
Fill in booking form (name, email, date) → see success notification 🎉

👩‍💻 Author

Name: Oksana
GitHub: Oxana200
Email: oxanamoisiuk7@gmail.com
