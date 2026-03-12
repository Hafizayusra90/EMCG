import React, { useState } from 'react';
import { Search, Filter, ShieldCheck, AlertCircle, AlertOctagon, X, Info } from 'lucide-react';
import { mockDatabase } from '../data/mockDatabase';
import './Directory.css';

const Directory = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('All');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const filteredProducts = mockDatabase.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          product.brand.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === 'All' || product.status === filter;
    return matchesSearch && matchesFilter;
  });

  const getStatusIcon = (status) => {
    switch(status) {
      case 'Halal': return <ShieldCheck className="status-icon text-halal" />;
      case 'Mashbooh': return <AlertCircle className="status-icon text-mashbooh" />;
      case 'Haram': return <AlertOctagon className="status-icon text-haram" />;
      default: return null;
    }
  };

  const getStatusBadge = (status) => {
    return <span className={`badge badge-${status.toLowerCase()}`}>{status}</span>;
  };

  return (
    <div className="directory-page section-padding">
      <div className="container">
        
        <div className="directory-header text-center mb-12">
          <h1>Product Directory</h1>
          <p className="text-muted mt-2">Search our comprehensive database to verify Halal status and ethical ratings.</p>
        </div>

        <div className="search-filter-section card mb-8">
          <div className="search-bar">
            <Search className="search-icon" size={20} />
            <input 
              type="text" 
              placeholder="Search by product or brand name..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          
          <div className="filter-options">
            <Filter size={20} className="text-muted" />
            <span className="filter-label">Filter:</span>
            <div className="filter-buttons">
              {['All', 'Halal', 'Mashbooh', 'Haram'].map(status => (
                <button 
                  key={status}
                  className={`filter-btn ${filter === status ? 'active' : ''}`}
                  onClick={() => setFilter(status)}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="results-section">
          <div className="results-header mb-6">
            <h3>Results ({filteredProducts.length})</h3>
          </div>
          
          <div className="products-grid">
            {filteredProducts.map(product => (
              <div key={product.id} className="product-card card animate-fade-in">
                <div className="product-card-header">
                  <span className="product-category text-muted">{product.category}</span>
                  <div className="ethics-rating">Ethics: <strong>{product.rating}</strong></div>
                </div>
                
                <h3 className="product-name">{product.name}</h3>
                <p className="product-brand text-muted mb-4">By {product.brand}</p>
                
                <div className="product-status mb-4">
                  {getStatusIcon(product.status)}
                  {getStatusBadge(product.status)}
                </div>
                
                <p className="product-desc">{product.description}</p>
                
                <div className="product-card-footer mt-6">
                  <button 
                    className="btn btn-outline w-full"
                    onClick={() => setSelectedProduct(product)}
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
            
            {filteredProducts.length === 0 && (
              <div className="no-results text-center py-12">
                <div className="empty-state-icon mb-4">
                  <Search size={48} className="text-muted" />
                </div>
                <h3>No products found</h3>
                <p className="text-muted">Try adjusting your search or filters.</p>
              </div>
            )}
          </div>
        </div>

      </div>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div className="modal-overlay" onClick={() => setSelectedProduct(null)}>
          <div className="modal-content card animate-fade-in" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedProduct(null)}>
              <X size={24} />
            </button>
            
            <div className="modal-header">
              <span className="product-category text-muted">{selectedProduct.category}</span>
              <h2>{selectedProduct.name}</h2>
              <p className="text-muted">By {selectedProduct.brand}</p>
            </div>

            <div className="modal-body">
              <div className="detail-row status-row">
                <strong>Status:</strong>
                <div className="flex-center gap-2">
                  {getStatusIcon(selectedProduct.status)}
                  {getStatusBadge(selectedProduct.status)}
                </div>
              </div>
              
              <div className="detail-row">
                <strong>Ethical Rating:</strong>
                <span className="ethics-rating-large">{selectedProduct.rating}</span>
              </div>

              <div className="detail-row">
                <strong>Certification:</strong>
                <span>{selectedProduct.certification}</span>
              </div>

              <div className="detail-row">
                <strong>Source:</strong>
                <span>{selectedProduct.source}</span>
              </div>

              <div className="detail-section mt-6">
                <h4 className="flex-center gap-2"><Info size={18} className="text-primary"/> Brand Clarification & Policy</h4>
                <p className="mt-2 text-muted" style={{ paddingLeft: '1.75rem', fontStyle: 'italic', borderLeft: '3px solid var(--color-border)', backgroundColor: 'var(--color-background)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
                  "{selectedProduct.brandClarification}"
                </p>
              </div>

              <div className="detail-section mt-6">
                <h4 className="flex-center gap-2"><Info size={18} className="text-primary"/> Description</h4>
                <p className="mt-2 text-muted">{selectedProduct.description}</p>
              </div>

              <div className="detail-section mt-6">
                <h4>Ingredients List</h4>
                <ul className="modal-ingredients-list mt-2">
                  {selectedProduct.ingredients.map((ing, idx) => (
                    <li key={idx} className="tag">{ing}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Directory;
