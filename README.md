# My Shop: a beginner e-commerce project

React (frontend) + Java Spring Boot (backend) + MySQL (database).
Features: product list, cart, place an order.

## Install first
- JDK 17 or newer
- Maven (or open `backend` in IntelliJ IDEA, which includes it)
- Node.js 22 or newer
- MySQL 8 or newer

## Run it

**1. Database** (from the `shop` folder)

    mysql -u root -p -e "source database/schema.sql"

Or open `database/schema.sql` in MySQL Workbench and run all of it.

**2. Backend**

Open `backend/src/main/resources/application.properties` and set your MySQL password:

    spring.datasource.password=${DB_PASSWORD:your_password}

Then:

    cd backend
    mvn spring-boot:run

Check: http://localhost:8080/api/products should show a list of products.

**3. Frontend** (in a second terminal)

    cd frontend
    npm install
    npm run dev

Open http://localhost:5173

## How it works

    React (5173)  -->  Spring Boot (8080)  -->  MySQL (3306)

| Request | What it does |
|---|---|
| GET /api/products | list all products |
| POST /api/orders  | save an order; the server calculates the total |

## Files to read, in this order
1. `database/schema.sql`: the 3 tables
2. `backend/.../Product.java`: one table as a Java class
3. `backend/.../ShopController.java`: the two API endpoints
4. `frontend/src/App.jsx`: the whole screen

## Common errors
- **Access denied for user 'root'**: wrong password in application.properties
- **Unknown database 'shopdb'**: step 1 was not run
- **Could not load products**: the backend is not running
- **Port 8080 already in use**: close the other program, or change `server.port` and the proxy in `vite.config.js`

## Ideas to add next
Product search, stock count, login, an admin page to add products.

This project has no login or payment, so use it for learning only.
