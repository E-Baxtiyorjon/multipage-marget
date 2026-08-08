import { useState, useEffect } from 'react';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://dummyjson.com/products/category/groceries?limit=30')
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
        setLoading(false);
      });
  }, []);

  const filteredProducts = products.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return <h3 className="loading-text">Yuklanmoqda...</h3>;
  }


  return (
    <div className="products-container">
      <div className="header-actions">
        <h2 className="section-title">Oziq-ovqat mahsulotlari ({filteredProducts.length} ta)</h2>
        <input
          type="text"
          placeholder="Mahsulotlarni qidirish..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="products-grid">
        {filteredProducts.map((item) => (
          <div key={item.id} className="product-card">
            <div className="img-wrapper">
              <img src={item.thumbnail} alt={item.title} />
            </div>
            <h4 className="product-title">{item.title}</h4>
            <p className="product-desc">{item.description}</p>
            <div className="card-footer">
              <span className="product-price">${item.price}</span>
              <button className="add-btn">Qo'shish</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}