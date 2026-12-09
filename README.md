# Portfólio - Matheus Froes Martins

Portfólio pessoal com apresentação, formação, conhecimentos e projetos. Tem a página Início (que rola, com todas as seções), a página de cada projeto, a lista dos meus repositórios do GitHub e a página de Contato, além de tema claro/escuro.

## Tecnologias usadas

- React
- Vite
- React Router
- Tailwind CSS
- CSS

## Como rodar localmente

```bash
npm install
npm run dev
```

Depois, abra o endereço que aparecer no terminal (normalmente http://localhost:5173).

## Capturas de tela

### Desktop

![Desktop 1](prints/desktop1.png)
![Desktop 2](prints/desktop2.png)
![Desktop 3](prints/desktop3.png)

### Mobile

![Mobile 1](prints/mobile.jpg)
![Mobile 2](prints/mobile2.jpg)
![Mobile 3](prints/mobile3.jpg)

## Link do GitHub

https://github.com/Teuzz77/portfolio-matheus

## Link do deploy

https://portfolio-matheus-rose.vercel.app

## Reflexão

**Qual a importância de separar as páginas (pages) dos componentes reutilizáveis (components) e da lógica de API (services) em um projeto React que está crescendo?**

Quando o projeto cresce, fica difícil achar as coisas se tudo estiver misturado. Por isso cada coisa fica no seu lugar. Em pages ficam as telas inteiras. Em components ficam as peças reutilizáveis, como Button e Card, que podem ser usadas em várias telas. Em services fica o código que conversa com a API, num lugar só. Assim, se a API mudar, mexo em um arquivo só. Isso deixa o código mais organizado, mais fácil de manter, de testar e de trabalhar em equipe. Neste portfólio faço assim: as páginas Início, Projeto, Repositórios e Contato ficam em pages, o Header, o Button e o Card em components, a busca dos meus repositórios do GitHub em services/api.js e o tema em contexts.

**Qual o impacto de ter um projeto documentado e publicado no portfólio como desenvolvedor? Por que o README é a primeira coisa que um recrutador lê?**

Um projeto publicado e documentado mostra que sei terminar o que começo e que consigo explicar o meu trabalho. O recrutador vê o código de verdade, e não só o que eu digo no currículo. O README é a primeira coisa que aparece quando alguém abre o repositório. Em poucos segundos ele mostra o que o projeto faz, quais tecnologias usa e como rodar. Se o README for ruim ou não existir, muita gente nem abre o código.
