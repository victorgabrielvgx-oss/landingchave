# Método A Chave — Landing page (low ticket · R$ 47)

Página de vendas estática (HTML + CSS + JS puro), mobile-first. Não precisa de build: basta publicar a pasta em qualquer hospedagem estática (Vercel, Netlify, GitHub Pages, Hostinger etc.).

```
index.html              → página completa (copy, seções e marcações)
assets/css/styles.css   → estilos (paleta, tipografia, componentes)
assets/js/main.js       → configuração do checkout e da VSL + animações mínimas
assets/fonts/           → fontes locais (Instrument Serif, Instrument Sans, Pinyon Script) + licença OFL
assets/img/favicon.svg  → ícone da aba (chave)
```

## Direção visual

| Elemento | Definição |
|---|---|
| Verde profundo | `#172C27` (seções escuras, botões sobre fundo claro) |
| Dourado suave | `#DFCBA0` (destaques, botões sobre fundo escuro) |
| Marfim | `#F5F1E8` (seções claras) |
| Grafite | `#252925` (textos) |
| Títulos editoriais | Instrument Serif (com itálico nos destaques) |
| Textos | Instrument Sans |
| Assinatura da marca | Pinyon Script (apenas em “Método”) |

Elementos inspirados nas referências: faixa de destaques, papel com bordas rasgadas, card de preço em formato de ingresso, selo de garantia, pilares numerados com conectores e cards com ícones.

## Estrutura da página

1. **Bloco 01 — Primeira dobra:** headline visível antes da VSL, vídeo único, botão e preço.
2. **Bloco 02 — Identificação emocional:** “Você já desejou conhecer muito mais da Palavra de Deus?”
3. **Bloco 03 — Ampliação do desejo:** as sete experiências.
4. **Bloco 04 — Mecanismo:** “Existe um caminho…” + os cinco pilares C.H.A.V.E.
5. **Bloco 04 — Quebra da crença limitante:** “Compreender a Bíblia não precisa ser um privilégio…”
6. Aplicativo · Professor e depoimentos · Oferta · Garantia · Perguntas frequentes · Fechamento.

## Antes de publicar

### 1. Checkout e vídeo — `assets/js/main.js`

```js
var CONFIG = {
  checkoutUrl: 'https://pay.suaplataforma.com/SEU-PRODUTO',
  vslEmbedUrl: 'https://www.youtube-nocookie.com/embed/ID_DO_VIDEO?autoplay=1&rel=0&cc_load_policy=1&cc_lang_pref=pt',
  keepUrlParams: true
};
```

- Todos os botões com `data-checkout` passam a levar ao mesmo checkout (mesma ação comercial ao longo da página). Enquanto `checkoutUrl` estiver vazio, eles levam à seção de oferta.
- Os parâmetros da URL (UTMs etc.) são repassados ao checkout.
- O vídeo só carrega quando o visitante clica (reprodução iniciada pelo visitante e carregamento rápido). Ative as legendas na plataforma de vídeo.
- Opcional: capa da VSL em `assets/img/vsl-capa.webp` (veja o comentário no `index.html`).

### 2. Conteúdos marcados com “Inserir” / “Informar”

Os blocos tracejados com a etiqueta **INSERIR** ou **INFORMAR** indicam conteúdo que precisa ser fornecido. Procure por `INSERIR` e `INFORMAR` no `index.html`:

- [ ] Capturas autênticas da interface do aplicativo (substituir o bloco `.shot-ph` por `<img>`)
- [ ] Fotografia profissional do professor (substituir `.portrait__ph` por `<img>`)
- [ ] Apresentação do professor: nome, experiência, formação e informações verificáveis
- [ ] Depoimentos reais de alunos, com autorização (se não houver, remova o bloco `.testimonials`)
- [ ] Entregáveis adicionais confirmados (card de oferta)
- [ ] Período de acesso ao treinamento e ao aplicativo (card de oferta + FAQ)
- [ ] Cobranças adicionais, se houver (FAQ)
- [ ] Condição de pagamento, se quiser exibir parcelamento (comentário no card de oferta)
- [ ] Razão social, CNPJ e e-mail de contato (rodapé)
- [ ] Links de Política de privacidade e Termos de uso (rodapé)
- [ ] Imagem de compartilhamento `og:image` 1200 × 630 px (no `<head>`)

### 3. Diretrizes respeitadas

Sem menu, sem pop-ups, sem contadores de escassez, animações mínimas (entrada suave única e faixa de destaques lenta, ambas desativadas para quem prefere movimento reduzido) e preço informado próximo de cada botão, antes do checkout.

## Visualizar localmente

```bash
python3 -m http.server 8000
```

Depois, abra `http://localhost:8000` no navegador.
