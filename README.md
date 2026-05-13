# NexStore - Premium E-Commerce Website

An intermediate-level e-commerce platform built with Spring Boot, Spring JDBC, and Vanilla JavaScript.

## Project Overview
NexStore allows users to browse products, view details, manage a shopping cart with local persistence, and simulate a checkout process with form validation.

## Tech Stack
- **Frontend**: HTML5, CSS3 (Vanilla), JavaScript (Vanilla)
- **Backend**: Java Spring Boot 3.2.0
- **Data Access**: Spring JDBC (JdbcTemplate)
- **Database**: MySQL
- **Storage**: LocalStorage for cart persistence

## Core Features
- [x] **Product Listing**: Dynamic rendering of products from the backend.
- [x] **Search & Filter**: Search by name and filter by category.
- [x] **Product Cards**: Detailed cards with image, price, and category.
- [x] **Cart System**: 
  - Add to cart with quantity management.
  - Cart persistence using LocalStorage.
  - Dynamic total calculation.
- [x] **Checkout Simulation**: 
  - Shipping and payment forms.
  - Basic input validation and formatting.
  - Order success confirmation.
- [x] **Responsive Design**: Fully optimized for mobile, tablet, and desktop views.

## Setup Instructions

### Backend Setup
1.  **Database**: Create a MySQL database named `ecommerce_db`.
2.  **Configuration**: Update `backend/src/main/resources/application.properties` with your MySQL `username` and `password`.
3.  **Run**: Navigate to the `backend` folder and run:
    ```bash
    mvn spring-boot:run
    ```
    The backend will automatically initialize the `products` table and seed it with sample data.

### Frontend Setup
1.  The frontend is located in the `frontend` directory.
2.  Open `frontend/index.html` in any modern web browser.
3.  Ensure the backend is running at `http://localhost:8080` for the products to load.

## Project Structure
- `backend/`: Java source code, Maven configuration, and database scripts.
- `frontend/`: HTML, CSS, and JS files.
- `implementation_plan.md`: The development roadmap followed.
