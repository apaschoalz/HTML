# Baixinho Lanches App

Um aplicativo de delivery estilo iFood desenvolvido para a lanchonete "Baixinho Lanches" em Piracicaba.
Este projeto é um **Progressive Web App (PWA)** Mobile-First desenvolvido com React, Vite e Tailwind CSS.

> **Nota Importante:** Este projeto é uma aplicação WEB. Para testar no Android Studio, seria necessário configurar um wrapper como Capacitor ou Cordova. O método recomendado de teste é via navegador.

## Funcionalidades

- **Cardápio**: Navegação por categorias (Lanches, Bebidas, Porções).
- **Carrinho**: Adicionar/Remover itens, cálculo de total.
- **Checkout**: Formulário de endereço e seleção de pagamento (Pix, Cartão, Dinheiro).
- **Interface Mobile**: Design responsivo focado em dispositivos móveis.

## Pré-requisitos

- Node.js (versão 14 ou superior)
- npm (gerenciador de pacotes)

## Como Rodar o Projeto

1. **Instalar dependências**
   ```bash
   cd "aplicativo de pedidos"
   npm install
   ```

2. **Iniciar o servidor de desenvolvimento**
   ```bash
   npm run dev
   ```

3. **Acessar o aplicativo**
   Abra o navegador e acesse: `http://localhost:5173`

   > **Dica:** Para uma melhor experiência, utilize as ferramentas de desenvolvedor do navegador (F12) e alterne para o modo de visualização móvel (Ctrl+Shift+M no Chrome).

## Como Testar

O projeto inclui um script de verificação automatizada (Playwright) para testar o fluxo principal.

1. **Rodar o teste de verificação**
   (Certifique-se de que o servidor de desenvolvimento esteja rodando)
   ```bash
   python3 verification/verify_app.py
   ```

## Estrutura do Projeto

- `/src/components`: Componentes reutilizáveis (UI, Layout, Produto).
- `/src/pages`: Páginas da aplicação (Home, Cart, Checkout).
- `/src/context`: Gerenciamento de estado global (Carrinho).
- `/src/data`: Dados mockados do cardápio.

## Tecnologias

- React
- Vite
- Tailwind CSS
- Lucide React (Ícones)
- React Router DOM
