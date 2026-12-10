---
layout: post
comments: true
title: "Criptografia pós-quântica: o próximo desafio da arquitetura de software"
permalink: /criptografia-pos-quantica-e-arquitetura-de-software/
categories:
  - engenharia-de-software
tags:
  - criptografia
  - computacao-quantica
  - arquitetura-de-software
  - ecommerce
editorial_tags:
  - arquitetura-de-software
  - seguranca
excerpt: "A migração pós-quântica já começou. Entenda os novos algoritmos, o TLS híbrido e os impactos sobre aplicações, infraestrutura e integrações de e-commerce."
---

Quando se fala em computação quântica, uma das primeiras preocupações que aparecem é a segurança do Bitcoin. Mas o problema que me interessa vai além das criptomoedas: como substituir os mecanismos criptográficos que sustentam a confiança na internet sem interromper os sistemas que dependem deles?

Uma operação de e-commerce precisa autenticar servidores, proteger pagamentos, validar tokens e confiar no software distribuído pelos seus fornecedores. A computação quântica coloca parte desses mecanismos em questão. Para quem desenvolve software, a preparação já é uma atividade de engenharia, mesmo que ainda não exista uma máquina publicamente conhecida capaz de quebrar o RSA-2048 em condições operacionais.

## O que realmente precisa mudar

A criptografia simétrica, como o AES, usa chaves secretas para proteger dados. Já a assimétrica trabalha com chaves públicas e privadas. O RSA, difundido desde o fim da década de 1970, depende da dificuldade de fatorar inteiros grandes. A criptografia de curvas elípticas depende de outro problema, o logaritmo discreto.

Em 1994, o algoritmo de Shor mostrou que computadores quânticos suficientemente capazes poderiam resolver eficientemente esses problemas. RSA, ECDHE, ECDSA e EdDSA estão entre os mecanismos afetados. O AES-256, por outro lado, permanece uma opção com margem de segurança contra os ataques quânticos conhecidos. Funções hash também sofrem efeitos de ataques quânticos genéricos, mas não da mesma forma que o RSA.

A criptografia pós-quântica (PQC) procura oferecer alternativas executáveis em computadores convencionais. Em agosto de 2024, o NIST, Instituto Nacional de Padrões e Tecnologia dos Estados Unidos, publicou os padrões [FIPS 203](https://csrc.nist.gov/pubs/fips/203/final), [FIPS 204](https://csrc.nist.gov/pubs/fips/204/final) e [FIPS 205](https://csrc.nist.gov/pubs/fips/205/final).

| Responsabilidade | Mecanismos clássicos | Pós-quânticos |
| --- | --- | --- |
| Estabelecimento de segredo | RSA (transporte histórico), ECDHE | ML-KEM |
| Assinatura digital | RSA, ECDSA, EdDSA | ML-DSA, SLH-DSA |
| Proteção dos dados | AES, ChaCha20 | Algoritmos simétricos com parâmetros adequados |

## ML-KEM: estabelecer um segredo compartilhado

Historicamente, o RSA podia transportar um segredo: o servidor disponibilizava a chave pública, o cliente gerava um segredo e o criptografava com essa chave. O servidor recuperava o segredo com a chave privada.

![Estabelecimento de segredo com RSA e ML-KEM](/assets/images/criptografia-pos-quantica/kem.svg)

*Figura 1. Comparação conceitual entre transporte RSA e encapsulamento ML-KEM. A autenticação das chaves foi omitida.*

O ML-KEM, derivado do CRYSTALS-Kyber, mantém um modelo familiar de chaves públicas e privadas. Uma parte gera o par de chaves e disponibiliza a pública. A outra executa o encapsulamento, que produz um segredo e um bloco encapsulado. Somente esse bloco é enviado; quem possui a chave privada pode desencapsulá-lo e obter o mesmo segredo.

O cálculo matemático é diferente, baseado em problemas de reticulados, em particular Module Learning with Errors. O algoritmo não autentica por si só a identidade das partes. E, ao contrário do transporte RSA histórico, a operação não consiste em cifrar uma mensagem arbitrária escolhida pelo cliente.

No HTTPS moderno, o TLS 1.3 já não utiliza o transporte de chaves com RSA. O papel que o ML-KEM complementa ou substitui é o do ECDHE. A posição das partes no diagrama é didática: no grupo híbrido X25519MLKEM768 do TLS, é o cliente que fornece a chave pública ML-KEM e o servidor que encapsula.

## ML-DSA e SLH-DSA: assinatura digital

Imagine que um gateway de pagamento envia uma notificação de aprovação. Além de proteger a comunicação, podemos precisar verificar a autoria e a integridade da mensagem.

O emissor assina os dados com sua chave privada. O receptor recebe os dados e a assinatura, usa uma chave pública confiável e executa a operação de verificação. Não gera uma segunda assinatura; se pudesse fazer isso apenas com a chave pública, poderia se passar pelo emissor.

![Fluxos de assinatura RSA, ML-DSA e SLH-DSA](/assets/images/criptografia-pos-quantica/assinaturas.svg)

*Figura 2. A interface conceitual é semelhante, mas cada algoritmo possui suas próprias chaves e operações.*

O ML-DSA, derivado do CRYSTALS-Dilithium, usa reticulados matemáticos. O SLH-DSA, derivado do SPHINCS+, usa construções baseadas em hash, incluindo árvores criptográficas. Os dois resolvem a mesma classe de problema, porém com fundamentos diferentes. Essa diversidade reduz a dependência de uma única família matemática.

Há compromissos: SLH-DSA geralmente produz assinaturas maiores e pode exigir mais tempo para assinar, dependendo dos parâmetros e da implementação. O conteúdo assinado continua legível; assinatura digital não substitui criptografia para confidencialidade. Para atribuir autoria, o verificador ainda precisa confiar na associação entre a identidade e a chave pública.

## TLS híbrido: como migrar sem interromper as integrações

Uma mudança simultânea em todos os navegadores, servidores, dispositivos e serviços da internet seria impraticável. A abordagem híbrida permite combinar mecanismos clássicos e pós-quânticos na mesma negociação.

O [RFC 10024](https://datatracker.ietf.org/doc/html/rfc10024), publicado pelo IETF em agosto de 2026 como Proposed Standard, especifica grupos híbridos para TLS 1.3, entre eles X25519MLKEM768. O X25519 produz um segredo compartilhado; o ML-KEM produz outro. O TLS combina os dois materiais conforme a especificação e usa HKDF no processo de derivação das chaves da sessão. HKDF já existia no TLS 1.3 e não precisa conhecer a matemática de cada algoritmo.

![Arquitetura de comunicação TLS híbrida](/assets/images/criptografia-pos-quantica/tls.svg)

*Figura 3. Exemplo de negociação híbrida bem-sucedida entre Magento e uma API externa. Autenticação e detalhes do handshake foram omitidos.*

O ganho é a possibilidade de preservar a confidencialidade mesmo se um dos mecanismos for comprometido, desde que o outro continue seguro e a combinação e o protocolo sejam corretamente implementados.

É preciso distinguir isso da retrocompatibilidade. Durante o handshake, cliente e servidor negociam um grupo mutuamente suportado. Podem selecionar o híbrido ou, se a política permitir, um grupo clássico. Uma conexão clássica não ganha proteção pós-quântica apenas porque a biblioteca também suporta ML-KEM.

O [OpenSSL 3.5](https://openssl-library.org/post/2025-04-08-openssl-35-final-release/) introduziu suporte nativo aos três algoritmos padronizados e grupos híbridos no TLS. Imagine um Magento usando PHP e cURL vinculados a uma biblioteca compatível. Em condições adequadas, a negociação ocorre sem alteração no código de negócio. Isso vale para outras aplicações que delegam TLS à infraestrutura.

O detalhe operacional é verificar qual biblioteca o processo realmente utiliza, quais grupos estão habilitados e o que foi efetivamente negociado. Atualizar o executável openssl no servidor não garante que todos os runtimes e containers passaram a usar a mesma versão. E uma CDN que termina TLS cria outro trecho de comunicação com o origin, que precisa ser avaliado separadamente.

## Certificados digitais e a cadeia de confiança

Estabelecer um segredo e autenticar um servidor são problemas diferentes. Uma autoridade certificadora (CA) assina um certificado que associa uma chave pública a uma identidade. O cliente verifica a cadeia de confiança, a identidade esperada e a prova de posse da chave privada apresentada durante o handshake.

É possível ter estabelecimento híbrido de chaves e certificados assinados com RSA ou ECDSA. Isso protege melhor a confidencialidade contra a coleta passiva de tráfego para descriptografia futura, mas não torna a autenticação resistente a um adversário quântico ativo.

Para migrar assinaturas, precisamos considerar também CAs, trust stores, dispositivos, HSMs, bibliotecas, formatos de certificados e validação de cadeias. Uma autoridade pode estar pronta para emitir certificados antes que todos os consumidores estejam prontos para aceitá-los.

## Harvest Now, Decrypt Later

Um adversário pode registrar tráfego criptografado hoje e armazená-lo até que exista capacidade computacional suficiente para recuperar os segredos protegidos por mecanismos vulneráveis. Essa ameaça é conhecida como Harvest Now, Decrypt Later.

Nem toda informação possui o mesmo prazo de confidencialidade. Uma cotação comercial de curta duração tem características diferentes de um documento médico, um segredo industrial ou dados pessoais que precisam permanecer protegidos por anos.

O risco depende tanto da longevidade desses dados quanto do prazo necessário para migrar os sistemas. Esperar pela chegada de um computador quântico capaz de quebrar RSA pode significar chegar tarde para proteger comunicações já registradas.

## Crypto-agility: inversão de dependência aplicada à criptografia

A ideia de atualizar uma biblioteca sem reescrever uma aplicação é familiar a qualquer arquiteto. Mas utilizar uma boa biblioteca não garante que a aplicação seja fácil de migrar. Podemos ter referências explícitas a RSA espalhadas pelo código, formatos de dados dependentes de um algoritmo ou integrações cujo contrato exige uma assinatura específica.

A agilidade criptográfica, ou crypto-agility, é a capacidade de substituir mecanismos criptográficos preservando segurança e continuidade operacional.

Uma maneira de entender parte desse conceito é como **inversão de dependência aplicada à criptografia**.

![Arquitetura acoplada e desacoplada](/assets/images/criptografia-pos-quantica/agilidade.svg)

*Figura 4. Abstração de operações e políticas criptográficas controladas.*

A aplicação depende da capacidade de assinar ou verificar, enquanto a implementação fica sujeita a uma política de segurança. Isso não é um convite para inventar protocolos nem para aceitar qualquer algoritmo escolhido pelo cliente. A política deve restringir algoritmos e parâmetros permitidos, proteger contra downgrade e definir como versões e chaves serão migradas.

A inversão de dependência é apenas uma parte da agilidade criptográfica. Gestão de chaves, interoperabilidade, observabilidade, formatos persistidos e procedimentos de recuperação também importam.

## Dívida criptográfica e CBOM

Em sistemas legados, a migração pode depender de uma versão de runtime sem suporte, de um SDK descontinuado ou de um fornecedor que não oferece alternativas. Essa é uma forma de dívida técnica que podemos chamar de dívida criptográfica.

Antes de priorizar mudanças, precisamos identificar os mecanismos que usamos. Assim como o SBOM inventaria componentes de software, o CBOM (Cryptography Bill of Materials) descreve ativos criptográficos, algoritmos, parâmetros, protocolos e relações entre eles. O [CycloneDX](https://cyclonedx.org/capabilities/cbom/), projeto da OWASP, passou a representar esses ativos na versão 1.6.

| Componente (exemplo) | Mecanismo | Próxima ação |
| --- | --- | --- |
| Integração ERP | ECDHE | Avaliar TLS híbrido |
| Tokens JWT | RS256 | Mapear emissores e validadores |
| Dados armazenados | AES-256 | Avaliar proteção e ciclo das chaves |
| Gateway externo | Desconhecido | Consultar fornecedor e observar negociação |
| API interna | TLS híbrido | Validar cobertura real |

O inventário automatizado não revela necessariamente o comportamento em tempo de execução nem as dependências criptográficas de serviços externos. Ele deve ser complementado por telemetria, configuração, contratos e análise da cadeia de fornecedores.

## Desempenho: custo por conexão e custo por requisição

A criptografia pós-quântica introduz novos compromissos de tamanho e desempenho. Os valores abaixo vêm dos parâmetros dos padrões FIPS 203, 204 e 205 e do RFC 7748. Não representam necessariamente níveis equivalentes de segurança.

| Estrutura | Algoritmo | Tamanho em bytes |
| --- | --- | ---: |
| Chave pública | X25519 | 32 |
| Chave pública | ML-KEM-768 | 1.184 |
| Assinatura | RSA-2048 | 256 |
| Assinatura | ML-DSA-44 | 2.420 |
| Assinatura | ML-DSA-65 | 3.309 |
| Assinatura | ML-DSA-87 | 4.627 |
| Assinatura | SLH-DSA-SHA2-128s | 7.856 |

No grupo híbrido X25519MLKEM768, os 1.184 bytes da chave pública ML-KEM e os 1.088 bytes do ciphertext representam 2.272 bytes adicionais de material de estabelecimento de chaves, além das estruturas de protocolo. O custo se concentra no handshake. Reutilizar conexões pode diluí-lo entre muitas chamadas. Precisamos medir latência, CPU, fragmentação, perdas e comportamento de intermediários, sem presumir que o algoritmo será sempre mais lento.

O segundo cenário é diferente. Imagine um JWT assinado com RSA-2048. A assinatura codificada em Base64URL sem padding ocupa 342 caracteres. Uma assinatura ML-DSA-65 ocuparia 4.412 caracteres, uma diferença de 4.070 bytes ASCII por token, antes de considerar cabeçalho e payload. Em um milhão de requisições, isso representa aproximadamente 4,07 GB adicionais sem compressão ou outras otimizações.

Além do volume, existe o limite de tamanho dos cabeçalhos HTTP nos servidores, proxies e API gateways. A adoção de ML-DSA em JWS depende ainda da interoperabilidade de emissores, validadores e identificadores de algoritmo. Tokens opacos podem ser uma alternativa em certos contextos, mas introduzem outros compromissos de disponibilidade e introspecção.

Atualizar a biblioteca é uma tarefa. Entender o impacto dessa atualização sobre a operação é outra, que exige participação de desenvolvedores, arquitetos e infraestrutura.

## O que as grandes empresas estão fazendo

A transição já está presente em produtos de infraestrutura, embora suporte anunciado, configuração padrão e uso efetivo sejam coisas diferentes.

A Cloudflare tem trabalhado em [criptografia pós-quântica](https://developers.cloudflare.com/ssl/post-quantum-cryptography/) tanto na borda quanto nas conexões com a origem. A posição da empresa é relevante porque pode modernizar a proteção de muitos clientes simultaneamente. Isso não substitui a avaliação do trecho entre a CDN e o servidor de origem.

O Google introduziu o estabelecimento híbrido de chaves no Chrome e [migrou a implementação experimental de Kyber para ML-KEM](https://security.googleblog.com/2024/09/a-new-path-for-kyber-on-web.html) com o Chrome 131. Navegadores podem acelerar a adoção sem intervenção individual do usuário, mas precisam coexistir com servidores e intermediários antigos.

Em novembro de 2025, a [AWS anunciou TLS híbrido no AWS Payment Cryptography](https://aws.amazon.com/about-aws/whats-new/2025/11/aws-payments-cryptography-post-quantum-data-transit/). O serviço permite conferir o uso de ML-KEM através dos detalhes de TLS registrados no CloudTrail. O exemplo interessa especialmente a quem trabalha com pagamentos: o provedor oferece a capacidade, mas o cliente precisa de SDK ou biblioteca compatível.

A Microsoft documenta [suporte a ML-DSA no AD CS do Windows Server 2025](https://learn.microsoft.com/en-us/windows-server/identity/ad-cs/post-quantum-cryptography-overview) e grupos ML-KEM no [TLS do Windows](https://learn.microsoft.com/en-us/windows/win32/secauthn/tls-supported-groups-in-windows-11-24h2-and-later). A documentação dos grupos indica disponibilidade em builds Insider Preview, desabilitada por padrão. Não devemos confundir suporte em determinados ambientes com adoção generalizada.

Esses movimentos têm uma lógica comercial: provedores de infraestrutura podem reduzir o custo de migração de seus clientes e oferecer segurança como diferencial. Mas a responsabilidade pelo sistema completo continua distribuída.

## O cenário brasileiro

Em 2026, o ITI instituiu um grupo técnico para preparar a ICP-Brasil para a criptografia pós-quântica. Em [comunicado de 3 de dezembro de 2026](https://www.gov.br/iti/pt-br/assuntos/noticias/iti-na-midia/enylson-camolesi-detalha-a-preparacao-da-icp-brasil-para-o-pos-quantico), o instituto indicou 2028 como horizonte para começar a migração da infraestrutura. O cronograma detalhado segue em elaboração.

O trabalho inclui inventário, avaliação de HSMs e interlocução com o setor financeiro. Isso interessa a quem integra serviços de identidade, assinatura de documentos, pagamentos e governo. Não equivale a um prazo obrigatório de migração para todo e-commerce brasileiro ou para o Pix.

## E-commerce e responsabilidade compartilhada

Uma loja depende de gateways, ERPs, antifraude, marketplaces e operadores logísticos. Cada integração tem seus próprios componentes, contratos e calendário de atualização. Se apenas uma extremidade suporta o novo mecanismo, a conexão poderá continuar clássica ou falhar, conforme a política.

A cadeia de distribuição de software merece a mesma atenção: assinaturas de pacotes, imagens de containers, firmware, artefatos de CI/CD e ferramentas de distribuição. Uma falha na autenticidade desses elementos afeta a confiança no software que executamos.

Arquitetos precisam mapear as fronteiras de confiança e discutir com fornecedores quais mecanismos são suportados, quando serão disponibilizados e como verificar a negociação efetiva. Isso vale também para KMSs e HSMs, nos quais a atualização pode depender de hardware, firmware ou certificações.

## Até quando temos para migrar?

O [NIST IR 8547](https://csrc.nist.gov/pubs/ir/8547/final), publicado em outubro de 2026, apresenta a transição para padrões resistentes à computação quântica. O horizonte de 2035 discutido nessa migração não é uma previsão da chegada de uma máquina capaz de quebrar RSA nem uma obrigação legal universal.

Em [3 de dezembro de 2026](https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security), o NIST pediu aceleração dos planos de migração, com prioridade para aplicações de maior risco, e anunciou a intenção de revisar o cronograma de descontinuação. Não apresentou naquele comunicado um novo prazo definitivo.

## O que arquitetos e desenvolvedores podem fazer agora?

Eu começaria pelo inventário, cruzando os ativos criptográficos com a criticidade dos sistemas e a longevidade dos dados. Depois, avaliaria as dependências que impedem atualizações e os serviços que já oferecem TLS híbrido.

O próximo passo seria testar a migração em ambientes controlados, medindo o tamanho do handshake, latência e reutilização de conexões. Para assinaturas, verificaria os formatos e limites de mensagens, tokens e certificados. A telemetria precisa distinguir o algoritmo negociado da capacidade simplesmente anunciada pelo servidor.

Uma implantação gradual deve ter critérios explícitos de aceitação, procedimentos de rollback compatíveis com a política de segurança e uma estratégia para retirar mecanismos clássicos quando a interoperabilidade permitir. Os responsáveis por aplicações, infraestrutura e segurança precisam compartilhar o mesmo inventário e as mesmas prioridades.

O desafio da computação quântica para a engenharia de software não começa quando alguém conseguir quebrar uma chave RSA. Começa na arquitetura que estamos construindo agora. Na próxima decisão sobre uma biblioteca, um contrato de integração ou um mecanismo de autenticação, vale perguntar quanto trabalho seria necessário para substituí-lo sem comprometer a operação.

## Referências técnicas

- [NIST FIPS 203: ML-KEM](https://csrc.nist.gov/pubs/fips/203/final)
- [NIST FIPS 204: ML-DSA](https://csrc.nist.gov/pubs/fips/204/final)
- [NIST FIPS 205: SLH-DSA](https://csrc.nist.gov/pubs/fips/205/final)
- [RFC 7748: Elliptic Curves for Security](https://www.rfc-editor.org/rfc/rfc7748)
- [RFC 8446: TLS 1.3](https://www.rfc-editor.org/rfc/rfc8446)
- [RFC 10024: mecanismos híbridos para TLS 1.3](https://datatracker.ietf.org/doc/html/rfc10024)
- [NIST IR 8547: transição pós-quântica](https://csrc.nist.gov/pubs/ir/8547/final)
- [CycloneDX CBOM](https://cyclonedx.org/capabilities/cbom/)
