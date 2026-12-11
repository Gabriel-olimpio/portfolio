# Baía Neon

Proposta de design do portfólio de Gabriel André, para revisão. Dezembro de 2026.

## A primeira visita

O visitante chega à praça da orla. O personagem de Gabriel veste polo preta e calça bege. Snow, seu Akita branco e loiro, descansa no banco ao lado da luminária. Do outro lado da praça dá para reconhecer o laboratório pela fachada com um computador. As luzes turquesa e âmbar se refletem no asfalto molhado.

Quem quiser conhecer o trabalho de Gabriel pode selecionar **Ver projetos** já nessa tela. O GabrielOS abre em um clique. Quem preferir explorar pode caminhar até o laboratório ou selecionar sua porta para o personagem ir até lá. Os dois caminhos levam aos mesmos projetos.

![Estudo aprovado da praça. O laboratório fica à esquerda e o Snow descansa no banco no canto inferior esquerdo.](referencias/baia-neon-com-snow.png)

O portfólio atende recrutadores, possíveis colaboradores e visitantes curiosos. O conteúdo precisa mostrar o que Gabriel construiu, qual foi sua contribuição e como entrar em contato. A cidade também apresenta seus gostos e as coisas que ele está aprendendo.

## Escolhas de navegação

Consideramos uma jornada lateral por ordem cronológica, uma praça que cabe em uma tela e uma cidade com interiores. A jornada lateral favorecia contar a carreira em sequência. A praça única deixava todos os destinos visíveis de imediato. Gabriel escolheu a cidade maior que a tela, com câmera acompanhando o personagem, para que os lugares pudessem ser descobertos na ordem que o visitante preferir.

A exploração combina movimento manual, caminhada automática ao escolher destinos e um menu de acesso direto. A versão de leitura rápida preserva a identidade visual e o conteúdo profissional. No celular, o visitante pode tocar em uma porta, destino ou item de menu.

## Destinos definidos

| Lugar | O que o visitante encontra |
| --- | --- |
| Orla | Praça inicial, vista da baía e banco do Snow. Selecionar o banco permite vê-lo de perto. |
| Laboratório | Interior explorável com um computador que abre o GabrielOS. |
| Casa | Apartamento aconchegante com tecnologia, referências japonesas, janela para a cidade e guarda-roupa interativo. |
| Universidade | Interior dedicado à formação em Ciência e Tecnologia e Engenharia da Computação. |
| Biblioteca | Estudos atuais e interesses de aprendizagem, incluindo japonês. |
| Oficina | Painel de habilidades e tecnologias. |
| Estação | Quadro com a linha do tempo da experiência profissional. O quadro é toda a interação da estação. |
| Fliperama | Interior com minijogos e conquistas. |
| Cafeteria | Interior com contato e redes sociais. |

## Os projetos no GabrielOS

As pastas de **GenFit**, **Sistema de Reserva de Salas** e **BarberAlgo** ocupam o destaque na área de trabalho. A pasta **Outros projetos** reúne VMTranslator, a automação de faturas e o portfólio Baía Neon. O LocalPilot entra quando houver uma versão apresentável.

A proposta é abrir cada pasta com o problema resolvido, uma imagem do resultado e a contribuição de Gabriel. Abaixo vêm uma decisão técnica relevante, as tecnologias usadas e os links disponíveis para código e demonstração. A pessoa pode compartilhar o endereço de um projeto e abri-lo diretamente em uma nova visita. No celular, cada pasta aberta ocupa o espaço de leitura da tela.

## Personagem e detalhes pessoais

A roupa inicial inclui polo preta, calça bege, tênis brancos, óculos e relógio. Na casa, o visitante pode experimentar a jaqueta azul com turquesa e o moletom amarelo. Os três visuais usam o mesmo rosto e cabelo.

![Estudo das três roupas de Gabriel. A polo preta aparece à esquerda.](referencias/roupas-de-gabriel.png)

Gabriel gosta de pedalar, fazer pizza, jogar e assistir a animes. Está aprendendo a fazer sorvete. Battlefield 4 foi seu jogo favorito por muito tempo e Cowboy Bebop é seu anime favorito. A cozinha e a estante são oportunidades de mostrar esses interesses com objetos que o visitante pode examinar.

Se as distâncias do mapa justificarem a bicicleta, ela começa na entrada da casa. O personagem pode pedalar, descer e estacioná-la ao entrar em um prédio.

## Proposta para construir e publicar

1. **Validar a visita principal.** Protótipo navegável da orla com o Snow, do laboratório com os três projetos e do acesso direto ao contato. Validar a primeira visita no celular e por teclado antes de expandir o mapa.
2. **Completar a cidade.** Conectar os nove destinos, implementar o guarda-roupa e testar a bicicleta no mapa completo. Para o primeiro jogo do fliperama, a proposta é preparar pedidos de pizza combinando coberturas. O jogo é opcional para visitar todos os lugares.
3. **Preparar a publicação.** Revisar a contribuição individual e os materiais de cada projeto, as datas profissionais, os links públicos e o texto de contato. Testar os percursos e publicar a versão aprovada na Vercel.

Como base técnica, a proposta é Next.js e TypeScript com páginas HTML para o conteúdo e Phaser para a cidade em 2D. O jogo pode carregar depois do nome, da apresentação e dos atalhos profissionais. As duas formas de navegação compartilham uma única fonte para projetos, formação e experiências. A primeira publicação proposta é em português brasileiro.

O posicionamento das ruas, colisões e portas, o desenho dos interiores, o formato dos dados, as animações necessárias e os detalhes do layout ficam a cargo da implementação. Os desenhos aprovados da praça, do Snow e das roupas são referências para os elementos jogáveis.

## Como avaliar a primeira versão

- Na chegada, o visitante reconhece Gabriel, vê o laboratório e encontra **Ver projetos**. O atalho abre o GabrielOS em uma ação.
- Um recrutador consegue abrir um destaque, identificar o que Gabriel fez e encontrar um contato em até 30 segundos em um teste de uso.
- O menu permite acessar diretamente projetos, formação, habilidades, experiência e contato. Pelo teclado, dá para abrir e fechar uma seção e retomar o foco no controle que a abriu.
- A pé ou por toque, o visitante alcança cada destino e consegue voltar à praça. No celular, os textos ficam legíveis e nenhum conteúdo depende de um gesto de precisão.
- A preferência de movimento reduzido é respeitada. O conteúdo profissional continua disponível enquanto a cidade carrega ou se o navegador não consegue renderizá-la.
- A verificação final inclui larguras de 320, 768, 1024 e 1440 pixels, navegação por teclado, URLs de projetos abertas diretamente e os links reais de contato, repositório e demonstração.
