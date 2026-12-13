# refinamento visual — daily luiz

Quero refinar o design atual do meu blog pessoal. A direção visual já está aprovada; não quero uma reformulação completa, mas ajustes finos de tipografia, espaçamento e hierarquia visual.

Mantenha a referência editorial do AkitaOnRails e o conceito "ink on paper".

## 1. tipografia

Quero experimentar uma tipografia mais condensada (*condensed*).

Prioridades:
- Fontes com proporções mais estreitas e elegantes.
- Aparência editorial, sem parecer uma interface corporativa.
- Títulos com personalidade, mas sem ocupar espaço excessivo.
- Excelente legibilidade para textos longos.

Explore fontes como:
- Roboto Condensed
- Archivo Narrow
- IBM Plex Sans Condensed
- Source Serif 4

Você pode combinar uma fonte condensada para títulos, navegação e metadados com uma serifada confortável para o corpo dos artigos.

Evite fontes excessivamente decorativas.

## 2. uso exclusivo de letras minúsculas

Uma regra importante de identidade visual:

**todo o texto da interface deve utilizar exclusivamente letras minúsculas.**

Isso inclui:
- Nome do blog.
- Navegação.
- Títulos.
- Subtítulos.
- Categorias.
- Datas.
- Metadados.
- Sidebar.
- Rodapé.
- Botões e links.

Não utilize uppercase, small caps ou textos em caixa alta com letter-spacing.

A identidade deve ser inteiramente construída em lowercase.

## 3. hierarquia e espaçamento

Quero uma composição mais equilibrada e menos fragmentada.

### título, subtítulo e overview

- Aproxime o subtítulo do título principal.
- O overview (pequena descrição do blog) também deve ficar próximo desses elementos.
- Esses três elementos devem ser percebidos como um único bloco introdutório.
- Evite espaços verticais excessivos entre eles.

### publicações

- Aumente o espaçamento vertical entre as publicações.
- Cada artigo deve ter espaço suficiente para respirar.
- Evite que a listagem pareça uma tabela compactada.
- Preserve as divisórias horizontais, mas sem depender exclusivamente delas para separar os conteúdos.

Quero uma leitura mais fluida e confortável.

## 4. datas de publicação

Atualmente, as datas estão muito genéricas e parecem metadados de um template convencional.

Quero dar mais personalidade a essa informação.

Explore uma apresentação mais editorial, por exemplo:

"quarta-feira, 11 de dezembro de 2026"

Ou uma composição com data completa e tempo estimado de leitura.

Diretrizes:
- Utilize uma tipografia mais condensada.
- Use tons muted.
- Evite bold excessivo.
- Não utilize bolinhas como separadores.
- A data deve ser identificável, mas não competir com o título.

A categoria pode aparecer em uma linha separada, com espaçamento discreto.

## 5. substituir itálico por muted

Quero reduzir significativamente o uso de itálico.

Não utilize itálico como recurso padrão para:
- Subtítulos.
- Descrições.
- Links.
- Metadados.
- Frases de destaque.
- Rodapé.

Prefira criar hierarquia utilizando cores muted.

Sugestão:
- Texto principal: #211D19
- Texto secundário: #71695F
- Metadados: #91877A
- Divisórias: #CFC9BE

O contraste deve ser sutil, mas preservar a legibilidade.

## 6. evitar separadores decorativos

Não utilize bolinhas (• ou similares) entre:
- Datas.
- Categorias.
- Metadados.
- Informações de navegação.

Prefira:
- Espaçamento.
- Quebras de linha.
- Divisórias horizontais discretas.
- Separação por hierarquia tipográfica.

Não adicione elementos decorativos para preencher espaços vazios.

## 7. preservar a identidade existente

Não altere:
- A paleta principal.
- O conceito ink on paper.
- A estrutura de sidebar e conteúdo principal.
- O layout editorial inspirado no AkitaOnRails.
- A simplicidade da interface.

O objetivo é refinar, não reinventar.

## diretriz final

Quero uma interface que pareça uma publicação pessoal independente, com personalidade editorial.

A tipografia deve ser mais condensada, os textos devem respirar melhor e a hierarquia deve ser construída com tamanho, espaçamento e tons muted.

**tudo em lowercase. menos itálico, menos elementos decorativos e mais espaço para o conteúdo.**

Analise o CSS e os componentes existentes antes de fazer alterações. Reutilize a estrutura atual e evite introduzir dependências desnecessárias.

## refinamento de layout — páginas de artigos

A página individual de um artigo deve priorizar a experiência de leitura e manter a identidade editorial do site.

### composição horizontal

- Reduzir o espaço excessivo entre sidebar e conteúdo principal.
- Definir uma largura máxima consistente para a área de leitura.
- Manter margens laterais confortáveis.
- Evitar que o conteúdo pareça isolado no centro da página.
- Preservar a sidebar como elemento secundário.

### cabeçalho do artigo

- O título deve ter destaque visual e uma largura confortável.
- O subtítulo deve ficar próximo ao título.
- Os metadados devem aparecer próximos ao subtítulo, sem excesso de informação visual.
- O bloco introdutório deve ser visualmente distinto do corpo do artigo.
- Evitar repetir o subtítulo no primeiro parágrafo.

### tipografia

Estabelecer funções claras para cada família tipográfica:

- sans-serif principal para navegação, títulos e interface.
- serifada opcional para o corpo de artigos longos.
- monospace para código e informações técnicas.

Utilizar variações de tamanho, peso e cores muted para criar hierarquia.

Evitar itálico como recurso padrão.

### conteúdo e espaçamento

- Utilizar espaçamento vertical consistente entre seções.
- Dar mais espaço entre headings e parágrafos.
- Evitar parágrafos excessivamente próximos.
- Não inserir seções vazias ou conteúdo de demonstração em artigos publicados.
- Imagens e diagramas devem respeitar a largura da área de leitura.

### metadados

Evitar aparência de metadados genéricos de CMS.

A data deve ser apresentada de maneira discreta e legível.

Categoria e tempo estimado de leitura podem aparecer em linhas separadas ou agrupados por espaçamento, sem bolinhas como separadores.

### rodapé e viewport

- Utilizar uma estrutura flexível com min-height: 100svh.
- Em páginas curtas, posicionar o rodapé próximo ao final da viewport.
- Em páginas longas, o rodapé deve permanecer naturalmente após o conteúdo.
- Nunca utilizar position: fixed para forçar esse comportamento.

### consistência

Toda a interface deve permanecer em lowercase.

Não utilizar itálico, bolinhas decorativas, elementos desnecessários ou separadores visuais excessivos.

A interface deve continuar minimalista e editorial.