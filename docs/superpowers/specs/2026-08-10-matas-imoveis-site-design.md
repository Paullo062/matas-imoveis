# Matas Imóveis — Site institucional + landing pages de campanha

**Data:** 2026-08-10
**Status:** Aprovado para implementação

## 1. Objetivo

Construir o site da Matas Imóveis (agência imobiliária, Goiânia/GO) com dois tipos de página:

1. **Home institucional** — cartão de visita da marca, com vitrine das campanhas ativas.
2. **Landing pages de campanha** — uma por empreendimento/oferta, cada uma rodando tráfego pago isolado, com um quiz de qualificação de leads que termina num CTA de WhatsApp com mensagem pré-preenchida e personalizada com as respostas do lead.

Tudo hospedado sob um único domínio/deploy (sem multiplicar sites/domínios por campanha), em HTML/CSS/JS puro, sem build step, seguindo o mesmo padrão do site institucional da PCVG (páginas `.html` autónomas + CSS/JS partilhados), pronto para deploy no Cloudflare Pages.

A primeira campanha é a landing page já existente em produção (`matasimoveis.com.br`), do empreendimento **Residencial Loyola**, reconstruída do zero com o conteúdo atual mantido, mas com visual e código novos.

## 2. Identidade visual

Fonte: `IDENTIDADE.pdf` fornecido pelo cliente (`C:\Users\user\Downloads\logo matas\`).

**Paleta:**
| Uso | Cor |
|---|---|
| Verde primário (marca) | `#6A8842` |
| Preto (fundo/texto forte) | `#000000` |
| Gradiente bronze/dourado (destaque, CTA) | `#90684C` → `#AC8767` |

Tons derivados (neutros, hover states, backgrounds claros) serão calculados a partir destas 3 cores-base — sem introduzir cores fora da identidade (nada de azul/roxo genérico de SaaS).

**Tipografia** (definida no PDF: BaskerOldSerial, Montserrat, Cinzel ExtraBold):
- **Cinzel** (Google Fonts, ExtraBold/Bold) — títulos e headline principal. É a família serifada monumental usada no "MATAS" do logótipo.
- **Montserrat** — corpo de texto, botões, UI, formulário do quiz.
- BaskerOldSerial não é uma web font disponível publicamente (é usada só no "IMÓVEIS" do logótipo em si); não será replicada tipograficamente no corpo do site — Cinzel + Montserrat cobrem a identidade sem depender de uma fonte proprietária não licenciada para web.

**Aplicação do logótipo:** conforme o guia, o logótipo deve ser usado sobre fundo **preto ou branco** — nunca sobre fundo verde sólido. O header do site usará fundo claro/branco ou preto (a decidir no polimento visual), nunca verde puro atrás do logo.

**Tagline oficial:** *"Aqui você faz bons negócios!"* — usada no header/hero da Home, por baixo do logótipo.

**Registo:** `CJ 46.728` (corretora de imóveis) — visível no rodapé de todas as páginas, como já acontece hoje.

## 3. Arquitetura de ficheiros

```
matas-imoveis/
├── index.html                  # Home institucional
├── residencial-loyola.html     # Landing page de campanha (1ª campanha)
├── assets/
│   ├── style.css                # Estilos partilhados (design system da marca)
│   ├── quiz.js                  # Motor de quiz reutilizável, config-driven
│   ├── analytics.js             # Wrapper GA4 + Meta Pixel + eventos
│   └── img/
│       ├── logo.png             # Logótipo (fundo transparente)
│       └── logo-mark.png        # Símbolo "M" isolado (favicon/social)
├── favicon.ico / favicon.svg
├── robots.txt
├── sitemap.xml
└── docs/superpowers/specs/      # Este documento
```

Cada nova campanha futura = copiar `residencial-loyola.html`, trocar o texto e o objeto de configuração do quiz (ver secção 6). Nenhuma outra alteração de infraestrutura é necessária.

## 4. Home (`index.html`)

- **Header:** logótipo + tagline "Aqui você faz bons negócios!".
- **Hero curto:** frase de marca (não institucional/"sobre nós" — conforme decidido, sem texto genérico nem números inventados).
- **Vitrine de campanhas:** grid de cards. Hoje, 1 card único — "Residencial Loyola, Goianira-GO" — com imagem/ícone, resumo de 1 linha e botão "Ver detalhes" → `/residencial-loyola`. O grid é feito para crescer (novos cards = nova campanha).
- **Footer:** WhatsApp de contacto geral, `CJ 46.728`, copyright.
- Sem formulário geral nem secção de prova social nesta fase (conforme decisão).

## 5. Landing page de campanha — Residencial Loyola (`residencial-loyola.html`)

Conteúdo mantido integralmente do site atual, reescrito visualmente:

**Hero**
- Etiqueta: "Residencial Loyola · Goianira-GO"
- Título: "Seu lote com Infraestrutura completa no Residencial Loyola"
- Subtítulo: "Água encanada, drenagem, terraplenagem e asfalto já entregues em Goianira-GO. Responda 3 perguntas rápidas e fale direto com a Cleide, da Matas Imóveis, no WhatsApp"
- CTA: "Quero saber se cabe no meu bolso" + nota "Leva menos de 40 segundos"

**Secção "Por que aqui"**
Título: "Três coisas que quem compra pergunta primeiro"
1. *01 · Infraestrutura* — "Pronto pra construir": água encanada, drenagem, terraplenagem, asfalto e meio-fio já entregues; rede elétrica com conclusão prevista.
2. *02 · Valores acessíveis* — "Entrada facilitada, sem pegadinha": entrada parcelada em até 6x (ato + 5x), saldo financiado direto com a construtora em até 232 parcelas, reajuste anual só pelo IPCA.
3. *03 · Localização* — "Goianira, bem localizado": poucos minutos da região metropolitana de Goiânia, fácil acesso pela rodovia.

**Quiz de qualificação (3 perguntas)** — ver motor na secção 6:
1. "Qual valor você pretende investir no seu lote?" → Até R$100 mil / R$100-150 mil / R$150-200 mil / Acima de R$200 mil
2. "Como pretende pagar?" → À vista / Financiado / Ainda não sei
3. "O que você precisa?" → Mais informações / Valores acessíveis / Quero marcar uma visita

Cada pergunta mostra uma "dica" contextual (emoji + frase), tal como no site atual.

**Ecrã final:** "Já sabemos o que você precisa. Vamos conversar?" → botão "Falar com a Cleide agora" (abre WhatsApp com mensagem pré-preenchida e personalizada — ver secção 6) + link "Recomeçar".

**Footer:** "© Matas Imóveis · Residencial Loyola · Goianira, Goiás · CJ 46.728"

## 6. Motor de quiz (`assets/quiz.js`)

Módulo JS vanilla, sem dependências, reutilizável entre campanhas via um objeto de configuração declarado em cada página:

```js
window.MATAS_QUIZ_CONFIG = {
  campaign: "residencial-loyola",
  whatsappNumber: "5562993682797",
  agentName: "Cleide",
  questions: [
    {
      id: "orcamento",
      tip: "🚧 Água encanada, drenagem, terraplenagem e asfalto já entregues no Residencial Loyola.",
      heading: "Qual valor você pretende investir no seu lote?",
      options: ["Até R$ 100 mil", "R$ 100 mil – R$ 150 mil", "R$ 150 mil – R$ 200 mil", "Acima de R$ 200 mil"]
    },
    // ... pergunta 2 e 3
  ],
  finalHeading: "Já sabemos o que você precisa. Vamos conversar?",
  ctaLabel: "Falar com a Cleide agora"
};
```

**Comportamento:**
- Progresso visual (X de 3), avança ao clicar numa opção, guarda a resposta.
- Ecrã final gera um link `https://wa.me/{whatsappNumber}?text=...` com uma mensagem **personalizada com as 3 respostas do lead** (ex.: *"Olá Cleide! Vim do Residencial Loyola. Orçamento: R$150-200 mil. Pagamento: Financiado. Preciso: marcar uma visita."*) — assim a Cleide já recebe o lead qualificado, cumprindo o objetivo do funil.
- "Recomeçar" reseta o estado e volta à pergunta 1.
- Cada resposta e o clique final disparam eventos de analytics (secção 7).
- Número de WhatsApp real já configurado: **+55 62 99368-2797**.

## 7. Analytics (`assets/analytics.js`)

Instalado em todas as páginas (Home + campanhas):

- **Google Analytics 4** — ID `G-100LZFZ232` (`gtag.js`), `page_view` automático.
- **Meta Pixel** — ID `1291262682907879`, `PageView` automático no load.
- **Eventos customizados** disparados pelo `quiz.js`:
  - `quiz_step_completed` (GA4) por cada pergunta respondida, com o `campaign` e a resposta como parâmetros.
  - `whatsapp_click` (GA4) + `Lead` (Meta Pixel `fbq('track', 'Lead')`) no clique final do CTA de WhatsApp — este é o evento de conversão a otimizar nos anúncios.

## 8. Responsividade & acessibilidade

- Mobile-first (a maioria do tráfego pago chega via mobile/Instagram/Facebook Ads).
- Botões do quiz com área de toque adequada (≥44px), contraste AA nas cores da paleta sobre fundo escuro/claro.
- `lang="pt-BR"` em todas as páginas (conteúdo brasileiro — IPCA, CJ, CRECI — mantém-se em português do Brasil; **não** se aplica o padrão PT-PT usado no site institucional da PCVG, que é específico desse outro projeto).

## 9. Deploy & repositório

- Novo repositório **privado** no GitHub: `pcvgagency/matas-imoveis`.
- Deploy sugerido: Cloudflare Pages (mesmo modelo do site da PCVG), ligado ao domínio `matasimoveis.com.br` — a troca de DNS/produção fica pendente de confirmação do utilizador antes de qualquer corte de tráfego ao vivo, já que a campanha do Loyola pode estar a receber anúncios ativos.

## 10. Playbook — adicionar uma nova campanha

1. Copiar `residencial-loyola.html` → `nome-da-nova-campanha.html`.
2. Editar o texto (hero, 3 blocos, perguntas do quiz) diretamente no HTML.
3. Editar o `window.MATAS_QUIZ_CONFIG` da página com as novas perguntas/opções e o número de WhatsApp do agente responsável.
4. Adicionar um novo card na vitrine da Home (`index.html`) a apontar para o novo URL.
5. Nenhuma alteração em `quiz.js`, `style.css` ou `analytics.js` é necessária.

## 11. QA / critérios de aceitação

- [ ] Home carrega, mostra logótipo/tagline corretos e o card do Residencial Loyola funcional.
- [ ] Landing page do Loyola reproduz todo o conteúdo do site atual (texto igual, sem cortes).
- [ ] Quiz completa as 3 perguntas em qualquer ordem de cliques válida, sem erros de consola.
- [ ] Link final do WhatsApp abre com o número correto e mensagem personalizada com as respostas dadas.
- [ ] GA4 e Meta Pixel disparam `page_view`/`PageView` e os eventos customizados (verificar em GA4 DebugView e Meta Events Manager Test Events).
- [ ] Layout responsivo testado em mobile (375px) e desktop (1280px).
- [ ] Nenhuma cor fora da paleta da marca; logótipo nunca sobre fundo verde sólido.

## 12. Assunções / itens em aberto

- Ficheiros de logótipo de alta resolução disponíveis em `C:\Users\user\Downloads\logo matas\` (`LOGO.png`, `LOGO (1).png`, `logo matas .png`, `LOGO.pdf`) — serão copiados para `assets/img/` na implementação.
- Domínio final e corte de DNS: a confirmar com o utilizador antes de qualquer publicação em produção (não faz parte deste ciclo de implementação).
- Fonte "BaskerOldSerial" não será usada no corpo do site (ver secção 2) — sinalizar se o cliente insistir em réplica exata do logótipo em texto.
