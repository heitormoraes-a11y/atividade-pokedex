# Atividade: PokÃ©dex funcional em React

## Objetivo da atividade

Criar uma pequena PokÃ©dex em React que busca dados de um PokÃ©mon na
[PokÃ©API](https://pokeapi.co) e mostra na tela: nome, nÃºmero (id), imagem,
tipos, altura (em metros) e peso (em quilogramas).

A atividade praticar os conceitos bÃ¡sicos do React:

- **Estado** com `useState` (input controlado, dados da API, carregamento e erro).
- **Efeito** com `useEffect` para buscar dados na API quando a busca muda.
- **RenderizaÃ§Ã£o condicional** (`{pokemon && (...)}`).
- **CSS inline** com `style={{ ... }}` (sem arquivo CSS).
- **Listas** com `.map()` (os tipos do PokÃ©mon).

## Como executar o projeto

```bash
cd atividade-pokedex-react
npm install
npm run dev
```

Abra o endereÃ§o que aparecer no terminal (normalmente `http://localhost:5173`).

Para conferir o lint e a build:

```bash
npm run lint
npm run build
```

## Como usar

1. Digite o nome (ou o nÃºmero) de um PokÃ©mon, por exemplo `pikachu`.
2. Clique no botÃ£o **Buscar**.
3. O cartÃ£o do PokÃ©mon aparece com os dados. Busque tambÃ©m `PIKACHU` em
   maiÃºsculas (funciona, porque o texto Ã© convertido para minÃºsculas) e
   um nome invÃ¡lido (aparece a mensagem de erro em vermelho).

## Respostas Ã s perguntas

### 1) Por que usamos dois estados para o campo e a busca?

Porque eles tÃªm papÃ©is diferentes. O estado `nome` guarda **o que estÃ¡
digitado** e muda a cada tecla. O estado `busca` guarda **o que foi
escolhido para buscar de verdade** e sÃ³ muda quando o usuÃ¡rio clica no
botÃ£o Buscar. Se usÃ¡ssemos sÃ³ um estado, a aplicaÃ§Ã£o buscaria na API a
cada tecla digitada, gerando muitos pedidos desnecessÃ¡rios. Separar os
dois estados deixa claro "o que o usuÃ¡rio estÃ¡ digitando" e "o que a
aplicaÃ§Ã£o deve buscar".

### 2) Para que serve o array `[busca]` no useEffect?

Ã‰ a lista de dependÃªncias do `useEffect`. Ela diz ao React **quando** o
efeito deve rodar de novo: sÃ³ quando o valor de `busca` mudar. Com isso:

- Na primeira vez que a pÃ¡gina abre, `busca` estÃ¡ vazio, o efeito roda,
  mas sai cedo com `if (!busca) return` â€” nada Ã© buscado.
- Quando o usuÃ¡rio clica em Buscar e `busca` muda, o efeito roda e o
  `fetch` acontece.
- Se usÃ¡ssemos `[nome]`, o fetch dispararia a cada tecla (indesejado).

### 3) O que `resposta.ok` evita?

O `fetch` **nÃ£o** considera erro quando o servidor responde com cÃ³digo
404 (nÃ£o encontrado) ou 500 (erro do servidor) â€” ele sÃ³ rejeita a
promessa em falhas de rede. Sem conferir `resposta.ok`, uma busca por um
nome inexistente "funcionaria" e tentaria ler JSON de um erro. Conferir
`resposta.ok` permite lanÃ§ar um `Error` quando o PokÃ©mon nÃ£o existe, e o
`.catch` mostra a mensagem de erro amigÃ¡vel ao usuÃ¡rio.

## Publicar no GitHub

```bash
git init -b main
git add .
git commit -m "Criar Pokedex com React e PokÃ©API"
git remote add origin https://github.com/SEU-USUARIO/atividade-pokedex-react.git
git push -u origin main
```

## O que enviar no AVA

- O link do **repositÃ³rio pÃºblico** no GitHub.
- O link do deploy no **Vercel** (importe o repositÃ³rio no Vercel e faÃ§a o deploy).
