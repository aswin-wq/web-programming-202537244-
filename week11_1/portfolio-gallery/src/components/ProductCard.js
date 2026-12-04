function ProductCard({ name, price, rating, inStock }) {
  const formattedPrice = new Intl.NumberFormat('ko-KR', {
    style: 'currency',
    currency: 'KRW',
    maximumFractionDigits: 0
  }).format(price);

  return (
    <article className="product-card">
      <div className="product-card__details">
        <h2>{name}</h2>
        <p className="product-card__price">{formattedPrice}</p>
        <p className="product-card__rating">{rating} / 5 stars</p>
      </div>
      <p className={`product-card__availability${inStock ? '' : ' out-of-stock'}`}>
        {inStock ? 'In Stock' : 'Out of Stock'}
      </p>
    </article>
  );
}

export default ProductCard;
