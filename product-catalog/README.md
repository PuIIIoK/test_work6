# Product Catalog Management System

![Status](https://img.shields.io/badge/status-active-success.svg)
![Java](https://img.shields.io/badge/Java-17-orange.svg)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.2-green.svg)
![React](https://img.shields.io/badge/React-18-blue.svg)
![Next.js](https://img.shields.io/badge/Next.js-14-black.svg)

Полнофункциональное веб-приложение для управления каталогом продуктов с системой аутентификации и ролевым доступом.

## 📋 Содержание

- [О проекте](#о-проекте)
- [Технологии](#технологии)
- [Требования](#требования)
- [Установка и запуск](#установка-и-запуск)
- [Использование](#использование)
- [API Документация](#api-документация)
- [Тестирование](#тестирование)
- [Структура проекта](#структура-проекта)

## 📝 О проекте

Это тестовое задание для вакансии **React Developer (со знанием Java/Spring)**.

**Задача:** Разработать полнофункциональное приложение для управления каталогом продуктов с следующими требованиями:
- REST API на Spring Boot с JWT аутентификацией
- Фронтенд на React/Next.js с TypeScript
- PostgreSQL база данных
- Ролевой доступ (USER/ADMIN)
- CRUD операции для продуктов и категорий
- Загрузка изображений
- Поиск и фильтрация

## 🚀 Технологии

### Backend
- **Java 17** - язык программирования
- **Spring Boot 3.2** - основной фреймворк
- **Spring Security** - аутентификация и авторизация
- **Spring Data JPA** - работа с БД
- **PostgreSQL** - база данных
- **JWT** - токены аутентификации
- **Lombok** - уменьшение boilerplate кода
- **Swagger/OpenAPI 3.0** - документация API

### Frontend
- **React 18** - UI библиотека
- **Next.js 14** - React фреймворк
- **TypeScript** - типизация
- **Axios** - HTTP клиент
- **js-cookie** - работа с cookies
- **CSS Modules** - стилизация

## 📦 Требования

### Необходимое ПО:
- **Java 17** или выше
- **Maven 3.8+**
- **Node.js 18+** и **npm**
- **PostgreSQL 14+**
- Любая IDE (IntelliJ IDEA, VS Code)

## 🛠️ Установка и запуск

### 1. Клонирование репозитория

```bash
cd product-catalog
```

### 2. Настройка базы данных

#### Создайте PostgreSQL базу данных:

```sql
CREATE DATABASE product_catalog;
CREATE USER catalog_user WITH PASSWORD 'admin';
GRANT ALL PRIVILEGES ON DATABASE product_catalog TO catalog_user;
```

#### Настройка подключения:

Файл: `backend/src/main/resources/application.properties`

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/product_catalog
spring.datasource.username=catalog_user
spring.datasource.password=admin
```

### 3. Запуск Backend

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

Backend будет доступен по адресу: **http://localhost:8080**

**Swagger UI:** http://localhost:8080/swagger-ui.html

### 4. Запуск Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend будет доступен по адресу: **http://localhost:3000**

## 🎯 Использование

### Первый запуск

При первом открытии приложения **автоматически**:
1. Появится экран загрузки "Инициализация системы..."
2. Создадутся тестовые пользователи
3. Загрузятся начальные данные (категории и продукты)

### Тестовые учетные записи

| Роль | Username | Password | Доступ |
|------|----------|----------|--------|
| Администратор | `admin` | `admin` | Полный доступ (CRUD) |
| Пользователь | `user` | `user` | Только просмотр |

### Возможности

#### Для всех пользователей (после входа):
- ✅ Просмотр списка продуктов
- ✅ Фильтрация по категории, названию, цене
- ✅ Просмотр детальной информации о продукте

#### Только для администраторов (ADMIN):
- ✅ Создание продуктов
- ✅ Редактирование продуктов
- ✅ Удаление продуктов
- ✅ Загрузка изображений
- ✅ Управление категориями (CRUD)

## 📚 API Документация

### Основные эндпоинты

#### Authentication
```
POST /api/auth/login          - Вход в систему
POST /api/auth/register       - Регистрация (опционально)
```

#### Products
```
GET    /api/products          - Получить продукты (с фильтрами)
GET    /api/products/{id}     - Получить продукт по ID
POST   /api/products          - Создать продукт (ADMIN)
PUT    /api/products/{id}     - Обновить продукт (ADMIN)
DELETE /api/products/{id}     - Удалить продукт (ADMIN)
POST   /api/products/{id}/image - Загрузить изображение (ADMIN)
```

#### Categories
```
GET    /api/categories        - Получить все категории
POST   /api/categories        - Создать категорию (ADMIN)
PUT    /api/categories/{id}   - Обновить категорию (ADMIN)
DELETE /api/categories/{id}   - Удалить категорию (ADMIN)
```

### Примеры запросов

#### Вход в систему
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin"}'
```

**Ответ:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiJ9...",
  "username": "admin",
  "role": "ADMIN"
}
```

#### Получение продуктов
```bash
curl -X GET "http://localhost:8080/api/products?categoryId=1&minPrice=100&maxPrice=500" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## 🧪 Тестирование

### Swagger UI

Откройте http://localhost:8080/swagger-ui.html

1. Нажмите "Authorize"
2. Введите токен в формате: `Bearer YOUR_JWT_TOKEN`
3. Тестируйте все endpoints

### Ручное тестирование

#### Тест 1: Создание категории (ADMIN)
1. Войдите как `admin`/`admin`
2. Перейдите на `/categories`
3. Создайте новую категорию
4. Проверьте что она отображается

#### Тест 2: Создание продукта (ADMIN)
1. Перейдите на главную страницу
2. Нажмите "Добавить продукт"
3. Заполните форму и загрузите изображение
4. Сохраните
5. Проверьте отображение в списке

#### Тест 3: Фильтрация продуктов (USER/ADMIN)
1. На главной странице используйте фильтры
2. Попробуйте фильтрацию по:
   - Категории
   - Названию
   - Диапазону цен

## 📁 Структура проекта

```
product-catalog/
├── backend/
│   └── src/main/java/com/productcatalog/
│       ├── config/              # Конфигурация (Security, CORS, Swagger)
│       ├── controller/          # REST контроллеры
│       ├── dto/                 # Data Transfer Objects
│       ├── entity/              # JPA сущности
│       ├── enums/               # Перечисления
│       ├── exception/           # Обработка ошибок
│       ├── repository/          # Работа с БД
│       ├── security/            # JWT + UserDetails
│       └── service/             # Бизнес-логика
│
└── frontend/
    └── src/
        ├── app/                 # Next.js маршруты
        │   ├── login/          # Страница входа
        │   ├── categories/     # Управление категориями
        │   └── products/       # Управление продуктами
        ├── components/          # React компоненты
        ├── context/            # React Context (Auth, Init)
        ├── lib/api/            # API клиенты
        ├── types/              # TypeScript типы
        └── styles/             # CSS стили
```

## 🔧 Устранение неполадок

### Backend не запускается

**Проблема:** Ошибка подключения к БД
```
Caused by: org.postgresql.util.PSQLException: Connection refused
```

**Решение:**
1. Убедитесь что PostgreSQL запущен
2. Проверьте параметры в `application.properties`
3. Создайте базу данных если её нет

### Frontend не подключается к Backend

**Проблема:** CORS errors в консоли браузера

**Решение:**
1. Убедитесь что backend запущен на порту 8080
2. Проверьте в `application.properties`:
   ```properties
   cors.allowed-origins=http://localhost:3000
   ```

### Токен не сохраняется

**Проблема:** После логина перебрасывает на страницу входа

**Решение:**
1. Откройте DevTools → Application → Cookies
2. Убедитесь что cookie `product_user_token` создан
3. Очистите cookies и попробуйте снова

### Экран инициализации появляется постоянно

**Решение:**
1. Откройте DevTools → Application → Local Storage
2. Удалите ключ `app_initialized`
3. Обновите страницу - инициализация пройдет один раз
4. При следующем обновлении экран не появится

## 💡 Дополнительная информация

### Reset тестовых пользователей

Если забыли пароль или нужно пересоздать пользователей:

```bash
curl -X POST http://localhost:8080/api/test/reset-passwords
```

Это создаст/обновит пользователей:
- `admin` / `admin` (роль: ADMIN)
- `user` / `user` (роль: USER)

### Очистка данных

Для полной очистки БД:

```sql
DROP DATABASE product_catalog;
CREATE DATABASE product_catalog;
```

Затем перезапустите backend - данные будут загружены из `data.sql`

## 📄 Лицензия

Этот проект создан как тестовое задание и предназначен только для демонстрационных целей.

## 👤 Автор

Тестовое задание для вакансии React Developer (Java/Spring)

---

**Статус проекта:** ✅ Завершен

**Результаты:**
- Backend: 36 Java классов
- Frontend: 15+ React компонентов
- 100% покрытие требований ТЗ
- Swagger документация
- Cookie-based аутентификация
- Автоматическая инициализация
