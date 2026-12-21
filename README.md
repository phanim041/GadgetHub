# GadgetHub – Full-Stack Electronics Store

GadgetHub is a responsive full-stack e-commerce application designed for browsing and purchasing electronic products. It provides user authentication, product filtering, shopping cart management, wishlist management, checkout, order history and order cancellation.

The application is built using React for the frontend and FastAPI for the backend, with JWT authentication and JSON-based data storage.

> This project is developed for educational and portfolio purposes. Product prices, ratings, inventory and orders are demonstration data.

---

## Project Overview

The objective of GadgetHub is to demonstrate full-stack web development by building an electronic shopping platform with a user-friendly interface and a Python-based REST API.

The project was initially developed using React and JSON Server. The backend was later migrated to FastAPI to implement custom REST APIs, authentication, data validation and persistent JSON file handling.

---

## Key Features

### User Authentication

- User registration and login
- Duplicate email validation
- JWT-based authentication
- Secure password hashing using Argon2
- Persistent login sessions
- Logout functionality
- Protected profile and checkout pages

### Product Catalogue

- 100 electronic products
- 11 product categories
- 7 electronic brands
- Product search
- Category-based filtering
- Brand-based filtering
- Product sorting
- Product details
- Product stock information
- Locally stored WebP product images
- Related product recommendations

### Shopping Cart

- Add products to cart
- Increase and decrease product quantities
- Remove products from cart
- Automatic total price calculation
- User-specific cart management
- Browser-based cart persistence

### Wishlist

- Add and remove favourite products
- User-specific wishlist management
- Move wishlist products to cart
- Persistent wishlist data

### Checkout

- Protected checkout page
- Shipping address collection
- Phone number validation
- Pincode validation
- Automatic order total calculation
- Cash-on-delivery payment option
- Order confirmation page

### Order Management

- User-specific order history
- Order identification number
- Order date and total amount
- Order status tracking
- Order cancellation
- Custom cancellation confirmation overlay

### User Interface

- Responsive website layout
- Mobile and desktop compatibility
- Reusable React components
- Material UI icons
- Tailwind CSS styling
- Loading indicators
- Error messages and empty-state screens

---

## Technology Stack

| Technology | Purpose |
|------------|---------|
| React JS | Frontend development |
| JavaScript | Application logic |
| HTML5 | Website structure |
| Tailwind CSS | Styling and responsive design |
| Material UI | Icons and UI components |
| React Router | Page navigation and routing |
| Context API | Global state management |
| Axios | Frontend-backend API communication |
| Vite | Frontend development and build tool |
| Python | Backend programming |
| FastAPI | REST API development |
| Uvicorn | ASGI web server |
| PyJWT | JWT authentication |
| Argon2 | Password hashing |
| JSON | Persistent file-based data storage |
| Pillow | Product image optimization |
| Git | Version control |

---

## Application Architecture

```mermaid
flowchart TD
    A[Customer] --> B[React Frontend]
    B --> C[React Router]
    B --> D[Context API]
    D --> E[Browser LocalStorage]
    B --> F[Axios]
    F --> G[FastAPI Backend]
    G --> H[Authentication]
    G --> I[Product APIs]
    G --> J[Order APIs]
    H --> K[JWT and Argon2]
    H --> L[JSON Storage]
    I --> L
    J --> L
    L --> M[Users]
    L --> N[Products]
    L --> O[Orders]
```

---

## Product Catalogue

GadgetHub contains 100 electronic products belonging to 11 different categories.

| Category | Number of Products |
|----------|-------------------:|
| Mobiles | 15 |
| Laptops | 15 |
| Tablets | 8 |
| Earbuds | 10 |
| Headphones | 8 |
| Smart Watches | 8 |
| Speakers | 8 |
| TVs | 7 |
| Cameras | 6 |
| Gaming | 7 |
| Accessories | 8 |
| Total | 100 |

### Available Brands

- Apple
- Samsung
- Sony
- OnePlus
- boAt
- JBL
- Dell

### Product Data

Each product contains the following information:

- Product ID
- Product name
- Brand
- Category
- Colour
- Price
- Rating
- Stock quantity
- Product description
- Product image

---

## User Shopping Flow

```mermaid
flowchart TD
    A[Home Page] --> B[Browse Products]
    B --> C[Product Details]
    C --> D[Add to Wishlist]
    C --> E[Add to Cart]
    D --> E
    E --> F[Checkout]
    F --> G{User Logged In?}
    G -->|No| H[Login or Register]
    H --> F
    G -->|Yes| I[Enter Shipping Details]
    I --> J[Place Order]
    J --> K[Order Confirmation]
    K --> L[Profile and Order History]
    L --> M{Cancel Order?}
    M -->|Yes| N[Confirm Cancellation]
    M -->|No| O[Order Remains Placed]
    N --> P[Order Cancelled]
```

---

## Project Structure

```text
electronic_store/
│
├── backend/
│   │
│   ├── data/
│   │   ├── products.json
│   │   ├── users.json
│   │   ├── orders.json
│   │   ├── cart.json
│   │   └── wishlist.json
│   │
│   ├── seed/
│   │   └── products.json
│   │
│   ├── auth.py
│   ├── main.py
│   ├── products.py
│   ├── orders.py
│   ├── security.py
│   ├── storage.py
│   ├── migrate_data.py
│   ├── test_storage.py
│   ├── download_images.py
│   ├── retry_failed_images.py
│   └── requirements.txt
│
├── public/
│   └── products/
│       ├── product-1.webp
│       ├── product-2.webp
│       └── ...
│
├── src/
│   │
│   ├── api/
│   │   ├── axiosInstance.js
│   │   └── productAPI.js
│   │
│   ├── context/
│   │   └── StoreContext.jsx
│   │
│   ├── assets/
│   │
│   ├── App.jsx
│   ├── Master.jsx
│   ├── Nav.jsx
│   ├── Home.jsx
│   ├── Product.jsx
│   ├── Productcard.jsx
│   ├── ProductDetails.jsx
│   ├── Productdata.js
│   ├── Cart.jsx
│   ├── CartProduct.jsx
│   ├── Whistlist.jsx
│   ├── WishProduct.jsx
│   ├── Register.jsx
│   ├── Login.jsx
│   ├── Checkout.jsx
│   ├── Success.jsx
│   ├── Profile.jsx
│   ├── ProfileCard.jsx
│   ├── OrderCard.jsx
│   ├── About.jsx
│   ├── Ourstore.jsx
│   ├── ShopCarousel.jsx
│   ├── main.jsx
│   └── index.css
│
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

---

## Backend REST APIs

The FastAPI backend provides REST APIs for the following operations.

| API Operation | Description |
|---------------|-------------|
| User Registration | Create a new user account |
| User Login | Authenticate user and generate JWT |
| Get Products | Retrieve available products |
| Get Product Details | Retrieve a product by its ID |
| Place Order | Create a new authenticated order |
| Order History | Retrieve logged-in user's orders |
| Cancel Order | Cancel an eligible order |

Interactive API documentation is available through FastAPI Swagger UI:

http://127.0.0.1:8000/docs

Alternative API documentation:

http://127.0.0.1:8000/redoc

The API documentation provides the exact endpoint paths, HTTP methods, request parameters and response schemas.

---

## Authentication and Security

The application implements JWT-based authentication.

- Passwords are hashed using Argon2.
- User credentials are validated on the backend.
- JWT tokens are generated after successful login.
- Axios attaches the bearer token to authenticated API requests.
- Protected operations verify the authenticated user.
- Users can access their own order history.
- Order cancellation requires order ownership.
- Private runtime data and JWT secrets are excluded from Git.

```mermaid
sequenceDiagram
    participant U as User
    participant R as React
    participant F as FastAPI
    participant S as JSON Storage

    U->>R: Enter login credentials
    R->>F: Submit credentials
    F->>S: Find user
    S-->>F: Return stored user
    F->>F: Verify hashed password
    F-->>R: Return JWT and user details
    R->>R: Save authentication details
    R-->>U: Login successful
    R->>F: Authenticated order request
    F->>F: Validate JWT
    F->>S: Retrieve user orders
    S-->>F: Return order history
    F-->>R: Return response
```

---

## Data Storage

The project uses JSON-based file storage instead of a relational database.

| File | Purpose |
|------|---------|
| products.json | Stores product catalogue |
| users.json | Stores registered user information |
| orders.json | Stores customer orders |
| cart.json | Reserved cart storage |
| wishlist.json | Reserved wishlist storage |

The active shopping cart and wishlist use browser LocalStorage to maintain user-specific data.

The backend storage module implements:

- JSON file reading
- JSON file writing
- Storage initialization
- Data validation
- Allowed filename validation
- Thread locking within a single backend process
- Temporary-file-based atomic replacement
- Product seed initialization

The application preserves runtime user and order data across backend restarts when persistent storage is available.

---

## Backend Migration

The project was initially implemented using JSON Server as a mock backend.

The backend was subsequently migrated to FastAPI.

| Previous Implementation | Current Implementation |
|-------------------------|------------------------|
| JSON Server | FastAPI |
| Mock REST endpoints | Custom Python REST APIs |
| Client-side login validation | Backend authentication |
| Plain-text password handling | Argon2 password hashing |
| Basic user session | JWT authentication |
| Single JSON database | Modular JSON file storage |

This migration preserved the existing React frontend and shopping functionality while introducing backend-controlled authentication and order processing.

---

## Product Image Optimization

The development catalogue contains 100 locally downloaded WebP product images.

Python image utilities were implemented to:

- Download product images automatically
- Process multiple downloads concurrently
- Validate downloaded image content
- Resize images
- Convert images to WebP format
- Update product image paths
- Create product data backups
- Identify and retry failed downloads

### Image Download Results

| Stage | Images |
|-------|-------:|
| Initial successful downloads | 86 |
| Initial failed downloads | 14 |
| Successful retry downloads | 14 |
| Total local images | 100 |

---

## Installation and Setup

### Prerequisites

Install the following software:

- Python 3.11 or compatible version
- Node.js compatible with the project's Vite version
- npm
- Git

### Step 1: Backend Setup

Open a terminal in the project root.

```cmd
cd backend
```

Create a Python virtual environment.

```cmd
python -m venv venv
```

Activate the virtual environment.

```cmd
venv\Scripts\activate
```

Install the backend dependencies.

```cmd
pip install -r requirements.txt
```

Initialize the JSON storage.

```cmd
python -c "from storage import initialize_storage; initialize_storage()"
```

Start the FastAPI server.

```cmd
python -m uvicorn main:app --reload
```

The backend will run at:

```text
http://127.0.0.1:8000
```

### Step 2: Frontend Setup

Open another terminal in the project root.

Install frontend dependencies.

```cmd
npm ci
```

Start the React development server.

```cmd
npm run dev
```

The frontend will run at:

```text
http://localhost:5173
```

### Step 3: Production Build

```cmd
npm run build
```

The production build will be generated inside the `dist` folder.

---

## Testing

The application was tested using:

- Python unittest
- FastAPI Swagger UI
- Browser Developer Tools
- Functional testing
- Frontend production build validation

### Backend Unit Tests

```cmd
cd backend
venv\Scripts\activate
python -m unittest test_storage -v
```

### Storage Test Results

| Test Case | Result |
|-----------|--------|
| Initialize storage | Passed |
| Invalid data validation | Passed |
| Invalid filename validation | Passed |
| Read empty data | Passed |
| Update existing data | Passed |
| Write and read data | Passed |

Total storage tests passed: 6

### Functional Testing

- User registration
- Duplicate email validation
- User login and logout
- Invalid login credentials
- JWT authentication
- Product listing
- Product filtering
- Product sorting
- Product details
- Shopping cart
- Wishlist management
- Checkout validation
- Order placement
- Order history
- Order cancellation
- Account-specific data separation
- Local product image loading

These workflows were checked during local development.

---

## Project Highlights

| Metric | Details |
|--------|---------|
| Products | 100 |
| Categories | 11 |
| Brands | 7 |
| Local product images | 100 |
| Storage unit tests passed | 6 |
| Frontend | React |
| Backend | FastAPI |
| Authentication | JWT |
| Password hashing | Argon2 |
| Storage | JSON files |

---

## Project Outcome

- Developed a functional full-stack electronics e-commerce application.
- Migrated the existing mock backend from JSON Server to FastAPI.
- Implemented REST APIs, JWT authentication and password hashing.
- Integrated 100 electronic products across 11 categories and 7 brands.
- Implemented user-specific shopping carts, wishlists and order management.
- Automated product image downloading and optimization using Python.
- Applied modular coding, reusable components and file-based persistent storage.

---

## Deployment Status

Local development and testing are completed.

Public deployment is pending.

Before public deployment:

- Configure the production API URL.
- Configure allowed CORS origins.
- Use persistent backend storage.
- Configure and protect the JWT secret.
- Verify product image reuse permissions or use appropriately licensed replacements.
- Test the complete shopping and authentication workflows.

---

## Disclaimer

GadgetHub is an educational and portfolio project. It is not affiliated with any of the electronic brands displayed.

Product prices, ratings and stock quantities are demonstration values and may differ from actual market information.

Product photographs were sourced from manufacturer and retailer listings for local development. Some images represent product variants. All trademarks and images belong to their respective owners. Public reuse rights must be verified before distributing or deploying those images.

The application does not process real payments or initiate actual deliveries.

JSON-based storage is suitable for this demonstration project. A production e-commerce platform would require a database and additional security, privacy, scalability and payment safeguards.

---

## Developer

**Mallipudi Hema Sai Phanendra**

Full-Stack Development Portfolio Project

Developed using React JS, FastAPI, Python, JavaScript and REST APIs.

---

## GadgetHub

A full-stack electronic shopping experience.