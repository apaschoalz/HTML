import React, { useState } from 'react';
import MobileLayout from '../components/layout/MobileLayout';
import CategoryList from '../components/product/CategoryList';
import ProductCard from '../components/product/ProductCard';
import { categories, menuItems } from '../data/menu';
import { useCart } from '../context/CartContext';

const Home = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const { addToCart } = useCart();

  const filteredItems = activeCategory === 'all'
    ? menuItems
    : menuItems.filter(item => item.categoryId === activeCategory);

  const handleAddToCart = (product) => {
    addToCart(product);
  };

  return (
    <MobileLayout>
      <div className="bg-white pb-2">
        <div className="px-4 py-4">
          <div className="bg-red-50 p-4 rounded-xl flex items-center justify-between border border-red-100">
            <div>
              <h2 className="font-bold text-red-700 text-lg">Baixinho Lanches</h2>
              <p className="text-red-500 text-xs">O melhor lanche de Piracicaba!</p>
            </div>
            <div className="bg-white p-2 rounded-full shadow-sm">
               <span className="text-2xl">🍔</span>
            </div>
          </div>
        </div>

        <CategoryList
          categories={categories}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />
      </div>

      <div className="px-4 pt-4">
        <h2 className="font-bold text-gray-900 mb-4 text-lg">Cardápio</h2>
        {filteredItems.map((item) => (
          <ProductCard
            key={item.id}
            product={item}
            onAdd={handleAddToCart}
          />
        ))}
      </div>
    </MobileLayout>
  );
};

export default Home;
