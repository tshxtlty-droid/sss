import { useState } from 'react';
import { MenuItem } from '../types';

interface ProductCardProps {
  item: MenuItem;
  onClick: () => void;
}

const ProductCard = ({ item, onClick }: ProductCardProps) => {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <article className="product-card" onClick={onClick}>
      <div className="product-image">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className={imageLoaded ? 'loaded' : ''}
          onLoad={() => setImageLoaded(true)}
        />
      </div>
      <div className="product-details">
        <div className="product-header">
          <h3 className="product-title">{item.name}</h3>
          {item.price > 0 && <span className="product-price">{item.price}₺</span>}
        </div>
        <p className="product-desc">{item.description}</p>
      </div>
    </article>
  );
};

export default ProductCard;
