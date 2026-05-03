# 🛒 TechStore

Um e-commerce de produtos de tecnologia rápido, responsivo e moderno, construído com **React** e **Tailwind CSS**. 

Desenvolvi este projeto com o objetivo de aplicar conceitos fundamentais e boas práticas do ecossistema React, como gerenciamento de estado global, roteamento avançado e integração com uma API simulada.

---

## 🚀 Funcionalidades

- **Catálogo Dinâmico:** Listagem de produtos consumidos diretamente de uma API.
- **Busca Inteligente:** Filtro de produtos em tempo real integrado à URL da aplicação.
- **Carrinho de Compras:** Adição, remoção e controle de quantidades através de um Modal Lateral elegante.
- **Persistência de Dados:** Os itens do carrinho não são perdidos ao recarregar a página (graças ao `localStorage`).
- **Checkout:** Página de revisão de itens com simulação de envio do pedido para o servidor.

---

## 🛠️ Tecnologias Utilizadas

- **React (com Vite):** Biblioteca principal para construção da interface.
- **Tailwind CSS:** Para uma estilização rápida, moderna e direto no HTML.
- **React Router DOM:** Gerenciamento das rotas (Navegação SPA).
- **Axios:** Para realizar as requisições HTTP de forma limpa.
- **JSON Server:** Simula meu banco de dados e backend localmente.

---

## 🧠 Pontos Chaves do Código (Como funciona?)

Se você for explorar o código, aqui estão as decisões arquiteturais mais legais que tomei:

1. **O "Carrinho Mágico" (Context API):** 
   Em vez de passar propriedades de cima a baixo (o famoso *prop drilling*), criei o `CartContext.jsx`. Ele funciona como uma "nuvem" que guarda os itens do carrinho. Qualquer componente (seja o botão na Home ou o contador no Header) pode acessar e modificar esses dados facilmente usando o hook customizado `useCart()`. Além disso, ele possui um `useEffect` que salva automaticamente qualquer alteração no `localStorage` do navegador.

2. **Pesquisa Baseada em URL (SearchParams):**
   A barra de pesquisa não guarda o texto digitado apenas em um estado invisível. Ela atualiza a rota da aplicação para algo como `/?q=teclado`. O componente `Home` lê essa URL e filtra os produtos. **A vantagem?** Você pode copiar a URL, mandar para um amigo, e a página dele já abrirá filtrada!

3. **API e Pedidos Simulados:**
   Na pasta `services/api.js`, isolei todas as chamadas do Axios. Quando o usuário clica em "Finalizar Compra" no Checkout, o sistema empacota o array do carrinho em um objeto de "Pedido" e envia via `POST` para o `json-server`, que salva a compra real no meu arquivo `dbTeste.json`.

---

## 🖥️ Como rodar o projeto localmente

Siga os passos abaixo para testar o projeto na sua máquina:

**1. Clone e instale as dependências:**
```bash
npm install
```

**2. Inicie o "Backend" (JSON Server):**
Para que os produtos apareçam e as compras funcionem, é preciso ligar o banco de dados falso. Em um terminal, rode:
```bash
npx json-server --watch dbTeste.json --port 3000
```

**3. Inicie o Frontend (Vite):**
Abra um segundo terminal (mantenha o primeiro rodando) e execute:
```bash
npm run dev
```