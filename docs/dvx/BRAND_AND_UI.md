# DVX Browser — identidade visual e direção de interface

## Decisões aprovadas

- Produto: **DVX Browser**
- Plataforma inicial: **Windows**
- Posicionamento: navegador com identidade gamer, equilibrando desempenho, privacidade e recursos.
- Abas: horizontais no topo.
- Página inicial: personalizável.
- Referência visual: o aplicativo IDVX em https://idvx.base44.app.
- Logotipo: usar como identidade oficial a imagem da marca DVX enviada pelo proprietário do projeto (letra D azul com coroa dourada). Não redesenhar, substituir ou inventar outra marca.

## Sistema visual

A interface deve seguir a linguagem visual do IDVX: textos azuis sobre superfícies brancas, com azul como cor de ação e dourado reservado aos detalhes da coroa e pequenos acentos.

Tokens iniciais sugeridos:
- Azul principal: #1764D8
- Azul profundo: #123C91
- Branco: #FFFFFF
- Fundo claro: #F5F8FF
- Texto principal: #17345F
- Dourado de acento: #D6AF42
- Bordas: #DCE6F5

O azul deve ser usado em títulos, links, ícones ativos, botões primários e indicadores de seleção. O branco deve dominar cartões, superfícies e áreas de leitura. O dourado deve ser discreto, sem transformar a interface em uma composição dourada.

## Direção da interface

- Barra superior com abas horizontais, botão de nova aba e controles de janela.
- Barra de navegação com voltar, avançar, atualizar, endereço/pesquisa e ações principais.
- Página inicial personalizável com saudação, busca central, atalhos editáveis e cartões organizáveis.
- Área de configurações com a mesma linguagem visual azul e branca.
- Componentes com cantos moderadamente arredondados, sombras leves e animações curtas.
- Priorizar legibilidade, contraste e fluidez. Evitar excesso de brilho, transparência e efeitos que aumentem o custo de renderização.
- Layout responsivo para diferentes resoluções do Windows.

## Princípios de implementação

Este repositório é uma árvore completa do Chromium, não um projeto web independente. Não adicionar uma aplicação React/Vite isolada como se ela automaticamente se tornasse o navegador. A interface deve ser integrada aos pontos corretos do Chromium, preservando navegação, perfis, favoritos, histórico, downloads, extensões e segurança.

Para novas superfícies internas, seguir os padrões oficiais do Chromium: WebUI em TypeScript/Lit quando apropriado, toolkit Views para interface nativa e separação clara entre modelo, visualização e controlador. Criar os alvos GN/BUILD.gn, testes e arquivos de ownership necessários junto com cada recurso.

## Segurança e desempenho

- Manter o sandbox e as proteções de segurança do Chromium.
- Não desativar mecanismos de segurança para alegar ganho de desempenho.
- Preferir recursos opcionais e controláveis pelo usuário.
- Medir consumo de memória, tempo de inicialização e responsividade antes de anunciar ganhos.
- Compatibilidade e atualizações de segurança são requisitos de lançamento.

## Etapas de entrega

1. Aplicar identidade visual, metadados e recursos de marca DVX.
2. Integrar a página inicial personalizável.
3. Integrar e polir a barra superior, abas e navegação.
4. Implementar Gaming Hub, controles de desempenho e privacidade em módulos independentes.
5. Testar compilação, navegação, perfis, acessibilidade, segurança e desempenho.
6. Preparar empacotamento e atualização para Windows.

## Observação sobre a referência

A URL de referência foi fornecida pelo proprietário, mas a página não foi inspecionada com sucesso durante a definição inicial. As decisões visuais acima refletem as instruções explícitas: textos azuis, elementos brancos e uso do logotipo enviado. Ajustes finos devem ser feitos após comparar uma captura de tela da referência.
