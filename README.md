# Fashion Fit — E-Commerce Showcase Website

A modern, responsive, and professional e-commerce showcase website built for a dress shop. Designed to be attractive, user-friendly, and mobile-friendly to increase customer engagement.

## Features Included

### Public Pages
- **Home Page**: Hero banner, featured collections, trending products, ongoing offers, and testimonials.
- **Collections Page**: Grid layout of products, filters (category, style), sorting, and search functionality.
- **Product Details Page**: Image gallery, size/color selection, reviews, WhatsApp order button, and related products.
- **Offers Page**: Current and upcoming offers with countdown timers.
- **Order Page**: Customer order form linked directly to specific products.
- **Contact Page**: Contact form, shop details, business hours, and Google Maps embed.
- **About Us Page**: Shop history, vision, mission, and team details.

### Admin Dashboard (Protected Route)
- **Dashboard**: Quick stats and recent orders/inquiries.
- **Manage Products**: Add, edit, delete products with Cloudinary image upload.
- **Manage Collections**: Manage collection categories.
- **Manage Offers**: Create promotional offers with timers.
- **View Orders**: View customer orders and update their status.
- **View Inquiries**: Read and respond to customer messages.

### Technical Stack
- **Frontend**: Vite, React, React Router Dom, Framer Motion, Axios.
- **Backend**: Node.js, Express, MongoDB (Mongoose), JWT Auth.
- **File Uploads**: Cloudinary Streams.
- **Styling**: Pure CSS with Variables (Dark/Light Mode supported).

## Getting Started

### Prerequisites
- Node.js (v20 recommended)
- MongoDB account (URI required)
- Cloudinary account (Keys required)

### Setup Instructions

1. **Clone & Install**
   ```bash
   cd "Fashion Fit"
   
   # Install Backend Dependencies
   cd server
   npm install
   
   # Install Frontend Dependencies
   cd ../client
   npm install
   ```

2. **Environment Variables**
   Create a `.env` file in the `server` directory and add:
   ```env
   PORT=5000
   MONGODB_URI=your_mongodb_uri
   JWT_SECRET=your_jwt_secret
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   ```

3. **Seed Admin Data (Optional but Recommended)**
   ```bash
   cd server
   node utils/seedAdmin.js
   ```

4. **Run the Application Locally**
   Open two terminals:
   
   **Terminal 1 (Backend):**
   ```bash
   cd server
   npm run dev
   ```
   
   **Terminal 2 (Frontend):**
   ```bash
   cd client
   npm run dev
   ```

5. **Access the App**
   - Public Website: `http://localhost:5173`
   - Admin Login: `http://localhost:5173/admin/login`

## Deployment
- **Frontend**: Ready for deployment on Vercel. Connect the github repo, set root directory to `client`, and Vercel will handle the Vite build.
- **Backend**: Ready for deployment on Render/Railway. Set up environment variables as defined in `.env`.
