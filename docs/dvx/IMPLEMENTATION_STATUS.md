# DVX Browser — status da implementação

Esta branch contém a primeira integração real da identidade DVX à árvore Chromium. Ela ainda precisa de build e validação completa em Windows antes de ser considerada pronta para uso.

## Implementado nesta branch

- Branding Chromium: nome do produto e do instalador como DVX Browser.
- Marca DVX original: imagem fornecida pelo proprietário usada na página inicial, no logo de produto SVG e nos ícones Windows Chromium/app list.
- Nova aba DVX: marca e slogan acima da caixa de pesquisa nativa.
- Dashboard: relógio e data em pt-BR, atalhos para Steam, Epic Games, Roblox, Minecraft, Discord, Downloads, Extensões, histórico, favoritos, configurações, DVX Boost (atalho para desempenho do Chromium) e DVX Shield (atalho para segurança do Chromium).
- Personalização dos atalhos: adicionar sites HTTP/HTTPS, remover, reordenar, restaurar padrões e salvar no armazenamento local do perfil.
- Validação dos dados restaurados: limite de 24 itens, campos com tamanho limitado, identificadores únicos e esquemas internos restritos aos atalhos nativos conhecidos.
- Falhas ao salvar: alterações de atalhos são revertidas quando o armazenamento do perfil não aceita a gravação, com mensagem visível no painel.
- Tema: alternância claro/escuro com persistência local.
- Aparência do Chromium: cores padrão azul/branco, com fundo de frame azul muito claro, texto de barra azul profundo e links azuis.
- Configurações: acentos de links e foco em azul.
- Segurança: o painel mantém a pesquisa e a infraestrutura de navegação originais; não desativa sandbox, Safe Browsing, isolamento de sites ou proteções do Chromium.

## Atalhos e limites

DVX Boost e DVX Shield, nesta etapa, encaminham às páginas nativas de desempenho e segurança do Chromium. Eles ainda não são módulos com lógica própria de gerenciamento de processos ou uma nova camada de proteção. Não anunciam ganhos de FPS não medidos.

Os atalhos personalizados aceitam somente endereços HTTP ou HTTPS, até 24 itens, e ficam salvos localmente no perfil do navegador.

## Ainda pendente

- Compilar com GN/Ninja no Windows e corrigir qualquer erro de integração/estilo que a compilação revele.
- Executar testes de WebUI, browser tests e validação visual em diferentes escalas/resoluções.
- Validar que a imagem de produto e os ícones aparecem corretamente em todos os recursos e superfícies do Windows.
- Integrar uma página completa de configurações DVX, configurações dedicadas de Boost/Shield e acabamento da barra de abas/endereço/menu.
- Definir empacotamento, assinatura, atualização e instalador Windows.

## Build

Esta branch não contém um binário pronto. Requer o ambiente de desenvolvimento completo do Chromium, depot_tools, Visual Studio e dependências descritas em docs/windows_build_instructions.md.
