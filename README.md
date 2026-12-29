# Método A Chave

Página de vendas do Método A Chave de Interpretação Bíblica. É um site estático: abra `index.html` ou rode `python -m http.server 3000`. A branch principal é `codex/landing-vsl`.

## Onde fica cada coisa

- `index.html`: textos e ordem das dobras.
- `assets/css/styles.css`: aparência. Ao mudar, aumente o número em `styles.css?v=` no `index.html`.
- `assets/js/main.js`: contagem para 2027, botões de compra e WhatsApp.
- `privacidade.html`, `cookies.html`, `termos.html` e `reembolso.html`: políticas.
- `assets/js/privacidade.js`: aviso de cookies e códigos da Meta, do Google e do TikTok. Cole os códigos só ali; eles carregam com a página e param se a pessoa recusar.
- `assets/img` e `kit`: imagens, incluindo as peças em 3D.

## Ordem das dobras

1. Abertura
2. Cada passo faz você descobrir a chave
3. Um método que vai muito além
4. Ideal para você que deseja
5. Onde o Método A Chave entra
6. Os 4 passos
7. Os 4 passos em Filipenses 4:13
8. Daqui a um ano
9. Bônus
10. Oferta
11. Garantia
12. Depoimentos (escondida)
13. Perguntas frequentes
14. Atendimento
15. Fechamento

## Antes de vender

- [ ] Colar os links de pagamento em `data-checkout=""`, nos dois botões da oferta.
- [ ] Ligar o botão do WhatsApp em `assets/js/main.js`.
- [ ] Colocar depoimentos reais e autorizados e apagar `hidden` da dobra `#depoimentos`.
- [ ] Atualizar o rodapé, que ainda chama os relatos e as ofertas de ilustrativos.
- [ ] Confirmar as 12 aulas, os três bônus, os preços anteriores e a garantia.
- [ ] Confirmar quem é o professor nas imagens.
- [ ] Definir até quando vale a promoção. A faixa do topo conta até 1º de janeiro de 2027 e depois troca o texto sozinha.
- [ ] Trocar os campos amarelos das políticas: nome, CPF ou CNPJ, endereço, e-mail, plataforma de pagamento e hospedagem.
- [ ] Colocar nome, CPF ou CNPJ, endereço e contato no rodapé.
- [ ] Pedir a revisão das políticas a um advogado.
- [ ] Instalar os pixels em `assets/js/privacidade.js`.
