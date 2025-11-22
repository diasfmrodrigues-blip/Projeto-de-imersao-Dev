# 📖 Base de Conhecimento de Tecnologias

Uma página web interativa e elegante que funciona como uma mini-enciclopédia para diversas linguagens de programação e tecnologias. O projeto foi desenvolvido com o objetivo de praticar e demonstrar habilidades em HTML, CSS e JavaScript puro, focando em um design moderno e uma experiência de usuário fluida.

![Gif da Aplicação](URL_PARA_UM_GIF_OU_IMAGEM_DO_SEU_PROJETO_AQUI)

## ✨ Funcionalidades Principais

- **Design Moderno e Responsivo**: A interface se adapta perfeitamente a qualquer tamanho de tela, seja em um celular, tablet ou desktop.
- **Busca Dinâmica**: Filtre as tecnologias em tempo real por nome ou descrição.
- **Animações Suaves**:
  - Os cards surgem na tela com um elegante efeito de fade-in escalonado.
  - Ao passar o mouse, os cards se elevam e ganham destaque, criando uma interação agradável.
- **Conteúdo Dinâmico**: Todos os cards são gerados a partir de um arquivo de dados (`data.json`), o que facilita a adição de novas tecnologias sem precisar alterar o código principal.
- **Identidade Visual Única**: Uso de ícones de tecnologia (via Devicon) e fontes personalizadas (Google Fonts) para criar um layout profissional e atraente.

---

## 🚀 Tecnologias Utilizadas

Este projeto foi construído utilizando as tecnologias fundamentais da web, sem o uso de frameworks complexos, para focar nos conceitos base.

- **HTML5**: Para a estrutura semântica da página.
- **CSS3**: Para toda a estilização, incluindo:
  - **Variáveis CSS**: Para um tema de cores fácil de manter.
  - **Flexbox**: Para criar layouts flexíveis e alinhados.
  - **Animações (`@keyframes`) e Transições**: Para dar vida e interatividade à interface.
  - **Media Queries**: Para garantir a responsividade em diferentes dispositivos.
- **JavaScript (ES6+)**: Para toda a interatividade e manipulação do DOM, incluindo:
  - **`async/await` com `fetch`**: Para carregar os dados das tecnologias de forma assíncrona.
  - **Manipulação de DOM**: Para criar e renderizar os cards dinamicamente.
  - **Lógica de Busca**: Para filtrar os dados com base na entrada do usuário.

---

## ⚙️ Como Executar o Projeto

Você não precisa instalar nada! Apenas um navegador de internet.

1.  **Clone o repositório** para a sua máquina local:
    ```bash
    git clone https://github.com/diasfmrodrigues-blip/SEU-REPOSITORIO.git
    ```
2.  **Navegue até a pasta** do projeto:
    ```bash
    cd NOME-DA-PASTA-DO-PROJETO
    ```
3.  **Abra o arquivo `index.html`** no seu navegador de preferência.

E pronto! A página estará funcionando.

---

## 🏗️ Entendendo a Estrutura (Para Leigos)

Imagine que estamos construindo uma casa. Cada arquivo tem um papel fundamental:

### 📄 `index.html`: A Planta e a Estrutura

Pense no HTML como a **planta baixa e o esqueleto da casa**. Ele define onde ficará o cabeçalho (o telhado), o conteúdo principal (os cômodos) e o rodapé (a fundação). Ele cria os "espaços" para o título, a barra de busca e a área onde os cards de tecnologia irão aparecer.

### 🎨 `style.css`: A Pintura e a Decoração

O CSS é o nosso **decorador de interiores**. Ele cuida de toda a aparência da casa para que ela fique bonita e agradável.

- **Cores e Fundo**: Define o tema escuro e a cor verde de destaque.
- **Fontes**: Escolhe a fonte elegante `Libre Caslon Text` para dar personalidade à escrita.
- **Animações**: Cria a "mágica"! Faz os cards surgirem suavemente na tela e se elevarem quando você passa o mouse por cima.
- **Layout Responsivo**: Garante que a "casa" fique bonita e organizada, não importa se você a está vendo na tela de um celular, tablet ou monitor grande.

### 🧠 `script.js`: A Eletricidade e a Inteligência

O JavaScript é o que **dá vida e funcionalidade à casa**. Ele é responsável por toda a interatividade.

- **Leitura dos Dados**: Ele age como um "leitor de catálogos", buscando no arquivo `data.json` as informações sobre cada tecnologia.
- **Criação dos Cards**: Para cada tecnologia encontrada no catálogo, ele "constrói" um card com o nome, o ícone e a descrição, e o posiciona no lugar certo da página.
- **Funcionalidade da Busca**: Quando você digita algo e clica em "Buscar", é o JavaScript que entra em ação, filtrando a lista e mostrando apenas os resultados que combinam com a sua pesquisa.

### 📚 `data.json`: O Catálogo de Informações

Este arquivo é simplesmente um **catálogo organizado**. Ele guarda todas as informações sobre cada tecnologia (nome, descrição, link, etc.) de forma separada da lógica e do visual. Isso torna muito fácil adicionar, remover ou editar tecnologias sem precisar mexer no código principal da "casa".

---

## 🔮 Possíveis Melhorias Futuras

O projeto pode ser expandido com novas funcionalidades, como:

- [ ] **Busca em Tempo Real**: Filtrar os cards enquanto o usuário digita, sem a necessidade de clicar no botão.
- [ ] **Filtro por Tags**: Adicionar botões de tags para filtrar tecnologias por categoria (ex: "frontend", "backend", "banco de dados").
- [ ] **Botão "Voltar ao Topo"**: Um botão que aparece após rolar a página para baixo, facilitando a navegação.
- [ ] **Modo Claro/Escuro**: Um interruptor para alternar entre o tema atual e um tema claro.

---

## 👨‍💻 Autor

Feito com ❤️ por **Filipe Dias**.

[!Github Badge](https://github.com/diasfmrodrigues-blip)

---

## 📜 Licença

Este projeto está sob a licença MIT. Veja o arquivo LICENSE para mais detalhes.
