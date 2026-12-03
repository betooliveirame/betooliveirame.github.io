---
layout: post
comments: true
title: "O futuro do desenvolvedor de e-commerce"
permalink: /o-futuro-do-desenvolvedor-de-e-commerce/
categories:
  - tecnologia
  - e-commerce
tags:
  - desenvolvimento-de-software
  - arquitetura-de-software
  - inteligencia-artificial
  - comercio-agentico
excerpt: "O que acontece com o mercado de desenvolvimento quando agentes passam a construir software e também a representar os consumidores dos sistemas que desenvolvemos?"
related_articles:
  - quando-a-ia-escolhe-onde-comprar
  - automatizando-meus-projetos-com-ia
---

Boa parte da discussão sobre o futuro do desenvolvedor de software está concentrada na capacidade da inteligência artificial de escrever código. É uma discussão importante, mas acredito que exista uma segunda transformação acontecendo simultaneamente, especialmente no mercado de e-commerce.

Não estamos apenas modificando a maneira como construímos software. Estamos modificando a maneira como o software que construímos será utilizado.

Ao longo desta série, analisei como agentes podem assumir parte da jornada de compra, como empresas de tecnologia e varejistas disputam essa nova interface e quais consequências essa transformação possui para a arquitetura comercial.

Agora quero fazer uma pergunta mais próxima da realidade de quem trabalha com tecnologia: se uma parcela da experiência de compra deixar de acontecer no storefront, o que acontecerá com a demanda pelo nosso trabalho?

## Duas transformações, não apenas uma

A primeira transformação ocorre na oferta de trabalho de engenharia. Ferramentas de IA conseguem auxiliar na implementação, documentação, investigação de problemas e produção de testes. Determinadas tarefas podem exigir menos tempo de execução.

A segunda ocorre na demanda. Se os consumidores passarem a utilizar interfaces externas para descobrir produtos e realizar compras, os comerciantes poderão alterar suas prioridades de investimento em tecnologia.

Esses dois movimentos são independentes. Uma empresa pode adotar agentes de programação sem mudar seu modelo comercial. Outra pode integrar seu catálogo a um agente de compras sem utilizar IA para desenvolver software.

Mas, quando acontecem simultaneamente, seus efeitos podem se combinar.

Imagine uma consultoria que desenvolve storefronts para dezenas de varejistas. Seus desenvolvedores passam a produzir componentes com maior velocidade. Ao mesmo tempo, alguns clientes começam a questionar a necessidade de determinados investimentos em interfaces próprias.

O problema deixa de ser exclusivamente como produzir mais código em menos tempo. Passa a ser qual software vale a pena construir.

## O trabalho que sustentou o e-commerce até aqui

Durante anos, o desenvolvimento de e-commerce esteve associado a um conjunto relativamente conhecido de necessidades.

Construímos páginas de produto, mecanismos de busca, filtros, carrinhos, checkouts, integrações de pagamento, experiências promocionais e sistemas administrativos. Cada implementação possuía suas particularidades, mas boa parte da estrutura conceitual era semelhante.

O mercado também evoluiu. Plataformas como Magento, Shopify e VTEX passaram a oferecer capacidades comerciais que antes precisavam ser desenvolvidas individualmente. Frameworks e bibliotecas reduziram o custo de construir interfaces.

O headless abriu espaço para novas especializações, particularmente na construção de frontends desacoplados e na integração de APIs.

Nenhuma dessas mudanças eliminou o trabalho de engenharia. Elas alteraram a fronteira entre aquilo que uma equipe precisava construir e aquilo que podia consumir como infraestrutura existente.

A inteligência artificial pode produzir outro deslocamento dessa fronteira.

Se um agente externo consegue oferecer a experiência de descoberta, comparação e seleção de produtos, a loja talvez não precise reproduzir todas essas capacidades em cada um de seus canais.

Mas continuará precisando responder corretamente às perguntas feitas pelo agente e executar as operações comerciais necessárias.

## Menos interfaces não significa menos software

Uma interpretação superficial seria concluir que o desaparecimento de algumas interfaces implicará uma redução equivalente na quantidade de software necessário.

O problema é que interfaces não existem isoladamente. Elas representam capacidades implementadas em sistemas de negócio.

Imagine uma loja que permita ao consumidor solicitar uma troca pelo próprio assistente de inteligência artificial. A interface conversacional pode ser fornecida por terceiros, mas alguém precisa verificar o pedido, validar as condições de troca, consultar prazos, calcular valores e coordenar a operação logística.

Se essas regras existirem apenas em um processo manual ou em código acoplado a uma tela, o agente terá dificuldade para executá-las.

O mesmo raciocínio se aplica a reservas de estoque, promoções, crédito, entrega, assinatura de produtos e operações B2B.

Uma interface pode desaparecer sem que a complexidade do domínio desapareça. Em alguns casos, retirar a interface conhecida torna mais evidente a complexidade que ela escondia.

Esse é um dos motivos pelos quais não acredito que a engenharia de backend se torne dispensável nessa transformação.

## O frontend vai perder importância?

Depende de qual frontend estamos discutindo.

Uma página de produto que existe apenas para apresentar dados padronizados pode enfrentar uma pressão diferente daquela exercida sobre uma experiência digital que representa uma marca, permite configurar um produto complexo ou auxilia uma pessoa em uma decisão de alto envolvimento.

Também precisamos distinguir interfaces comerciais destinadas a consumidores de interfaces administrativas. Operadores de logística, equipes financeiras, comerciantes e atendentes continuarão precisando supervisionar operações, investigar exceções e tomar decisões.

O frontend pode evoluir para experiências em que a interface visual e o agente trabalham conjuntamente. Uma conversa pode produzir um carrinho, mas uma interface pode ser mais apropriada para comparar visualmente produtos, revisar condições ou confirmar uma ação sensível.

A questão não é declarar o fim do frontend. É compreender quais interfaces possuem valor próprio e quais funcionam principalmente como intermediárias para capacidades que poderiam ser utilizadas por outros sistemas.

Essa distinção poderá influenciar o tipo de trabalho contratado pelas empresas.

## O backend como infraestrutura de distribuição

No artigo sobre arquitetura, defendi que API-first não é sinônimo de agent-ready.

Para um comerciante, disponibilizar um endpoint de consulta de produto não basta se os dados são incompletos, se a informação de estoque está desatualizada ou se as condições comerciais não podem ser verificadas.

Para um desenvolvedor, isso representa uma mudança no significado da qualidade técnica.

Um contrato de API pode deixar de ser uma preocupação predominantemente interna e passar a influenciar a capacidade de um produto ser encontrado, compreendido e comercializado por canais externos.

Uma falha na sincronização de estoque não é apenas um problema operacional. Pode resultar na recomendação de uma oferta indisponível. Uma modelagem inadequada de atributos pode impedir que um agente reconheça a compatibilidade de um produto. Uma resposta ambígua sobre preço pode comprometer uma transação.

Nesse contexto, a engenharia de dados, os contratos de serviço, as integrações e a consistência do domínio passam a ocupar uma posição ainda mais diretamente relacionada à receita.

Não porque sejam disciplinas novas, mas porque suas consequências podem tornar-se mais visíveis na aquisição e conversão de clientes.

## As plataformas também estão automatizando o desenvolvimento

Outro movimento merece atenção. As empresas responsáveis pela infraestrutura comercial estão incorporando ferramentas de IA ao próprio processo de desenvolvimento e extensão de suas plataformas.

O ecossistema Adobe, por exemplo, documenta iniciativas relacionadas à evolução da arquitetura comercial e à construção de extensões por meio de serviços como App Builder. A Shopify também possui um ecossistema de ferramentas e APIs destinado à construção de integrações.

É importante verificar a disponibilidade de cada recurso e não confundir produtos comerciais específicos com funcionalidades existentes em todas as instalações Magento Open Source.

O incentivo econômico dessas empresas é relativamente claro: reduzir o custo de adoção e extensão de suas plataformas pode ampliar o número de comerciantes capazes de utilizá-las.

Para uma consultoria, entretanto, a redução do custo de determinada implementação pode pressionar serviços anteriormente comercializados principalmente pela quantidade de horas necessárias para realizá-la.

Isso não significa que toda integração se tornará trivial. Sistemas legados, regras de negócio particulares, qualidade de dados, restrições regulatórias e decisões arquiteturais continuam existindo.

Mas o valor de simplesmente conhecer a sequência de passos necessária para produzir uma implementação convencional pode sofrer pressão.

## Código mais barato, decisões mais importantes

Em meus próprios projetos, venho experimentando agentes de desenvolvimento, especificações e mecanismos de validação. Escrevi sobre parte dessa experiência em [Automatizando meus projetos com IA]({% post_url 2026-10-19-automatizando-meus-projetos-com-ia %}).

Uma das questões que essa experiência evidencia é que produzir código e resolver um problema não são necessariamente a mesma coisa.

Uma ferramenta pode gerar rapidamente uma implementação tecnicamente plausível. Ainda assim, é preciso determinar se ela representa corretamente a necessidade, preserva as regras existentes e introduz um nível de complexidade proporcional ao problema.

Em um sistema comercial, um erro de interpretação pode ser mais caro do que o tempo economizado na implementação.

Considere uma promoção que concede pontos ao consumidor por determinados itens. A dificuldade não está apenas em escrever uma classe que calcule pontos. É estabelecer quando esses pontos são concedidos, como são reservados, o que acontece em cancelamentos, quais operações devem ser idempotentes e como evitar que duas transações simultâneas violem as mesmas regras.

O conhecimento necessário para responder a essas perguntas pertence ao domínio, à arquitetura e à engenharia de confiabilidade.

Quanto mais barata se torna a produção de uma implementação, mais importante pode ser distinguir uma solução adequada de uma implementação desnecessária.

Isso não torna a capacidade de programar irrelevante. Pelo contrário: avaliar código, identificar problemas de concorrência, compreender contratos e corrigir falhas continuam exigindo conhecimento técnico.

## Como a demanda pode mudar

Não temos evidências suficientes para prever quantitativamente quantas vagas serão criadas ou eliminadas pelo comércio agêntico. É possível, entretanto, analisar quais atividades estão mais diretamente expostas à mudança.

| Atividade | Possível transformação |
| --- | --- |
| Implementação repetitiva de componentes visuais | Maior pressão por automação e reutilização |
| Storefronts convencionais | Revisão de escopo conforme os canais utilizados |
| Experiências digitais diferenciadas | Continuidade, com novas formas de interação |
| Backend e modelagem de domínio | Maior necessidade de capacidades reutilizáveis |
| Integração de plataformas | Novos contratos e protocolos comerciais |
| Engenharia de dados | Catálogos mais precisos e ofertas verificáveis |
| Segurança | Identidade, delegação e governança de agentes |
| Qualidade e observabilidade | Validação de ações, estados e efeitos transacionais |

A tabela representa uma hipótese sobre a redistribuição de investimentos, não uma previsão estatística do mercado de trabalho.

Existe um contraponto importante. A redução do custo de desenvolver software pode permitir que projetos anteriormente inviáveis se tornem economicamente interessantes. Uma empresa que não podia justificar a construção de um canal próprio pode passar a fazê-lo.

Portanto, maior produtividade não implica necessariamente menor volume total de trabalho. Tudo dependerá de quanto a demanda reage à redução de custo e de quais novas necessidades surgem.

## O futuro das consultorias de e-commerce

Imagine dois projetos.

No primeiro, uma empresa contrata uma consultoria para implementar um novo storefront, integrá-lo ao ERP e configurar seu checkout.

No segundo, a empresa contrata uma consultoria para tornar sua operação comercial acessível a diferentes canais humanos e agênticos, preservando regras de negócio, segurança, atribuição e consistência.

O segundo projeto pode até incluir um storefront. Mas seu objetivo não está limitado à construção daquele canal.

A mudança de escopo influencia a composição das equipes e a maneira como os projetos são avaliados. Em vez de contar exclusivamente telas e funcionalidades visíveis, o cliente pode avaliar a cobertura de capacidades comerciais, a confiabilidade das integrações, a facilidade de adicionar canais e o custo de manutenção.

Consultorias que possuem profundo conhecimento de operações comerciais podem encontrar oportunidades nessa transformação. Já empresas cujo diferencial consiste principalmente na execução repetitiva de customizações poderão precisar revisar seu posicionamento.

Isso não acontecerá de maneira uniforme. O parque instalado de sistemas tradicionais é grande, a adoção de novas tecnologias envolve custos e a transformação de uma operação comercial depende de muito mais do que a disponibilidade de um protocolo.

Durante um período considerável, provavelmente teremos a coexistência de projetos convencionais, modernizações headless e integrações agênticas.

## Uma oportunidade particularmente interessante no B2B

O comércio B2B oferece um exemplo de como a demanda de engenharia pode surgir em lugares diferentes daqueles que tradicionalmente associamos ao e-commerce.

Imagine um sistema de compras empresariais que identifica a necessidade de reposição de determinado insumo. Um agente consulta fornecedores homologados, compara condições negociadas e cria uma solicitação de compra sujeita às políticas de aprovação da empresa.

O fornecedor precisa oferecer informações precisas sobre preço por contrato, disponibilidade, quantidade mínima, prazos, crédito e entrega.

O problema não exige necessariamente uma experiência visual sofisticada. Exige integração confiável entre os domínios de procurement e venda.

O risco de uma operação incorreta também pode ser substancialmente maior do que o de uma recomendação equivocada de produto para um consumidor.

Por isso, identidade, limites de autorização, segregação de funções e auditoria são centrais.

Uma empresa especializada em Adobe Commerce B2B, por exemplo, pode possuir conhecimento relevante para construir essa infraestrutura. Mas precisará compreender como expor capacidades comerciais de maneira segura, sem transferir para o agente a responsabilidade por validar políticas de negócio.

## O que um desenvolvedor deveria estudar?

Não vejo necessidade de abandonar a especialização atual para começar novamente do zero.

Um desenvolvedor de e-commerce que compreende precificação, estoque, pedidos, pagamentos e integrações possui conhecimentos diretamente aplicáveis à nova arquitetura.

Eu priorizaria cinco conjuntos de competências.

Primeiro, modelagem de domínio. Entender quais regras são invariantes, quais responsabilidades pertencem a cada contexto e como representar estados comerciais de forma explícita.

Segundo, contratos de integração. APIs, esquemas, evolução de versões, idempotência, tratamento de erros, consistência e processamento assíncrono.

Terceiro, segurança e identidade. Autenticação de aplicações, autorização granular, delegação, gestão de credenciais e proteção de dados.

Quarto, engenharia de agentes. Compreender como modelos utilizam ferramentas, como representar capacidades e como limitar efeitos de uma interpretação incorreta. Isso inclui estudar protocolos como MCP, UCP e ACP sem assumir que todos serão necessários em cada projeto.

Quinto, validação. Testes de contrato, testes de integração, cenários de concorrência, avaliações de agentes e observabilidade de efeitos reais.

Uma estratégia prática seria construir uma integração pequena em uma plataforma que já conhecemos. Por exemplo, permitir que um agente consulte um catálogo, encontre produtos compatíveis com requisitos específicos e solicite a criação de um carrinho. A confirmação pode continuar sob controle humano.

Esse exercício permite investigar problemas reais sem depender de uma previsão sobre qual plataforma de IA dominará o mercado.

## O papel do arquiteto de software

A arquitetura não deveria ser entendida como a produção de diagramas cada vez mais elaborados para justificar a adoção de tecnologias novas.

Em uma transformação como esta, parte do valor do arquiteto consiste precisamente em evitar complexidade desnecessária.

Se a necessidade inicial é disponibilizar um catálogo consistente para um canal externo, talvez não seja necessário construir uma plataforma distribuída de agentes. Se a operação exige autorização financeira delegada, por outro lado, não basta expor um endpoint e confiar no comportamento do modelo.

A capacidade de identificar essa diferença possui valor econômico.

O arquiteto precisa conectar a necessidade comercial às propriedades técnicas que o sistema deve oferecer. Deve compreender os custos da solução, seus riscos, o impacto sobre a operação existente e as alternativas disponíveis.

Quanto mais rapidamente conseguimos gerar código, maior pode ser a quantidade de decisões arquiteturais que precisamos avaliar.

## Como acompanhar essa transformação sem depender de previsões

Acompanhar anúncios de ferramentas é útil, mas não deveria ser a única maneira de avaliar o mercado.

Para quem trabalha com e-commerce, interessa observar a participação dos canais agênticos no volume de pedidos, a evolução da documentação das plataformas, a disponibilidade regional de integrações e os requisitos que aparecem nos projetos contratados.

Também interessa acompanhar a composição dos investimentos: quanto é destinado à construção de interfaces, à integração de sistemas, à qualidade dos dados e à segurança.

No desenvolvimento assistido por IA, métricas como quantidade de código gerado são insuficientes. Lead time, defeitos em produção, custo de manutenção e resultado comercial são indicadores mais próximos do valor entregue.

É possível que parte das hipóteses discutidas nesta série não se concretize. A adoção pode ser mais lenta, consumidores podem preferir determinadas interfaces tradicionais e protocolos podem fragmentar-se em vez de convergir.

Esses cenários não invalidam a necessidade de construir capacidades comerciais bem delimitadas. Apenas modificam a velocidade e o alcance da transformação.

## Considerações finais

O debate sobre inteligência artificial e desenvolvimento de software frequentemente começa com uma pergunta: quantos desenvolvedores serão necessários quando uma máquina puder escrever código?

No e-commerce, acredito que precisamos acrescentar outra pergunta: que tipo de software será necessário quando uma máquina puder representar quem compra?

A primeira pergunta diz respeito ao processo de produção. A segunda diz respeito à finalidade e à arquitetura do produto.

Se parte das interfaces comerciais migrar para assistentes externos, os sistemas que sustentam a operação continuarão existindo. Poderão, inclusive, assumir novas responsabilidades.

Não acredito que a melhor resposta profissional seja tentar competir com modelos de inteligência artificial pela velocidade com que conseguimos escrever código. Acredito que seja ampliar nossa capacidade de compreender problemas, tomar decisões técnicas e construir sistemas confiáveis.

Durante duas décadas, desenvolvemos e-commerces para que pessoas pudessem comprar por meio de sistemas. Agora começamos a desenvolver sistemas para que outros sistemas possam comprar em nome das pessoas.

A tecnologia está modificando tanto o instrumento de trabalho quanto o objeto do nosso trabalho.

E talvez seja justamente nessa segunda transformação que estejam algumas das oportunidades mais interessantes para quem desenvolve software.

## Referências para aprofundamento

- [Adobe — fundamentos arquiteturais do comércio agêntico](https://experienceleague.adobe.com/en/docs/commerce/information-center/insights-and-guidance/architectural-foundations-agentic-commerce)
- [Shopify — Agentic Storefronts](https://help.shopify.com/pt-BR/manual/online-sales-channels/agentic-storefronts)
- [Universal Commerce Protocol](https://ucp.dev/)
- [Agentic Commerce Protocol](https://github.com/agentic-commerce-protocol/agentic-commerce-protocol)
- [Model Context Protocol](https://modelcontextprotocol.io/)
- [OWASP GenAI Security Project](https://genai.owasp.org/)
- [McKinsey — The automation curve in agentic commerce](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-automation-curve-in-agentic-commerce)

As interpretações sobre demanda profissional e posicionamento das consultorias são hipóteses analíticas do autor, não projeções quantitativas de emprego.
