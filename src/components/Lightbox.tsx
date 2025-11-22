import { useEffect } from 'react';
import { MenuItem } from '../types';

interface LightboxProps {
  item: MenuItem | null;
  onClose: () => void;
}

const Lightbox = ({ item, onClose }: LightboxProps) => {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && item) {
        onClose();
      }
    };

    if (item) {
      document.body.style.overflow = 'hidden';
      document.addEventListener('keydown', handleEscape);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleEscape);
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div className={`lightbox ${item ? 'active' : ''}`} onClick={onClose}>
      <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
        <button className="lightbox-close" onClick={onClose} aria-label="Close">
          <i className="fa-solid fa-xmark"></i>
        </button>
        <img className="lightbox-image" src={item.image} alt={item.name} />
        <div className="lightbox-details">
          <div className="lightbox-header">
            <h3 className="lightbox-title">{item.name}</h3>
            <span className="lightbox-price">
              {item.price > 0 ? `${item.price}₺` : 'Kampanya'}
            </span>
          </div>
          <div className="lightbox-descriptions">
            <p className="lightbox-short-desc">{item.description}</p>
            <p className="lightbox-description">{item.detailedDescription}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Lightbox;
