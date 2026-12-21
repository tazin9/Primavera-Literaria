# 🌸 Primavera Literária — Academia Cassiense de Letras

<p align="center">
  <img src="assets/images/logo-vem-ai-final.webp" alt="Banner Primavera Literária" width="100%" style="border-radius: 8px;" />
</p>

<p align="center">
  <strong>Uma iniciativa cultural da Academia Cassiense de Letras Paulo Tavares da Gama</strong><br>
  <em>Cássia — Minas Gerais</em>
</p>

<p align="center">
  <a href="https://www.primaveraliteraria.com.br/"><img src="https://img.shields.io/badge/Acessar-Site%20Oficial-0070f3?style=for-the-badge&logo=google-chrome&logoColor=white" alt="Site Oficial" /></a>
  <img src="https://img.shields.io/badge/Status-Online%20%26%20Ativo-success?style=for-the-badge" alt="Status" />
  <img src="https://img.shields.io/badge/Vers%C3%A3o-1.4-blueviolet?style=for-the-badge" alt="Versão" />
</p>

---

## 📖 Sobre o Projeto

A **Primavera Literária** é uma ação artístico-cultural criada pela **Academia Cassiense de Letras**, com o objetivo de aproximar a comunidade e os visitantes das grandes obras da literatura brasileira, mineira e universal.

Através de totens e placas interativas com **QR Codes** distribuídos por pontos estratégicos da cidade de Cássia (MG), pedestres e admiradores da arte podem apontar a câmera do celular para ouvir narrações poéticas interpretadas com sensibilidade pelos acadêmicos e convidados, além de acompanhar os versos em sincronia com o áudio e conhecer mais sobre a biografia dos grandes poetas e dos patronos de cada cadeira acadêmica.

---

## ✨ Recursos e Funcionalidades

- **🎧 Player de Áudio Imersivo**:
  - Reprodução fluida de gravações em áudio de alta fidelidade e compressão otimizada.
  - Barra de progresso interativa, controle de volume, botão de avançar/retroceder (+10s / -10s).
- **📜 Transcrição e Versos dos Poemas**:
  - Leitura completa de cada poema lado a lado com a experiência sonora.
- **👤 Biografias dos Autores & Patronos**:
  - Perfil detalhado de cada autor histórico homenageado (Adélia Prado, Manuel Bandeira, Olavo Bilac, Cecília Meireles, Manoel de Barros, Álvaro de Campos, etc.).
  - Destaque das cadeiras acadêmicas e subtítulos de cada membro da Academia.
- **📱 Design Responsivo & Mobile-First**:
  - Experiência nativa em smartphones (para leitura via QR Code no local).
  - Modo Desktop com navegação lateral, modais amplos e atalhos de teclado.
- **🌓 Modo Claro e Escuro (Light & Dark Theme)**:
  - Alternância de tema com persistência no navegador.
- **⚡ Performance & Acessibilidade**:
  - Imagens 100% convertidas para WebP com dimensionamento otimizado.
  - Carregamento ultrarrápido sem dependência de frameworks pesados.

---

## 🛠️ Tecnologias Utilizadas

- **Frontend Core**: HTML5 Semântico, CSS3 Moderno (Vanilla com Variáveis CSS e Flexbox/Grid).
- **Lógica e Interatividade**: JavaScript ES6+ Puro (Modular e Reativo).
- **Formatos de Mídia**: Áudio em MP3 (amostragem equalizada via `ffmpeg`) e Imagens em WebP (otimizadas via `Pillow`).
- **Hospedagem**: GitHub Pages com domínio próprio (`CNAME`); links diretos dos poemas (`/slug`) funcionam pelo `404.html`. Os arquivos `netlify.toml`, `_redirects` e `_headers` ficam só para o Netlify.
- **Deploy & Versionamento**: Git e GitHub com pipeline automatizada de validação de sintaxe e rollback instantâneo de segurança.

---

## 📁 Estrutura de Arquivos

```text
├── assets/
│   ├── audio/           # Arquivos de áudio dos poemas (.mp3, .m4a)
│   └── images/          # Retratos dos autores, fotos dos acadêmicos e logos (.webp)
├── css/
│   └── style.css        # Sistema completo de design, temas e responsividade
├── js/
│   ├── data.js          # Base de dados estruturada com metadados dos poemas e biografias
│   ├── main.js          # Controlador principal do player, modais e interface
│   ├── academicos.js    # Estrutura dos membros e patronos da Academia
│   └── firebase-db.js   # Integração para contagem de visualizações/estatísticas
├── index.html           # Página principal do portal
├── _headers             # Regras de segurança e cache HTTP
├── _redirects           # Regras de roteamento para URLs limpas
├── CHANGELOG.md         # Registro cronológico detalhado de atualizações e correções
└── README.md            # Documentação e apresentação institucional do repositório
```

---

## 📋 Histórico de Mudanças e Correções

Para consultar a lista completa de todas as mudanças feitas em cada versão, bem como a explicação das correções aplicadas, consulte o documento:
👉 **[CHANGELOG.md](CHANGELOG.md)**

---

## 🏛️ Realização e Apoio

- **Realização**: Academia Cassiense de Letras *Paulo Tavares da Gama* — Cássia - MG
- **Gestão Técnica e Desenvolvimento**: Otávio Salerno
