---
layout: post
comments: true
title: "Quando a IA escolhe onde comprar, quem fica com o cliente?"
date: "2026-12-01 20:00:00 -0300"
permalink: /quando-a-ia-escolhe-onde-comprar/
categories:
  - tecnologia
  - e-commerce
tags:
  - inteligencia-artificial
  - e-commerce
  - tecnologia
  - mercado-digital
image: /assets/images/quando-a-ia-escolhe-onde-comprar/capa-quadrada.webp
editorial_cover: "quando-a-ia-escolhe-onde-comprar/capa.webp"
editorial_cover_alt: "Capa editorial: quando a IA escolhe onde comprar"
excerpt: "Como os agentes de inteligência artificial podem transformar a jornada de compra, redistribuir o poder econômico e redefinir o papel do e-commerce."
related_articles:
  - automatizando-meus-projetos-com-ia
  - minha-participacao-no-podcast-nerds-de-ti
---

Nos últimos meses, percebi uma mudança no meu próprio comportamento. Quando preciso pesquisar alguma informação, comparar produtos ou encontrar determinado serviço, cada vez menos recorro diretamente ao Google. Simplesmente peço à inteligência artificial.

A pesquisa continua acontecendo, os sites continuam existindo e as informações continuam sendo produzidas. O que mudou foi a maneira como acesso tudo isso. Em vez de pesquisar, navegar por diferentes páginas, filtrar informações e chegar a uma conclusão, delego boa parte desse trabalho a um agente de inteligência artificial. À primeira vista, parece apenas uma questão de conveniência, mas, quando analisamos os incentivos econômicos por trás dessa mudança, percebemos que suas consequências podem ser muito mais profundas, especialmente para o comércio eletrônico.

## A disputa pelo controle da informação

Durante mais de duas décadas, o Google ocupou uma posição privilegiada na economia digital. Ao organizar as informações disponíveis na internet, tornou-se um dos principais intermediários entre consumidores e empresas. Se uma pessoa queria comprar um produto, encontrar um serviço ou pesquisar determinado assunto, havia uma grande probabilidade de que sua jornada começasse no Google.

Essa posição permitiu à empresa construir um gigantesco negócio de publicidade. Em 2025, a Alphabet registrou US$ 402,8 bilhões em receita, dos quais aproximadamente US$ 294,7 bilhões vieram da publicidade. Somente a categoria Google Search & Other respondeu por US$ 224,5 bilhões. Esses números ajudam a compreender a dimensão econômica do que está em jogo: quem controla a descoberta de informações possui uma capacidade extraordinária de influenciar decisões de consumo.

<figure class="editorial-figure">
  <img src="{{ '/assets/images/quando-a-ia-escolhe-onde-comprar/receita-alphabet.webp' | relative_url }}" alt="Receita da Alphabet em 2025" width="2560" height="1440" loading="lazy">
  <figcaption>Fonte: <a href="https://www.sec.gov/Archives/edgar/data/1652044/000165204426000018/goog-20251231.htm">Alphabet — Form 10-K, exercício de 2025</a>. Percentual calculado sobre a receita total.</figcaption>
</figure>

Mas o que acontece quando o consumidor deixa de pesquisar diretamente no Google e passa a delegar essa tarefa à inteligência artificial? O Google não necessariamente deixa de participar do processo. Ele pode continuar sendo uma das fontes consultadas pelos agentes, mas existe uma diferença fundamental: pode continuar fornecendo a informação sem necessariamente controlar a interface pela qual ela chega ao consumidor.

Um agente de inteligência artificial pode consultar diferentes fontes, filtrar resultados e apresentar ao usuário uma seleção de alternativas. Isso não significa que a publicidade desapareça: a própria interface conversacional pode desenvolver mecanismos publicitários, separados das recomendações orgânicas. O ponto econômico é quem controla esse novo espaço de atenção. A atenção do consumidor, que durante anos foi monetizada pelos mecanismos de busca, começa a migrar para uma nova interface.

## O movimento estratégico da Cloudflare

É nesse contexto que iniciativas como o [Search for Agents, da Cloudflare](https://blog.cloudflare.com/search-for-agents/), merecem atenção. A proposta é permitir que sites disponibilizem mecanismos de busca otimizados para agentes de inteligência artificial. Em vez de navegar por diversas páginas, interpretar documentos HTML e extrair informações individualmente, um agente pode consultar um índice de conteúdo mantido pela infraestrutura da Cloudflare. Na prática, isso pode tornar a recuperação de informações mais eficiente, reduzindo o volume de dados processados e a quantidade de requisições necessárias.

<figure class="editorial-figure">
  <img src="{{ '/assets/images/quando-a-ia-escolhe-onde-comprar/search-for-agents.webp' | relative_url }}" alt="Diagrama de funcionamento do Search for Agents" width="2560" height="2212" loading="lazy">
  <figcaption>Elaboração própria, com base na <a href="https://developers.cloudflare.com/ai-search/how-to/search-for-agents/">documentação da Cloudflare</a>. A busca é por domínio, não pela web inteira.</figcaption>
</figure>

O aspecto mais interessante, porém, é estratégico. Enquanto o Google construiu seu negócio organizando informações de terceiros e monetizando a atenção dos usuários, a Cloudflare atua principalmente como fornecedora de infraestrutura. São modelos de negócio distintos, com incentivos econômicos igualmente distintos. Para a Cloudflare, tornar a comunicação entre agentes e sites mais eficiente pode representar uma expansão do mercado de infraestrutura digital. Para o Google, uma eventual redução da interação direta com sua interface tradicional representa um desafio ao seu modelo de monetização.

Isso não significa que a Cloudflare esteja construindo um concorrente direto do Google. Atualmente, a busca dentro de um domínio não resolve o problema da descoberta global de informações: um agente ainda precisa saber quais sites consultar. Mas imagine uma evolução dessa arquitetura, na qual milhares de sites disponibilizem seus próprios índices e uma infraestrutura de busca federada permita consultar essas fontes simultaneamente. Teríamos, potencialmente, uma arquitetura de busca concebida prioritariamente para máquinas, e não para pessoas. Essa possibilidade ainda é especulativa, mas ajuda a compreender a dimensão da transformação em curso.

## O que acontece com o e-commerce?

Durante décadas, o comércio eletrônico foi estruturado em torno de uma jornada relativamente previsível. O consumidor pesquisa um produto, encontra uma loja, acessa seu site, navega pelo catálogo, compara alternativas, adiciona produtos ao carrinho e finaliza a compra. Toda uma indústria foi construída para otimizar essas etapas: SEO, mídia paga, experiência do usuário, mecanismos de busca internos, sistemas de recomendação, personalização e estratégias de recuperação de carrinho.

Mas e se boa parte dessa jornada deixar de acontecer dentro do e-commerce? Imagine que eu queira comprar um kit de memória DDR5 de 64 GB para meu computador. Em vez de acessar diferentes lojas, pesquisar modelos, verificar compatibilidade com minha placa-mãe, comparar preços e calcular o frete, simplesmente solicito à minha inteligência artificial:

> Encontre um kit de memória compatível com meu computador, com boa reputação, pelo menor preço disponível em lojas brasileiras confiáveis.

O agente realiza a pesquisa, consulta diferentes comerciantes, analisa as especificações técnicas, compara as condições comerciais e apresenta as melhores alternativas. Depois de escolher o produto, recebo um link com o carrinho já montado, precisando apenas confirmar meus dados e realizar o pagamento.

<figure class="editorial-figure">
  <img src="{{ '/assets/images/quando-a-ia-escolhe-onde-comprar/jornada-de-compra.webp' | relative_url }}" alt="Comparação entre a jornada tradicional e a mediada por agentes de IA" width="2560" height="1706" loading="lazy">
  <figcaption>Elaboração própria. Cenário conceitual; a integração depende do lojista e do agente.</figcaption>
</figure>

Observe o que aconteceu: a descoberta do produto, a comparação, a análise e a decisão de compra ocorreram fora do ambiente do lojista. O e-commerce participou efetivamente apenas da etapa transacional. E talvez nem essa etapa permaneça necessariamente dentro do site no longo prazo.

## Uma transformação que já começou

Essa discussão não está restrita a um exercício de futurologia. Em setembro de 2026, segundo a Adobe Analytics, o tráfego originado por IA para varejistas norte-americanos cresceu 71% em relação ao ano anterior, e a receita por visita foi 83% superior à do tráfego não originado por IA. Isso é compatível com a hipótese de uma decisão de compra mais amadurecida, mas não demonstra causalidade nem representa necessariamente o mercado brasileiro.

<figure class="editorial-figure">
  <img src="{{ '/assets/images/quando-a-ia-escolhe-onde-comprar/receita-por-visita.webp' | relative_url }}" alt="Receita por visita: comparação entre tráfego convencional e originado por IA" width="2560" height="1440" loading="lazy">
  <figcaption>Fonte: <a href="https://business.adobe.com/blog/ai-traffic-higher-revenue-per-visit-retail-holiday">Adobe Analytics, outubro de 2026</a>. Varejo dos EUA, setembro de 2026. Comparação observacional.</figcaption>
</figure>

Iniciativas como o Universal Commerce Protocol (UCP), desenvolvido pelo Google e pela Shopify, e o Agentic Commerce Protocol (ACP), desenvolvido pela OpenAI e pela Stripe, procuram estabelecer mecanismos padronizados de comunicação entre agentes de inteligência artificial e plataformas comerciais. O objetivo é permitir que esses agentes interajam com catálogos, produtos, carrinhos e processos de checkout.

Em um primeiro momento, acredito que um modelo híbrido possa ganhar bastante espaço. A inteligência artificial assume a pesquisa, a comparação e a composição do carrinho, enquanto o consumidor finaliza a compra no ambiente do próprio comerciante. Esse modelo preserva parte da infraestrutura comercial existente e reduz a necessidade de transferir imediatamente toda a responsabilidade transacional para os agentes. Mas não devemos confundir a manutenção do checkout com a manutenção do relacionamento com o cliente. São coisas completamente diferentes.

## O mercado já começou a responder

Há uma diferença entre utilizar inteligência artificial para melhorar a operação de uma loja e permitir que um agente externo represente o comprador. A primeira iniciativa pode aumentar a produtividade sem alterar a distribuição de poder entre as empresas. A segunda modifica a própria fronteira do sistema comercial.

A [Shopify](https://help.shopify.com/pt-BR/manual/online-sales-channels/agentic-storefronts) trata assistentes como canais de distribuição. A [Amazon](https://www.aboutamazon.com/news/retail/amazon-shop-direct-external-stores), com o Shop Direct, explora a descoberta de produtos fora do próprio marketplace. O [Google](https://blog.google/products/ads-commerce/agentic-commerce-ai-tools-protocol-retailers-platforms/) investe em padrões de comércio agêntico. A [OpenAI](https://openai.com/index/powering-product-discovery-in-chatgpt/) procura melhorar a descoberta de produtos na interface conversacional.

Essas iniciativas não são equivalentes. A Shopify pode ampliar o mercado de seus clientes sem precisar ser a interface final do consumidor. A Amazon, ao contrário, tem motivos para preservar o acesso direto à demanda. O Google possui uma infraestrutura de busca e publicidade que pode ser integrada à nova jornada. A OpenAI pode exercer influência sobre a escolha mesmo quando a transação termina no site de outra empresa.

No Brasil, o paralelo mais útil é com a dependência de marketplaces e canais conversacionais. Uma empresa que vende por WhatsApp pode reduzir a importância de seu storefront sem eliminar a necessidade de uma infraestrutura comercial. Entretanto, existe uma diferença entre um assistente que trabalha para uma loja e um assistente contratado pelo consumidor para comparar várias lojas.

O caso Walmart merece atenção justamente porque contraria uma interpretação linear da mudança. Em março de 2026, a [Wired relatou uma revisão da estratégia de compras entre Walmart e OpenAI](https://www.wired.com/story/ai-lab-walmart-openai-shaking-up-agentic-shopping-deal/). A existência de uma integração técnica não assegura conversão, adoção ou preferência do consumidor. Precisamos distinguir capacidade de execução, comportamento observado e expectativa empresarial.

## Afinal, de quem é o cliente?

Imagine um consumidor que, durante anos, comprou produtos em uma determinada loja virtual. Ele conhece a marca, confia no atendimento e possui um histórico de compras naquele estabelecimento. Agora imagine que esse mesmo consumidor passe a delegar suas decisões de compra a um agente de inteligência artificial. A cada nova necessidade, o agente consulta diferentes fornecedores e recomenda aquele que apresenta as melhores condições, considerando as preferências do usuário.

A loja que anteriormente possuía um relacionamento direto com o consumidor passa a competir novamente a cada intenção de compra. A fidelidade pode deixar de estar concentrada no comerciante e passar a estar concentrada no assistente. O lojista continua investindo em estoque, logística, infraestrutura, atendimento e pós-venda, mas a capacidade de influenciar a decisão de compra passa, em parte, para outra empresa.

Existe um paralelo interessante com os marketplaces. Ao longo dos últimos anos, muitos comerciantes passaram a depender dessas plataformas para alcançar seus consumidores. Em troca do acesso à demanda, aceitaram pagar comissões e operar sob regras estabelecidas por terceiros.

Os agentes de inteligência artificial podem representar uma nova etapa desse processo de intermediação, com uma diferença importante: um mesmo agente pode acompanhar o consumidor em praticamente todas as suas decisões de consumo, independentemente da categoria de produto ou do estabelecimento comercial. O relacionamento com o consumidor passa a ser potencialmente muito mais abrangente do que aquele construído por um marketplace tradicional.

## O risco da comoditização do varejo

Se os agentes conseguirem comparar milhares de ofertas em questão de segundos, quais serão os critérios utilizados para recomendar determinado comerciante? Preço, prazo de entrega, reputação, qualidade do atendimento e política de devolução provavelmente farão parte dessa análise. Isso pode beneficiar comerciantes menores, que possuem operações eficientes, mas não dispõem dos mesmos orçamentos publicitários dos grandes varejistas. Por outro lado, também pode aumentar a pressão competitiva sobre preços e margens.

Quando o consumidor deixa de navegar individualmente pelas lojas, parte dos mecanismos tradicionais de diferenciação perde relevância. Uma excelente interface visual, por exemplo, tem pouco valor durante uma etapa da jornada em que nenhum ser humano acessa aquela interface. A diferenciação comercial precisa ser demonstrada por informações que os agentes consigam compreender e verificar.

Isso não significa que marcas fortes deixarão de existir. Confiança, exclusividade, qualidade e reputação continuarão sendo fatores importantes, mas a capacidade de transformar esses atributos em preferência comercial poderá depender cada vez mais de como eles são interpretados pelos agentes.

## A próxima transformação da arquitetura de e-commerce

Do ponto de vista tecnológico, essa mudança também exige uma revisão de prioridades. Durante anos, discutimos arquiteturas headless, API-first e composable commerce como formas de desacoplar a experiência do consumidor das operações comerciais. Os agentes de inteligência artificial dão uma nova dimensão a essa discussão: o frontend deixa de ser necessariamente uma interface desenvolvida e controlada pelo próprio comerciante. Ele pode ser um agente externo.

Nesse cenário, a qualidade dos dados do catálogo, a precisão das informações de estoque, a disponibilidade de preços atualizados e a confiabilidade das APIs passam a exercer uma influência ainda maior sobre a competitividade do negócio. Não basta disponibilizar produtos em uma página HTML. É necessário permitir que sistemas externos descubram esses produtos, compreendam seus atributos, consultem condições comerciais e, eventualmente, iniciem transações.

A adoção de protocolos abertos pode facilitar esse processo, mas também será necessário estabelecer mecanismos de autenticação, autorização, segurança e controle comercial. Os e-commerces precisarão atender a dois públicos distintos: seres humanos e agentes de inteligência artificial. E esses públicos possuem necessidades bastante diferentes.

Em [“Automatizando meus projetos com IA”]({% post_url 2026-10-19-automatizando-meus-projetos-com-ia %}), conto como venho usando agentes no desenvolvimento de um aplicativo com backend Magento Open Source. Ali eles atuam do lado de quem constrói o sistema; aqui, a mudança é o agente passar a representar quem compra.

## A intermediação não desaparece. Ela muda de mãos.

Existe uma tendência de interpretar a inteligência artificial como uma tecnologia capaz de eliminar intermediários. Mas a história da economia digital sugere que, muitas vezes, a tecnologia não elimina a intermediação: apenas modifica quem ocupa essa posição. O Google tornou-se um intermediário fundamental na descoberta de informações, enquanto os marketplaces assumiram um papel central nas transações comerciais. Agora, os agentes de inteligência artificial disputam uma posição potencialmente ainda mais abrangente: a intermediação das próprias decisões do consumidor.

Isso abre espaço para novos modelos de negócio, novas formas de publicidade, comissões comerciais e mecanismos de monetização. A questão é saber quem terá poder para estabelecer essas regras e quais alternativas estarão disponíveis aos comerciantes. Protocolos abertos e mecanismos descentralizados de descoberta podem contribuir para um ambiente mais competitivo, mas também é perfeitamente possível que a concentração de usuários em poucas plataformas de inteligência artificial produza novas relações de dependência econômica.

## O que devemos acompanhar daqui em diante?

Mais do que acompanhar anúncios de novos assistentes, interessa observar indicadores que permitam testar a hipótese deste artigo. Qual parcela das compras começa em agentes externos? Quantas dessas jornadas efetivamente resultam em pedidos? O custo de aquisição cai ou apenas migra para outro intermediário? O comerciante mantém acesso autorizado ao histórico necessário para atender seu cliente? E qual parcela da margem permanece com quem sustenta estoque, logística e pós-venda?

O tráfego referido por IA, embora interessante, não equivale ao volume de transações autônomas. Uma visita pode resultar de uma pesquisa informacional; um pedido atribuído a uma IA pode ter sido confirmado manualmente. Também existe um viés de seleção: quem chega a uma loja depois de pesquisar com um assistente pode já ter uma intenção de compra mais definida.

Na engenharia, deveríamos medir a cobertura de atributos essenciais do catálogo, a divergência de estoque entre canais, a latência das consultas comerciais e a taxa de falhas na criação de pedidos. Se os agentes efetivamente se tornarem um canal relevante, esses indicadores poderão explicar parte da competitividade que antes atribuíamos exclusivamente à experiência visual.

Uma infraestrutura preparada para agentes também precisa ser capaz de recusar ações. Um preço expirado, uma autorização insuficiente ou uma condição comercial incompatível não podem ser contornados por uma interpretação criativa do modelo. Essa é uma fronteira entre a inteligência probabilística e a execução determinística que merece uma discussão própria.

## Considerações finais

Não acredito que os sites de e-commerce desaparecerão. Assim como os mecanismos de busca não necessariamente deixarão de existir, as lojas virtuais continuarão desempenhando funções fundamentais na economia digital. O que pode mudar substancialmente é a posição que ocupam na jornada do consumidor.

Estamos passando de uma internet na qual as pessoas pesquisam, navegam e executam tarefas para uma internet na qual as pessoas expressam suas intenções e delegam parte da execução. Essa mudança pode parecer pequena quando observada sob a perspectiva da experiência do usuário, mas, sob a perspectiva econômica, pode representar uma profunda redistribuição de poder. Durante anos, os comerciantes investiram para atrair consumidores aos seus próprios ambientes digitais. Agora, talvez precisem competir pela preferência dos agentes que representam esses consumidores.

E isso nos leva novamente à pergunta inicial: **quando a inteligência artificial escolhe onde comprar, o comerciante continua sendo dono do relacionamento com o cliente ou se torna apenas um fornecedor dentro de uma cadeia comercial controlada por terceiros?**

A resposta a essa pergunta pode definir uma parte importante do futuro do comércio eletrônico.

Esta é a primeira parte de uma série sobre comércio agêntico. Nas próximas, pretendo discutir a disputa entre plataformas, os protocolos e a arquitetura necessários para atender agentes e, finalmente, as consequências para quem desenvolve esses sistemas.
