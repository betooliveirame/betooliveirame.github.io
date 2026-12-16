---
layout: post
comments: true
title: "Nubank, Mastercard e Getnet — os agentes chegaram ao dinheiro"
date: "2026-12-15"
permalink: /nubank-mastercard-e-getnet-os-agentes-chegaram-ao-dinheiro/
categories:
  - tecnologia
  - e-commerce
tags:
  - inteligencia-artificial
  - comercio-agentico
  - e-commerce
image: /assets/images/nubank-mastercard-e-getnet-os-agentes-chegaram-ao-dinheiro/capa.webp
editorial_cover: "nubank-mastercard-e-getnet-os-agentes-chegaram-ao-dinheiro/capa.webp"
editorial_cover_alt: "Dois módulos de memória DDR5 ligados pelo símbolo de um agente de IA a um celular com um Pix de R$ 1.480 aguardando aprovação."
excerpt: "Se eu pedir a um agente de IA um kit de 2 × 32 GB e ele me mandar um Pix pra aprovar, como vou saber quantos módulos vêm na caixa?"
related_articles:
  - quando-a-ia-escolhe-onde-comprar
---

Faz algum tempo que eu deleguei a um agente de IA uma tarefa bem específica: encontrar uma boa oferta de memória DDR5 para o meu computador. Quero 64 GB, em dois módulos de 32 GB, compatíveis com a minha placa-mãe. E já avisei que tem marketplace que eu prefiro deixar de fora.

Hoje, quando o agente encontra uma oferta, ele me manda o link. Eu abro a página, confiro o modelo e decido se vale a pena comprar.

Agora imagine que eu mude só o final da instrução:

> Se encontrar por até R$ 1.500, com o frete incluído, deixe o pagamento pronto pra eu aprovar.

Vamos supor que apareça no meu celular uma solicitação de Pix de R$ 1.480 para uma loja que eu conheço. O preço está dentro do combinado. A loja também. Eu aprovo.

Dois dias depois, chega um único módulo de 64 GB.

Onde foi que eu aprovei essa troca?

## O agente prepara o Pix. Eu aprovo.

Em 14 de dezembro, o Nubank [anunciou](https://nu.com/pt/sala-de-imprensa/companhia/clientes-do-nubank-ja-podem-usar-agentes-de-ia-para-consultar-a-conta-e-preparar-pagamentos-online){:target="_blank" rel="noopener noreferrer"} o [Nubank para IAs](https://nu-mcp.nubank.com.br/){:target="_blank" rel="noopener noreferrer"}. A liberação começou com parte dos clientes Croma e Ultravioleta. Quem já tem acesso pode autorizar um assistente externo a consultar informações da conta, preparar pagamentos via Pix ou fazer as duas coisas.

Se eu quiser saber quanto gastei com equipamentos de informática este ano, por exemplo, posso liberar a consulta às movimentações da conta e às faturas do cartão. Também posso compartilhar o saldo e os limites do cartão. Agora, pra comprar a memória, o que me interessa é a outra permissão. Por enquanto, o assistente só pode preparar pagamentos via Pix em lojas online compatíveis. Não dá pra fazer um Pix pra outra pessoa, pagar com cartão ou contratar um empréstimo por esse caminho.

Os R$ 1.500 que combinei com o agente na conversa são o meu orçamento pra memória. No app do Nubank, posso definir outros dois limites: quanto o assistente pode solicitar por pagamento e por dia. Mesmo que os R$ 1.480 caibam nos dois, ainda preciso conferir o estabelecimento e o valor e aprovar o Pix com a minha senha. Pelo app, também posso acompanhar a atividade do assistente e revogar o acesso quando quiser.

No [guia de conexão do Nubank](https://nu-mcp.nubank.com.br/agents.md){:target="_blank" rel="noopener noreferrer"}, um detalhe me chamou a atenção. O banco disponibilizou seu próprio servidor MCP (*Model Context Protocol*). É por esse protocolo aberto que o assistente que eu já uso pode enviar ao banco uma solicitação de pagamento.

<figure class="editorial-figure">
  <img src="{{ '/assets/images/nubank-mastercard-e-getnet-os-agentes-chegaram-ao-dinheiro/nubank-para-ias.webp' | relative_url }}" alt="O agente pesquisa ofertas de até R$ 1.500 e solicita o Pix via MCP. O app do Nubank mostra a loja e o valor de R$ 1.480. O cliente aprova com a senha e o agente conclui a compra." width="1280" height="1050" loading="lazy">
  <figcaption>Fluxo conceitual que desenhei a partir do guia e do comunicado do Nubank. As setas mostram as ações de cada participante, sem representar as chamadas internas do banco.</figcaption>
</figure>

O guia explica como conectar o ChatGPT, o Claude e até o Codex. Pra quem usa o Codex pelo terminal, o próprio Nubank documentou estes dois comandos. O primeiro cadastra o servidor remoto. O segundo inicia a autenticação, caso ela ainda esteja pendente.

```bash
codex mcp add nubank --url https://mcp.nubank.com.br/mcp
codex mcp login nubank
```

A conexão usa HTTPS e a autorização é feita via OAuth. Se aparecer um QR Code no computador, posso escaneá-lo com o celular. É no app do banco que eu escolho as permissões e autorizo a conexão.

## O que torna uma loja compatível?

Depois de ler o guia, eu já sabia qual endereço cadastrar no Codex. Mas fiquei sem resposta pra uma pergunta que imagino ouvir de um lojista:

> Beto, minha loja roda em Magento e já aceita Pix. O que eu preciso mudar pra esse agente conseguir comprar aqui?

Imagine que eu tenha chegado ao fim do checkout dessa loja. O pedido já existe, o estoque está reservado e, na tela, aparece o código Pix Copia e Cola. Hoje eu copio esse código, abro o aplicativo do banco e colo lá. Na compra pelo assistente, o que faz o papel desse copiar e colar?

Se o servidor MCP do Nubank aceitar o mesmo código que o checkout já gera e o agente conseguir obtê-lo, talvez a loja nem precise de um módulo específico do Nubank para IAs. O Magento continuaria cuidando do catálogo, do preço, do estoque, do pedido e da cobrança. Eu poderia fazer a compra inteira conversando com o assistente, sem ver uma única tela da loja.

**Essa é uma hipótese.** O guia e o comunicado não dizem se o agente envia o Pix Copia e Cola (BR Code), quais dados as ferramentas do servidor exigem ou como o banco identifica uma loja compatível.

E tem uma situação que eu levaria pra primeira conversa com o time de desenvolvimento. Aprovei o Pix, voltei pra conversa e o assistente ainda está esperando uma resposta. Na loja, o pedido continua como “aguardando pagamento”. A cobrança está prestes a expirar. Se eu disser “tenta de novo”, o que exatamente ele vai tentar de novo?

Consultar o andamento daquele pedido é uma coisa. Gerar outra cobrança é outra. Antes de colocar isso em produção, eu gostaria de entender como a loja e o agente recebem a confirmação do Pix e como reconhecem uma segunda tentativa da mesma operação sem duplicar o pedido ou a cobrança.

O Pix é instantâneo, mas, do ponto de vista da loja, a confirmação do pagamento costuma ser assíncrona. Quando o checkout pede ao provedor de pagamentos que gere a cobrança de R$ 1.480, o que ele recebe de volta é um código pra eu pagar. Eu ainda posso levar cinco minutos pra abrir o app do banco ou até desistir da compra. Quando eu pago, é comum o provedor avisar a loja por meio de um *webhook*. Aí sim ela pode atualizar o pedido.

<figure class="editorial-figure">
  <img src="{{ '/assets/images/nubank-mastercard-e-getnet-os-agentes-chegaram-ao-dinheiro/pix-webhook.webp' | relative_url }}" alt="A loja solicita a cobrança de R$ 1.480, recebe o código Pix e mantém o pedido aguardando pagamento. Cinco minutos depois, o cliente paga no app do banco. O provedor avisa a loja por webhook. A loja confere a cobrança e marca o pedido como pago." width="1280" height="1080" loading="lazy">
  <figcaption>Neste exemplo, o provedor devolve o código Pix na resposta ao checkout. A confirmação chega depois, por webhook, mesmo que eu já tenha fechado a página da loja.</figcaption>
</figure>

Com o cartão de crédito, em muitos checkouts, a loja já sabe se o emissor autorizou ou recusou a transação na resposta à própria solicitação. É a parte síncrona do processo. A autorização pode vir na hora, mesmo que a captura aconteça depois e a loja também receba atualizações por *webhook*.

<figure class="editorial-figure">
  <img src="{{ '/assets/images/nubank-mastercard-e-getnet-os-agentes-chegaram-ao-dinheiro/cartao-autorizacao-captura.webp' | relative_url }}" alt="A loja solicita autorização para cobrar R$ 1.480 no cartão e recebe a aprovação do emissor na mesma resposta. Quando o pedido está pronto para envio, a loja solicita a captura. O provedor confirma a captura por webhook e a loja atualiza o pagamento." width="1280" height="1080" loading="lazy">
  <figcaption>Neste exemplo, a loja já sabe no checkout que o emissor autorizou a compra. Só quando o kit está pronto pra envio é que ela pede a captura, ou seja, a efetivação da cobrança.</figcaption>
</figure>

Minha hipótese é que essa separação entre gerar a cobrança e confirmar o pagamento ajude a explicar por que o Nubank começou só pelo Pix. A loja que já trabalha assim está preparada pra esperar enquanto eu saio do checkout e abro o app do banco. No exemplo da memória, a diferença é que, em vez de voltar pra página da loja, eu volto pra conversa com o agente.

## E do lado de quem vende?

A Getnet e a Mastercard partiram de outra ponta do problema. As duas empresas anunciaram a integração da plataforma de APIs da Getnet com o [Mastercard Agent Pay](https://www.mastercard.com/br/pt/business/artificial-intelligence/mastercard-agent-pay.html){:target="_blank" rel="noopener noreferrer"} para que lojistas possam aceitar compras conduzidas por agentes.

No exemplo do Pix, pedi ao agente que deixasse o pagamento pronto pra eu aprovar. Agora imagine que eu autorize o agente a fazer o pedido com meu cartão, desde que respeite as condições que defini. É aí que entra o Agent Pay: ele identifica o agente, verifica se tem autorização pra comprar em meu nome e valida se a transação corresponde ao que autorizei.

<figure class="editorial-figure">
  <img src="{{ '/assets/images/nubank-mastercard-e-getnet-os-agentes-chegaram-ao-dinheiro/agent-pay.webp' | relative_url }}" alt="O agente consulta a oferta, faz o pedido com o lojista e inicia o pagamento diretamente no servidor MCP da Getnet. A Getnet encaminha a transação à Mastercard. O Agent Pay identifica o agente e valida a intenção de compra. A Mastercard repassa a decisão do emissor à Getnet, que retorna o resultado ao agente. O agente confirma a compra de R$ 1.480 ao cliente. Separadamente, o lojista atualiza o pedido após confirmar o pagamento." width="1280" height="1840" loading="lazy">
  <figcaption>Fluxo ilustrativo de uma integração com o <a href="https://docs.globalgetnet.com/pt/products/agentic-commerce/mcp-ai-toolkit" target="_blank" rel="noopener noreferrer">MCP AI Toolkit da Getnet</a>.</figcaption>
</figure>

No diagrama, coloquei o agente de IA e o backend da loja dentro do mesmo retângulo porque imaginei um lojista que oferece seu próprio assistente. Mas, como explica a [reportagem do E-Commerce Brasil](https://www.ecommercebrasil.com.br/noticias/checkout-com-agentes-de-ia-getnet-mastercard){:target="_blank" rel="noopener noreferrer"}, o lojista pode aproveitar a infraestrutura que já tem com a Getnet. Ele não precisa desenvolver um assistente próprio pra receber pedidos feitos por agentes externos.

Agora, se o Agent Pay valida a intenção de compra, como é que eu ainda poderia receber a memória errada?

Eu começaria comparando a instrução que dei ao agente com os dados disponíveis pra validação. Se a única informação sobre a memória que chega a essa etapa for “DDR5, 64 GB”, tanto o kit de dois módulos quanto o módulo avulso atendem à descrição. Só um deles atende ao que eu pedi.

**Em que momento os dois módulos de 32 GB viraram apenas 64 GB?**

Se você leu [Quando a IA escolhe onde comprar, quem fica com o cliente?](https://betooliveira.com/quando-a-ia-escolhe-onde-comprar/){:target="_blank" rel="noopener noreferrer"}, talvez se lembre desse mesmo kit de memória DDR5. Naquele exemplo, o agente comparava as ofertas de várias lojas e me mandava um link com o carrinho já montado. Eu estava interessado em entender quem ficava com o cliente quando a escolha da loja acontecia fora do site. E acabei dando uma coisa por certa: que o agente tinha colocado a memória certa no carrinho.

Naquele artigo, falei de duas iniciativas que procuram padronizar a comunicação entre agentes e plataformas de e-commerce: o Universal Commerce Protocol (UCP) e o Agentic Commerce Protocol (ACP). É uma conversa diferente daquela entre o assistente e o banco via MCP. Nas fontes do Nubank que consultei, não encontrei confirmação de que o fluxo de compra use UCP, ACP ou o Agent Payments Protocol (AP2).

Agora, se eu perguntar à loja quantas unidades daquele produto há no meu carrinho, a resposta pode ser “uma”. E está certíssima. Eu quero comprar um kit. A informação de que preciso é outra: quantos módulos vêm nessa unidade?

Essa é uma distinção que eu teria que fazer lá atrás, no cadastro do produto. Posso integrar o carrinho da minha loja a um desses protocolos e continuar sem ter um campo no catálogo que responda à pergunta.

## A informação estava na foto

Imagine dois produtos cadastrados com o mesmo título, “Memória DDR5 64 GB”. No primeiro, o fabricante escreveu “2 × 32 GB” na embalagem. Dá pra ler na segunda foto da galeria. No outro, a descrição no site informa que é um módulo de 64 GB. Na API da loja, os dois têm códigos diferentes, mas, sobre a capacidade, só aparece o total.

Quem olha a foto talvez perceba a diferença. Um agente que receba apenas esses dados da API não tem como tirar essa conclusão com segurança. Nessa hora, eu gostaria que ele me dissesse: “Não consegui confirmar quantos módulos vêm na caixa.”

Se eu estivesse revisando esse e-commerce amanhã, começaria com um teste bem simples. Pegaria os dois códigos de produto, consultaria a API de catálogo e tentaria escolher o certo sem abrir o site.

Depois, faria a mesma consulta no carrinho. Já vi muita discussão sobre o que precisa aparecer na página de produto. Aqui, a pergunta é se a informação que decidiu a compra sobrevive até a última etapa.

## O que eu gostaria de ver antes do Pix

Eu ficaria bem mais confortável se, antes de me mandar para o banco, o assistente me mostrasse algo assim:

> Encontrei o kit de 2 × 32 GB DDR5. A loja confirmou o código do fabricante. O kit custa R$ 1.450 e o frete para Santo André sai por R$ 30. A entrega está prevista para sexta-feira. Total de R$ 1.480.

Isso é uma sugestão de experiência, não uma reprodução da tela do Nubank. E tem um detalhe técnico que eu faria questão de discutir com o time. Se o kit esgotar enquanto eu decido, o que acontece com essa oferta?

Minha regra seria simples. Se mudar o produto, o vendedor, o prazo combinado ou o valor, o agente precisa voltar e me mostrar o que mudou. A loja deveria conseguir recuperar a versão do pedido que eu vi.

Pense no que isso significa pra quem vai me atender se chegar um único módulo de 64 GB. Se o pedido diz “2 × 32 GB”, já temos uma pista de onde começar a investigar. Se diz só “64 GB”, vou ter que procurar na conversa com o agente a prova de que pedi um kit.

Numa [pesquisa da Opinion Box encomendada pela NeoAssist](https://www.ecommercebrasil.com.br/noticias/acesso-a-um-humano-e-o-que-faz-51-confiarem-em-uma-ia-de-compras-revela-estudo){:target="_blank" rel="noopener noreferrer"}, 11% dos 1.170 internautas brasileiros entrevistados disseram ter recebido um produto errado ou diferente do anunciado nos três meses anteriores. E, pra 51% dos entrevistados, poder falar com uma pessoa a qualquer momento era o fator mais importante pra confiar numa IA de compras.

Eu até pediria ao mesmo agente que comprou a memória pra abrir a solicitação de troca. Mas, se a loja respondesse que entregou exatamente o que consta no pedido, eu ia querer falar com alguém que pudesse ver tanto o que pedi ao agente quanto o que chegou ao sistema da loja.

Durante anos, uma das perguntas mais frequentes em projetos de e-commerce foi quantos cliques dava para tirar do checkout. Agora estou interessado em um clique que talvez faça falta.

Quando eu abro o link que o agente me manda, aproveito pra olhar a segunda foto. Se eu parar de abrir o link, quem vai conferir a caixa?

É por isso que, lá no começo, eu perguntei onde tinha aprovado a troca. Talvez ninguém tenha trocado o produto. O módulo avulso pode ter ido parar no carrinho desde o início. E, ao aprovar o Pix, eu só conferi a loja e o valor.

Agora vamos supor que o agente tenha feito essa parte direitinho. Encontrou o kit de 2 × 32 GB, conferiu o código do fabricante e calculou o frete pra Santo André. Só que duas lojas oferecem exatamente o mesmo kit, pelo mesmo preço, com entrega na sexta-feira.

Qual das duas vai aparecer na solicitação de Pix que eu recebo no celular?

## Quem vai controlar a jornada de compra?

Se eu abrir o aplicativo da Amazon e pedir à Alexa para Compras que encontre aquele kit de memória, já fiz uma escolha importante antes mesmo de começar a pesquisa. **Escolhi onde procurar.**

O Mercado Livre também vem testando seu assistente de compras. Nos dois casos, eu entro no marketplace e, lá dentro, peço ajuda pra escolher o produto e o vendedor.

O mesmo vale pro exemplo que desenhei no diagrama da Getnet com a Mastercard. Se eu entrar na loja de informática onde costumo comprar e conversar com o assistente dela sobre a compatibilidade da memória com a minha placa-mãe, já escolhi até o lojista.

Com o Nubank, posso conectar à minha conta um assistente que eu já uso e pedir que ele prepare o Pix em uma loja compatível. Se esse assistente pesquisa em várias lojas, a escolha de onde comprar também pode fazer parte da tarefa que deleguei a ele.

Aliás, lembra que lá no começo eu disse que tinha marketplace que eu preferia deixar de fora? Eu me preocupei em dizer ao agente onde **não** procurar. Não perguntei quais lojas ele costuma consultar.

Em projetos de e-commerce, investimos em SEO e mídia paga pra trazer o consumidor até a loja. Depois, trabalhamos na busca interna, na página de produto e no checkout pra que ele encontre o que procura e conclua a compra. Se o agente comparar as ofertas sem que eu visite nenhum dos dois sites, como o lojista que perdeu a venda vai saber que chegou a disputar aquele pedido?

E, como consumidor, eu gostaria de saber o que desempatou aquelas duas ofertas de R$ 1.480. Foi o meu histórico de compras? A política de troca da loja? E se uma delas pagar uma comissão à plataforma de IA por cada venda, isso vai pesar na recomendação?

Já tivemos boa parte dessa discussão com os mecanismos de busca. Numa página de resultados, posso identificar um anúncio patrocinado e comparar a oferta com as que aparecem logo abaixo. Se a resposta vier na forma de um único pedido de aprovação no celular, como vou saber que havia outra opção?

Quando eu abro o aplicativo do banco, ainda cabe a mim decidir se aqueles R$ 1.480 vão sair da minha conta. Mas alguém já escolheu qual das duas lojas vai ter a chance de recebê-los.

Quem vai controlar a jornada de compra do consumidor?

## Referências

- Tecnoblog — [Nubank libera integração com agentes de IA](https://tecnoblog.net/noticias/nubank-libera-chatgpt-claude-e-outros-agentes-de-ia-direto-na-conta/){:target="_blank" rel="noopener noreferrer"} — 14/12/2026.
- Hacker News — [Nubank MCP](https://news.ycombinator.com/item?id=50899739){:target="_blank" rel="noopener noreferrer"} — 15/12/2026.
- E-Commerce Brasil — [Getnet e Mastercard liberam checkout com agentes](https://www.ecommercebrasil.com.br/noticias/checkout-com-agentes-de-ia-getnet-mastercard){:target="_blank" rel="noopener noreferrer"} — 15/12/2026.
- E-Commerce Brasil — [Confiança em IA de compras](https://www.ecommercebrasil.com.br/noticias/acesso-a-um-humano-e-o-que-faz-51-confiarem-em-uma-ia-de-compras-revela-estudo){:target="_blank" rel="noopener noreferrer"} — 15/12/2026.
- E-Commerce Brasil — [A próxima transformação do e-commerce começa depois da compra](https://www.ecommercebrasil.com.br/artigos/a-proxima-transformacao-do-e-commerce-comeca-depois-da-compra){:target="_blank" rel="noopener noreferrer"} — 15/12/2026.
