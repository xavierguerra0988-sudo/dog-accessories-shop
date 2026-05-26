import React from 'react';

const categories = ['all', 'Collares', 'Correas', 'Camas', 'Juguetes', 'Alimentación', 'Ropa', 'Higiene', 'Otros'];

const Filters = ({ filters, setFilters }) => {
  return (
    <div className="filters">
      <div className="search-box">
        <input
          type="text"
          placeholder="Buscar productos..."
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
        />
      </div>

      <div className="filter-group">
        <label>Categoría:</label>
        <select
          value={filters.category}
          onChange={(e) => setFilters({ ...filters, category: e.target.value })}
        >
          {categories.map(cat => (
            <option key={cat} value={cat}>
              {cat === 'all' ? 'Todas' : cat}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label>Precio:</label>
        <input
          type="number"
          placeholder="Min"
          value={filters.minPrice}
          onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
        />
        <input
          type="number"
          placeholder="Max"
          value={filters.maxPrice}
          onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
        />
      </div>

      <div className="filter-group">
        <label>Ordenar:</label>
        <select
          value={filters.sort}
          onChange={(e) => setFilters({ ...filters, sort: e.target.value })}
        >
          <option value="newest">Más recientes</option>
          <option value="price-asc">Precio: Menor a Mayor</option>
          <option value="price-desc">Precio: Mayor a Menor</option>
          <option value="name">Nombre A-Z</option>
        </select>
      </div>
    </div>
  );
};

export default Filters;
