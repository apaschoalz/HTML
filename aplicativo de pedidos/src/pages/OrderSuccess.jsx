import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, ArrowRight } from 'lucide-react';
import MobileLayout from '../components/layout/MobileLayout';

const OrderSuccess = () => {
  const navigate = useNavigate();

  return (
    <MobileLayout showNav={false} showHeader={false}>
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-8 text-center">
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6 animate-bounce">
          <CheckCircle size={48} className="text-green-500" />
        </div>

        <h1 className="text-2xl font-bold text-gray-900 mb-2">Pedido Recebido!</h1>
        <p className="text-gray-500 mb-8">
          O Baixinho Lanches já está preparando seu pedido. Você receberá atualizações em breve.
        </p>

        <div className="w-full space-y-4">
          <button
            onClick={() => navigate('/')}
            className="w-full bg-primary text-white py-4 rounded-lg font-bold text-lg shadow-lg active:scale-[0.98] transition-transform"
          >
            Voltar ao Início
          </button>

          <button
            onClick={() => navigate('/orders')} // This page doesn't exist yet but it's fine
            className="w-full bg-gray-100 text-gray-700 py-4 rounded-lg font-bold text-lg"
          >
            Acompanhar Pedido
          </button>
        </div>
      </div>
    </MobileLayout>
  );
};

export default OrderSuccess;
