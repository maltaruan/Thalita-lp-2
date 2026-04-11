# Dra. Thalita Pimentel - Landing Page

Esta é a landing page oficial da Dra. Thalita Pimentel, desenvolvida com foco em conversão, design moderno (Glassmorphism) e alta performance.

## 📁 Estrutura do Projeto

O projeto foi organizado seguindo as melhores práticas de desenvolvimento web, pronto para deploy em plataformas como Vercel, Netlify ou GitHub Pages.

```
/
├── index.html          # Arquivo principal da landing page
├── assets/             # Arquivos estáticos do site
│   ├── css/            # Estilos extraídos (style.css)
│   ├── js/             # Scripts e interações (main.js)
│   ├── img/            # Imagens, logos e fotos de resultados
│   └── video/          # Vídeos (ex: depoimentos)
├── docs/               # Documentações e referências do projeto
│   └── references/     # Design systems e componentes base utilizados
└── README.md           # Este arquivo
```

## 🛠 Tecnologias Utilizadas

- **HTML5**: Estruturação semântica.
- **Tailwind CSS (via CDN)**: Estilização utilitária e responsividade.
- **Vanilla JavaScript**: Interações e animações de scroll (Intersection Observer).
- **CSS Customizado**: Animações complexas, keyframes e efeitos de Glassmorphism.

## 🚀 Como Executar Localmente

Como é um projeto estático (HTML/CSS/JS), você pode simplesmente abrir o arquivo `index.html` no seu navegador. 

Para uma melhor experiência (evitar problemas de CORS com arquivos locais), recomenda-se o uso de um servidor local simples, como a extensão "Live Server" do VS Code, ou via terminal:

```bash
npx serve .
# ou
python3 -m http.server
```

## 🌐 Deploy

O projeto está pronto para ser publicado. Basta conectar o repositório a uma plataforma de hospedagem de sites estáticos (Netlify, Vercel, Cloudflare Pages, etc.) e definir o diretório raiz (`/`) como o diretório de publicação. Nenhuma etapa de build (build step) é necessária, pois o Tailwind está sendo carregado via CDN e os assets já estão otimizados.
