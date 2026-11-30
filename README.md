# Thaiza Lacerda — Psicoterapia Infantojuvenil (site estático)

Reconstrução do site Wix `terapiaemcasal.wixsite.com/my-site-11` em **HTML5, CSS3 e JavaScript puro**, sem frameworks e sem nenhuma dependência do Wix.

O site original é uma **página única** com cinco seções (Início, Sobre mim, Metodologia, Avaliações, Contato) e um menu que rola até cada uma delas. A reconstrução mantém esse comportamento: as seções ficam em `index.html` e cada item do menu aponta para uma âncora (`#sobre`, `#metodologia`…). Não foram criadas páginas separadas em `pages/` porque isso mudaria a navegação do original.

---

## Estrutura de pastas

```
website/
├── index.html                 Página única com todas as seções
├── favicon.ico                Ícone da aba (gerado a partir do logo)
├── robots.txt                 Instruções para buscadores
├── sitemap.xml                Mapa do site
├── README.md                  Este arquivo
│
├── assets/
│   ├── fonts/
│   │   ├── montserrat-latin-variable.woff   Fonte do texto (subconjunto latino)
│   │   └── OFL-Montserrat.txt               Licença da fonte
│   └── images/
│       ├── logo/        logo.svg, favicon.svg, apple-touch-icon.png
│       ├── banners/     hero-ilustracao.svg (ilustração do topo), og-image.jpg (compartilhamento)
│       ├── profile/     fotos da Thaiza (.webp + original .png/.jpg)
│       ├── sections/    fotos das crianças (Metodologia e Contato)
│       ├── decor/       balões, nuvens e hexágonos (SVG)
│       └── icons/       ícones da Metodologia, check, estrela, seta, WhatsApp e redes sociais
│
├── css/
│   ├── variables.css    Cores, fontes e medidas (comece por aqui)
│   ├── reset.css        Normalização entre navegadores
│   ├── global.css       Base, container de 980px, títulos, acessibilidade
│   ├── components.css   Botões, WhatsApp flutuante, voltar ao topo, lista, estrelas, redes, carrossel
│   ├── header.css       Cabeçalho fixo, menu e menu móvel
│   ├── pages/home.css   Layout desktop de cada seção
│   ├── footer.css       Rodapé
│   ├── animations.css   Balões flutuando e pulso do WhatsApp
│   └── responsive.css   Notebooks pequenos, tablets e celulares (layout móvel próprio)
│
└── js/
    ├── main.js          Inicializa os módulos
    ├── navigation.js    Menu móvel, destaque do item conforme a rolagem
    ├── carousel.js      Carrossel de depoimentos (automático, setas, pontos, teclado, toque)
    ├── animations.js    Liga as animações só quando o elemento está na tela
    └── components.js    Botão "voltar ao topo"
```

Os arquivos CSS são carregados nessa ordem no `<head>`; os JS usam `defer`.

---

## Como executar localmente

Qualquer servidor estático serve. Exemplos, dentro da pasta `website/`:

```bash
python3 -m http.server 8000        # depois abra http://localhost:8000
# ou
npx serve .
```

Abrir o `index.html` direto (duplo clique) também funciona, mas alguns navegadores bloqueiam fontes em `file://`; prefira um servidor.

---

## Como modificar

### Textos
Todos os textos estão em `index.html`, separados por comentários (`<!-- INÍCIO -->`, `<!-- SOBRE MIM -->`…). Edite o texto entre as tags.
- **Depoimentos:** cada um é um `<figure class="carousel__slide">`. Para adicionar um, copie um bloco `<figure>` inteiro e acrescente um `<button class="carousel__dot">` correspondente em `.carousel__dots`.
- **Telefone/WhatsApp:** o link aparece em 5 lugares (todos com a classe `js-whatsapp`). Procure por `api.whatsapp.com` e troque o número em todos.
- **Título da aba e descrição para o Google:** `<title>` e `<meta name="description">` no topo do `index.html`.

### Imagens
Substitua o arquivo mantendo o **mesmo nome e proporção**. As fotos têm duas versões: `.webp` (usada pelos navegadores modernos) e `.png/.jpg` (reserva). Troque as duas, ou apague a linha `<source … type="image/webp">` da foto correspondente.

| Imagem | Tamanho exibido |
|---|---|
| `profile/thaiza-sobre-mim` | 445 × 571 (fundo transparente) |
| `profile/thaiza-avaliacoes` | 327 × 437 |
| `sections/metodologia-crianca` | 245 × 363 |
| `sections/contato-crianca` | 514 × 288 (fundo transparente) |

Para gerar WebP: `cwebp -q 85 foto.jpg -o foto.webp` ou qualquer conversor on-line.

### Cores e fontes
Tudo em `css/variables.css`:
- `--color-lilac`, `--color-pink`, `--color-blue`… mudam o site inteiro.
- `--bg-hero`, `--bg-sobre`… são os fundos de cada seção.
- `--font-display` (títulos) e `--font-body` (textos).

### Layout
- Desktop: `css/pages/home.css` (medidas iguais às do Wix, em um container de 980px).
- Tablet/celular: `css/responsive.css` (abaixo de 1000px o layout empilha em blocos que ocupam a largura da tela; entre 700 e 999px algumas partes ficam em duas colunas).

---

## Antes de publicar

1. **Domínio:** troque `SEU-DOMINIO.com.br` pelo domínio real em `index.html` (canonical, Open Graph, dados estruturados), `robots.txt` e `sitemap.xml`.
2. **Redes sociais:** os ícones de Facebook, Twitter e YouTube apontam para as páginas iniciais genéricas (assim como no Wix). Troque pelos seus perfis ou remova os `<li>` correspondentes em `index.html`.
3. (Opcional) **Hospedar a fonte Lilita One localmente** — veja abaixo.

## Como publicar

O site é 100% estático:
- **GitHub Pages:** envie o conteúdo de `website/` para um repositório → *Settings → Pages* → branch `main`, pasta `/ (root)`.
- **Cloudflare Pages / Netlify:** crie um projeto apontando para a pasta; não há comando de build (deixe em branco), diretório de saída `/`.
- **Apache/Nginx/hospedagem comum:** copie os arquivos para a pasta pública (`public_html`, `/var/www/html`…).

Recomendado no servidor: HTTPS, compressão gzip/brotli e cache longo para `assets/`.

---

## Dependências externas

| Recurso | Origem | Observação |
|---|---|---|
| Fonte **Lilita One** (títulos e menu) | Google Fonts (`fonts.gstatic.com`) | Licença OFL. Única dependência externa. Se não carregar, o navegador usa uma fonte arredondada parecida. |
| Links de WhatsApp, Instagram, e-mail | — | Apenas links. |

**Para hospedar a Lilita One localmente** (e eliminar a dependência): baixe o `.woff2` em <https://fonts.google.com/specimen/Lilita+One> (ou pela URL que está em `css/variables.css`), salve como `assets/fonts/lilita-one.woff2` e troque a linha `url("https://fonts.gstatic.com/…")` por `url("../assets/fonts/lilita-one.woff2")`. Depois remova o `<link rel="preconnect" …gstatic…>` do `index.html`.

## Tecnologias
HTML5 semântico, CSS3 (variáveis, Grid, Flexbox, media queries), JavaScript ES5+ sem bibliotecas. Nenhum passo de build.

## Navegadores
Chrome, Edge, Safari e Firefox atuais (Android e iOS incluídos). Entre 1000 e 1179px o layout desktop é reduzido com a propriedade CSS `zoom` (Firefox 126+; em versões mais antigas ele aparece em tamanho normal, com as decorações cortadas nas bordas).
