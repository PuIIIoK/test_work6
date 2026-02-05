-- Вставка тестовых категорий
INSERT INTO categories (id, name, description) VALUES (1, 'Электроника', 'Электронные устройства и гаджеты');
INSERT INTO categories (id, name, description) VALUES (2, 'Одежда', 'Мужская и женская одежда');
INSERT INTO categories (id, name, description) VALUES (3, 'Книги', 'Художественная и техническая литература');

-- Вставка тестовых пользователей
-- Admin: username=admin, password=admin
-- User: username=user, password=user
INSERT INTO users (id, username, password, role) VALUES (1, 'admin', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6LNf.AiMUaqG7.Xs01OC.G5JO', 'ADMIN');
INSERT INTO users (id, username, password, role) VALUES (2, 'user', '$2a$10$Xl4v2CfPzqw7WFYLrqVmXe4PqqfEVKYbPvh9FTeRwfJVPvJfPVGue', 'USER');

-- Вставка тестовых продуктов
INSERT INTO products (id, name, description, price, image_url, category_id, added_date, status) 
VALUES (1, 'iPhone 15 Pro', 'Флагманский смартфон Apple', 99999.99, null, 1, CURRENT_TIMESTAMP, 'ACTIVE');

INSERT INTO products (id, name, description, price, image_url, category_id, added_date, status) 
VALUES (2, 'MacBook Air M2', 'Ультрабук от Apple с чипом M2', 129999.99, null, 1, CURRENT_TIMESTAMP, 'ACTIVE');

INSERT INTO products (id, name, description, price, image_url, category_id, added_date, status) 
VALUES (3, 'Футболка Nike', 'Спортивная футболка', 2999.99, null, 2, CURRENT_TIMESTAMP, 'ACTIVE');

INSERT INTO products (id, name, description, price, image_url, category_id, added_date, status) 
VALUES (4, 'Джинсы Levi''s', 'Классические джинсы', 5999.99, null, 2, CURRENT_TIMESTAMP, 'ACTIVE');

INSERT INTO products (id, name, description, price, image_url, category_id, added_date, status) 
VALUES (5, 'Чистый код', 'Роберт Мартин - Clean Code', 1999.99, null, 3, CURRENT_TIMESTAMP, 'ACTIVE');
