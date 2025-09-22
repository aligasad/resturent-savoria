# React Shopping Cart

This project is a simple shopping cart application built with React and TypeScript. It allows users to browse products, add them to a shopping cart, update quantities, and view the total price.

## Project Structure

```
react-shopping-cart
├── src
│   ├── components
│   │   ├── Cart.tsx          # Displays the shopping cart contents
│   │   ├── CartItem.tsx      # Represents an individual item in the cart
│   │   ├── ProductList.tsx    # Fetches and displays a list of products
│   │   └── Product.tsx        # Represents an individual product
│   ├── context
│   │   └── CartContext.tsx    # Manages cart state and provides context
│   ├── types
│   │   └── index.ts           # TypeScript interfaces for cart items and state
│   ├── App.tsx                # Main application component
│   └── index.tsx              # Entry point of the application
├── package.json                # npm configuration file
├── tsconfig.json              # TypeScript configuration file
└── README.md                  # Project documentation
```

## Features

- View a list of products
- Add products to the shopping cart
- Update item quantities in the cart
- Remove items from the cart
- View total price and item count in the cart

## Getting Started

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd react-shopping-cart
   ```

3. Install dependencies:
   ```
   npm install
   ```

4. Start the development server:
   ```
   npm start
   ```

## Technologies Used

- React
- TypeScript
- Context API
- useReducer Hook

## License

This project is licensed under the MIT License.