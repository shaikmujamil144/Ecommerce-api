# E-commerce API

This is a simple Node.js API for an e-commerce application built using Express. It serves product data and allows for the addition of new products.

## Project Structure

```
ecommerce-api
├── src
│   ├── server.js          # Entry point of the application
│   ├── app.js             # Initializes the Express application and middleware
│   ├── routes
│   │   └── products.js    # Handles product-related routes
│   ├── middleware
│   │   └── logger.js      # Middleware for logging requests
│   └── data
│       └── products.js    # Mock database for products
├── package.json           # npm configuration file
└── README.md              # Project documentation
```

## Setup Instructions

1. **Clone the repository:**
   ```
   git clone <repository-url>
   cd ecommerce-api
   ```

2. **Install dependencies:**
   ```
   npm install
   ```

3. **Run the server:**
   ```
   npm start
   ```

   The server will start on port 4000.

## API Endpoints

- **GET /products**
  - Description: Retrieve all products.
  - Response: Returns a JSON array of product objects.

- **POST /products**
  - Description: Add a new product.
  - Request Body: JSON object representing the product to be added.
  - Response: Returns the newly added product object.

## Middleware

- **CORS**: Enabled to allow cross-origin requests.
- **Logger**: Logs every request method and URL to the console.

## System Information

When the server starts, it prints system information such as the platform and CPU cores to the console.

## License

This project is licensed under the MIT License.