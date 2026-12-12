# Método A Chave — Landing page (low ticket · R$ 47)

Página de vendas estática (HTML + CSS + JS puro), mobile-first, inspirada nas referências *Método Juridicamente Blindado* e *Página de captura Armando D'ávila*: seções escuras com brilho dourado, faixas de destaque, cards conectados por linhas e nós, capas de módulos, mockups do aplicativo e dos materiais.

Não precisa de build: publique a pasta em qualquer hospedagem estática (Vercel, Netlify, GitHub Pages, Hostinger etc.). Todas as ilustrações são CSS/SVG, então a página não depende de imagens externas e carrega rápido no celular.

```
index.html              → página completa
assets/css/styles.css   → estilos (paleta, tipografia, componentes)
assets/js/main.js       → checkout, VSL, CTA fixo no celular e animações mínimas
assets/fonts/           → Plus Jakarta Sans + Instrument Serif (locais) + licença OFL
assets/img/favicon.svg  → ícone da aba
```

## Direção visual

| Elemento | Definição |
|---|---|
| Verde profundo | `#172C27` (fundo principal) |
| Dourado suave | `#DFCBA0` (destaques, botões e brilhos) |
| Marfim | `#F5F1E8` (seções claras) |
| Grafite | `#252925` (textos sobre fundo claro) |
| Títulos | Plus Jakarta Sans 800, com palavras em dourado |
| Marca e letras C·H·A·V·E | Instrument Serif |

## Estrutura (ordem de conversão)

1. **Faixa superior** + **Bloco 01** — promessa, VSL, botão, preço e selos.
2. **Bloco 02** — identificação emocional (cards conectados).
3. **Bloco 03** — as sete experiências + card de CTA.
4. **Bloco 04** — “Existe um caminho…”: 4 passos conectados + os cinco pilares C.H.A.V.E.
5. **Na prática** — exemplo de estudo de Lucas 15 com os cinco pilares.
6. **Bloco 04** — quebra da crença limitante + CTA.
7. **O que você recebe** — capas dos módulos, 3 telas do aplicativo e 3 bônus.
8. **Para quem é** — 4 perfis + CTA.
9. **Professor** — foto, apresentação e destaques.
10. **Oferta** — chaves douradas, lista do que está incluído, caixa de preço e garantia de 7 dias.
11. **Perguntas frequentes** e **fechamento**.

Depoimentos: o bloco já existe no `index.html`, oculto (`hidden`). Preencha somente com experiências reais e remova o atributo `hidden`.

## Antes de publicar

### 1. Checkout e vídeo — `assets/js/main.js`

```js
var CONFIG = {
  checkoutUrl: 'https://pay.suaplataforma.com/SEU-PRODUTO',
  vslEmbedUrl: 'https://www.youtube-nocookie.com/embed/ID_DO_VIDEO?autoplay=1&rel=0&cc_load_policy=1&cc_lang_pref=pt',
  keepUrlParams: true
};
```

Todos os botões de compra (`data-checkout`) levam ao mesmo checkout e repassam as UTMs. O vídeo só carrega quando o visitante clica.

### 2. Conteúdo hipotético para revisar

Os itens abaixo foram preenchidos com texto **fictício/hipotético** para compor o visual. Procure `HIPOTÉTICO` e `INSERIR` no `index.html` e substitua pelas informações reais:

- [ ] Quantidade de módulos e aulas (capas do treinamento e lista da oferta)
- [ ] Bônus 1, 2 e 3 (Guia rápido, Mapa dos 66 livros, Plano de leitura de 30 dias)
- [ ] Telas do aplicativo (mockups ilustrativos → trocar por capturas reais)
- [ ] “Acesso imediato” e “Acesso enviado por e-mail”
- [ ] Parcelamento “12x de R$ 4,86” e formas de pagamento (Pix, cartão, boleto) — use exatamente o que o checkout oferece
- [ ] “12 meses de acesso” (oferta e FAQ)
- [ ] Respostas do FAQ sobre acesso, cobrança adicional, recebimento e celular
- [ ] Seção “Para quem é”
- [ ] Professor: foto, nome, apresentação e destaques
- [ ] Rodapé: razão social, CNPJ, e-mail, links de privacidade e termos
- [ ] Imagem de compartilhamento `og:image` (1200 × 630 px)

### 3. Diretrizes respeitadas

Sem menu, sem pop-ups e sem contador de escassez. As animações são mínimas: entrada suave, faixa lenta e brilho no botão, todas desativadas para quem prefere movimento reduzido. O preço aparece perto de cada botão antes do checkout, e há um CTA fixo discreto no celular.

## Visualizar localmente

```bash
python3 -m http.server 8000
```

Depois, abra `http://localhost:8000` no navegador.
