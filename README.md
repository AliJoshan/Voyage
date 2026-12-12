# Voyage — Discover. Explore. Travel.

**Voyage** is a modern travel discovery and flight search web application designed to make planning a trip simpler and more enjoyable.

It brings destination exploration, flight discovery, and a streamlined booking experience together in one place. Users can explore destinations around the world, search for flights, review itineraries, enter passenger information, and manage their bookings through a personal trips dashboard.

Built with **Next.js, TypeScript, and Tailwind CSS**, Voyage combines a clean, elegant interface with practical functionality and a responsive user experience.

---

## Overview

Planning a trip often means switching between different platforms to discover destinations, compare flights, and keep track of travel arrangements.

Voyage brings these essential parts of the travel-planning experience together in a single application.

Whether users are looking for inspiration or already know where they want to go, Voyage provides a straightforward way to explore destinations and move through the flight-booking process.

## Features

### 🌍 Explore Destinations
- Discover a curated selection of travel destinations.
- Browse destinations through an image-focused gallery.
- Explore destinations by category, including beaches, mountains, cities, nature, adventure, and culture.
- Search and filter destinations by name and country.
- View destination information and estimated travel prices.

### ✈️ Flight Search
- Search for flights using departure and arrival airports.
- Select departure and return dates.
- Choose between one-way and round-trip journeys.
- Specify passenger count and cabin class.
- Browse available flight options.
- Filter flights by airline, price, and number of stops.
- Sort results by price, duration, and departure time.

### 🧳 Flight Booking
- View detailed flight itineraries.
- Review departure, arrival, duration, and stop information.
- Enter passenger information.
- Review booking details and fare breakdowns.
- Complete the simulated booking confirmation process.
- Receive a booking reference after confirmation.

### 📋 My Trips
- View confirmed bookings in a personal trips dashboard.
- Separate upcoming trips from previous and cancelled bookings.
- View individual booking details.
- Cancel eligible bookings.
- Keep booking information available through browser storage.

### 📱 Responsive Design
- Responsive layouts for desktop, tablet, and mobile devices.
- Consistent typography, spacing, and visual components.
- Smooth transitions and interactive elements.
- A clean interface designed around usability and simplicity.

---

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js | React framework and application routing |
| React | Component-based user interface |
| TypeScript | Static typing and maintainable code |
| Tailwind CSS | Styling and responsive layouts |
| Lucide React | Icons and interface elements |
| Browser Storage | Local booking and passenger data persistence |

---

## Project Structure

The application follows the Next.js App Router structure.

```text
src/
├── app/
│   ├── explore/
│   ├── flights/
│   │   └── [flightId]/
│   │       └── booking/
│   │           ├── review/
│   │           └── confirmation/
│   ├── trips/
│   │   └── [reference]/
│   ├── layout.tsx
│   └── page.tsx
│
├── components/
│   └── layout/
│       ├── Navbar.tsx
│       └── Footer.tsx
│
└── lib/
    └── bookings.ts

public/
└── images/
```

*Note: This is a simplified overview of the main application structure.*

---

## Getting Started

Follow these steps to run Voyage locally.

### Prerequisites

Make sure you have the following installed:

- Node.js
- pnpm
- Git

### 1. Clone the repository

```bash
https://github.com/AliJoshan/Voyage.git
```

### 2. Navigate to the project directory

```bash
cd voyage
```

### 3. Install dependencies

```bash
pnpm install
```

### 4. Start the development server

```bash
pnpm dev
```

### 5. Open the application

Visit:

```text
http://localhost:3000
```

---

## Booking and Data Persistence

Voyage currently uses a simulated flight-booking experience.

- Flight information is provided through local application data.
- Booking and passenger information are stored in the browser.
- Confirmations and booking references are generated within the application.
- My Trips retrieves saved bookings from browser storage.

**Important:** Voyage is a demonstration project, not a production booking platform. It does not connect to live airline inventory, issue actual flight tickets, process real payments, or communicate with airline reservation systems.

Booking data is stored locally in the browser and is not synchronized across devices or accounts.

---

## Project Goals

Voyage was developed as a practical project to apply modern frontend development concepts and build a complete, multi-page web application.

The main goals were to:

- Build a structured application using Next.js and TypeScript.
- Develop reusable and maintainable React components.
- Implement dynamic routing and query-based navigation.
- Manage application state and browser-side data persistence.
- Create functional search, filtering, and booking workflows.
- Design a consistent and responsive user interface.
- Turn a visual concept into a working web application.

---

## Future Improvements

Potential improvements for future versions include:

- Integration with real flight search APIs.
- Backend services and database integration.
- User authentication and personal accounts.
- Secure payment gateway integration.
- Cloud-based booking management and synchronization.
- Email booking confirmations.
- More detailed destination guides and travel information.

---

## Author

**Ali Anas Joshan**

Software Engineering / IT Student | Frontend Developer

- GitHub: [AliJoshan](https://github.com/AliJoshan)

---

## License

This project is developed for educational and portfolio purposes.

Unless otherwise specified, all rights are reserved by the author.
