import React from 'react';
import { Plus } from 'lucide-react';

const ProductCard = ({ product, onAdd }) => {
  return (
    <div className="bg-white p-4 mb-4 rounded-lg shadow-sm flex border border-gray-100">
      <div className="flex-1 pr-4">
        <h3 className="font-semibold text-gray-900 mb-1">{product.name}</h3>
        <p className="text-gray-500 text-sm line-clamp-2 mb-2">{product.description}</p>
        <div className="flex items-center justify-between mt-auto">
          <span className="font-medium text-gray-900">
            {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(product.price)}
          </span>
        </div>
      </div>
      <div className="relative w-24 h-24 flex-shrink-0">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover rounded-lg"
        />
        {onAdd && (
          <button
            onClick={() => onAdd(product)}
            className="absolute -bottom-2 -right-2 bg-white text-primary rounded-full p-2 shadow-md border border-gray-100 active:scale-95 transition-transform"
          >
            <Plus size={20} strokeWidth={3} />
          </button>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
