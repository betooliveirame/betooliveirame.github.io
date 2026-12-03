---
layout: post
comments: true
title: "Da arquitetura headless ao comércio agêntico"
permalink: /da-arquitetura-headless-ao-comercio-agentico/
categories:
  - tecnologia
  - e-commerce
tags:
  - arquitetura-de-software
  - inteligencia-artificial
  - comercio-agentico
  - api
excerpt: "Por que APIs não bastam para preparar uma plataforma comercial para agentes de inteligência artificial e quais responsabilidades passam a ocupar o centro da arquitetura."
related_articles:
  - quando-a-ia-escolhe-onde-comprar
  - automatizando-meus-projetos-com-ia
---

Durante anos, uma das discussões mais importantes na arquitetura de e-commerce foi como desacoplar a experiência de compra da operação comercial. O movimento headless surgiu em grande parte como resposta à necessidade de atender diferentes canais sem duplicar toda a lógica de negócio.

Mas há uma premissa que, mesmo em muitas arquiteturas headless, permaneceu praticamente intacta: alguém desenvolve a interface, define os fluxos de interação e determina antecipadamente como o usuário executará uma compra.

O comércio agêntico coloca essa premissa em questão.

Nos artigos anteriores desta série, discuti a transferência do poder de intermediação e os interesses das empresas que disputam a interface de decisão. Neste artigo quero explorar a consequência diretamente relacionada ao meu trabalho: como construir os sistemas que atendem uma jornada cujo fluxo pode ser determinado em tempo de execução por um agente externo?

## O que realmente mudou desde o headless?

Em uma arquitetura tradicional, uma aplicação comercial costuma reunir responsabilidades de apresentação e domínio. O consumidor navega por páginas de categoria, consulta produtos, adiciona itens ao carrinho e percorre um checkout. A interface e o backend podem compartilhar o mesmo ciclo de implantação.

Com o headless, separamos essas responsabilidades. Um aplicativo móvel e uma loja web passam a consumir serviços comuns. O domínio comercial pode continuar sendo implementado em um monólito modular ou distribuído por serviços; headless não implica microserviços.

A mudança resolve problemas importantes de evolução independente dos canais. Contudo, o frontend normalmente continua sendo um software desenvolvido para uma jornada conhecida. Uma equipe implementa a sequência de chamadas necessárias, define estados possíveis e traduz as respostas do backend para componentes visuais.

Um agente externo opera de outra forma. Pode receber uma intenção como “encontre um equipamento compatível com o que já possuo, entregue até sexta-feira e respeite meu orçamento”. A sequência de operações será construída a partir dessa intenção. Talvez precise consultar especificações, solicitar uma cotação, comparar condições de entrega e só depois iniciar uma operação de compra.

Não se trata de permitir que o agente ignore as regras comerciais. Trata-se de permitir que ele determine quais capacidades autorizadas utilizar e em que ordem, respeitando as precondições do domínio.

| Aspecto | Comércio tradicional | Headless | Comércio agêntico |
| --- | --- | --- | --- |
| Interface | Integrada à aplicação | Canal desacoplado | Pode pertencer a terceiros |
| Fluxo | Implementado no sistema | Implementado no cliente | Parcialmente planejado pelo agente |
| Contrato | Páginas e interfaces internas | APIs | APIs, semântica e protocolos |
| Autoridade | Usuário ou sessão | Usuário ou aplicação | Identidade e delegação verificáveis |
| Controle do negócio | Backend | Backend | Backend |

As três formas podem coexistir. A última não invalida as anteriores.

## API-first não significa agent-ready

É comum ouvir que uma plataforma já está preparada para agentes porque possui uma API GraphQL ou REST. Essas tecnologias são fundamentais, mas resolvem apenas parte do problema.

Uma API pode ser perfeitamente funcional quando utilizada por uma aplicação que conhece seus contratos. Essa aplicação sabe, por exemplo, que precisa criar um carrinho, consultar os métodos de entrega disponíveis e enviar as informações necessárias antes de confirmar o pedido.

Para um agente, a existência de um endpoint não esclarece automaticamente se a operação é permitida naquele contexto, quais condições precisam ser satisfeitas nem se uma resposta anterior permanece válida.

Considere uma operação aparentemente simples: consultar o preço de um produto. Qual preço? O preço público? O preço de um cliente autenticado? O preço negociado de um contrato B2B? O preço promocional condicionado à quantidade? O valor com impostos e frete?

Se esses conceitos não estiverem explicitados nos contratos, o agente pode interpretar uma informação correta de maneira incorreta.

A qualidade de uma API para agentes depende menos de quantos endpoints oferece e mais de quão precisamente representa as capacidades e restrições comerciais.

Essa não é uma exigência inteiramente nova. Bons contratos de APIs sempre foram importantes. O que muda é que parte do conhecimento anteriormente incorporado no código de um frontend precisa estar disponível em uma fronteira que possa ser interpretada por outros sistemas.

## Uma arquitetura de referência

Imagine uma plataforma existente, responsável por catálogo, precificação, estoque, carrinho e pedidos. Ela já atende um storefront e um aplicativo móvel. Não vejo motivo para começar uma transformação substituindo toda essa infraestrutura.

Uma abordagem incremental seria acrescentar uma fronteira de integração destinada a agentes:

```text
Website        App        Assistentes externos
   |            |                  |
   +------------+          Protocol adapters
          |                        |
          |                  Policy / identity
          |                        |
          +-------- Commerce application services
                             |
             Catalog | Pricing | Inventory
                    Cart | Orders | Payments
                             |
                    ERP | OMS | PIM | PSP
```

O adaptador traduz contratos externos para capacidades internas. A camada de políticas verifica identidade, escopo e autorização. Os serviços de aplicação coordenam as operações e o domínio permanece responsável por validar invariantes.

Essa é uma arquitetura conceitual, não uma recomendação de criar um microsserviço para cada caixa. Em uma implementação Magento, por exemplo, a fronteira pode inicialmente ser um módulo que utiliza contratos de serviço existentes. Em outro ambiente, pode ser um gateway independente.

O critério é preservar a lógica comercial em uma fronteira confiável e evitar que a adoção de cada novo protocolo produza uma segunda implementação de preços, promoções ou pedidos.

## A disputa dos protocolos

As iniciativas de padronização procuram reduzir o custo de integrar agentes com sistemas externos. Mas é importante não tratar todos os protocolos como concorrentes diretos.

| Protocolo | Problema que procura resolver |
| --- | --- |
| UCP | Interoperabilidade de capacidades comerciais |
| ACP | Interações comerciais e fluxos de checkout entre agentes e comerciantes |
| MCP | Acesso de aplicações de IA a ferramentas, recursos e contexto |
| A2A | Comunicação e colaboração entre agentes |
| AP2 | Evidências e autorização relacionadas a pagamentos iniciados por agentes |
| Trusted Agent Protocol | Identificação verificável de agentes comerciais |

O [Universal Commerce Protocol](https://ucp.dev/) e o [Agentic Commerce Protocol](https://github.com/agentic-commerce-protocol/agentic-commerce-protocol) atuam mais diretamente na comunicação comercial. O [Model Context Protocol](https://modelcontextprotocol.io/) possui uma finalidade mais ampla: permitir acesso estruturado a ferramentas e recursos. O [A2A](https://a2a-protocol.org/) aborda a comunicação entre agentes. Iniciativas como AP2 e [Trusted Agent Protocol da Visa](https://developer.visa.com/docs/trusted-agent-protocol) tratam de partes relacionadas à confiança e autorização.

Os contratos evoluem e podem possuir sobreposições. Antes de implementar qualquer um deles, é preciso consultar a versão efetivamente suportada pelo canal pretendido. Um protocolo publicado não significa que todos os comerciantes, países ou provedores de pagamento possam utilizá-lo.

Também não considero razoável implementar todos os protocolos antecipadamente. O custo de integração precisa ser justificado por um caso real de distribuição.

Uma fronteira interna bem definida torna possível substituir ou acrescentar adaptadores sem modificar indiscriminadamente o núcleo comercial.

## O catálogo como contrato semântico

Durante anos, tratamos atributos de produtos como elementos importantes para navegação, filtros e composição de páginas. Um agente acrescenta uma exigência: a informação precisa ser suficientemente precisa para sustentar uma decisão.

Imagine um kit de memória DDR5. O título comercial pode ser excelente para uma pessoa familiarizada com o produto, mas não esclarecer se é composto por dois módulos, qual padrão de perfil de desempenho utiliza, qual sua latência ou quais são as limitações de compatibilidade.

Um agente não deveria inferir esses dados exclusivamente a partir de textos promocionais.

Informações como identificadores de produto, atributos normalizados, unidades de medida, variantes, disponibilidade e condições comerciais tornam-se essenciais. A distinção entre uma entidade de produto e uma oferta específica também importa: dois comerciantes podem vender o mesmo produto com prazos e condições diferentes.

PIMs, ERPs e serviços de catálogo passam a ter uma relação mais direta com a qualidade da experiência de compra mediada por software.

Isso não significa que um catálogo completo garantirá uma recomendação. O agente pode utilizar critérios de classificação que o comerciante desconhece. Mas um catálogo inconsistente reduz a capacidade de avaliar corretamente a oferta.

## Preço e estoque são fatos temporais

Há uma diferença fundamental entre recuperar uma informação e assumir um compromisso comercial.

Um agente pode descobrir que determinado produto custava R$ 200 quando consultou um índice. Isso não significa que o comerciante deva aceitar uma compra por R$ 200 horas depois. Estoque, preço e frete podem mudar.

Uma implementação deve distinguir a descoberta de uma oferta da criação de uma cotação ou sessão transacional. Uma cotação pode possuir identificador, prazo de validade, moeda, composição de valores, condições de entrega e requisitos de autenticação.

Na confirmação do pedido, o backend deve revalidar os dados relevantes. Se alguma condição mudou, a resposta precisa ser inequívoca e permitir que o agente solicite nova autorização ao comprador quando necessário.

Cache é útil para descoberta. Não pode se transformar inadvertidamente na autoridade final sobre preço ou estoque.

O mesmo vale para reservas. Uma consulta de disponibilidade não deve ser confundida com uma reserva de unidade física. O domínio precisa definir quando o estoque é comprometido e como reservas expiradas são liberadas.

## O modelo não deve decidir as regras do negócio

Modelos de linguagem são úteis para interpretar solicitações ambíguas. Sistemas transacionais, por sua vez, precisam preservar propriedades determinísticas.

Não quero que um agente interprete uma regra de promoção e decida qual desconto aplicar. Quero que ele solicite ao serviço comercial o cálculo de um desconto para determinado carrinho. O motor de preços será responsável pelo resultado.

Não quero que um agente determine se um cliente possui crédito suficiente com base em uma descrição textual. Quero que a política comercial e o sistema financeiro autorizem ou recusem a operação.

O modelo pode sugerir um plano. As ferramentas executam apenas ações permitidas. Essa separação deve existir no código, e não apenas em uma instrução de prompt.

Em termos de arquitetura, isso envolve contratos tipados, validação de entrada, controle de autorização por operação, restrições de estado e respostas de erro suficientemente específicas para orientar uma nova tentativa segura.

## Identidade, delegação e responsabilidade

Autenticar um agente não significa provar que ele possui autorização para comprar em nome de uma pessoa.

Precisamos separar três perguntas: quem opera o agente, qual pessoa ou organização ele representa e quais ações foram efetivamente autorizadas.

Imagine que um usuário permita uma compra até R$ 500. Essa autorização deveria especificar se inclui frete, se permite substituição de produtos, qual sua validade e se pode ser utilizada mais de uma vez.

O backend não deve confiar em uma mensagem textual afirmando que o comprador autorizou determinada operação. Precisa verificar a autoridade por meio dos mecanismos de autenticação, delegação e pagamento aplicáveis.

O princípio de menor privilégio continua válido. Um agente autorizado a consultar catálogo não necessita de acesso a dados administrativos, históricos de outros clientes ou operações de cancelamento de pedidos.

Uma consequência importante é a necessidade de revogação. Se o usuário alterar suas preferências ou retirar uma autorização, o sistema precisa reconhecer a mudança antes de executar novas ações.

Também é necessário considerar o tratamento de dados pessoais sob a LGPD: finalidade, minimização, retenção e acesso a informações não deixam de importar porque o consumidor utiliza um assistente.

## Idempotência, falhas e consistência

Uma jornada executada por um agente envolve múltiplos sistemas e pode falhar de maneiras que não são visíveis em um checkout tradicional.

Suponha que uma requisição de confirmação de pedido alcance o backend, seja processada com sucesso, mas a resposta se perca por uma falha de rede. O agente poderá tentar novamente. Sem um contrato idempotente, existe o risco de criar dois pedidos.

Esse problema já existe em integrações convencionais. O comércio agêntico aumenta a importância de resolvê-lo sistematicamente.

Uma chave de idempotência associada à operação e ao contexto autorizado permite retornar o resultado de uma execução anterior, em vez de repetir o efeito comercial. Reutilizar a mesma chave com parâmetros diferentes deve ser tratado como conflito.

Em operações distribuídas entre pedido, estoque e pagamento, também precisamos considerar estados intermediários e compensações. Se a autorização financeira for concedida, mas a criação do pedido falhar, o sistema precisa possuir uma estratégia explícita para reconciliação ou reversão.

Essas responsabilidades pertencem à aplicação comercial, não ao agente que utiliza seus serviços.

## Segurança: de bloquear bots a reconhecer agentes legítimos

Historicamente, ferramentas de proteção de e-commerce procuraram impedir automações abusivas. Scraping agressivo, ataques a formulários, uso indevido de cupons e compras automatizadas representam problemas reais.

Agora, uma parte do tráfego automatizado pode representar consumidores legítimos. Isso não significa desabilitar WAFs, CAPTCHAs ou limites de requisição indiscriminadamente.

Significa criar fronteiras apropriadas para automações autorizadas, distinguindo descoberta pública de capacidades protegidas.

Existe ainda um risco específico da utilização de modelos: uma descrição de produto pode conter conteúdo que tente induzir um agente a executar ações não autorizadas. Esse problema é conhecido como prompt injection indireta.

Dados retornados por um catálogo precisam ser tratados como dados, não como instruções privilegiadas. Nenhuma descrição de produto deveria ampliar a autoridade de uma ferramenta. A segurança precisa ser aplicada no servidor mesmo quando o agente interpreta incorretamente o conteúdo.

O [OWASP GenAI Security Project](https://genai.owasp.org/) oferece referências para estudar ameaças dessa natureza.

## Observabilidade para uma jornada que não controlamos

Em um site convencional, conseguimos associar uma sequência de eventos a uma sessão de navegação. Em uma arquitetura agêntica, parte dessa sequência pode ocorrer em infraestrutura externa.

Não precisamos capturar o raciocínio privado do modelo para auditar uma transação. Precisamos registrar informações operacionais suficientes: identidade verificável, autorização, operação solicitada, parâmetros relevantes, identificadores de correlação, resultado e eventos de negócio.

O rastreamento distribuído pode utilizar padrões como [OpenTelemetry](https://opentelemetry.io/) para correlacionar requisições. Um registro de auditoria comercial deve, entretanto, possuir requisitos próprios de integridade, acesso e retenção.

A partir dessa instrumentação, podemos acompanhar indicadores como divergência de preço, falhas de autorização, expiração de cotações, duplicidades evitadas e pedidos reconciliados.

O desafio não é observar cada token gerado por um modelo. É garantir que possamos explicar o que ocorreu com uma operação comercial.

## Uma perspectiva brasileira

É importante não importar de maneira acrítica uma arquitetura concebida para outro mercado.

No Brasil, Pix, parcelamento, cálculo de frete, emissão fiscal, políticas de troca e diferentes modalidades de entrega integram o domínio comercial. Um protocolo internacional não elimina essas regras.

Considere uma compra parcelada. O agente precisa distinguir valor à vista, valor total financiado, número de parcelas, encargos e elegibilidade. Isso exige um contrato que não esconda condições importantes atrás de componentes visuais.

Da mesma forma, um Pix pode envolver expiração, confirmação assíncrona e conciliação. A experiência conversacional pode informar o andamento, mas o estado do pagamento deve vir de uma fonte transacional confiável.

A arquitetura precisa acomodar as características do mercado em vez de tentar forçá-las a caber em um modelo simplificado de checkout.

## Como começar sem reescrever o e-commerce

Minha sugestão seria começar com uma capacidade pequena e verificável.

Primeiro, identificar um caso de uso real, como descoberta de produtos ou criação de um carrinho que será confirmado pelo próprio consumidor. Depois, avaliar a qualidade dos contratos existentes, os dados necessários e a integração exigida pelo canal.

Somente quando houver uma necessidade concreta de executar pagamentos ou pedidos de maneira delegada, acrescentar os controles correspondentes.

É possível evoluir gradualmente:

1. Expor informações de catálogo consistentes.
2. Disponibilizar consultas atualizadas de condições comerciais.
3. Permitir composição de carrinho com confirmação humana.
4. Implementar ações delegadas com identidade e autorização verificáveis.

Cada etapa precisa demonstrar valor e possuir critérios de validação. Não há razão para construir antecipadamente uma infraestrutura distribuída complexa se um módulo bem delimitado resolve o primeiro problema.

## Considerações finais

Não vejo o comércio agêntico como uma substituição automática da arquitetura headless. Vejo uma mudança na fronteira de interação com o domínio comercial.

Antes, desenvolvíamos APIs para aplicações cujos fluxos eram conhecidos. Agora, precisamos considerar consumidores de APIs capazes de construir seus próprios fluxos.

Essa mudança torna mais importantes fundamentos que a engenharia conhece há décadas: contratos, modelagem de domínio, segurança, consistência, idempotência e observabilidade.

A inteligência artificial é nova nessa relação. A responsabilidade de construir sistemas confiáveis não é.

No próximo artigo, quero discutir o que essa transformação significa para o mercado de desenvolvimento de e-commerce. Se parte da experiência de compra passar a ser construída por terceiros, onde estará a demanda pelo nosso trabalho?

## Referências técnicas

- [Universal Commerce Protocol](https://ucp.dev/)
- [Google — documentação de integração UCP](https://developers.google.com/merchant/ucp)
- [Agentic Commerce Protocol](https://github.com/agentic-commerce-protocol/agentic-commerce-protocol)
- [Model Context Protocol](https://modelcontextprotocol.io/)
- [Agent2Agent Protocol](https://a2a-protocol.org/)
- [Google — guia de protocolos para agentes](https://developers.googleblog.com/developers-guide-to-ai-agent-protocols/)
- [Visa — Trusted Agent Protocol](https://developer.visa.com/docs/trusted-agent-protocol)
- [Adobe — fundamentos arquiteturais do comércio agêntico](https://experienceleague.adobe.com/en/docs/commerce/information-center/insights-and-guidance/architectural-foundations-agentic-commerce)
- [OWASP GenAI Security Project](https://genai.owasp.org/)
- [OpenTelemetry](https://opentelemetry.io/)
