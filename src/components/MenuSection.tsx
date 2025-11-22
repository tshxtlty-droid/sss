import { MenuCategory, MenuItem } from '../types';
import ProductCard from './ProductCard';

interface MenuSectionProps {
  section: MenuCategory;
  index: number;
  onItemClick: (item: MenuItem) => void;
}

const MenuSection = ({ section, index, onItemClick }: MenuSectionProps) => {
  return (
    <section id={`section-${index}`} className="menu-section">
      <h2 className="section-title">{section.category}</h2>
      <div className="product-grid">
        {section.items.map((item, itemIndex) => (
          <ProductCard
            key={itemIndex}
            item={item}
            onClick={() => onItemClick(item)}
          />
        ))}
      </div>
    </section>
  );
};

export default MenuSection;
