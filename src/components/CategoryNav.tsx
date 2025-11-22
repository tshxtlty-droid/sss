import React, { useEffect, useRef, useState } from 'react';
import { MenuCategory } from '../types';

interface CategoryNavProps {
  categories: MenuCategory[];
  activeCategory: number;
  onCategoryClick: (index: number) => void;
}

const CategoryNav = ({ categories, activeCategory, onCategoryClick }: CategoryNavProps) => {
  const navRef = useRef<HTMLUListElement>(null);
  const indicatorRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted || !navRef.current || !indicatorRef.current) return;

    const activeLink = navRef.current.querySelector(`li:nth-child(${activeCategory + 2})`) as HTMLElement;
    if (activeLink && indicatorRef.current) {
      const left = activeLink.offsetLeft;
      const width = activeLink.offsetWidth;
      
      indicatorRef.current.style.width = `${width}px`;
      indicatorRef.current.style.transform = `translateX(${left}px)`;
      
      if (activeCategory === 0) {
        indicatorRef.current.classList.add('kampanya-mode');
      } else {
        indicatorRef.current.classList.remove('kampanya-mode');
      }

      const containerWidth = navRef.current.offsetWidth;
      const scrollPosition = left - (containerWidth / 2) + (width / 2);
      navRef.current.scrollTo({ left: scrollPosition, behavior: 'smooth' });
    }
  }, [activeCategory, mounted]);

  const handleCategoryClick = (index: number) => {
    onCategoryClick(index);
  };

  return (
    <nav className="category-nav">
      <div className="container">
        <ul className="category-list" ref={navRef}>
          <div className="nav-indicator" ref={indicatorRef}></div>
          {categories.map((category, index) => (
            <li key={index}>
              <a
                href={`#section-${index}`}
                className={activeCategory === index ? 'active' : ''}
                onClick={(e: React.MouseEvent<HTMLAnchorElement>) => {
                  e.preventDefault();
                  handleCategoryClick(index);
                }}
              >
                {category.category}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default CategoryNav;
