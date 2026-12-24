# DVX Browser — arquitetura inicial

## Base do produto

DVX Browser usa a árvore de código do Chromium como base. Blink, V8, Content, a pilha de rede, o sistema de perfis, o mecanismo de extensões e os limites de segurança continuam sendo fornecidos pelo Chromium. Recursos DVX devem ser integrados aos pontos nativos do navegador, não empilhados como uma aplicação web separada.

## Camadas

### DVX Brand

- Nome de produto e metadados em `chrome/app/theme/chromium/BRANDING`.
- Ícones do produto nos recursos de tema do Chromium e no diretório Windows.
- Marca original usada na nova aba e nos recursos de ícone.
- Copyright e licenças das bases Chromium e dependências permanecem intactos.

### DVX Theme

- Paleta azul/branca no tema padrão do Chromium, com detalhes dourados usados na marca.
- Ajustes de cores padrão feitos por `ThemeProperties`.
- Versão do cache de temas incrementada ao alterar cores armazenadas no pacote do tema.
- A página de Configurações recebe acentos azuis sem substituir seus fluxos nativos.

### DVX Home

A nova aba é uma WebUI baseada em Lit integrada ao pipeline WebUI do Chromium.

- O elemento `dvx-dashboard` é carregado pelo módulo `app.ts`.
- Os arquivos do componente são registrados em `new_tab_page.gni`.
- A marca original é empacotada como recurso estático pela regra `BUILD.gn`.
- A barra de pesquisa continua sendo a caixa de pesquisa nativa do Chromium.
- Atalhos podem ser adicionados, removidos, reordenados e restaurados.
- O armazenamento local do perfil mantém atalhos e preferência de tema.

### DVX Boost e DVX Shield

Nesta fase, são atalhos para as páginas nativas de desempenho e segurança do Chromium. Eles não são serviços próprios, não controlam o Windows e não alteram políticas de segurança. Qualquer implementação futura deve integrar APIs e preferências suportadas pelo Chromium, com controles visíveis ao usuário e testes.

## Princípios de implementação

- Usar WebUI/Lit para superfícies internas adequadas e Views para alterações nativas da moldura.
- Registrar todos os recursos e fontes no sistema GN correto.
- Manter separação entre interface, lógica, preferências e integração com navegador.
- Não adicionar dependências grandes à nova aba sem necessidade.
- Respeitar `prefers-reduced-motion`, foco por teclado e semântica acessível.
- Validar URLs personalizadas e limitar os esquemas permitidos.
- Manter compatibilidade com perfis e modos privados, sem persistir dados privados de forma inesperada.

## Próximos módulos

1. **DVX Frame:** acabamento nativo de abas, barra de endereço, botões e menus usando Views e cores oficiais.
2. **DVX Settings:** superfície de configurações para preferências visuais e comportamentos do DVX, sem duplicar controles nativos desnecessariamente.
3. **DVX Boost:** painel de recursos de desempenho suportados pelo Chromium, com estados claros e medições reais.
4. **DVX Shield:** controles de privacidade e segurança expostos pelas APIs e preferências existentes do Chromium.
5. **DVX Distribution:** marcação do executável/instalador, atualização assinada e política de releases.

## Validação obrigatória

A integração só deve ser tratada como pronta depois de build Windows GN/Ninja, testes TypeScript/WebUI, browser tests, inspeção visual e revisão das diferenças de segurança. A atual branch é experimental e ainda não passou por essas etapas.
