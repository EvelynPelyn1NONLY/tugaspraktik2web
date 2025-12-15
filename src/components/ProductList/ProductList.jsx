import React from 'react';
import Button from '../Button/Button';
import './ProductList.css';

// Komponen ProductItem
const ProductItem = ({ product, onAddToCart }) => {
  const { id, name, price, category, image, stock } = product;

  return (
    <div className="product-item">
      <div className="product-image">
        <span className="product-category">{category}</span>
        <img src={image} alt={name} />
        {stock === 0 && <div className="outof-stock">Habis</div>}
      </div>

      <div className="product-info">
        <h4 className="product-name">{name}</h4>
        <p className="product-price">Rp {price.toLocaleString('id-ID')}</p>
        
        <Button
          className="add-to-cart-btn"
          variant={stock > 0 ? 'success' : 'secondary'}
          disabled={stock === 0}
          onClick={() => onAddToCart(product)}
        >
          {stock > 0 ? 'Tambah ke Keranjang' : 'Stok Habis'}
        </Button>
      </div>
    </div>
  );
};

// Komponen ProductList
const ProductList = ({ products, onAddToCart }) => {
  if (!products || products.length === 0) {
    return (
      <div className="product-list-empty">
        <p>Tidak ada produk tersedia</p>
      </div>
    );
  }

  return (
    <div className="product-list">
      <h2>Daftar Produk ({products.length} items)</h2>
      <div className="products-grid">
        {products.map((product) => (
          <ProductItem 
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </div>
  );
};

export default ProductList;