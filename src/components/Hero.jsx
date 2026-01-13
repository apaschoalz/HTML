import React from 'react';
import { Link } from 'react-router-dom';
import { Rocket, Play, CheckCircle, MessageCircle } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 pointer-events-none">
        <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[90%] h-[60%] bg-blue-100/40 rounded-[100%] blur-[120px]" />
        <div className="absolute top-[10%] left-1/2 -translate-x-1/2 w-[60%] h-[40%] bg-blue-50/60 rounded-[100%] blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-medium mb-8 animate-fade-in-up">
            <span className="flex h-2 w-2 rounded-full bg-blue-600"></span>
            Nova versão 2.0 disponível
            <span className="ml-1">→</span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-gray-900 tracking-tight mb-6 leading-[1.1]">
          Transforme seus <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-400">
            investimentos
          </span>{' '}
          <br className="hidden md:block" />
          em resultados
        </h1>

        {/* Subheadline */}
        <p className="text-lg md:text-xl text-gray-500 max-w-3xl mx-auto mb-10 leading-relaxed">
          A plataforma inteligente que revoluciona o monitoramento de robôs.
          <strong className="text-gray-900 font-semibold"> Análises em tempo real, insights com IA</strong> e suporte
          especializado para maximizar sua performance.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <Link to="/register" className="flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-all shadow-xl shadow-blue-600/20 hover:scale-105">
            Começar Gratuitamente
            <Rocket size={20} />
          </Link>

          <button className="flex items-center gap-2 px-8 py-4 bg-white hover:bg-gray-50 text-gray-900 font-semibold rounded-xl border border-gray-200 transition-all hover:border-gray-300">
            <Play size={20} className="fill-current" />
            Ver Demo
          </button>
        </div>

        {/* Features */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-500">
          <div className="flex items-center gap-2">
            <CheckCircle size={16} className="text-green-500" />
            <span>Setup em 5 minutos</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle size={16} className="text-green-500" />
            <span>Sem cartão de crédito</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle size={16} className="text-green-500" />
            <span>Suporte 24/7</span>
          </div>
        </div>
      </div>

      {/* Floating Chat Button */}
        <div className="fixed bottom-6 right-6 z-40">
            <button className="p-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg transition-transform hover:scale-110">
                <MessageCircle size={24} />
            </button>
        </div>
    </section>
  );
}
