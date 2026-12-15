# My Shop 🛒

This is my first full stack project. It is a small online shop where you can see products, add them to a cart and place an order.

## What I used
- **React** for the website (frontend)
- **Java Spring Boot** for the API (backend)
- **MySQL** for saving the data (database)

## What it can do
- Show a list of products
- Add and remove items in the cart
- Place an order with name and address
- Save the order in the database

## How it works
React asks the backend for data, and the backend gets it from MySQL.

    React (5173)  ->  Spring Boot (8080)  ->  MySQL (3306)

I made 2 APIs:

| API | What it does |
|---|---|
| GET /api/products | gives all the products |
| POST /api/orders | saves a new order |

The total price is calculated on the server, so nobody can change the price from the browser.

## How to run it on your computer

**What you need to install:** JDK 17 or newer, IntelliJ IDEA, Node.js, MySQL and MySQL Workbench.

**Step 1: Database**
1. Open MySQL Workbench.
2. Open the file `database/schema.sql`.
3. Click the lightning button to run it.

**Step 2: Backend**
1. Open the `backend` folder in IntelliJ.
2. Open `src/main/resources/application.properties`.
3. Change `root` to your MySQL password:

       spring.datasource.password=${DB_PASSWORD:your_password}

4. Run `ShopApplication.java`.
5. Open http://localhost:8080/api/products. If you see the products, it works.

**Step 3: Frontend**
Open a new terminal and run:

    cd frontend
    npm install
    npm run dev

Then open http://localhost:5173

## Folders

    shop
    |-- backend    (Java code)
    |-- frontend   (React code)
    |-- database   (SQL file)

## Problems I faced
- **'vite' is not recognized**: I forgot to run `npm install`
- **Access denied for user 'root'**: the password in `application.properties` was wrong
- **Could not load products**: the backend was not running
- **Port 8080 already in use**: another program was using that port

## What I learned
- How a frontend talks to a backend using `fetch`
- How to make GET and POST APIs in Spring Boot
- How to save data in MySQL using JPA
- How to use Git and GitHub

## What I want to add next
- Login
- Search for products
- Stock count
- Admin page to add products

Note: this project has no login or real payment, so it is only for learning.
