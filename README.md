# Bulk Vegetable/Fruit Ordering Platform

A simple web application for bulk ordering of vegetables and fruits. Buyers can browse products, place orders, and track their order status. Admins can view all orders and update their delivery status.

## Tech Stack

### Frontend
- **React.js** - UI library for building user interfaces
- **React Router DOM** - For client-side routing
- **CSS3** - For styling

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework for Node.js
- **SQLite3** - Lightweight database for storing products and orders

## Features Implemented

### For Buyers
1. **Browse Products** - View a catalogue of available vegetables and fruits with prices
2. **Place Orders** - Submit orders with product name, quantity, buyer name, and delivery address
3. **Order Tracking** - Check order status using Order ID

### For Admin
1. **View All Orders** - See a comprehensive list of all placed orders
2. **Update Order Status** - Change order status from "Pending" to "Delivered"

## Project Structure

```
bulk-vegetable-fruit-ordering/
├── backend/
│   ├── server.js          # Express server and API routes
│   ├── package.json       # Backend dependencies
│   └── database.sqlite    # SQLite database (created on first run)
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── ProductCatalogue.js    # Product listing page
│   │   │   ├── PlaceOrder.js          # Order placement form
│   │   │   ├── OrderTracking.js       # Order status tracking
│   │   │   └── AdminOrders.js         # Admin order management
│   │   ├── App.js                     # Main app component with routing
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
└── README.md
```

## Database Schema

### Products Table
- `id` (INTEGER, PRIMARY KEY)
- `name` (TEXT, NOT NULL)
- `price` (REAL, NOT NULL)

### Orders Table
- `id` (INTEGER, PRIMARY KEY)
- `product_name` (TEXT, NOT NULL)
- `quantity` (INTEGER, NOT NULL)
- `buyer_name` (TEXT, NOT NULL)
- `delivery_address` (TEXT, NOT NULL)
- `status` (TEXT, DEFAULT 'Pending')
- `created_at` (DATETIME, DEFAULT CURRENT_TIMESTAMP)

## API Endpoints

### Products
- `GET /api/products` - Fetch all available products

### Orders
- `POST /api/orders` - Place a new order
  - Body: `{ product_name, quantity, buyer_name, delivery_address }`
- `GET /api/orders/:orderId` - Get order details by Order ID

### Admin
- `GET /api/admin/orders` - Get all orders (admin view)
- `PUT /api/admin/orders/:orderId` - Update order status
  - Body: `{ status: 'Pending' | 'Delivered' }`

## Steps to Run Locally

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Start the server:
```bash
npm start
```

The backend server will run on `http://localhost:3001`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000` and automatically open in your browser.

### Environment Variables (Optional)

If you need to change the API URL, create a `.env` file in the frontend directory:
```
REACT_APP_API_URL=http://localhost:3001
```

## Usage

1. **Browse Products**: Visit the home page to see available vegetables and fruits
2. **Place Order**: Click "Place Order" in the navigation, fill in the form, and submit
3. **Track Order**: Use "Track Order" to check your order status by entering the Order ID
4. **Admin Access**: Click "Admin" in the navigation to view all orders and update their status

## Sample Products

The database is pre-populated with the following products:
- Vegetables: Tomato (₹40), Potato (₹30), Onion (₹35), Carrot (₹50), Cabbage (₹25), Cauliflower (₹45)
- Fruits: Apple (₹80), Banana (₹60), Orange (₹70), Mango (₹100)

## Deployment

### Frontend (Vercel/Netlify)
1. Build the React app: `npm run build`
2. Deploy the `build` folder to Vercel or Netlify
3. Set environment variable `REACT_APP_API_URL` to your backend URL

### Backend (Render)
1. Connect your GitHub repository to Render
2. Set build command: `npm install`
3. Set start command: `npm start`
4. The SQLite database will be created automatically on first run

## Screenshots

*Note: Add screenshots of your application here after deployment*

1. Product Catalogue Page
2. Place Order Form
3. Order Tracking Page
4. Admin Orders Management Page

