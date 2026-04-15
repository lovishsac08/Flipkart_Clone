import { useState, useEffect } from 'react';

const priceRanges = [
  { label: 'Under ₹10,000', min: 0, max: 10000 },
  { label: '₹10,000 - ₹50,000', min: 10000, max: 50000 },
  { label: '₹50,000 - ₹1,00,000', min: 50000, max: 100000 },
  { label: 'Over ₹1,00,000', min: 100000, max: 9999999 },
];

const FilterSidebar = ({ categories, onFilterChange, selectedCategory, selectedPriceRange }) => {

  return (
    <div className="sidebar">
      <div className="filter-header">
        <h2>Filters</h2>
        <button 
          className="clear-filters-btn"
          onClick={() => onFilterChange({ category: '', minPrice: '', maxPrice: '' })}
        >
          CLEAR ALL
        </button>
      </div>

      <div className="filter-section">
        <h3 className="filter-title">CATEGORIES</h3>
        <div className="filter-list">
          <label className="filter-item">
            <input 
              type="radio" 
              name="category" 
              checked={selectedCategory === ''} 
              onChange={() => onFilterChange({ category: '' })} 
            />
            <span>All Categories</span>
          </label>
          {categories.map(c => (
            <label key={c} className="filter-item">
              <input 
                type="radio" 
                name="category" 
                checked={selectedCategory === c}
                onChange={() => onFilterChange({ category: c })} 
              />
              <span>{c}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <h3 className="filter-title">PRICE</h3>
        <div className="filter-list">
          <label className="filter-item">
            <input 
              type="radio" 
              name="price" 
              checked={selectedPriceRange?.label === undefined}
              onChange={() => onFilterChange({ minPrice: '', maxPrice: '', priceLabel: undefined })} 
            />
            <span>Any Price</span>
          </label>
          {priceRanges.map((range) => (
            <label key={range.label} className="filter-item">
              <input 
                type="radio" 
                name="price" 
                checked={selectedPriceRange?.label === range.label}
                onChange={() => onFilterChange({ minPrice: range.min, maxPrice: range.max, priceLabel: range.label })} 
              />
              <span>{range.label}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FilterSidebar;
