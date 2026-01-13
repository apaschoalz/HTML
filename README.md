# Zeve Hub Clone

Este projeto é um clone funcional do Zeve Hub, desenvolvido com **React**, **Vite** e **Tailwind CSS**. O projeto inclui não apenas a Landing Page, mas também um fluxo completo de autenticação simulada e um Dashboard.

## 🚀 Funcionalidades

*   **Landing Page:** Cópia fiel da página inicial do Zeve Hub.
*   **Autenticação (Mock):**
    *   **Login:** Página de login funcional (`/login`).
    *   **Cadastro:** Página de registro funcional (`/register`). Novos usuários ficam com status **"Pendente"** até serem aprovados pelo administrador.
*   **Painel Administrativo:**
    *   Usuários com perfil de administrador podem acessar a aba **"Aprovações"** no Dashboard para liberar ou rejeitar novos cadastros.
*   **Dashboard Interativo:**
    *   Navegação lateral funcional (Visão Geral, Carteira, Robôs, Configurações).
    *   Visualização de estatísticas e gráficos simulados.

## 🔐 Acesso Administrativo

Para acessar as funções de administrador (aprovar contas):

*   **E-mail:** `admin@zevehub.com`
*   **Senha:** `admin`

## 🚀 Como visualizar o preview (Localmente)

Para rodar o projeto no seu computador e ver o site funcionando:

1.  **Instale as dependências:**
    ```bash
    npm install
    ```

2.  **Inicie o servidor de desenvolvimento:**
    ```bash
    npm run dev
    ```

3.  **Acesse o navegador:**
    O terminal irá mostrar um link (geralmente `http://localhost:5173/`). Clique nele ou cole no seu navegador para ver o site.

## 📦 Como Publicar

Para colocar o site no ar, você primeiro precisa gerar a versão de produção.

1.  **Gere o build:**
    ```bash
    npm run build
    ```
    Isso criará uma pasta chamada `dist/` com todos os arquivos otimizados do site.

2.  **Opções de Hospedagem (Gratuitas):**

    *   **Netlify Drop (Mais fácil):**
        1.  Acesse [app.netlify.com/drop](https://app.netlify.com/drop).
        2.  Arraste a pasta `dist` que foi criada no passo anterior para a área indicada na tela.
        3.  O site estará online em segundos!

    *   **Vercel:**
        1.  Instale a CLI da Vercel: `npm i -g vercel`
        2.  Rode o comando: `vercel`
        3.  Siga as instruções no terminal.

## 🛠️ Tecnologias Usadas

*   [React](https://react.dev/)
*   [Vite](https://vitejs.dev/)
*   [Tailwind CSS](https://tailwindcss.com/)
*   [React Router Dom](https://reactrouter.com/) (Navegação)
*   [Lucide React](https://lucide.dev/) (Ícones)
