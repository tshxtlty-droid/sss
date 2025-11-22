export type Language = 'tr' | 'en' | 'ru';

export interface MenuItem {
  name: string;
  price: number;
  image: string;
  description: string;
  detailedDescription: string;
}

export interface MenuCategory {
  category: string;
  items: MenuItem[];
}

export interface MenuItemMultilang {
  name: Record<Language, string>;
  price: number;
  image: string;
  description: Record<Language, string>;
  detailedDescription: Record<Language, string>;
}

export interface MenuCategoryMultilang {
  category: Record<Language, string>;
  items: MenuItemMultilang[];
}

export interface Translations {
  tagline: string;
  copyright: string;
}
