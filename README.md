<div align="center">

<img src="icons/icon-512.png" alt="BJJ Tracker" width="120" />

# 🥋 BJJ Tracker

**Diário de treinos de Jiu-Jitsu — PWA offline-first**

[![PWA](https://img.shields.io/badge/PWA-ready-B45309?style=flat-square&logo=pwa)](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps)
[![HTML](https://img.shields.io/badge/HTML-vanilla-E44D26?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![JavaScript](https://img.shields.io/badge/JS-vanilla-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License](https://img.shields.io/badge/licença-MIT-15803D?style=flat-square)](#licença)

[**🚀 Acessar o app**](https://SEU_USUARIO.github.io/bjj-tracker) · [Reportar bug](../../issues/new) · [Sugerir feature](../../issues/new)

</div>

---

## 📸 Screenshots

> Adicione prints aqui após hospedar o app.
> Dica: no macOS use `Cmd+Shift+4`, no Windows `Win+Shift+S`.

| Login | Cadastro | Histórico | Relatório |
|-------|----------|-----------|-----------|
| ![login](docs/screenshot-login.png) | ![cadastro](docs/screenshot-cadastro.png) | ![historico](docs/screenshot-historico.png) | ![relatorio](docs/screenshot-relatorio.png) |

---

## ✨ Funcionalidades

### 📋 Cadastro de Treinos
- **Parceiro** — nome de quem você treinou
- **Data, mês e ano** — extraídos automaticamente
- **Local** — academia, evento, casa etc.
- **Rounds** — quantidade de rolas
- **Finalizei / Fui finalizado** — toggles rápidos
- **Gi / Nogi** — tipo de treino
- **Categoria do parceiro** — todas as faixas: Branca, Cinza, Amarela, Laranja, Verde, Azul, Roxa, Marrom e Preta

### 📋 Histórico
- Tabela completa com todos os treinos
- Filtros por nome, mês, ano, Gi/Nogi, categoria e local
- Edição e exclusão de registros
- Impressão direta

### 📊 Relatório
- Total de treinos, rounds, finalizações dadas e recebidas
- Taxa de finalização, taxa de clean sweep e média de rounds por treino
- Gráficos de barras: treinos por mês, por parceiro, por local, por ano, por categoria e Gi vs Nogi
- Tabela de resumo mensal com taxa de finalização visual

### 🔐 Autenticação local
- Cadastro e login por usuário
- Senhas armazenadas com hash (nunca em texto puro)
- Sessão persistente — ao reabrir o app já entra direto
- Dados isolados por usuário no mesmo dispositivo

---

## 📱 Instalar como app (PWA)

Este projeto é uma **Progressive Web App** — funciona offline e pode ser instalado na tela inicial como qualquer app nativo.

**Android (Chrome)**
1. Abra o link do app no Chrome
2. Toque no menu ⋮ → **"Adicionar à tela inicial"**
3. Confirme — o ícone aparece na home

**iOS (Safari)**
1. Abra o link no Safari
2. Toque no botão de compartilhar ⬆
3. Toque em **"Adicionar à Tela de Início"**
4. Confirme — o ícone aparece na home

> ⚡ Após a primeira visita, o app funciona **completamente offline** graças ao Service Worker.

---

## 🗂 Estrutura do projeto

```
bjj-tracker/
│
├── index.html        # App completo (HTML + CSS + JS em arquivo único)
├── manifest.json     # Web App Manifest (nome, ícones, cores do SO)
├── sw.js             # Service Worker (cache offline-first)
│
├── icons/
│   ├── icon-192.png  # Ícone para Android / PWA
│   └── icon-512.png  # Ícone splash screen / App Store
│
└── README.md
```

---

## 🛠 Stack

| Camada | Tecnologia |
|--------|-----------|
| Interface | HTML5 + CSS3 (variáveis, grid, flexbox) |
| Lógica | Vanilla JavaScript (sem frameworks) |
| Persistência | `localStorage` por usuário |
| Offline | Service Worker (Cache API) |
| Tipografia | [Inter](https://fonts.google.com/specimen/Inter) via Google Fonts |
| Deploy | GitHub Pages / Netlify |

Zero dependências externas. Zero bundler. Zero framework. Abre em qualquer navegador moderno.

---

## 🚀 Como rodar localmente

```bash
# Clone o repositório
git clone https://github.com/SEU_USUARIO/bjj-tracker.git
cd bjj-tracker

# Serve localmente (necessário para o Service Worker funcionar)
npx serve .
# ou
python3 -m http.server 8080
```

Abra `http://localhost:8080` no navegador.

> ⚠️ Abrir o `index.html` diretamente pelo sistema de arquivos (`file://`) não registra o Service Worker. Use sempre um servidor local.

---

## ☁️ Deploy

### GitHub Pages (gratuito)
1. Vá em **Settings → Pages**
2. Branch: `main` | Pasta: `/ (root)`
3. Salve — o app fica em `https://SEU_USUARIO.github.io/bjj-tracker`

### Netlify (gratuito)
1. Acesse [app.netlify.com/drop](https://app.netlify.com/drop)
2. Arraste a pasta do projeto
3. Pronto — URL gerada automaticamente com HTTPS

### Atualizar após mudanças
```bash
git add .
git commit -m "feat: descrição da mudança"
git push
```
O deploy atualiza automaticamente.

---

## 📦 Versionamento

Este projeto usa [Conventional Commits](https://www.conventionalcommits.org/pt-br/):

| Prefixo | Uso |
|---------|-----|
| `feat:` | Nova funcionalidade |
| `fix:` | Correção de bug |
| `style:` | Mudança visual / CSS |
| `refactor:` | Refatoração sem mudar comportamento |
| `docs:` | Atualização de documentação |

---

## 🔒 Privacidade

Todos os dados ficam **exclusivamente no dispositivo do usuário** via `localStorage`. Nenhuma informação é enviada para servidores externos. O app não usa cookies, analytics nem rastreamento de nenhum tipo.

---

## 📄 Licença

Distribuído sob a licença MIT. Veja [`LICENSE`](LICENSE) para mais informações.

---

<div align="center">

Feito com 🥋 por um faixa preta que também programa.

</div>
