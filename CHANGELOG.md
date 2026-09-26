# Histórico de Atualizações e Correções (Changelog)

Este arquivo registra cronologicamente todas as mudanças, novas funcionalidades e correções de versões passadas aplicadas no projeto **Primavera Literária**.

---

## [Versão 1.5] - 25/09/2026 - Poema "As Estrelas" & Modal Universal de Apoiadores Culturais

### 🚀 Novas Funcionalidades e Mudanças:
- **Novo Poema no Acervo (ID 20 - "As Estrelas")**: Adição do poema "As Estrelas" de autoria de Mário Quintana, declamado por Cirlene de Pádua (Membro Correspondente ACL).
- **Mídias Otimizadas em Produção**: Conversão e inclusão da fotografia de perfil em WebP (`assets/images/cirlene_de_padua.webp`) e do áudio da declamação via ffmpeg em MP3 (`assets/audio/poema20_as_estrelas.mp3`).
- **Estruturação Estrófica e Metadados**: Formatação métrica dos quartetos com quebras de linha preservadas, biografia do autor e atualização de `js/data.js` e `registro_poemas.json`.
- **Biografia de Patativa do Assaré (ID 11 - "Vaca Estrela e Boi Fubá")**: Inclusão da biografia e homenagem poética proferida por Armando Fernandes Filho, contextualizando a vida do poeta do Cariri, suas obras e a declamação histórica.
- **Biografia de João de Mello Macedo (ID 3 - "Arribada")**: Inclusão da biografia completa extraída da narrativa de Pedro Spósito, resgatando a história de Cássia, da Semana de Arte Moderna de 1922 e a fundação de Macedônia/SP.
- **Modal Universal de Apoiadores Culturais**: Expansão e reformulação dos cards de apoiadores culturais com suporte interativo individualizado para ACIC, DCOM e DTTV, refinamento responsivo no CSS e controle via JavaScript (`css/style.css`, `index.html`, `js/main.js`).

---

## [Versão 1.4] - 25/09/2026 - Conexão GitHub & Automação de Deploy Seguro

### 🚀 Novas Funcionalidades e Mudanças:
- **Integração com GitHub**: Repositório de produção conectado e sincronizado com `https://github.com/tazin9/Primavera-Literaria`.
- **Skill de Deploy Automatizado (`deploy-github`)**: Criação da ferramenta automatizada em `.agents/skills/deploy-github/scripts/deploy.py` que sincroniza raiz e produção, valida a integridade e sobe as alterações em segundos.
- **Prevenção de Crash em Produção**: Validação sintática pré-deploy dos arquivos JavaScript (`data.js` e `main.js`) usando o Node.js (`node -c`) para impedir que qualquer erro de digitação suba para o ar.
- **Mecanismo de Rollback Instantâneo**: Adicionado comando de reversão imediata (`--rollback`) capaz de desfazer o último envio e restaurar o site no GitHub e localmente em instantes.
- **Documentação e Apresentação do Projeto**: Criação do `README.md` com visão geral, recursos do player de áudio, arquitetura de pastas e identidade da Academia Cassiense de Letras.

### 🛠️ Correções de Versões Passadas Documentadas:
- **[Correção da v1.3] Sincronização de Mídias WebP e MP3**:
  - *Problema*: Arquivos de áudio e imagem brutos geravam diferenças entre o ambiente local e a pasta `site-final/`.
  - *Correção*: Implementado espelhamento automático e determinístico de mídias otimizadas para a pasta final.
- **[Correção da v1.2] Modal de Biografia do Autor**:
  - *Problema*: Em dispositivos móveis de tela estreita, o modal de biografia cortava textos longos ou ficava sob o menu lateral.
  - *Correção*: Criado container independente com `overflow-y: auto`, `z-index` elevado e binding global via `window.openAuthorModal` para garantir abertura imediata em qualquer resolução.
- **[Correção da v1.1] Subtítulos de Narradores e Patronos**:
  - *Problema*: Narradores convidados sem cadeira acadêmica exibiam subtítulos vazios ou quebras de linha indesejadas.
  - *Correção*: Implementada checagem condicional que só renderiza os campos `narratorSubtitle` e patrono quando existirem dados preenchidos.
- **[Correção da v1.0] Alinhamento do Menu Desktop**:
  - *Problema*: O botão "Menu" no desktop ficava descentralizado em relação à barra de navegação lateral.
  - *Correção*: Ajuste nas regras de Flexbox e margens do CSS para garantir ancoragem e centralização visual perfeita.

---

## [Versão 1.3] - 21/09/2026 - Preparação para Produção
- Atualização da pasta `site-final` com os arquivos mais recentes da raiz (`index.html`, `css`, `js`, `assets`, `_redirects`) para deploy no Netlify.
- Backup criado na pasta `backups/v1.3_2026-09-21_01-19/`.
- *Status: Pronto para upload no Netlify.*

---

## [Versão 1.2] - 18/09/2026 - Modal de Biografia do Autor
- Alteração visual na exibição da "Biografia do Autor" (acessível via clique na foto/nome do autor).
- Criação de Modal independente para exibir a biografia e foto em destaque, suportando textos longos.
- Ajuste nas regras de CSS para garantir que o Modal abra perfeitamente no celular e no computador.
- Aplicação de `window.openAuthorModal` no JavaScript.
- Backup criado na pasta `backups/v1.2/`.

---

## [Versão 1.1] - 16/09/2026 - Novos Campos para Poemas
- Adicionado campo "Biografia do Autor" (`authorBio` / `bibliografiaAutor`) ao modelo de dados.
- Adicionado campo "Subtítulo do Narrador" (`narratorSubtitle` / `subtituloNarrador`) ao modelo de dados.
- Atualizada interface do celular (expansão do card) e computador (modal) para exibir as novas informações.
- Preenchimento do subtítulo de todos os narradores acadêmicos usando dados das cadeiras e patronos.

---

## [Versão 1.0] - 14/09/2026 - Ponto de Restauração Estável
- Restauração completa do site a partir do backup seguro do Netlify.
- Botão "Menu" do computador movido e centralizado perfeitamente acima do menu lateral.
- Limpeza de scripts de testes antigos.
- *Status: Funcionando perfeitamente e sem erros no celular.*
