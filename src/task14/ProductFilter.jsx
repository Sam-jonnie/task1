import React, { useState } from 'react';
import './ProductFilter.css';

const PRODUCT_DATA = [
  { id: 1, name: "Titan Watch", category: "Electronics", price: 299, rating: 4.8 },
  { id: 2, name: "Midnight Denim", category: "Apparel", price: 85, rating: 4.5 },
  { id: 3, name: "Solar Charger", category: "Electronics", price: 45, rating: 4.2 },
  { id: 4, name: "Sony Flask", category: "Accessories", price: 35, rating: 4.9 },
  { id: 5, name: "Puma Sneakers", category: "Apparel", price: 120, rating: 4.6 },
  { id: 6, name: "Zebronics Earbuds", category: "Electronics", price: 150, rating: 4.7 },
  { id: 7, name: "Terra Tote", category: "Accessories", price: 60, rating: 4.3 },
  { id: 8, name: "Polo Jacket", category: "Apparel", price: 199, rating: 4.9 }
];

const ProductFilter = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", ...new Set(PRODUCT_DATA.map(p => p.category))];

  // Filtering Logic
  const filteredProducts = PRODUCT_DATA.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="page-wrapper">
      <div className="container11">
        <header className="header11">
          <h1 className='product-header'>Samuel's Essentials</h1>
          <p>Discover products designed for the future.</p>
        </header>

        <div className="controls">
          <input 
            type="text" 
            placeholder="Search products..." 
            className="search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          
          <div className="filter-buttons">
            {categories.map(cat => (
              <button 
                key={cat}
                className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="product-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map(product => (
              <div key={product.id} className="product-card">
                <div className="card-gradient"></div>
                <div className="card-content">
                  <span className="category-badge">{product.category}</span>
                  <h3>{product.name}</h3>
                  <div className="card-footer">
                    <span className="price">${product.price}</span>
                    <span className="rating">★ {product.rating}</span>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="no-results">
              <h3>No Products Found</h3>
              <p>Try adjusting your search or filters.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductFilter;
