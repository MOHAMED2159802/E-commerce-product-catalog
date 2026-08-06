E-commerce Product Catalog
A modern, responsive e-commerce product catalog built with vanilla HTML, CSS, and JavaScript. Features a clean design with product filtering, search functionality, and an interactive shopping cart.

Features
Responsive Design: Works seamlessly across desktop, tablet, and mobile devices
Product Search: Real-time search functionality to find products quickly
Category Filtering: Filter products by categories (Electronics, Clothing, Books, Home & Garden)
Shopping Cart: Add/remove items with real-time cart updates
Modern UI: Clean, professional design with smooth animations
Product Details: Detailed product cards with images, descriptions, and pricing
No Dependencies: Built with vanilla JavaScript - no external libraries required
Technologies Used
HTML5: Semantic markup structure
CSS3: Modern styling with Flexbox and Grid layouts
JavaScript (ES6+): Interactive functionality and DOM manipulation
Responsive Design: Mobile-first approach with CSS Grid and Flexbox
Prerequisites
No special prerequisites required! This project runs entirely in the browser using vanilla web technologies.

Getting Started
Clone the repository

git clone https://github.com/yourusername/ecommerce-product-catalog.git
cd ecommerce-product-catalog
Open the project

Simply open index.html in your web browser
Or use a local server (recommended):
# Using Python 3
python -m http.server 8000

# Using Node.js (if you have http-server installed)
npx http-server

# Using PHP
php -S localhost:8000
Access the application

Open your browser and navigate to http://localhost:8000 (if using a local server)
Or simply double-click the index.html file
Project Structure
ecommerce-product-catalog/
│
├── index.html          # Main HTML file
├── README.md          # Project documentation
├── assets/
│   ├── css/
│   │   └── styles.css # Main stylesheet
│   ├── js/
│   │   └── script.js  # JavaScript functionality
│   └── images/        # Product images (placeholder URLs used)
│
└── docs/              # Additional documentation
Usage
Browsing Products
View all products in the main catalog grid
Each product card displays image, name, price, and description
Products are organized in a responsive grid layout
Searching Products
Use the search bar at the top to find specific products
Search works in real-time as you type
Searches through product names and descriptions
Filtering by Category
Click on category buttons to filter products
Available categories: All, Electronics, Clothing, Books, Home & Garden
Active category is highlighted
Shopping Cart
Click "Add to Cart" on any product to add it to your cart
Cart icon shows the number of items
View cart contents by clicking the cart icon
Remove items from cart using the remove button
Customization
Adding New Products
Edit the products array in the JavaScript section:

const products = [
    {
        id: 1,
        name: "Your Product Name",
        price: 29.99,
        category: "electronics",
        image: "path/to/your/image.jpg",
        description: "Product description here"
    },
    // Add more products...
];
Styling Modifications
Edit CSS variables in :root for quick theme changes
Modify the grid layout by adjusting CSS Grid properties
Customize colors, fonts, and spacing in the CSS file
Adding New Categories
Add the new category to the category filter buttons in HTML
Update the JavaScript filter functionality
Add corresponding products with the new category
Design Features
Modern Color Scheme: Professional blue and white color palette
Smooth Animations: Hover effects and transitions for better UX
Card-based Layout: Clean product cards with consistent spacing
Typography: Clear, readable fonts with proper hierarchy
Interactive Elements: Buttons with hover states and visual feedback
Responsive Design
The catalog is fully responsive and optimized for:

Desktop: Multi-column grid layout
Tablet: Adjusted grid with fewer columns
Mobile: Single-column layout with touch-friendly buttons
Future Enhancements
 Product detail modal/page
 User authentication and accounts
 Wishlist functionality
 Product reviews and ratings
 Advanced filtering (price range, ratings, etc.)
 Checkout process
 Backend integration for real data
 Product image galleries
 Related products suggestions
Contributing
Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

Fork the repository
Create your feature branch (git checkout -b feature/AmazingFeature)
Commit your changes (git commit -m 'Add some AmazingFeature')
Push to the branch (git push origin feature/AmazingFeature)
Open a Pull Request
License
This project is licensed under the MIT License - see the LICENSE file for details.

Author
Name: MOHAMED ANAS S LinkedIn:https://www.linkedin.com/in/mohamed-anas-a7a102301?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app

Acknowledgments
Product images from Unsplash
Icons from Lucide React
Inspiration from modern e-commerce websites
