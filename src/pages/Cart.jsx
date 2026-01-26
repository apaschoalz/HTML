import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Minus, Plus, Trash2 } from 'lucide-react';
import MobileLayout from '../components/layout/MobileLayout';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const { cart, addToCart, removeFromCart, cartTotal } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <MobileLayout showNav={false}>
        <div className="flex flex-col items-center justify-center h-[80vh] px-4">
          <div className="w-48 h-48 bg-gray-100 rounded-full flex items-center justify-center mb-6">
            <span className="text-6xl">🛒</span>
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">Seu carrinho está vazio</h2>
          <p className="text-gray-500 text-center mb-8">
            Adicione pratos deliciosos do nosso cardápio para fazer seu pedido.
          </p>
          <button
            onClick={() => navigate('/')}
            className="w-full bg-primary text-white py-4 rounded-lg font-bold text-lg"
          >
            Ver Cardápio
          </button>
        </div>
      </MobileLayout>
    );
  }

  return (
    <MobileLayout showNav={false}>
      <div className="px-4 py-4 min-h-screen flex flex-col">
        <h1 className="text-xl font-bold text-gray-900 mb-6">Seu Pedido</h1>

        <div className="flex-1">
          {cart.map((item) => (
            <div key={item.id} className="flex items-start mb-6 border-b border-gray-100 pb-6 last:border-0">
              <img
                src={item.image}
                alt={item.name}
                className="w-20 h-20 rounded-lg object-cover mr-4"
              />
              <div className="flex-1">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-semibold text-gray-900 line-clamp-2">{item.name}</h3>
                  <span className="font-bold text-gray-900 ml-2">
                    {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(item.price * item.quantity)}
                  </span>
                </div>
                <p className="text-gray-500 text-xs mb-3 truncate">{item.description}</p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3 border border-gray-200 rounded-lg p-1">
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className={`p-1 rounded-md ${
                        item.quantity === 1 ? 'text-red-500 bg-red-50' : 'text-gray-500'
                      }`}
                    >
                      {item.quantity === 1 ? <Trash2 size={16} /> : <Minus size={16} />}
                    </button>
                    <span className="font-medium text-sm w-4 text-center">{item.quantity}</span>
                    <button
                      onClick={() => addToCart(item)}
                      className="p-1 text-primary"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-auto pt-4 bg-gray-50 -mx-4 px-4 pb-safe">
          <div className="flex justify-between items-center mb-4">
            <span className="text-gray-600">Total</span>
            <span className="text-2xl font-bold text-gray-900">
              {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(cartTotal)}
            </span>
          </div>
          <button
            onClick={() => navigate('/checkout')}
            className="w-full bg-primary text-white py-4 rounded-lg font-bold text-lg shadow-lg active:scale-[0.98] transition-transform"
          >
            Continuar para Pagamento
          </button>
        </div>
      </div>
    </MobileLayout>
  );
};

export default Cart;
