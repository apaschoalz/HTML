import React from 'react';

export default function Footer() {
  return (
    <footer className="py-8 border-t border-gray-100 bg-white">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex flex-col md:flex-row items-center gap-2 md:gap-8">
            <div className="flex items-center gap-1">
                <span className="font-bold text-lg">
                    Zeve <span className="text-blue-600">Hub</span>
                </span>
            </div>
            <p className="text-xs text-gray-500">
                Plataforma inteligente de monitoramento
            </p>
        </div>

        <div className="flex items-center gap-6 text-xs text-gray-600 font-medium">
            <a href="#" className="hover:text-blue-600 transition-colors">Recursos</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Planos</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Entrar</a>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-8 text-center md:text-left">
          <p className="text-[10px] text-gray-400">
            © 2024 Zeve Investimentos. Todos os direitos reservados.
          </p>
      </div>
    </footer>
  );
}
