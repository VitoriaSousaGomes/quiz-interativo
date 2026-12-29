# 🎯 Quiz Time

Um quiz interativo de conhecimentos gerais desenvolvido com HTML, CSS e JavaScript. Teste seus conhecimentos em 10 perguntas com dificuldade progressiva, acumule pontos e tente bater seu recorde!

## 📸 Preview

![Preview do Quiz Time](img/preview.png)

## ✨ Funcionalidades

- 10 perguntas de conhecimentos gerais.
- 4 alternativas por pergunta.
- Dificuldade progressiva: fácil, média e difícil.
- Feedback visual para respostas corretas e incorretas.
- Bloqueio de alternativas após responder.
- Barra de progresso durante o desafio.
- Sistema de pontuação: 10 pontos por acerto.
- Resultado final com total de acertos e pontuação.
- Recorde salvo no LocalStorage.
- Opção de jogar novamente.
- Interface responsiva.

## 🎮 Como funciona?

O jogador precisa responder a 10 perguntas, cada uma com quatro alternativas e apenas uma resposta correta.

A dificuldade aumenta ao longo da partida:

| Perguntas | Dificuldade |
|---|---|
| 1 a 3 | Fácil |
| 4 a 7 | Média |
| 8 a 10 | Difícil |

Cada resposta correta vale 10 pontos, totalizando até 100 pontos.

Ao finalizar o desafio, o jogador visualiza sua pontuação, quantidade de acertos e recorde pessoal.

## 🛠️ Tecnologias utilizadas

- **HTML5:** estrutura das telas e elementos do quiz.
- **CSS3:** estilização, identidade visual, animações e responsividade.
- **JavaScript:** lógica do jogo, manipulação do DOM, eventos e pontuação.
- **LocalStorage:** armazenamento persistente do recorde.
- **Google Fonts:** tipografia Fredoka, Luckiest Guy e Nunito Sans.

## 🧠 Aprendizados

Durante o desenvolvimento, foram praticados conceitos importantes de JavaScript:

- Manipulação do DOM.
- Seleção de elementos com `querySelector` e `querySelectorAll`.
- Arrays e objetos.
- Estruturas condicionais (`if/else`).
- Funções e parâmetros.
- Eventos com `addEventListener` e `onclick`.
- Iteração com `forEach`.
- Manipulação de classes com `classList`.
- Controle de estado com variáveis.
- Armazenamento de dados com LocalStorage.
- Conversão de dados com `JSON.stringify()` e `JSON.parse()`.

## 💾 Armazenamento de dados

O projeto utiliza o LocalStorage para salvar o recorde do jogador.

O recorde é atualizado somente quando a pontuação da nova rodada supera a pontuação anteriormente armazenada.

Dessa forma, o resultado permanece salvo mesmo após atualizar ou fechar o navegador.

## 📂 Estrutura do projeto

```text
quiz-time/
├── index.html
├── style.css
├── script.js
└── img/
    └── preview.png
```

## 🚀 Como executar

1. Clone este repositório:

```bash
git clone [URL-DO-REPOSITORIO]
```

2. Abra a pasta do projeto.
3. Execute o arquivo `index.html` no navegador.

## 🎨 Identidade visual

O Quiz Time possui uma identidade visual vibrante, com cores alegres, cartões arredondados e botões interativos.

**Paleta de cores:**
- Coral: `#FF6B5E`
- Amarelo: `#FFD447`
- Turquesa: `#35C9B5`
- Azul: `#5267E8`
- Creme: `#FFF8E9`

## 👩‍💻 Autoria

Desenvolvido como parte do desafio **30 Dias, 30 Projetos**, com o objetivo de praticar e aprimorar habilidades em desenvolvimento web.

---

⭐ Se você gostou do projeto, deixe uma estrela no repositório!