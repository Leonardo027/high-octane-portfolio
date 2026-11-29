# ⚡ LEONARDO_OS `[v1.0.0]`

> *"Not just a portfolio. An interactive terminal operating system running in the browser."*

<div align="center">

[![Live Demo](https://img.shields.io/badge/LIVE%20DEMO-high--octane--portfolio.vercel.app-00C853?style=for-the-badge&logo=vercel&logoColor=white)](https://high-octane-portfolio.vercel.app/)
[![Next.js 16](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript 5](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS 4](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion 12](https://img.shields.io/badge/Framer%20Motion-12-0055FF?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![Lucide React](https://img.shields.io/badge/Lucide%20React-Icons-F56565?style=for-the-badge&logo=lucide&logoColor=white)](https://lucide.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)

</div>

![LEONARDO_OS Banner](https://socialify.git.ci/Leonardo027/high-octane-portfolio/image?description=1&font=KoHo&language=1&name=1&owner=1&pattern=Circuit%20Board&theme=Dark)

## 🟢 System Status: Online

**Launch the interactive terminal live:**
👉 **[https://high-octane-portfolio.vercel.app/](https://high-octane-portfolio.vercel.app/)**

---

## 📖 Overview

**LEONARDO_OS** turns passive portfolio browsing into an immersive, hacker-style terminal experience built for **Hack Club**. Rather than a static landing page, it simulates a working operating system directly inside the browser with a virtual filesystem, real-time Canvas 2D graphics, synthesized mechanical audio feedback, and live external API integration.

### ✨ Key Features

- **Virtual File System:** Recursive directory tree navigation (`cd`, `ls`, `cat`) supporting relative paths (`..`, `~`) and readable text/markdown files.
- **Web Audio API Feedback:** Zero-latency mechanical keyboard ASMR audio triggered directly via DOM events.
- **Canvas 2D Matrix Rain:** Frame-by-frame 60fps animated Matrix Rain effect powered by the native HTML5 Canvas 2D API.
- **Live Weather API:** Real-time meteorological data fetched on demand via the `weather` command.
- **Interactive Easter Eggs:** Simulated privilege escalation via `sudo` with authentication prompts and hidden secrets.

### 🛠️ Tech Stack

| Layer | Technology | Version |
| :--- | :--- | :--- |
| **Framework** | Next.js (App Router) | `16.1.6` |
| **UI Library** | React & React DOM | `19.2.3` |
| **Language** | TypeScript | `5.x` |
| **Styling** | Tailwind CSS | `4.x` |
| **Animations** | Framer Motion | `12.34.0` |
| **Icons** | Lucide React | `0.563.0` |
| **Deployment** | Vercel | Production |

---

## 💻 Available Terminal Commands

| Command | Description |
| :--- | :--- |
| `ls` | Lists files and folders in the current directory. |
| `cd [folder]` | Navigates between directories (supports `..` and `~`). |
| `cat [file]` | Displays the contents of text files (`.txt`, `.md`). |
| `weather` | Fetches real-time local weather data via API. |
| `whoami` | Displays the current terminal session user. |
| `sudo` | Attempts privilege escalation (requires password — Easter egg). |

---

## 📦 Getting Started (Local Setup)

```bash
# Clone the repository
git clone https://github.com/Leonardo027/high-octane-portfolio.git

# Navigate into the project directory
cd high-octane-portfolio

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to explore `LEONARDO_OS` locally.

---

<details>
<summary>🇧🇷 Versão em Português (PT-BR) — LEONARDO_OS</summary>

### 🏴‍☠️ Sobre o Projeto

> *"Não é apenas um portfólio. É um terminal interativo rodando na web."*

Este projeto transforma a experiência passiva de navegar em um portfólio em uma experiência imersiva de "Hacker". Construído para o **Hack Club**, ele simula um sistema operacional completo no navegador.

Diferente de sites estáticos, o **LEONARDO_OS** implementa um **File System virtual**, **Emulação de Terminal** e **Renderização Gráfica em tempo real**.

### 🛠️ Stack & Funcionalidades

- **Core:** Next.js 16 (App Router), React 19, TypeScript 5, Tailwind CSS 4, Framer Motion 12 e Lucide React.
- **File System Virtual:** Lógica recursiva para navegação de pastas (`cd`, `ls`, `cat`) simulando uma árvore de diretórios real.
- **Web Audio API:** Feedback sonoro (ASMR mecânico) acionado via eventos do DOM, sem latência.
- **Canvas 2D Rendering:** Efeito "Matrix Rain" processado quadro-a-quadro (60fps) usando a API nativa de Canvas 2D.
- **Integração de API:** Comando `weather` que busca dados meteorológicos reais em tempo real.
- **Easter Eggs:** Modo `sudo` com autenticação simulada e segredos escondidos.

### 🚀 Comandos Disponíveis

| Comando | Descrição |
| :--- | :--- |
| `ls` | Lista os arquivos e pastas do diretório atual. |
| `cd [pasta]` | Navega entre diretórios (suporta `..` e `~`). |
| `cat [arquivo]` | Lê o conteúdo de arquivos de texto (`.txt`, `.md`). |
| `weather` | Conecta com satélites (API) para mostrar o clima local. |
| `whoami` | Mostra o usuário atual da sessão. |
| `sudo` | Tenta elevar privilégios (Requer senha). |

### 📦 Como Rodar Localmente

```bash
# Clone o repositório
git clone https://github.com/Leonardo027/high-octane-portfolio.git

# Entre na pasta
cd high-octane-portfolio

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

</details>

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.
