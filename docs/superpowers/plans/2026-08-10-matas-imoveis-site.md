# Matas Imóveis — Site Institucional + Landing Pages Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the Matas Imóveis site (Home institucional + landing page de campanha "Residencial Loyola") em HTML/CSS/JS puro, sem build step, com um motor de quiz de qualificação reutilizável e tracking GA4 + Meta Pixel, pronto para deploy no Cloudflare Pages.

**Architecture:** Páginas `.html` autónomas (`index.html`, `residencial-loyola.html`) partilhando `assets/style.css` (design system), `assets/quiz.js` (motor de quiz config-driven, lógica pura separada da renderização DOM) e `assets/analytics.js` (wrapper GA4 + Meta Pixel). Sem framework, sem bundler — o browser corre os ficheiros diretamente.

**Tech Stack:** HTML5, CSS3 (custom properties), JavaScript vanilla (ES2020+, sem dependências externas), Google Fonts (Cinzel, Montserrat), GA4 (`gtag.js`), Meta Pixel.

## Global Constraints

- Idioma: `lang="pt-BR"` em todas as páginas — conteúdo em português do Brasil (IPCA, CJ, CRECI). **Não** aplicar o padrão PT-PT usado no site institucional da PCVG.
- Paleta de cores exclusiva: verde `#6A8842`, preto `#000000`, gradiente bronze `#90684C → #AC8767`. Nenhuma outra cor de marca fora destas (neutros/tons derivados são permitidos).
- Tipografia: Cinzel (títulos), Montserrat (corpo/UI).
- Logótipo nunca sobre fundo verde sólido (usar sobre preto ou branco/claro).
- WhatsApp real: `5562993682797` (formato E.164 sem símbolos, para o link `wa.me`).
- GA4: `G-100LZFZ232`. Meta Pixel: `1291262682907879`.
- Sem build step: tudo tem de correr abrindo o `.html` diretamente ou via um servidor estático simples, sem passo de compilação.
- Nenhum texto/conteúdo da campanha Residencial Loyola pode ser alterado em relação ao especificado na spec (`docs/superpowers/specs/2026-08-10-matas-imoveis-site-design.md`) — só o visual/código mudam.

---

## Task 1: Copiar assets de marca para o projeto

**Files:**
- Create: `assets/img/logo.png`
- Create: `assets/img/logo-mark.png`
- Create: `favicon.svg`

**Interfaces:**
- Produces: caminhos de imagem `assets/img/logo.png` (logótipo completo, usado no header) e `favicon.svg` (ícone de aba do browser), consumidos pelas Tasks 2 e 6.

- [ ] **Step 1: Copiar o logótipo principal**

```bash
cp "C:/Users/user/Downloads/logo matas/LOGO.png" "C:/Users/user/Downloads/matas-imoveis/assets/img/logo.png"
```

- [ ] **Step 2: Copiar a variante alternativa como "logo mark" para uso em espaços pequenos**

```bash
cp "C:/Users/user/Downloads/logo matas/LOGO (1).png" "C:/Users/user/Downloads/matas-imoveis/assets/img/logo-mark.png"
```

- [ ] **Step 3: Verificar as dimensões das imagens copiadas**

Run: `node -e "console.log('n/a — node not available, verificar visualmente')"` — como o Node não está disponível neste ambiente, abrir os dois ficheiros copiados com a ferramenta Read (visualização de imagem) e confirmar que não estão corrompidos e têm fundo transparente.

Expected: as duas imagens abrem corretamente e mostram o logótipo "MATAS IMÓVEIS" com o símbolo da montanha.

- [ ] **Step 4: Criar o favicon SVG**

Criar `favicon.svg` com o símbolo da montanha (triângulo verde/bronze) simplificado, reproduzindo as cores da marca:

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <polygon points="20,10 32,50 8,50" fill="#6A8842"/>
  <polygon points="34,6 46,50 22,50" fill="url(#g)"/>
  <polygon points="32,26 40,50 24,50" fill="#6A8842"/>
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#90684C"/>
      <stop offset="1" stop-color="#AC8767"/>
    </linearGradient>
  </defs>
</svg>
```

- [ ] **Step 5: Commit**

```bash
cd "C:/Users/user/Downloads/matas-imoveis"
git add assets/img/logo.png assets/img/logo-mark.png favicon.svg
git commit -m "Add brand assets (logo, favicon)"
```

---

## Task 2: Design system CSS + shell da Home (header/footer)

**Files:**
- Create: `assets/style.css`
- Create: `index.html` (só header + footer nesta task; vitrine vem na Task 3)

**Interfaces:**
- Produces: classes CSS reutilizáveis `.btn`, `.btn-primary`, `.card`, `.container`, `.site-header`, `.site-footer`, e as custom properties `--color-green`, `--color-black`, `--color-bronze-start`, `--color-bronze-end`, `--font-display`, `--font-body` — consumidas por todas as tasks seguintes.

- [ ] **Step 1: Criar `assets/style.css` com os tokens de marca e componentes base**

```css
:root {
  --color-green: #6A8842;
  --color-green-dark: #4E6530;
  --color-black: #000000;
  --color-ink: #1A1A1A;
  --color-cream: #F8F6F1;
  --color-white: #FFFFFF;
  --color-bronze-start: #90684C;
  --color-bronze-end: #AC8767;
  --gradient-bronze: linear-gradient(135deg, var(--color-bronze-start), var(--color-bronze-end));
  --font-display: 'Cinzel', serif;
  --font-body: 'Montserrat', sans-serif;
  --radius-md: 12px;
  --radius-lg: 20px;
  --shadow-card: 0 4px 20px rgba(0, 0, 0, 0.08);
}

* { box-sizing: border-box; margin: 0; padding: 0; }

html { scroll-behavior: smooth; }

body {
  font-family: var(--font-body);
  color: var(--color-ink);
  background: var(--color-cream);
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
}

h1, h2, h3 {
  font-family: var(--font-display);
  font-weight: 700;
  line-height: 1.2;
  color: var(--color-black);
}

.container {
  width: 100%;
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 24px;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-family: var(--font-body);
  font-weight: 600;
  font-size: 1rem;
  padding: 16px 28px;
  border-radius: var(--radius-md);
  border: none;
  cursor: pointer;
  min-height: 44px;
  text-decoration: none;
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}

.btn:hover { transform: translateY(-2px); box-shadow: var(--shadow-card); }

.btn-primary {
  background: var(--gradient-bronze);
  color: var(--color-white);
}

.btn-outline {
  background: transparent;
  color: var(--color-green);
  border: 2px solid var(--color-green);
}

.card {
  background: var(--color-white);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-card);
  padding: 28px;
}

.site-header {
  background: var(--color-black);
  padding: 20px 0;
}

.site-header .container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
}

.site-header img { height: 56px; width: auto; }

.site-header .tagline {
  color: var(--color-cream);
  font-family: var(--font-display);
  font-size: 0.95rem;
  letter-spacing: 0.02em;
}

.site-footer {
  background: var(--color-black);
  color: var(--color-cream);
  padding: 32px 0;
  margin-top: 64px;
  font-size: 0.9rem;
}

.site-footer .container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
}

.site-footer a {
  color: var(--color-cream);
  text-decoration: underline;
}

@media (max-width: 640px) {
  .site-header .container,
  .site-footer .container { flex-direction: column; text-align: center; }
}
```

- [ ] **Step 2: Criar `index.html` só com `<head>`, header e footer (vitrine adicionada na Task 3)**

```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Matas Imóveis — Aqui você faz bons negócios!</title>
  <meta name="description" content="Matas Imóveis: empreendimentos e lotes com infraestrutura completa na região de Goiânia-GO.">
  <link rel="icon" href="favicon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;800&family=Montserrat:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="assets/style.css">
</head>
<body>
  <header class="site-header">
    <div class="container">
      <img src="assets/img/logo.png" alt="Matas Imóveis">
      <span class="tagline">Aqui você faz bons negócios!</span>
    </div>
  </header>

  <main>
    <!-- Vitrine de campanhas adicionada na Task 3 -->
  </main>

  <footer class="site-footer">
    <div class="container">
      <span>© <span id="footer-year"></span> Matas Imóveis · CJ 46.728</span>
      <a href="https://wa.me/5562993682797" target="_blank" rel="noopener">Falar no WhatsApp</a>
    </div>
  </footer>

  <script>document.getElementById('footer-year').textContent = new Date().getFullYear();</script>
</body>
</html>
```

- [ ] **Step 3: Verificar visualmente no browser**

Abrir `file:///C:/Users/user/Downloads/matas-imoveis/index.html` no Browser pane (`preview_start` com esse URL) e usar `read_page` para confirmar que o header mostra o logótipo, a tagline "Aqui você faz bons negócios!", e o footer mostra "CJ 46.728" e o link do WhatsApp.

Expected: sem erros de consola (`read_console_messages`), header com fundo preto, footer com fundo preto e link sublinhado.

- [ ] **Step 4: Commit**

```bash
cd "C:/Users/user/Downloads/matas-imoveis"
git add assets/style.css index.html
git commit -m "Add design system CSS and Home page shell (header/footer)"
```

---

## Task 3: Vitrine de campanhas na Home

**Files:**
- Modify: `index.html` (dentro de `<main>`)
- Modify: `assets/style.css` (adicionar `.showcase`, `.showcase-grid`, `.campaign-card`)

**Interfaces:**
- Consumes: `.card`, `.btn-primary`, `.container` (Task 2)
- Produces: secção `<section class="showcase">` com `id="campanhas"`, usada como âncora de navegação futura.

- [ ] **Step 1: Adicionar estilos da vitrine em `assets/style.css`**

```css
.showcase {
  padding: 64px 0;
}

.showcase h2 {
  font-size: 1.8rem;
  margin-bottom: 8px;
}

.showcase .lead {
  color: #555;
  margin-bottom: 32px;
  max-width: 560px;
}

.showcase-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
}

.campaign-card h3 {
  font-size: 1.25rem;
  margin: 12px 0 8px;
}

.campaign-card .location {
  color: var(--color-green);
  font-weight: 600;
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.campaign-card p {
  color: #555;
  margin-bottom: 20px;
}
```

- [ ] **Step 2: Adicionar a secção dentro de `<main>` em `index.html`, substituindo o comentário**

```html
  <main>
    <section class="showcase container" id="campanhas">
      <h2>Empreendimentos em destaque</h2>
      <p class="lead">Conheça os lotes e imóveis disponíveis com a Matas Imóveis.</p>
      <div class="showcase-grid">
        <article class="card campaign-card">
          <span class="location">Goianira · GO</span>
          <h3>Residencial Loyola</h3>
          <p>Lotes com infraestrutura completa: água encanada, drenagem, terraplenagem e asfalto já entregues.</p>
          <a class="btn btn-primary" href="residencial-loyola.html">Ver detalhes</a>
        </article>
      </div>
    </section>
  </main>
```

- [ ] **Step 3: Verificar no browser**

Recarregar `index.html` no Browser pane, usar `read_page` para confirmar que o card "Residencial Loyola" aparece com o botão "Ver detalhes", e `computer` `left_click` no botão para confirmar que tenta navegar para `residencial-loyola.html` (vai dar 404/ficheiro não encontrado até à Task 6 — esperado nesta fase).

Expected: card renderizado corretamente, grid responsivo (testar com `resize_window` preset mobile — o card deve ocupar a largura toda).

- [ ] **Step 4: Commit**

```bash
cd "C:/Users/user/Downloads/matas-imoveis"
git add index.html assets/style.css
git commit -m "Add campaign showcase section to Home"
```

---

## Task 4: Motor de quiz — lógica pura (`assets/quiz.js`)

**Files:**
- Create: `assets/quiz.js`
- Create: `test/quiz.test.html`

**Interfaces:**
- Produces (funções puras, expostas em `window.MatasQuiz`):
  - `MatasQuiz.createState(config) -> { config, currentIndex: 0, answers: [] }`
  - `MatasQuiz.answerQuestion(state, optionLabel) -> newState`
  - `MatasQuiz.isComplete(state) -> boolean`
  - `MatasQuiz.buildWhatsAppMessage(config, answers) -> string`
  - `MatasQuiz.buildWhatsAppLink(config, answers) -> string` (URL completo `https://wa.me/...`)
- Consumido pela Task 5 (`MatasQuiz.mount(...)`, adicionada nesse task ao mesmo objeto).

- [ ] **Step 1: Escrever o teste (harness HTML) antes da implementação**

```html
<!DOCTYPE html>
<html lang="pt-BR">
<head><meta charset="UTF-8"><title>quiz.js tests</title></head>
<body>
<pre id="output">A correr testes...</pre>
<script src="../assets/quiz.js"></script>
<script>
  const results = [];
  function assertEqual(actual, expected, label) {
    const pass = JSON.stringify(actual) === JSON.stringify(expected);
    results.push(`${pass ? 'PASS' : 'FAIL'} — ${label}` + (pass ? '' : ` (esperado ${JSON.stringify(expected)}, obtido ${JSON.stringify(actual)})`));
  }

  const config = {
    campaignLabel: 'Residencial Loyola',
    agentName: 'Cleide',
    whatsappNumber: '5562993682797',
    questions: [
      { id: 'orcamento', heading: 'Qual valor você pretende investir no seu lote?', options: ['Até R$ 100 mil', 'R$ 100 mil – R$ 150 mil'] },
      { id: 'pagamento', heading: 'Como pretende pagar?', options: ['À vista', 'Financiado'] }
    ]
  };

  let state = MatasQuiz.createState(config);
  assertEqual(state.currentIndex, 0, 'createState começa no índice 0');
  assertEqual(state.answers, [], 'createState começa sem respostas');
  assertEqual(MatasQuiz.isComplete(state), false, 'createState não está completo');

  state = MatasQuiz.answerQuestion(state, 'R$ 100 mil – R$ 150 mil');
  assertEqual(state.currentIndex, 1, 'answerQuestion avança o índice');
  assertEqual(state.answers, ['R$ 100 mil – R$ 150 mil'], 'answerQuestion guarda a resposta');
  assertEqual(MatasQuiz.isComplete(state), false, 'ainda não está completo depois de 1 resposta');

  state = MatasQuiz.answerQuestion(state, 'Financiado');
  assertEqual(MatasQuiz.isComplete(state), true, 'está completo depois de todas as respostas');

  const message = MatasQuiz.buildWhatsAppMessage(config, state.answers);
  assertEqual(
    message,
    'Olá Cleide! Vim da campanha Residencial Loyola.\nQual valor você pretende investir no seu lote? R$ 100 mil – R$ 150 mil\nComo pretende pagar? Financiado',
    'buildWhatsAppMessage monta a mensagem com as respostas'
  );

  const link = MatasQuiz.buildWhatsAppLink(config, state.answers);
  assertEqual(
    link,
    'https://wa.me/5562993682797?text=' + encodeURIComponent(message),
    'buildWhatsAppLink monta o URL do wa.me corretamente'
  );

  document.getElementById('output').textContent = results.join('\n');
  const failed = results.filter(r => r.startsWith('FAIL'));
  console.log(failed.length === 0 ? 'ALL PASS' : `${failed.length} FAILED`);
</script>
</body>
</html>
```

- [ ] **Step 2: Rodar o teste para confirmar que falha (quiz.js ainda não existe)**

No Browser pane: `preview_start` com `url: "file:///C:/Users/user/Downloads/matas-imoveis/test/quiz.test.html"`, depois `read_console_messages`.

Expected: erro de consola tipo `MatasQuiz is not defined` (o `<script src="../assets/quiz.js">` falha a carregar/definir o objeto).

- [ ] **Step 3: Implementar `assets/quiz.js` (lógica pura)**

```js
(function (window) {
  'use strict';

  function createState(config) {
    return { config: config, currentIndex: 0, answers: [] };
  }

  function answerQuestion(state, optionLabel) {
    if (isComplete(state)) return state;
    return {
      config: state.config,
      currentIndex: state.currentIndex + 1,
      answers: state.answers.concat([optionLabel])
    };
  }

  function isComplete(state) {
    return state.currentIndex >= state.config.questions.length;
  }

  function buildWhatsAppMessage(config, answers) {
    const lines = config.questions.map(function (q, i) {
      return q.heading + ' ' + (answers[i] || '');
    });
    return 'Olá ' + config.agentName + '! Vim da campanha ' + config.campaignLabel + '.\n' + lines.join('\n');
  }

  function buildWhatsAppLink(config, answers) {
    const text = buildWhatsAppMessage(config, answers);
    return 'https://wa.me/' + config.whatsappNumber + '?text=' + encodeURIComponent(text);
  }

  window.MatasQuiz = {
    createState: createState,
    answerQuestion: answerQuestion,
    isComplete: isComplete,
    buildWhatsAppMessage: buildWhatsAppMessage,
    buildWhatsAppLink: buildWhatsAppLink
  };
})(window);
```

- [ ] **Step 4: Rodar o teste de novo e confirmar que passa**

Recarregar `test/quiz.test.html` no Browser pane (`navigate` com `force: true` ou reload), depois `get_page_text` no `<pre id="output">` e `read_console_messages`.

Expected: texto mostra só linhas `PASS —`, consola mostra `ALL PASS`.

- [ ] **Step 5: Commit**

```bash
cd "C:/Users/user/Downloads/matas-imoveis"
git add assets/quiz.js test/quiz.test.html
git commit -m "Add quiz.js pure state/message logic with in-browser tests"
```

---

## Task 5: Motor de quiz — renderização DOM (`MatasQuiz.mount`)

**Files:**
- Modify: `assets/quiz.js` (adicionar `mount`)

**Interfaces:**
- Consumes: `createState`, `answerQuestion`, `isComplete`, `buildWhatsAppLink` (Task 4)
- Produces: `MatasQuiz.mount(rootEl, config, callbacks)` onde `callbacks = { onAnswer(questionId, optionLabel), onComplete(answers) }` (ambos opcionais) — consumido pela Task 6 e pela Task 7 (analytics).

- [ ] **Step 1: Adicionar a função `mount` ao fim de `assets/quiz.js`, antes do `window.MatasQuiz = {...}`**

```js
  function render(rootEl, state, callbacks) {
    rootEl.innerHTML = '';

    if (!isComplete(state)) {
      const q = state.config.questions[state.currentIndex];
      const wrapper = document.createElement('div');
      wrapper.className = 'quiz-step';

      const progress = document.createElement('div');
      progress.className = 'quiz-progress';
      progress.textContent = 'Pergunta ' + (state.currentIndex + 1) + ' de ' + state.config.questions.length;
      wrapper.appendChild(progress);

      if (q.tip) {
        const tip = document.createElement('p');
        tip.className = 'quiz-tip';
        tip.textContent = q.tip;
        wrapper.appendChild(tip);
      }

      const heading = document.createElement('h3');
      heading.textContent = q.heading;
      wrapper.appendChild(heading);

      const optionsWrap = document.createElement('div');
      optionsWrap.className = 'quiz-options';
      q.options.forEach(function (option) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn btn-outline quiz-option';
        btn.textContent = option;
        btn.addEventListener('click', function () {
          state = answerQuestion(state, option);
          if (callbacks && callbacks.onAnswer) callbacks.onAnswer(q.id, option);
          render(rootEl, state, callbacks);
        });
        optionsWrap.appendChild(btn);
      });
      wrapper.appendChild(optionsWrap);
      rootEl.appendChild(wrapper);
    } else {
      const wrapper = document.createElement('div');
      wrapper.className = 'quiz-final';

      const heading = document.createElement('h3');
      heading.textContent = state.config.finalHeading;
      wrapper.appendChild(heading);

      const cta = document.createElement('a');
      cta.className = 'btn btn-primary quiz-cta';
      cta.href = buildWhatsAppLink(state.config, state.answers);
      cta.target = '_blank';
      cta.rel = 'noopener';
      cta.textContent = state.config.ctaLabel;
      cta.addEventListener('click', function () {
        if (callbacks && callbacks.onComplete) callbacks.onComplete(state.answers);
      });
      wrapper.appendChild(cta);

      const restart = document.createElement('a');
      restart.href = '#';
      restart.className = 'quiz-restart';
      restart.textContent = 'Recomeçar';
      restart.addEventListener('click', function (e) {
        e.preventDefault();
        state = createState(state.config);
        render(rootEl, state, callbacks);
      });
      wrapper.appendChild(restart);

      rootEl.appendChild(wrapper);
    }
  }

  function mount(rootEl, config, callbacks) {
    const state = createState(config);
    render(rootEl, state, callbacks);
  }
```

- [ ] **Step 2: Adicionar `mount: mount` ao objeto `window.MatasQuiz` no fim do ficheiro**

```js
  window.MatasQuiz = {
    createState: createState,
    answerQuestion: answerQuestion,
    isComplete: isComplete,
    buildWhatsAppMessage: buildWhatsAppMessage,
    buildWhatsAppLink: buildWhatsAppLink,
    mount: mount
  };
```

- [ ] **Step 3: Adicionar estilos do quiz a `assets/style.css`**

```css
.quiz-progress {
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--color-green);
  font-weight: 600;
  margin-bottom: 12px;
}

.quiz-tip {
  background: var(--color-cream);
  border-left: 3px solid var(--color-green);
  padding: 10px 14px;
  border-radius: 8px;
  font-size: 0.9rem;
  color: #444;
  margin-bottom: 16px;
}

.quiz-step h3, .quiz-final h3 {
  font-size: 1.4rem;
  margin-bottom: 20px;
}

.quiz-options {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.quiz-option { text-align: left; }

.quiz-final { text-align: center; }

.quiz-cta { margin: 12px auto; }

.quiz-restart {
  display: inline-block;
  margin-top: 8px;
  color: #666;
  font-size: 0.85rem;
}
```

- [ ] **Step 4: Adicionar um teste manual de `mount` a `test/quiz.test.html`, antes do `document.getElementById('output')...`**

```html
<div id="quiz-root" style="max-width:400px"></div>
<script>
  MatasQuiz.mount(document.getElementById('quiz-root'), config, {
    onAnswer: function (id, option) { console.log('onAnswer', id, option); },
    onComplete: function (answers) { console.log('onComplete', answers); }
  });
</script>
```

- [ ] **Step 5: Verificar no browser**

Recarregar `test/quiz.test.html`, usar `read_page` para confirmar que aparece "Pergunta 1 de 2" com os botões de opção, clicar na primeira opção (`computer` `left_click`), confirmar via `read_console_messages` que `onAnswer` foi chamado, continuar até ao ecrã final e confirmar que o botão final tem `href` a começar por `https://wa.me/5562993682797?text=`.

Expected: fluxo completo funciona sem erros de consola; clicar em "Recomeçar" volta à pergunta 1.

- [ ] **Step 6: Commit**

```bash
cd "C:/Users/user/Downloads/matas-imoveis"
git add assets/quiz.js assets/style.css test/quiz.test.html
git commit -m "Add quiz.js DOM rendering (mount) with progress, options and final CTA"
```

---

## Task 6: Página de campanha — Residencial Loyola

**Files:**
- Create: `residencial-loyola.html`
- Modify: `assets/style.css` (secções `.hero`, `.why-here`)

**Interfaces:**
- Consumes: `assets/style.css` (Tasks 2, 3, 5), `MatasQuiz.mount` (Task 5)
- Produces: página completa em `residencial-loyola.html`, link de destino real do card criado na Task 3.

- [ ] **Step 1: Adicionar estilos de hero e "por que aqui" a `assets/style.css`**

```css
.hero {
  padding: 56px 0;
  text-align: center;
}

.hero .eyebrow {
  color: var(--color-green);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  font-size: 0.85rem;
}

.hero h1 {
  font-size: clamp(1.8rem, 4vw, 2.6rem);
  margin: 12px 0 16px;
}

.hero p.subtitle {
  max-width: 640px;
  margin: 0 auto 24px;
  color: #444;
}

.hero .hint {
  display: block;
  margin-top: 10px;
  font-size: 0.85rem;
  color: #777;
}

.why-here {
  padding: 48px 0;
}

.why-here h2 {
  text-align: center;
  font-size: 1.6rem;
  margin-bottom: 32px;
}

.why-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 24px;
}

.why-card .index {
  color: var(--color-green);
  font-weight: 700;
  font-size: 0.85rem;
  margin-bottom: 8px;
}

.why-card h3 { font-size: 1.15rem; margin-bottom: 8px; }
.why-card p { color: #555; }

.quiz-section {
  padding: 48px 0 64px;
}

.quiz-section .card {
  max-width: 480px;
  margin: 0 auto;
}
```

- [ ] **Step 2: Criar `residencial-loyola.html`**

```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Residencial Loyola — Matas Imóveis</title>
  <meta name="description" content="Lotes com infraestrutura completa no Residencial Loyola, Goianira-GO. Água encanada, drenagem, terraplenagem e asfalto já entregues.">
  <link rel="icon" href="favicon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;800&family=Montserrat:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="assets/style.css">
</head>
<body>
  <header class="site-header">
    <div class="container">
      <img src="assets/img/logo.png" alt="Matas Imóveis">
      <span class="tagline">Aqui você faz bons negócios!</span>
    </div>
  </header>

  <main>
    <section class="hero container">
      <span class="eyebrow">Residencial Loyola · Goianira-GO</span>
      <h1>Seu lote com Infraestrutura completa no Residencial Loyola</h1>
      <p class="subtitle">Água encanada, drenagem, terraplenagem e asfalto já entregues em Goianira-GO. Responda 3 perguntas rápidas e fale direto com a Cleide, da Matas Imóveis, no WhatsApp</p>
      <a class="btn btn-primary" href="#quiz">Quero saber se cabe no meu bolso</a>
      <span class="hint">Leva menos de 40 segundos</span>
    </section>

    <section class="why-here container">
      <span class="eyebrow" style="display:block;text-align:center;margin-bottom:8px;">Por que aqui</span>
      <h2>Três coisas que quem compra pergunta primeiro</h2>
      <div class="why-grid">
        <article class="card why-card">
          <div class="index">01 · Infraestrutura</div>
          <h3>Pronto pra construir</h3>
          <p>Água encanada, drenagem, terraplenagem, asfalto e meio-fio já entregues. Rede de energia elétrica com conclusão prevista para 2027.</p>
        </article>
        <article class="card why-card">
          <div class="index">02 · Valores acessíveis</div>
          <h3>Entrada facilitada, sem pegadinha</h3>
          <p>Entrada parcelada em até 6x (ato + 5x) e saldo financiado direto com a construtora em até 232 parcelas, com reajuste anual só pelo IPCA.</p>
        </article>
        <article class="card why-card">
          <div class="index">03 · Localização</div>
          <h3>Goianira, bem localizado</h3>
          <p>A poucos minutos da região metropolitana de Goiânia, com fácil acesso pela rodovia.</p>
        </article>
      </div>
    </section>

    <section class="quiz-section container" id="quiz">
      <div class="card" id="quiz-root"></div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container">
      <span>© <span id="footer-year"></span> Matas Imóveis · Residencial Loyola · Goianira, Goiás · CJ 46.728</span>
      <a href="https://wa.me/5562993682797" target="_blank" rel="noopener">Falar no WhatsApp</a>
    </div>
  </footer>

  <script>document.getElementById('footer-year').textContent = new Date().getFullYear();</script>
  <script src="assets/quiz.js"></script>
  <script>
    MatasQuiz.mount(document.getElementById('quiz-root'), {
      campaignLabel: 'Residencial Loyola',
      agentName: 'Cleide',
      whatsappNumber: '5562993682797',
      finalHeading: 'Já sabemos o que você precisa. Vamos conversar?',
      ctaLabel: 'Falar com a Cleide agora',
      questions: [
        {
          id: 'orcamento',
          tip: '🚧 Água encanada, drenagem, terraplenagem e asfalto já entregues no Residencial Loyola.',
          heading: 'Qual valor você pretende investir no seu lote?',
          options: ['Até R$ 100 mil', 'R$ 100 mil – R$ 150 mil', 'R$ 150 mil – R$ 200 mil', 'Acima de R$ 200 mil']
        },
        {
          id: 'pagamento',
          tip: '💰 Entrada em até 6x (ato + 5x) e saldo em até 232 parcelas, com reajuste anual só pelo IPCA.',
          heading: 'Como pretende pagar?',
          options: ['À vista', 'Financiado', 'Ainda não sei']
        },
        {
          id: 'necessidade',
          tip: '📍 Localizado em Goianira-GO, a poucos minutos da região metropolitana de Goiânia.',
          heading: 'O que você precisa?',
          options: ['Mais informações', 'Valores acessíveis', 'Quero marcar uma visita']
        }
      ]
    });
  </script>
</body>
</html>
```

- [ ] **Step 3: Verificar no browser**

Abrir `file:///C:/Users/user/Downloads/matas-imoveis/residencial-loyola.html` no Browser pane. `read_page` para confirmar hero + 3 cards "por que aqui" + quiz montado. Clicar "Quero saber se cabe no meu bolso" (deve fazer scroll até `#quiz`). Completar o quiz clicando nas 3 primeiras opções de cada pergunta e confirmar o CTA final "Falar com a Cleide agora" com `href` correto.

Expected: sem erros de consola; conteúdo de texto idêntico ao especificado na spec (secção 5); link final contém `wa.me/5562993682797`.

- [ ] **Step 4: Confirmar que o link da Home aponta corretamente**

No Browser pane, ir a `index.html`, clicar "Ver detalhes" no card do Residencial Loyola, confirmar que carrega `residencial-loyola.html` sem erro 404.

- [ ] **Step 5: Commit**

```bash
cd "C:/Users/user/Downloads/matas-imoveis"
git add residencial-loyola.html assets/style.css
git commit -m "Add Residencial Loyola campaign landing page"
```

---

## Task 7: Analytics — GA4 + Meta Pixel (`assets/analytics.js`)

**Files:**
- Create: `assets/analytics.js`
- Modify: `index.html` (incluir script no `<head>`)
- Modify: `residencial-loyola.html` (incluir script no `<head>` e ligar aos callbacks do quiz)

**Interfaces:**
- Produces: `window.MatasAnalytics.trackQuizStep(campaign, questionId, answer)` e `window.MatasAnalytics.trackWhatsAppClick(campaign)`, consumidos pelos callbacks `onAnswer`/`onComplete` do `MatasQuiz.mount` (Task 5) na página de campanha.

- [ ] **Step 1: Criar `assets/analytics.js`**

```js
(function (window) {
  'use strict';

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', 'G-100LZFZ232');

  window.fbq = window.fbq || function () {
    (window.fbq.q = window.fbq.q || []).push(arguments);
  };
  window.fbq('init', '1291262682907879');
  window.fbq('track', 'PageView');

  function trackQuizStep(campaign, questionId, answer) {
    if (window.gtag) {
      window.gtag('event', 'quiz_step_completed', {
        campaign: campaign,
        question_id: questionId,
        answer: answer
      });
    }
  }

  function trackWhatsAppClick(campaign) {
    if (window.gtag) {
      window.gtag('event', 'whatsapp_click', { campaign: campaign });
    }
    if (window.fbq) {
      window.fbq('track', 'Lead', { campaign: campaign });
    }
  }

  window.MatasAnalytics = {
    trackQuizStep: trackQuizStep,
    trackWhatsAppClick: trackWhatsAppClick
  };
})(window);
```

- [ ] **Step 2: Incluir os scripts do GA4/Pixel e `analytics.js` no `<head>` de `index.html` e `residencial-loyola.html`, logo após o `<link rel="stylesheet" href="assets/style.css">`**

```html
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-100LZFZ232"></script>
  <script src="assets/analytics.js"></script>
```

- [ ] **Step 3: Ligar os eventos do quiz em `residencial-loyola.html`, dentro do `MatasQuiz.mount(...)`, substituindo o objeto de config para incluir os callbacks**

```html
    MatasQuiz.mount(document.getElementById('quiz-root'), { /* ...config existente... */ }, {
      onAnswer: function (questionId, answer) {
        MatasAnalytics.trackQuizStep('residencial-loyola', questionId, answer);
      },
      onComplete: function () {
        MatasAnalytics.trackWhatsAppClick('residencial-loyola');
      }
    });
```

- [ ] **Step 4: Verificar no browser que os eventos disparam**

No Browser pane, abrir `residencial-loyola.html`, abrir `read_network_requests` filtrado por `urlPattern: "google-analytics"` e `urlPattern: "facebook.com/tr"` para confirmar pedidos de `PageView`. Completar o quiz e clicar no CTA final; verificar novo pedido de rede para `facebook.com/tr` (evento `Lead`) e, via `read_console_messages`, que não há erros relacionados com `gtag`/`fbq`.

Expected: pedidos de rede para `googletagmanager.com`/`google-analytics.com` e `facebook.com/tr` presentes; nenhum erro de consola.

- [ ] **Step 5: Commit**

```bash
cd "C:/Users/user/Downloads/matas-imoveis"
git add assets/analytics.js index.html residencial-loyola.html
git commit -m "Add GA4 + Meta Pixel tracking with quiz funnel events"
```

---

## Task 8: SEO básico (robots.txt, sitemap.xml)

**Files:**
- Create: `robots.txt`
- Create: `sitemap.xml`

**Interfaces:**
- Nenhuma (ficheiros estáticos consumidos por crawlers, sem dependência de código).

- [ ] **Step 1: Criar `robots.txt`**

```
User-agent: *
Allow: /

Sitemap: https://matasimoveis.com.br/sitemap.xml
```

- [ ] **Step 2: Criar `sitemap.xml`**

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://matasimoveis.com.br/</loc>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://matasimoveis.com.br/residencial-loyola.html</loc>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
</urlset>
```

- [ ] **Step 3: Verificar sintaxe XML**

Run: `cat sitemap.xml | head -1` para confirmar que abre com a declaração `<?xml version="1.0"...`. Confirmar visualmente (Read) que as duas tags `<url>` estão bem fechadas.

- [ ] **Step 4: Commit**

```bash
cd "C:/Users/user/Downloads/matas-imoveis"
git add robots.txt sitemap.xml
git commit -m "Add robots.txt and sitemap.xml"
```

---

## Task 9: QA final — critérios de aceitação da spec

**Files:** nenhum ficheiro novo; esta task só corrige o que falhar nas verificações abaixo.

**Interfaces:** nenhuma nova; usa tudo o que já existe.

- [ ] **Step 1: Checklist de conteúdo e funcionalidade**

No Browser pane, percorrer `index.html` e `residencial-loyola.html` com `read_page` e confirmar, um a um, os itens da secção 11 da spec:
- Home mostra logótipo, tagline e card do Loyola.
- Landing page reproduz o texto integral (comparar com a secção 5 da spec, frase a frase).
- Quiz completa as 3 perguntas em sequência sem erros de consola (`read_console_messages`).
- Link final do WhatsApp abre com `5562993682797` e mensagem com as 3 respostas dadas.

- [ ] **Step 2: Checklist responsivo**

`resize_window` para `preset: "mobile"` (375px) e `preset: "desktop"` (1280px) em ambas as páginas; `computer` `screenshot` em cada combinação para confirmar visualmente que não há overflow horizontal nem elementos cortados.

- [ ] **Step 3: Checklist de marca**

Usar `javascript_tool` para confirmar computed styles: `getComputedStyle(document.querySelector('.btn-primary')).backgroundImage` deve conter `90684c` e `ac8767` (gradiente bronze); `getComputedStyle(document.querySelector('.site-header')).backgroundColor` deve ser `rgb(0, 0, 0)` (logótipo nunca sobre verde sólido).

- [ ] **Step 4: Corrigir quaisquer falhas encontradas nos passos 1-3**

Se algum critério falhar, editar o ficheiro correspondente (`index.html`, `residencial-loyola.html`, `assets/style.css` ou `assets/quiz.js`) e repetir a verificação até passar.

- [ ] **Step 5: Commit final (só se houve correções no Step 4)**

```bash
cd "C:/Users/user/Downloads/matas-imoveis"
git add -A
git commit -m "Fix QA issues found in final acceptance check"
```

---

## Task 10: Criar repositório GitHub e publicar

**Files:** nenhum ficheiro de código; ação de infraestrutura.

**Interfaces:** nenhuma.

- [ ] **Step 1: Criar o repositório privado via API do GitHub, usando a credencial já disponível na máquina (conta `pcvgagency`)**

```bash
TOKEN=$(printf 'protocol=https\nhost=github.com\n' | git credential fill | grep '^password=' | cut -d= -f2-)
curl -s -X POST -H "Authorization: token $TOKEN" -H "Accept: application/vnd.github+json" \
  https://api.github.com/user/repos \
  -d '{"name":"matas-imoveis","private":true,"description":"Site institucional + landing pages de campanha da Matas Imóveis"}'
```

Expected: resposta JSON com `"full_name": "pcvgagency/matas-imoveis"` e `"private": true`.

- [ ] **Step 2: Adicionar o remote e fazer push**

```bash
cd "C:/Users/user/Downloads/matas-imoveis"
git branch -M main
git remote add origin https://github.com/pcvgagency/matas-imoveis.git
git push -u origin main
```

- [ ] **Step 3: Confirmar o push**

```bash
git ls-remote https://github.com/pcvgagency/matas-imoveis.git
```

Expected: mostra `refs/heads/main` com o hash do último commit local.

- [ ] **Step 4: Reportar ao utilizador**

Informar o URL final `https://github.com/pcvgagency/matas-imoveis`, e recordar que o corte de DNS/domínio `matasimoveis.com.br` para produção fica pendente de confirmação explícita (item em aberto na spec, secção 12) antes de qualquer deploy que substitua o site ao vivo.

---

## Self-Review Notes

- **Cobertura da spec:** Home (§4) → Tasks 2-3; Campanha Loyola (§5) → Task 6; Quiz engine (§6) → Tasks 4-5; Analytics (§7) → Task 7; Responsividade (§8) → Tasks 2-3-6 (CSS) + Task 9 (verificação); Deploy/repo (§9) → Task 10; Playbook de nova campanha (§10) → coberto pela separação `quiz.js`/`style.css`/`analytics.js` reutilizáveis sem alteração (nenhuma task extra necessária, é uma consequência da arquitetura); QA (§11) → Task 9.
- **Consistência de tipos/nomes:** `MatasQuiz.mount(rootEl, config, callbacks)` usado de forma consistente nas Tasks 5, 6 e 7; `MatasAnalytics.trackQuizStep`/`trackWhatsAppClick` definidos na Task 7 e consumidos nos callbacks da Task 6/7 com os mesmos nomes.
- **Sem placeholders:** todo o código e copy está escrito por extenso nas tasks; os únicos "itens em aberto" (domínio/DNS) são decisões de negócio fora do código, já sinalizadas na spec §12 e repetidas no Step 4 da Task 10.
