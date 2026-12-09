# Brown Delivery

## Descrição

O Brown Delivery é um aplicativo de delivery de brownies desenvolvido para a disciplina de Linguagem de Script, ministrada pelo professor Carlos Nascimento. Em uma única tela, o cliente pode explorar o cardápio, montar o carrinho e simular um pedido.

## Objetivo

Facilitar a escolha de brownies pelo celular. O cliente pode encontrar um sabor pelo nome, consultar seu preço e conferir quanto vai gastar antes de confirmar o pedido.

## Tecnologias utilizadas

- **React Native** para construir a interface do aplicativo.
- **Expo** para executar o aplicativo durante o desenvolvimento.
- **TypeScript** para definir os tipos dos produtos e dos dados do carrinho.
- **NativeWind** para estilizar os componentes.

## Funcionalidades

- Visualizar dois brownies em destaque na tela inicial.
- Tocar em **Ver cardápio** para rolar até a lista completa de produtos.
- Consultar a imagem, o nome e o preço de cada brownie.
- Pesquisar um sabor digitando o nome completo ou parte dele.
- Adicionar brownies ao carrinho e remover uma unidade por vez.
- Acompanhar a quantidade de itens e o valor total a cada alteração.
- Confirmar o pedido e visualizar uma mensagem com o valor final. Após a confirmação, o aplicativo esvazia o carrinho.

## Estrutura do projeto

| Pasta ou arquivo | Função |
| --- | --- |
| `index.tsx` | Reúne os destaques, a busca, o cardápio, o carrinho e a confirmação do pedido. |
| `components/` | Contém componentes reutilizáveis, como o cartão de produto exibido nos destaques e no cardápio. |
| `constants/` | Armazena a lista de produtos e a definição do tipo `Product`. |
| `assets/` | Armazena imagens do aplicativo, como o logotipo e a imagem do trio de brownies. |

## Como executar

Com o Node.js e o npm instalados, abra o terminal na pasta do projeto que contém o arquivo `package.json`.

1. Instale as dependências do projeto.

   ```bash
   npm install
   ```

2. Inicie o aplicativo com o Expo.

   ```bash
   npx expo start
   ```

3. Conecte o celular e o computador à mesma rede Wi-Fi. Com uma versão do Expo Go compatível com o projeto, escaneie o QR Code exibido no terminal para abrir o aplicativo.

## Desenvolvedora

Isabela Maria Inocencio Figueiredo