import React, { useEffect, useState } from 'react';
import './ProductCatalogApp.css';

function ProductCatalogApp() {
  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    const fetchProducts = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch('https://fakestoreapi.com/products');
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (mounted) {
          setProducts(data);
        }
      } catch (err) {
        if (mounted) setError(err.message || 'Failed to load products.');
      } finally {
        if (mounted) setLoading(false);
      }
    };
    fetchProducts();
    return () => { mounted = false; };
  }, []);

  const filteredProducts = products.filter((p) =>
    p.title.toLowerCase().includes(searchQuery.trim().toLowerCase())
  );

  const handleSearchChange = (e) => setSearchQuery(e.target.value);
  const clearSearch = () => setSearchQuery('');

  return (
    <div className="app-container">
      <div className="content-wrapper">
        <header className="header">
          <h1>Mon Amour</h1>
          <p>Our product Catalogue</p>
        </header>

        <div className="search-bar">
          <input
            id="search"
            type="text"
            value={searchQuery}
            onChange={handleSearchChange}
            placeholder="Search products..."
          />
          <button onClick={clearSearch}>Clear</button>
          <button onClick={(e) => { e.preventDefault(); window.location.reload(); }}>Reload</button>
        </div>

        <main>
          {loading && (
            <div className="status-message">Loading products...</div>
          )}

          {error && !loading && (
            <div className="error-box">
              <strong>Failed to load products:</strong> {error}
              <div>
                <button onClick={() => window.location.reload()}>Retry</button>
              </div>
            </div>
          )}

          {!loading && !error && (
            <>
              {filteredProducts.length === 0 ? (
                <div className="status-message">No products found for "{searchQuery}".</div>
              ) : (
                <section className="product-grid">
                  {filteredProducts.map((product) => (
                    <article key={product.id} className="product-card">
                      <div className="image-container">
                        <img src={product.image} alt={product.title} />
                      </div>
                      <h2>{product.title}</h2>
                      <p className="category">{product.category}</p>
                      <div className="card-footer">
                        <span className="price">${product.price.toFixed(2)}</span>
                        <button onClick={() => alert(`"${product.title}" has been added to your cart!`)}>
                            Add to cart
                        </button>

                      </div>
                    </article>
                  ))}
                </section>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}

export default ProductCatalogApp;