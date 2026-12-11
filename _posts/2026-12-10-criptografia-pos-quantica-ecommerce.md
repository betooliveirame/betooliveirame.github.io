---
layout: post
bodyClass: editorial-technical-article
comments: true
title: "Criptografia pós-quântica no e-commerce: o que muda?"
permalink: /criptografia-pos-quantica-ecommerce/
categories:
  - tecnologia
  - e-commerce
tags:
  - e-commerce
  - computacao-quantica
  - criptografia
  - seguranca
  - arquitetura-de-software
image: /assets/images/criptografia-pos-quantica-ecommerce/capa.webp
editorial_cover: "criptografia-pos-quantica-ecommerce/capa.webp"
editorial_cover_alt: "Cadeado, laptop com uma loja virtual e computador quântico em preto e branco"
excerpt: "Entenda como a criptografia pós-quântica afeta HTTPS, certificados e pagamentos no e-commerce e por onde começar a migração sem interromper a operação."
related_articles:
  - quando-a-ia-escolhe-onde-comprar
  - automatizando-meus-projetos-com-ia
---

A discussão sobre computação quântica costuma começar pela possibilidade de quebrar a criptografia do Bitcoin. Quero olhar para outro lugar onde a criptografia pós-quântica terá efeitos concretos: o comércio eletrônico.

O Bitcoin utiliza assinaturas digitais baseadas em <a href="https://www.ibm.com/br-pt/think/topics/asymmetric-encryption#container-facb67ab71" target="_blank" rel="noopener noreferrer">curvas elípticas</a>. Se um computador quântico suficientemente potente conseguir comprometer os fundamentos matemáticos dessas assinaturas, haverá consequências relevantes para o protocolo. Mas a ameaça não é exclusiva das criptomoedas. Mecanismos criptográficos sujeitos a uma ameaça semelhante estão presentes nos certificados digitais, nas conexões HTTPS, nos sistemas de autenticação e nas integrações de pagamento que sustentam as lojas virtuais.

Não significa que esses mecanismos tenham sido quebrados em produção. Em <a href="https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security" target="_blank" rel="noopener noreferrer">comunicado de 3 de dezembro de 2026</a>, o <a href="https://www.nist.gov/about-nist" target="_blank" rel="noopener noreferrer">NIST</a> reafirmou sua confiança nos padrões pós-quânticos após avaliar pesquisas recentes da Anthropic e pediu que organizações antecipassem seus planos de migração.

A questão que me interessa, como arquiteto de software, não é prever a data em que uma máquina conseguirá quebrar uma chave <a href="https://pt.wikipedia.org/wiki/RSA" target="_blank" rel="noopener noreferrer">RSA</a>. **É entender quanto tempo levaríamos para substituir os mecanismos vulneráveis em uma arquitetura comercial sem interromper a operação.**

<nav class="article-toc" aria-label="Sumário do artigo">
  <p class="article-toc__label"><strong>Neste artigo</strong></p>
  <ul>
    <li><a href="#o-que-realmente-precisa-ser-substituído">O que precisa ser substituído</a></li>
    <li><a href="#ml-kem-estabelecer-um-segredo-compartilhado">ML-KEM e o segredo compartilhado</a></li>
    <li><a href="#ml-dsa-e-slh-dsa-assinatura-digital">Assinaturas com ML-DSA e SLH-DSA</a></li>
    <li><a href="#a-transição-será-gradual">TLS híbrido e retrocompatibilidade</a></li>
    <li><a href="#a-cadeia-de-confiança-de-um-e-commerce">Cadeia de confiança e pagamentos</a></li>
    <li><a href="#crypto-agility-inversão-de-dependência-aplicada-à-criptografia">Agilidade criptográfica na arquitetura</a></li>
    <li><a href="#o-que-eu-colocaria-no-roadmap-de-uma-equipe-de-engenharia">Plano de migração para equipes de engenharia</a></li>
    <li><a href="#quanto-tempo-sua-arquitetura-levaria-para-migrar">Quanto tempo sua arquitetura levaria para migrar?</a></li>
  </ul>
</nav>

## O que realmente precisa ser substituído?

A expressão “quebrar a criptografia” costuma esconder diferenças importantes. Uma comunicação segura depende de mecanismos que desempenham responsabilidades distintas.

Quando duas aplicações estabelecem uma conexão HTTPS, precisam estabelecer segredos para proteger o tráfego, autenticar a identidade das partes conforme o protocolo e utilizar as chaves derivadas para criptografar os dados. Antes de comparar esses mecanismos, vale relembrar a diferença entre criptografia simétrica e assimétrica.

<figure class="editorial-figure">
  <img src="{{ '/assets/images/criptografia-pos-quantica-ecommerce/criptografia-simetrica.webp' | relative_url }}" alt="O remetente cifra a mensagem e o destinatário a decifra usando a mesma chave secreta, compartilhada previamente" width="1280" height="752" loading="lazy">
  <figcaption>Na criptografia simétrica, a mesma chave secreta cifra e decifra a mensagem. <a href="{{ '/assets/images/criptografia-pos-quantica-ecommerce/criptografia-simetrica.webp' | relative_url }}" target="_blank" rel="noopener noreferrer">Ampliar o diagrama de criptografia simétrica</a>.</figcaption>
</figure>

<figure class="editorial-figure">
  <img src="{{ '/assets/images/criptografia-pos-quantica-ecommerce/criptografia-assimetrica.webp' | relative_url }}" alt="O remetente cifra a mensagem com a chave pública do destinatário, que usa a chave privada correspondente para decifrá-la" width="1280" height="752" loading="lazy">
  <figcaption>Na criptografia assimétrica, as chaves pública e privada formam um par. O diagrama mostra um exemplo de cifragem. <a href="{{ '/assets/images/criptografia-pos-quantica-ecommerce/criptografia-assimetrica.webp' | relative_url }}" target="_blank" rel="noopener noreferrer">Ampliar o diagrama de criptografia assimétrica</a>.</figcaption>
</figure>

<table class="editorial-table">
  <caption>Mecanismos criptográficos por responsabilidade</caption>
  <thead>
    <tr>
      <th scope="col">Responsabilidade</th>
      <th scope="col">Mecanismos clássicos</th>
      <th scope="col">Alternativas pós-quânticas</th>
      <th scope="col">Exemplos de uso</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Estabelecimento de segredo</th>
      <td>RSA de transporte (histórico), ECDHE/X25519</td>
      <td>ML-KEM</td>
      <td>HTTPS: transporte RSA em versões antigas do TLS; X25519 no TLS 1.3, sozinho ou combinado com ML-KEM.</td>
    </tr>
    <tr>
      <th scope="row">Assinatura digital</th>
      <td>RSA, ECDSA, EdDSA</td>
      <td>ML-DSA, SLH-DSA</td>
      <td>Certificados TLS com RSA ou ECDSA e assinatura de software com EdDSA. ML-DSA e SLH-DSA são opções para migrar assinaturas.</td>
    </tr>
    <tr>
      <th scope="row">Proteção do tráfego</th>
      <td>AES-GCM, ChaCha20-Poly1305</td>
      <td>Algoritmos simétricos adequadamente parametrizados continuam relevantes</td>
      <td>AES-GCM e ChaCha20-Poly1305 podem proteger requisições e respostas HTTPS após o estabelecimento da conexão.</td>
    </tr>
  </tbody>
</table>

Em um computador quântico suficientemente poderoso, o <a href="https://pt.wikipedia.org/wiki/Algoritmo_de_Shor" target="_blank" rel="noopener noreferrer">algoritmo de Shor</a> permite fatorar inteiros e resolver o <a href="https://pt.wikipedia.org/wiki/Logaritmo_discreto" target="_blank" rel="noopener noreferrer">problema do logaritmo discreto</a>, inclusive em curvas elípticas. É por isso que RSA e as principais construções assimétricas de curvas elípticas estão no centro dessa discussão. Já os ataques quânticos genéricos contra cifras simétricas e funções hash apresentam características diferentes. Não se espera que uma quebra prática do RSA torne automaticamente inútil o <a href="https://www.ibm.com/br-pt/think/topics/symmetric-encryption#container-beaa5e1639" target="_blank" rel="noopener noreferrer">AES-256</a>, usado, por exemplo, para proteger o tráfego em conexões HTTPS que negociam essa cifra e para criptografar discos e backups.

Em agosto de 2024, o National Institute of Standards and Technology (NIST), agência norte-americana de referência em padrões técnicos, publicou três especificações: <a href="https://csrc.nist.gov/pubs/fips/203/final" target="_blank" rel="noopener noreferrer">FIPS 203 (ML-KEM)</a>, <a href="https://csrc.nist.gov/pubs/fips/204/final" target="_blank" rel="noopener noreferrer">FIPS 204 (ML-DSA)</a> e <a href="https://csrc.nist.gov/pubs/fips/205/final" target="_blank" rel="noopener noreferrer">FIPS 205 (SLH-DSA)</a>. Esses algoritmos rodam em computadores convencionais. A expressão pós-quântica diz respeito ao tipo de ataque ao qual foram projetados para resistir, não ao equipamento necessário para executá-los.

## ML-KEM: estabelecer um segredo compartilhado

Para entender o ML-KEM, vale comparar seu fluxo com um uso histórico do RSA.

Imagine um cliente e um servidor. No modelo de transporte RSA, o servidor disponibiliza uma chave pública e mantém a privada protegida. O cliente gera um segredo aleatório, cifra esse segredo com a chave pública e envia o resultado. O servidor utiliza a chave privada para recuperá-lo.

<figure class="editorial-figure">
  <img src="{{ '/assets/images/criptografia-pos-quantica-ecommerce/rsa-cadeado.webp' | relative_url }}" alt="O servidor disponibiliza um cadeado aberto, que representa a chave pública RSA. O cliente gera o segredo K, tranca-o numa caixa com esse cadeado e envia a caixa. O servidor usa a chave privada para abrir a caixa e recuperar o mesmo K." width="1280" height="1356" loading="lazy">
  <figcaption>Na analogia do transporte RSA, o cadeado aberto representa a chave pública autenticada; a chave que o abre representa a chave privada do servidor. A caixa trancada representa o segredo cifrado. <a href="{{ '/assets/images/criptografia-pos-quantica-ecommerce/rsa-cadeado.webp' | relative_url }}" target="_blank" rel="noopener noreferrer">Ampliar o diagrama RSA</a>.</figcaption>
</figure>

No ML-KEM, o servidor também gera um par de chaves e disponibiliza a pública. A diferença está no passo seguinte: em vez de gerar um segredo e depois cifrá-lo, o cliente executa o encapsulamento e obtém duas saídas, o segredo compartilhado K e o ciphertext C1. Nessa etapa, só C1 segue para o servidor, que o usa com sua chave privada para obter o mesmo K.

<figure class="editorial-figure">
  <img src="{{ '/assets/images/criptografia-pos-quantica-ecommerce/estabelecimento.webp' | relative_url }}" alt="O servidor publica o molde. O cliente usa o molde e aleatoriedade privada para obter K e C1. Somente C1 é enviado ao servidor, cuja máquina exclusiva recupera o mesmo K. Um observador vê o molde e C1, mas não consegue obter K na prática. Cliente e servidor derivam de K a chave AES que protege a mensagem." width="1280" height="1960" loading="lazy">
  <figcaption>Analogia didática: a impressão codificada representa C1, não uma cópia cifrada da chave dourada. A chave pública do servidor foi previamente autenticada. <a href="{{ '/assets/images/criptografia-pos-quantica-ecommerce/estabelecimento.webp' | relative_url }}" target="_blank" rel="noopener noreferrer">Ampliar o diagrama</a>.</figcaption>
</figure>

A chave privada permanece no servidor e K nunca trafega. Interceptar a chave pública e C1 não basta para recuperar K de maneira computacionalmente viável. Com o segredo compartilhado, cliente e servidor podem derivar a mesma chave AES: o cliente envia a mensagem cifrada com AES-GCM junto com o nonce e a tag de autenticação, e o servidor verifica a tag para recuperar a mensagem.

ML-KEM significa *Module-Lattice-Based Key-Encapsulation Mechanism*. Sua segurança está relacionada a <a href="https://pt.wikipedia.org/wiki/Criptografia_baseada_em_reticulados" target="_blank" rel="noopener noreferrer">problemas matemáticos em reticulados</a>. O RSA, por sua vez, está associado à dificuldade de fatorar inteiros grandes.

**O ML-KEM não autentica sozinho o interlocutor.** Tampouco é uma cifra destinada a proteger diretamente todo o tráfego da aplicação. Sua responsabilidade é estabelecer o material secreto a partir do qual serão derivadas as chaves simétricas.

Também não seria correto apresentá-lo exclusivamente como sucessor do RSA. No HTTPS moderno, o TLS 1.3 já não usa transporte RSA de chaves. Um mecanismo clássico comum é o X25519, baseado em Diffie-Hellman sobre curvas elípticas. É nessa função que o ML-KEM poderá complementar ou substituir mecanismos atuais.

## ML-DSA e SLH-DSA: assinatura digital

A segunda responsabilidade é provar a autenticidade e a integridade de informações. Imagine um gateway de pagamento que precise enviar uma mensagem assinada a uma loja virtual.

O gateway utiliza sua chave privada para produzir a assinatura dos dados. A loja recebe os dados e a assinatura e, com uma chave pública confiável do gateway, executa a verificação. O resultado é válido ou inválido. Se alguém modificar a mensagem, a verificação deve falhar, assumindo um esquema seguro.

A loja não gera uma nova assinatura para compará-la com a anterior. Se fosse possível produzir uma assinatura válida somente com a chave pública, qualquer pessoa poderia falsificá-la.

Esse processo é conceitualmente o mesmo para uma assinatura RSA, ML-DSA ou SLH-DSA. **Assinar não significa esconder o conteúdo.** Uma mensagem pode estar perfeitamente legível e, ao mesmo tempo, possuir uma assinatura digital verificável.

<figure class="editorial-figure">
  <img src="{{ '/assets/images/criptografia-pos-quantica-ecommerce/assinaturas.webp' | relative_url }}" alt="O gateway assina a mensagem de pagamento com sua chave privada. A loja recebe a mensagem e a assinatura e verifica ambas com a chave pública autenticada do gateway. Se a mensagem for alterada e a assinatura original for mantida, a verificação falha." width="1280" height="1544" loading="lazy">
  <figcaption>Na analogia, o selo representa a assinatura, que fica vinculada à mensagem sem ocultar seu conteúdo. ML-DSA e SLH-DSA seguem o mesmo fluxo de assinatura e verificação, com bases matemáticas diferentes. <a href="{{ '/assets/images/criptografia-pos-quantica-ecommerce/assinaturas.webp' | relative_url }}" target="_blank" rel="noopener noreferrer">Ampliar o diagrama de assinaturas</a>.</figcaption>
</figure>

O ML-DSA, assim como o ML-KEM, utiliza fundamentos matemáticos relacionados a reticulados, mas realiza operações diferentes e utiliza seu próprio par de chaves. O SLH-DSA, por outro lado, utiliza construções baseadas em funções hash e árvores criptográficas.

A existência de duas famílias de algoritmos de assinatura é relevante. Caso surja uma vulnerabilidade em uma das bases matemáticas, a indústria dispõe de outra abordagem. Essa diversidade tem custos: o SLH-DSA geralmente produz assinaturas maiores e sua geração pode ser mais lenta. A escolha depende da aplicação e precisa ser avaliada por meio de testes.

## A transição será gradual

É difícil imaginar toda a internet migrando simultaneamente. Um serviço atualizado precisa continuar se comunicando com clientes e fornecedores que ainda utilizam bibliotecas antigas, ao menos enquanto a política de segurança permitir.

Aqui precisamos distinguir retrocompatibilidade de criptografia híbrida.

- **Retrocompatibilidade:** cliente e servidor negociam uma opção que ambos suportam. Um cliente moderno pode estabelecer uma conexão híbrida, enquanto outro utiliza somente o mecanismo clássico permitido pelo servidor. A conexão clássica continua exposta ao risco quântico futuro; a compatibilidade não elimina esse risco.
- **Criptografia híbrida:** dois mecanismos trabalham simultaneamente na mesma conexão. Um exemplo é o grupo `X25519MLKEM768` no TLS 1.3, definido na <a href="https://www.rfc-editor.org/rfc/rfc10024.html" target="_blank" rel="noopener noreferrer">RFC 10024</a>. O X25519 produz um segredo clássico; o ML-KEM produz outro. A combinação especificada pelo protocolo é utilizada no processo de derivação das chaves da sessão, que emprega HKDF.

O HKDF não precisa entender reticulados ou curvas elípticas. Ele recebe material criptográfico e deriva chaves. Já integra o TLS 1.3 e não é uma biblioteca adicional que o desenvolvedor precise instalar para utilizar criptografia pós-quântica.

<figure class="editorial-figure">
  <img src="{{ '/assets/images/criptografia-pos-quantica-ecommerce/hibrido.webp' | relative_url }}" alt="No handshake híbrido, o cliente envia as chaves públicas X25519 e ML-KEM. O servidor responde com sua chave pública X25519 e o ciphertext ML-KEM. Cada lado obtém os mesmos dois segredos e deriva localmente as chaves que protegem o tráfego HTTPS." width="1280" height="1470" loading="lazy">
  <figcaption>Fluxo simplificado: X25519 e ML-KEM atuam na mesma conexão, e os dois segredos alimentam a derivação de chaves com HKDF. Certificados e outras mensagens do handshake foram omitidos. <a href="{{ '/assets/images/criptografia-pos-quantica-ecommerce/hibrido.webp' | relative_url }}" target="_blank" rel="noopener noreferrer">Ampliar o diagrama do TLS híbrido</a>.</figcaption>
</figure>

A vantagem é que a confidencialidade pode permanecer protegida se pelo menos um dos mecanismos continuar seguro, desde que a combinação e o protocolo sejam implementados corretamente. Isso reduz também o risco de depender exclusivamente de um algoritmo novo.

O OpenSSL <a href="https://openssl-library.org/post/2025-04-08-openssl-35-final-release/" target="_blank" rel="noopener noreferrer">introduziu suporte aos algoritmos pós-quânticos na versão 3.5, em abril de 2025</a>. A versão 1.3, por sua vez, refere-se ao protocolo TLS, não à biblioteca OpenSSL.

Imagine uma instalação do Magento que realiza requisições HTTPS através de cURL. É a mesma plataforma que uso como backend no projeto que descrevi em <a href="{% post_url 2026-10-19-automatizando-meus-projetos-com-ia %}" target="_blank" rel="noopener noreferrer">Automatizando meus projetos com IA</a>. Se a pilha efetivamente utilizada pelo cliente HTTP suportar o grupo híbrido, a configuração permitir seu uso e o serviço remoto oferecer suporte compatível, a negociação pode acontecer sem alterar o código de negócio.

<figure class="editorial-figure">
  <img src="{{ '/assets/images/criptografia-pos-quantica-ecommerce/arquitetura.webp' | relative_url }}" alt="A aplicação solicita HTTPS pelo cliente HTTP. As bibliotecas TLS do cliente e do servidor negociam um grupo híbrido ou clássico, conforme o suporte e a política de ambos. Sem grupo permitido em comum, o handshake falha." width="1280" height="1428" loading="lazy">
  <figcaption>A aplicação solicita HTTPS; as bibliotecas TLS negociam o grupo. Uma conexão clássica pode manter a compatibilidade, mas não recebe a proteção do grupo híbrido. <a href="{{ '/assets/images/criptografia-pos-quantica-ecommerce/arquitetura.webp' | relative_url }}" target="_blank" rel="noopener noreferrer">Ampliar o diagrama da negociação TLS</a>.</figcaption>
</figure>

Atualizar uma biblioteca instalada no sistema não garante que todos os processos utilizem a nova versão. Containers, builds estáticos, extensões, proxies e runtimes podem carregar bibliotecas diferentes. O resultado precisa ser verificado na conexão real.

## E os certificados digitais?

Até aqui, discutimos principalmente o estabelecimento de chaves. Mas uma conexão criptografada com o interlocutor errado não oferece a segurança que esperamos.

Uma autoridade certificadora (CA) assina um certificado que associa uma identidade, como um domínio, a uma chave pública. O cliente verifica a cadeia de certificação, a identidade esperada, a validade e as políticas aplicáveis. Durante o handshake TLS, o servidor também demonstra a posse da chave privada correspondente.

Uma conexão pode negociar X25519 com ML-KEM e ainda autenticar o servidor por meio de assinaturas RSA ou ECDSA. Nesse caso, o estabelecimento de chaves já tem proteção híbrida, mas a autenticação continua dependendo de mecanismos clássicos.

A migração de certificados envolve autoridades certificadoras, repositórios de confiança, navegadores, clientes HTTP, servidores e bibliotecas de validação. O formato X.509 pode continuar sendo utilizado, mas os algoritmos, identificadores, chaves e assinaturas precisam ser reconhecidos pelas implementações.

Por isso, preparar os validadores antes de exigir novos certificados é tão importante. Um gateway que altere seu mecanismo de assinatura sem que a plataforma comercial consiga interpretá-lo poderá provocar uma indisponibilidade, mesmo que a lógica de pagamento permaneça intacta.

## Por que começar antes de existir um computador capaz de realizar o ataque?

Existe uma categoria de ameaça denominada *Harvest Now, Decrypt Later*. Um agente pode capturar comunicações protegidas hoje, armazená-las e aguardar a disponibilidade de recursos que permitam recuperar os segredos necessários à descriptografia.

O problema depende da duração da confidencialidade dos dados e dos mecanismos utilizados nas conexões capturadas. Informações pessoais, endereços, documentos e históricos de compra podem continuar sensíveis muito tempo depois de uma transação.

Mesmo o *forward secrecy* oferecido pelo ECDHE clássico, que protege sessões anteriores contra determinados comprometimentos de chaves de longo prazo, não elimina um futuro ataque quântico capaz de resolver as trocas efêmeras registradas no tráfego.

Isso explica por que o estabelecimento de chaves tem recebido tanta atenção. Não é necessário esperar uma demonstração de ataque prático para começar a reduzir a exposição.

## A cadeia de confiança de um e-commerce

Uma loja virtual moderna possui várias fronteiras de comunicação. O navegador pode estabelecer TLS com uma CDN, que abre outra conexão com o servidor de origem. A aplicação conversa com gateways, serviços de identidade, marketplaces, ERPs e operadores logísticos.

<figure class="editorial-figure">
  <img src="{{ '/assets/images/criptografia-pos-quantica-ecommerce/cadeia.webp' | relative_url }}" alt="O navegador conecta-se à CDN, que abre outra conexão com a plataforma de e-commerce. A plataforma se conecta a serviços de pagamento, identidade e gestão de pedidos, cada um com seu próprio ciclo de migração." width="1280" height="934" loading="lazy">
  <figcaption>Elaboração própria. A topologia e os protocolos variam conforme a implementação. <a href="{{ '/assets/images/criptografia-pos-quantica-ecommerce/cadeia.webp' | relative_url }}" target="_blank" rel="noopener noreferrer">Ampliar o diagrama da cadeia de confiança</a>.</figcaption>
</figure>

Se a CDN utilizar criptografia pós-quântica na comunicação com o navegador, isso não significa que o tráfego até o servidor de origem esteja igualmente protegido. Cada trecho possui seu próprio handshake, suas próprias políticas e dependências.

A <a href="https://developers.cloudflare.com/ssl/post-quantum-cryptography/" target="_blank" rel="noopener noreferrer">Cloudflare documenta</a> suporte a estabelecimento híbrido de chaves e descreve a adoção de assinaturas ML-DSA em determinadas conexões com servidores de origem. São avanços concretos, mas a cobertura depende do produto e da configuração.

A responsabilidade é compartilhada. Uma loja que modernizou sua infraestrutura não pode garantir unilateralmente que os parceiros com os quais se comunica utilizem os mesmos algoritmos.

### O problema vai além do HTTPS: pagamentos

A <a href="https://developers.google.com/pay/api/web/guides/resources/payment-data-cryptography" target="_blank" rel="noopener noreferrer">documentação do Google Pay</a> oferece um exemplo particularmente útil. O protocolo ECv2 utiliza ECDSA para assinaturas, ECIES baseado na curva P-256 para proteção do material criptográfico, AES-256 e HMAC-SHA256. Uma eventual quebra das curvas elípticas exigiria reavaliar essa composição, mesmo que o AES continuasse seguro.

O protocolo possui um campo chamado `protocolVersion`, que permite identificar o esquema criptográfico e o formato da mensagem. Essa decisão ajuda a criar uma fronteira de evolução: o consumidor do protocolo sabe qual versão está recebendo. Não elimina a necessidade de atualizações coordenadas, mas evita tratar uma única construção criptográfica como permanente.

A <a href="https://developer.apple.com/documentation/PassKit/payment-token-format-reference" target="_blank" rel="noopener noreferrer">documentação do Apple Pay</a> também descreve a utilização de ECC ou RSA na proteção de dados de pagamento. Isso não implica comprometimento atual. Mostra que a migração pode atingir os contratos e certificados de pagamento, não apenas a infraestrutura de transporte.

No Brasil, o Pix acrescenta outra dimensão. As instituições participantes possuem requisitos de comunicação e certificação definidos pelo Banco Central. Uma loja normalmente integra-se a um PSP ou gateway. É necessário compreender quais mecanismos pertencem à infraestrutura financeira e quais pertencem ao contrato entre a loja e seu fornecedor. Não se deve presumir que atualizar o OpenSSL da loja modernize a infraestrutura do Pix.

Em <a href="https://blog.pcisecuritystandards.org/pci-ssc-issues-statement-on-acceptable-cryptography" target="_blank" rel="noopener noreferrer">8 de dezembro de 2026, o PCI Security Standards Council</a> reforçou a urgência da migração pós-quântica sem alterar naquele comunicado os mínimos criptográficos dos padrões publicados. O PCI DSS já prevê, no requisito 12.3.3, inventário dos mecanismos criptográficos em uso, acompanhamento da evolução das ameaças e planejamento para responder a vulnerabilidades previstas.

A indústria de pagamentos, portanto, já trata a preparação como uma responsabilidade concreta de engenharia e gestão de risco.

### Autenticação, webhooks e software

JWTs assinados com RSA ou ECDSA podem exigir alterações nos emissores e validadores. Webhooks assinados com HMAC têm um perfil de exposição diferente dos que dependem de assinaturas assimétricas. OAuth não determina sozinho um algoritmo nem exige necessariamente JWT.

A assinatura de pacotes, imagens Docker, atualizações de firmware e artefatos de CI/CD também merece atenção. A confiança em uma aplicação começa antes da sua execução, no processo de construção e distribuição do software.

O desafio é localizar cada uma dessas dependências, inclusive aquelas que não aparecem no código de negócio.

## O custo da migração: por conexão ou por requisição?

Uma das consequências mais interessantes para arquitetos é o tamanho das novas estruturas criptográficas.

<table class="editorial-table">
  <caption>Tamanhos de estruturas criptográficas em bytes</caption>
  <thead>
    <tr>
      <th scope="col">Estrutura</th>
      <th scope="col">Mecanismo clássico</th>
      <th scope="col">Alternativa pós-quântica</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Valor público de estabelecimento de chave</th>
      <td>X25519<br><strong class="editorial-table__value">32 bytes</strong></td>
      <td>ML-KEM-768<br><strong class="editorial-table__value">1.184 bytes</strong></td>
    </tr>
    <tr>
      <th scope="row">Assinatura digital</th>
      <td>RSA-2048<br><strong class="editorial-table__value">256 bytes</strong></td>
      <td>ML-DSA-65<br><strong class="editorial-table__value">3.309 bytes</strong></td>
    </tr>
    <tr>
      <th scope="row">Assinatura digital</th>
      <td>ECDSA P-256 (formato bruto)<br><strong class="editorial-table__value">64 bytes</strong></td>
      <td>SLH-DSA-SHA2-128s<br><strong class="editorial-table__value">7.856 bytes</strong></td>
    </tr>
  </tbody>
</table>

Os valores são definidos pelos padrões correspondentes, incluindo FIPS 203, 204 e 205 e <a href="https://www.rfc-editor.org/rfc/rfc7748" target="_blank" rel="noopener noreferrer">RFC 7748</a>. São comparações de tamanho, não equivalências diretas de segurança nem benchmarks.

No ML-KEM, o impacto ocorre sobretudo durante o estabelecimento de uma nova conexão. O tamanho do handshake aumenta e pode produzir fragmentação, retransmissões ou incompatibilidades com equipamentos intermediários. Reutilizar conexões pode diluir esse custo entre muitas requisições.

Já no ML-DSA, imagine um token de autenticação no formato compacto JWS que seja assinado com um algoritmo pós-quântico compatível com o contrato. A assinatura RSA-2048 codificada em Base64URL sem padding ocupa 342 bytes. Uma assinatura ML-DSA-65 ocuparia 4.412 bytes.

São **4.070 bytes adicionais por token**. Se uma API receber um milhão de requisições diariamente, cada uma contendo esse token, o acréscimo teórico será de **4,07 GB por dia**, antes de considerar compressão, overhead, retransmissões ou outros fatores.

Esse cálculo é ilustrativo. Não representa tráfego medido em produção nem uma afirmação de que determinado provedor já aceite esse formato. Mas permite visualizar a diferença: em um caso o custo é predominantemente por conexão; no outro, pode ser por requisição.

O aumento pode afetar limites de cabeçalhos HTTP, proxies, API gateways, bancos de dados e esquemas de mensagens. A performance computacional também precisa ser medida. Algoritmos pós-quânticos não são necessariamente mais lentos em todas as operações; a implementação, o hardware e o tipo de operação fazem diferença.

Uma atualização de biblioteca pode ser simples. Lidar com os impactos operacionais dessa atualização é uma responsabilidade de engenharia de software.

## Crypto-agility: inversão de dependência aplicada à criptografia

Durante nossa discussão sobre arquitetura, uma ideia merece destaque: **inversão de dependência aplicada à criptografia.**

Uma aplicação pode utilizar uma biblioteca reconhecida e, ainda assim, estar rigidamente acoplada a um algoritmo. Imagine vários módulos de pagamento que especificam RSA diretamente, formatos de mensagens que presumem assinaturas de 256 bytes ou tabelas de banco de dados dimensionadas para uma chave antiga.

A utilização do OpenSSL não resolve sozinha esses problemas.

Uma arquitetura com agilidade criptográfica procura depender de capacidades, como assinar, verificar ou estabelecer segredos, em vez de espalhar decisões sobre algoritmos por toda a lógica de negócio. Os formatos precisam ser versionáveis e os mecanismos de seleção devem seguir políticas explícitas, sem permitir que uma mensagem não confiável escolha arbitrariamente um algoritmo mais fraco.

<figure class="editorial-figure">
  <img src="{{ '/assets/images/criptografia-pos-quantica-ecommerce/agilidade-criptografica.webp' | relative_url }}" alt="Antes, a lógica de pagamentos depende diretamente de um verificador RSA. Com a inversão de dependência, a lógica depende do contrato de verificação definido pela aplicação, e os adaptadores RSA e ML-DSA implementam esse contrato. A política da aplicação determina qual adaptador usar." width="1280" height="1176" loading="lazy">
  <figcaption>Exemplo com webhooks de pagamento: a aplicação define o que significa verificar uma assinatura, e cada adaptador implementa esse contrato. Assim, a política e o algoritmo podem evoluir sem reescrever a lógica que processa o pagamento. <a href="{{ '/assets/images/criptografia-pos-quantica-ecommerce/agilidade-criptografica.webp' | relative_url }}" target="_blank" rel="noopener noreferrer">Ampliar o diagrama de agilidade criptográfica</a>.</figcaption>
</figure>

Não defendo que cada aplicação implemente sua própria abstração ou biblioteca criptográfica. Onde um protocolo e uma biblioteca consolidada já oferecem essa capacidade, devem ser aproveitados. Criar uma camada própria sem necessidade pode aumentar a complexidade e introduzir vulnerabilidades.

A agilidade criptográfica abrange também a rotação de chaves, a revogação de certificados, a atualização de equipamentos e a interoperabilidade com fornecedores. A inversão de dependência é uma parte importante dessa estratégia, não uma solução isolada.

## A dívida criptográfica e o CBOM

Uma organização pode possuir dezenas de aplicações, centenas de dependências e integrações mantidas por terceiros. Algumas bibliotecas podem estar descontinuadas. Alguns contratos podem assumir algoritmos fixos. E certos componentes podem não ter uma equipe responsável por sua evolução.

Chamo esse conjunto de restrições de **dívida criptográfica**. Assim como outras formas de dívida técnica, ela aumenta o custo de evolução de uma arquitetura.

Mas como dimensioná-la?

O CBOM (*Cryptography Bill of Materials*) procura inventariar os ativos criptográficos de um sistema. Assim como o SBOM documenta componentes de software, o CBOM pode documentar algoritmos, certificados, protocolos e dependências criptográficas. O formato <a href="https://cyclonedx.org/capabilities/cbom/" target="_blank" rel="noopener noreferrer">CycloneDX</a> suporta essa representação.

Um inventário ilustrativo de uma loja poderia ter esta aparência:

<table class="editorial-table">
  <caption>Exemplo de inventário criptográfico de uma loja</caption>
  <thead>
    <tr>
      <th scope="col">Componente</th>
      <th scope="col">Dependência criptográfica</th>
      <th scope="col">Responsável</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Storefront HTTPS</th>
      <td>X25519, ECDSA</td>
      <td>Infraestrutura</td>
    </tr>
    <tr>
      <th scope="row">API de identidade</th>
      <td>JWT RS256</td>
      <td>Segurança</td>
    </tr>
    <tr>
      <th scope="row">Gateway de pagamento</th>
      <td>Certificados, mTLS</td>
      <td>Integrações</td>
    </tr>
    <tr>
      <th scope="row">Webhooks</th>
      <td>HMAC-SHA256</td>
      <td>Backend</td>
    </tr>
    <tr>
      <th scope="row">Backups</th>
      <td>AES-256, gerenciamento de chaves</td>
      <td>Infraestrutura</td>
    </tr>
    <tr>
      <th scope="row">Pipeline de entrega</th>
      <td>Assinaturas de artefatos</td>
      <td>Plataforma</td>
    </tr>
  </tbody>
</table>

O inventário real precisa incluir versões, parâmetros, finalidade, localização e dependências externas. A análise de código, isoladamente, não identifica toda a criptografia presente em equipamentos, serviços SaaS ou configurações de runtime.

A primeira etapa da migração não deveria ser substituir indiscriminadamente algoritmos. Deveria ser descobrir onde estão.

## O movimento das empresas de tecnologia

A transição já está ocorrendo em camadas diferentes da indústria. A Cloudflare oferece mecanismos híbridos e <a href="https://blog.cloudflare.com/project-quantum-leap/" target="_blank" rel="noopener noreferrer">anunciou a meta de levar a proteção pós-quântica a toda a sua linha de produtos até o fim de 2027</a>. Sua documentação distingue o estabelecimento de chaves da autenticação e informa que a disponibilidade de ambos varia conforme o produto.

O Google participa da evolução da infraestrutura HTTPS e pesquisa formas de reduzir o custo de certificados e assinaturas pós-quânticos. Seu trabalho sobre <a href="https://blog.google/security/cultivating-a-robust-and-efficient-quantum-safe-https/" target="_blank" rel="noopener noreferrer">certificados Merkle Tree</a> procura tornar a autenticação pós-quântica viável em escala na web.

A **Amazon**, por meio da AWS, já oferece dois exemplos de adoção. O <a href="https://aws.amazon.com/about-aws/whats-new/2025/09/amazon-cloudfront-TLS-policy-post-quantum-support/" target="_blank" rel="noopener noreferrer">Amazon CloudFront habilitou por padrão o estabelecimento híbrido de chaves</a> entre clientes compatíveis e a borda da CDN. Já o <a href="https://aws.amazon.com/about-aws/whats-new/2025/06/aws-kms-post-quantum-ml-dsa-digital-signatures/" target="_blank" rel="noopener noreferrer">AWS KMS passou a oferecer assinaturas digitais com ML-DSA</a>, que aplicações podem adotar para assinar artefatos de software. São avanços em serviços da AWS; esses anúncios não descrevem a migração do marketplace da Amazon.

No **Adobe Commerce on cloud infrastructure**, a <a href="https://experienceleague.adobe.com/en/docs/commerce-on-cloud/user-guide/cdn/setup-fastly/fastly-configuration" target="_blank" rel="noopener noreferrer">Adobe usa a Fastly na frente dos ambientes de homologação e produção</a>. A <a href="https://www.fastly.com/blog/future-proofing-tls-encryption-against-quantum-threats" target="_blank" rel="noopener noreferrer">Fastly oferece ML-KEM no trecho entre o cliente e a borda</a> quando o cliente é compatível e negocia TLS 1.3. A documentação da Adobe não confirma quais lojas negociam o grupo híbrido nem se ele é usado no trecho entre a CDN e a origem.

A **Shopify** <a href="https://shopify.dev/docs/storefronts/themes/best-practices/performance/platform" target="_blank" rel="noopener noreferrer">documenta que sua CDN de lojas é apoiada pela Cloudflare e usa TLS 1.3</a>. Para o tráfego servido por essa borda, o <a href="https://developers.cloudflare.com/ssl/post-quantum-cryptography/#1-visitor-to-cloudflare" target="_blank" rel="noopener noreferrer">suporte da Cloudflare à negociação híbrida</a> permite que navegadores compatíveis usem ML-KEM na conexão com a CDN. Isso não confirma a mesma proteção no checkout, nas integrações de pagamento ou nas conexões internas da plataforma.

O OpenSSL disponibiliza primitivas padronizadas em uma biblioteca utilizada por inúmeros projetos. Essa é uma peça importante para a transição de aplicações que dependem de runtimes e clientes HTTP construídos sobre ela.

Para os fornecedores de infraestrutura, oferecer mecanismos seguros em larga escala exige compatibilidade, eficiência e capacidade de implantação gradual. Para os fornecedores de pagamentos, a dificuldade inclui preservar os contratos transacionais entre organizações. Para os lojistas, a dependência desses roadmaps é parte do problema.

O <a href="https://doi.org/10.6028/NIST.IR.8547" target="_blank" rel="noopener noreferrer">NIST publicou em outubro de 2026 seu relatório de transição</a>, com o horizonte de 2035 para descontinuar mecanismos vulneráveis em seus padrões e prioridades antecipadas para sistemas mais críticos. No comunicado de 3 de dezembro, anunciou a intenção de rever esse cronograma para acelerar a adoção.

Esses horizontes não são previsões sobre a data de quebra da criptografia e não constituem uma obrigação legal universal. São referências de planejamento. Uma empresa que depende de software legado e de fornecedores externos precisa considerar o tempo necessário para migrar, não somente o prazo indicado por um órgão de padronização.

## O que eu colocaria no roadmap de uma equipe de engenharia?

Não começaria por uma reescrita da plataforma. Começaria por um diagnóstico.

1. **Mapear os ativos criptográficos e as fronteiras de confiança**, incluindo conexões entre CDN e origem, sistemas internos e fornecedores.
2. **Classificar os dados e serviços** por criticidade, exposição e duração da confidencialidade.
3. **Identificar os runtimes e bibliotecas efetivamente utilizados** e consultar o roadmap de gateways, provedores cloud, ERPs e demais parceiros.
4. **Testar a negociação híbrida em homologação**, observando o mecanismo realmente negociado, a compatibilidade com clientes antigos e o comportamento em falhas.
5. **Medir o impacto operacional:** tamanho de mensagens, latência p95 e p99, taxa de handshakes, consumo de CPU e memória e limites dos componentes intermediários.
6. **Revisar os contratos** que acoplam algoritmos, tamanhos de assinaturas e formatos de chaves. Definir políticas para coexistência, rotação, revogação e descontinuação.
7. **Planejar a adoção gradual** com critérios de segurança e disponibilidade, evitando que a retrocompatibilidade se transforme em uma dependência permanente de algoritmos vulneráveis.

Não executei benchmarks de uma instalação Adobe Commerce para este artigo. Os números apresentados são dimensões especificadas pelos padrões e cálculos ilustrativos. Uma avaliação de produção precisa considerar a topologia real, as versões de software, os volumes e os contratos da operação.

## Quanto tempo sua arquitetura levaria para migrar?

O debate sobre Bitcoin é uma porta de entrada para uma questão muito mais próxima do nosso trabalho. Construímos sistemas distribuídos que confiam uns nos outros porque uma infraestrutura de protocolos, bibliotecas e certificados permite estabelecer essa confiança.

Essa infraestrutura pode evoluir. Em alguns casos, a mudança será tão transparente quanto atualizar uma biblioteca TLS. Em outros, exigirá alterações nos contratos de integração, nos formatos de dados e nas políticas de identidade de sistemas que foram construídos durante décadas.

Acredito que a medida mais útil de preparação não seja quantos algoritmos pós-quânticos uma plataforma afirma suportar. É sua capacidade de substituir os mecanismos dos quais depende sem comprometer a segurança ou interromper a operação.

Se amanhã um dos algoritmos criptográficos presentes na sua arquitetura deixasse de ser seguro, você saberia identificar todas as dependências afetadas? **E quanto tempo sua equipe levaria para substituí-las?**

## Referências técnicas complementares

- <a href="https://www.rfc-editor.org/rfc/rfc8446" target="_blank" rel="noopener noreferrer">RFC 8446: TLS 1.3</a>
- <a href="https://www.rfc-editor.org/rfc/rfc5869" target="_blank" rel="noopener noreferrer">RFC 5869: HKDF</a>
- <a href="https://pages.nist.gov/nccoe-migration-post-quantum-cryptography/" target="_blank" rel="noopener noreferrer">NIST NCCoE: Migration to Post-Quantum Cryptography</a>
- <a href="https://doi.org/10.6028/NIST.CSWP.39" target="_blank" rel="noopener noreferrer">NIST: Considerations for Achieving Crypto Agility</a>
- <a href="https://www.bcb.gov.br/estabilidadefinanceira/pix-seguranca" target="_blank" rel="noopener noreferrer">Banco Central: Segurança no Pix</a>
- <a href="https://experienceleague.adobe.com/en/docs/commerce-operations/installation-guide/system-requirements" target="_blank" rel="noopener noreferrer">Adobe Commerce: requisitos de sistema</a>
