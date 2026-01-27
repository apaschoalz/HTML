import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, CreditCard, Banknote, QrCode } from 'lucide-react';
import MobileLayout from '../components/layout/MobileLayout';
import { useCart } from '../context/CartContext';

const Checkout = () => {
  const navigate = useNavigate();
  const { cartTotal, clearCart } = useCart();
  const [paymentMethod, setPaymentMethod] = useState('pix');
  const [address, setAddress] = useState({
    street: 'Rua do Porto',
    number: '123',
    neighborhood: 'Centro'
  });

  const handlePlaceOrder = () => {
    // Simulate API call
    setTimeout(() => {
      clearCart();
      navigate('/success');
    }, 1000);
  };

  return (
    <MobileLayout showNav={false} showHeader={false}>
      <div className="bg-gray-50 min-h-screen pb-safe">
        {/* Header */}
        <div className="bg-white p-4 shadow-sm sticky top-0 z-10 flex items-center">
          <button onClick={() => navigate(-1)} className="mr-4 text-primary">
            <ArrowLeft size={24} />
          </button>
          <h1 className="font-bold text-lg text-gray-900">Pagamento</h1>
        </div>

        <div className="p-4 space-y-6">
          {/* Address Section */}
          <div className="bg-white p-4 rounded-lg shadow-sm">
            <div className="flex items-center space-x-2 mb-3 text-gray-900 font-bold">
              <MapPin size={20} className="text-gray-500" />
              <h2>Endereço de Entrega</h2>
            </div>
            <div className="space-y-3">
              <input
                type="text"
                placeholder="Rua"
                value={address.street}
                onChange={(e) => setAddress({...address, street: e.target.value})}
                className="w-full p-3 border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:border-primary"
              />
              <div className="flex space-x-3">
                <input
                  type="text"
                  placeholder="Número"
                  value={address.number}
                  onChange={(e) => setAddress({...address, number: e.target.value})}
                  className="w-1/3 p-3 border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:border-primary"
                />
                <input
                  type="text"
                  placeholder="Bairro"
                  value={address.neighborhood}
                  onChange={(e) => setAddress({...address, neighborhood: e.target.value})}
                  className="w-2/3 p-3 border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:border-primary"
                />
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="bg-white p-4 rounded-lg shadow-sm">
            <h2 className="font-bold text-gray-900 mb-4">Forma de Pagamento</h2>
            <div className="space-y-3">
              <button
                onClick={() => setPaymentMethod('pix')}
                className={`w-full flex items-center justify-between p-4 rounded-lg border ${
                  paymentMethod === 'pix' ? 'border-primary bg-red-50 text-primary' : 'border-gray-200 bg-white'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <QrCode size={24} />
                  <span className="font-medium">Pix</span>
                </div>
                {paymentMethod === 'pix' && <div className="w-4 h-4 rounded-full bg-primary" />}
              </button>

              <button
                onClick={() => setPaymentMethod('card')}
                className={`w-full flex items-center justify-between p-4 rounded-lg border ${
                  paymentMethod === 'card' ? 'border-primary bg-red-50 text-primary' : 'border-gray-200 bg-white'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <CreditCard size={24} />
                  <span className="font-medium">Cartão de Crédito/Débito</span>
                </div>
                {paymentMethod === 'card' && <div className="w-4 h-4 rounded-full bg-primary" />}
              </button>

              <button
                onClick={() => setPaymentMethod('cash')}
                className={`w-full flex items-center justify-between p-4 rounded-lg border ${
                  paymentMethod === 'cash' ? 'border-primary bg-red-50 text-primary' : 'border-gray-200 bg-white'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <Banknote size={24} />
                  <span className="font-medium">Dinheiro</span>
                </div>
                {paymentMethod === 'cash' && <div className="w-4 h-4 rounded-full bg-primary" />}
              </button>
            </div>
          </div>

          {/* Summary */}
          <div className="bg-white p-4 rounded-lg shadow-sm">
            <div className="flex justify-between items-center mb-2 text-sm">
              <span className="text-gray-500">Subtotal</span>
              <span className="text-gray-900 font-medium">
                {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(cartTotal)}
              </span>
            </div>
            <div className="flex justify-between items-center mb-2 text-sm">
              <span className="text-gray-500">Taxa de entrega</span>
              <span className="text-gray-900 font-medium">R$ 5,00</span>
            </div>
            <div className="border-t border-gray-100 mt-4 pt-4 flex justify-between items-center">
              <span className="font-bold text-gray-900 text-lg">Total</span>
              <span className="font-bold text-gray-900 text-lg">
                {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(cartTotal + 5)}
              </span>
            </div>
          </div>

          <button
            onClick={handlePlaceOrder}
            className="w-full bg-primary text-white py-4 rounded-lg font-bold text-lg shadow-lg active:scale-[0.98] transition-transform"
          >
            Fazer Pedido
          </button>
        </div>
      </div>
    </MobileLayout>
  );
};

export default Checkout;
