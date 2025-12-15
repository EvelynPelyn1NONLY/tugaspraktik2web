import React from 'react';

const ProductCard = ({ name, price, isAvailable }) => {
  // Fungsi format harga ke format Rupiah, contoh: Rp1.000.000
  const formatRupiah = (num) => {
    return num.toLocaleString('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    });
  };

  return (
    <>
      <div className={`product-card ${!isAvailable ? 'out-of-stock' : ''}`}>
        <h3>{name}</h3>
        {isAvailable ? (
          <p className="price">{formatRupiah(price)}</p>
        ) : (
          <p className="stock-info">Stok Habis</p>
        )}
      </div>
    </>
  );
};

export default ProductCard;
