CREATE DATABASE IF NOT EXISTS shopdb;
USE shopdb;

CREATE TABLE IF NOT EXISTS products (
  id          BIGINT AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(100)  NOT NULL,
  description VARCHAR(255),
  price       DECIMAL(10,2) NOT NULL,
  emoji       VARCHAR(10)
) DEFAULT CHARSET = utf8mb4;

CREATE TABLE IF NOT EXISTS orders (
  id            BIGINT AUTO_INCREMENT PRIMARY KEY,
  customer_name VARCHAR(100)  NOT NULL,
  address       VARCHAR(255)  NOT NULL,
  total         DECIMAL(10,2) NOT NULL,
  created_at    DATETIME      NOT NULL
) DEFAULT CHARSET = utf8mb4;

CREATE TABLE IF NOT EXISTS order_items (
  id         BIGINT AUTO_INCREMENT PRIMARY KEY,
  order_id   BIGINT        NOT NULL,
  product_id BIGINT        NOT NULL,
  quantity   INT           NOT NULL,
  price      DECIMAL(10,2) NOT NULL,
  FOREIGN KEY (order_id)   REFERENCES orders(id),
  FOREIGN KEY (product_id) REFERENCES products(id)
);

-- Sample products (safe to run again: fixed ids are skipped if present)
INSERT IGNORE INTO products (id, name, description, price, emoji) VALUES
  (1, 'Headphones',    'Wired, with mic',      799.00, '🎧'),
  (2, 'T-Shirt',       '100% cotton',          399.00, '👕'),
  (3, 'Coffee Mug',    '350 ml ceramic',       249.00, '☕'),
  (4, 'Backpack',      '20 litre, water safe', 1199.00, '🎒'),
  (5, 'Notebook',      '200 ruled pages',       99.00, '📓'),
  (6, 'Running Shoes', 'Lightweight',         1899.00, '👟');
