# Desenho do site

Aprovado por João Vitor em 14/12/2026. Referência visual da abertura: abra `docs/referencia-abertura.html` no navegador.

## Objetivo
Ajudar a conseguir a primeira oportunidade em análise de dados e BI. Quem lê é um recrutador com pouco tempo,
muitas vezes no celular. Em poucos segundos ele precisa entender quem é o João, ver uma prova de que ele
analisa dados e saber como entrar em contato.

Seria um fracasso se: parecesse template genérico, lembrasse o site do amigo usado como referência (só de estrutura,
não de visual), dependesse das demos do Streamlit para convencer (elas dormem) ou expusesse dado pessoal.

## Direções consideradas
- **A. Nuvem de dados com as perguntas da B (escolhida):** mostra um gráfico real de um projeto logo no começo da página. Em 14/12 ele saiu da abertura e foi para dentro do bloco do próprio projeto, porque sozinho, antes dos projetos, aparecia sem contexto.
- **B. Perguntas:** blocos verdes com a pergunta de cada projeto. Forte, mas o João aparecia pouco na abertura.
- **C. Relatório com filtros:** filtro por ferramenta, como no Power BI. Deixava visível que ainda não há projeto em Power BI.

## Estrutura: página única
Menu: Sobre, Projetos, Formação, Certificados, Contato (a mesma ordem da página). O item da seção atual fica marcado.

1. **Abertura:** a primeira tela tem nome, título do `perfil.md` e botões (Ver projetos, GitHub, LinkedIn). O e-mail e o WhatsApp ficam só na seção Contato. A abertura é curta (no máximo 36rem de altura). Desenho escolhido em 15/12 entre 6 opções (a F): à direita, um editor com a consulta `SELECT nome, foco, ferramentas FROM portfolio WHERE oportunidade = 'primeira'` e a tabela com o resultado. As ferramentas são as quatro primeiras de Dados em `perfil.md`. O editor é escuro nos dois temas. No celular ele fica embaixo do texto, e a tabela vira uma lista com o nome de cada coluna. É enfeite: o leitor de tela pula, porque repete o texto ao lado.
2. **Sobre e habilidades:** faixa verde-clara de ponta a ponta, como os outros blocos. No computador, título e texto ficam à esquerda, centralizados na altura das habilidades, que ficam à direita. Habilidades em etiquetas (as de Dados preenchidas, porque é a área que busco), separadas por grupo, e os idiomas no fim. Só entra o que João defende numa entrevista (em 15/12 saíram SciPy, Matplotlib, Plotly e Unity). Sem barras de porcentagem.
3. **Projetos:** os três principais em blocos de verde alternados. Cada um traz pergunta, resposta, imagem (ou o gráfico, no caso do Monitor de Equidade Salarial), ferramentas, destaques e links. O papel só aparece no Monitor de Equidade Salarial e nos projetos em grupo. Clínica e Penalty vêm menores, identificados como projetos em grupo, e os dois têm imagem. Projetos com `Funcionalidades` em `projetos.md` (Controle Financeiro e Calculadora) mostram a lista "O que o app faz" no fim do bloco, ocupando a largura toda, em três colunas no computador. Clínica e Penalty explicam, em `Contexto`, o que o professor pediu.
4. **Formação:** linha do tempo da mais antiga para a mais recente: UFU (curso interrompido, 2020 a 2023, com a iniciação científica sobre a fauna de uma fazenda), IBMR com disciplinas em destaque e o Ânima Social. No computador, três colunas alinhadas no topo, cada uma com um traço verde em cima.
5. **Certificados:** 6 em destaque, 7 em "Ver mais", uma linha do Microsoft Learn e, no fim, "Entre outros conhecimentos" (vem de `Encerramento` em `cursos-e-certificacoes.md`).
6. **Contato:** quatro caixas centralizadas (e-mail, WhatsApp, LinkedIn e GitHub), sem formulário. O WhatsApp foi pedido por João em 14/12 e fica em `perfil.md`; o site mostra o número e abre a conversa por `wa.me`. Atenção: o número fica público no site e no repositório. Os outros telefones, CPF, RG e endereço continuam proibidos.

## Gráfico do Monitor de Equidade Salarial
- Fica no bloco do projeto 1, no lugar da imagem (`- Gráfico: salarios` em `conteudo/projetos.md`). A imagem antiga, com as três estimativas do hiato, continua na pasta `conteudo/arquivos/projetos/`, sem uso.
- Vai num painel claro (cor da faixa) dentro do bloco verde: o verde e o violeta dos pontos não teriam contraste sobre o verde-escuro. Dentro do painel valem as cores da página, copiadas em `--pagina-*` no `base.css`.
- Dados: `data/dados_exemplo.csv` do repositório `jvmelllo/equidade-salarial-GQS` (400 pessoas fictícias, 9 cargos). Cópia em `src/dados/equidade-salarial.csv`.
- Forma: uma linha por cargo, um ponto por pessoa, mulheres acima e homens abaixo, com um traço na média de cada grupo. Salário em escala logarítmica.
- A legenda diz sempre que os dados são fictícios: "Dados fictícios deste projeto".
- É um SVG desenhado na geração do site, sem biblioteca. Tocar ou passar o mouse num cargo mostra as duas médias.
- Tem texto alternativo e uma tabela que qualquer pessoa pode abrir. É por ela que leitor de tela e teclado chegam às médias.
- O título do gráfico ("A média das mulheres é menor em 8 dos 9 cargos") é contado a partir dos dados, não escrito à mão.

## Simulação no bloco da Clínica Veterinária
- Fica no lugar da imagem (`- Gráfico: clinica`). O print antigo continua em `conteudo/arquivos/projetos/`, sem uso.
- Mostra a regra que o professor pediu: toda vacina antirrábica aplicada é comunicada ao governo. O visitante escolhe a API do governo (no ar, fora do ar ou lenta), aplica vacinas e reenvia as pendências.
- A regra está em `src/lib/clinica.ts`, testada, e segue `clinica_api/services/integracao.py` do repositório: PENDENTE, ENVIADA, CONFIRMADA ou FALHA; fora do ar a comunicação fica pendente; lenta, o governo grava mas a resposta não chega; a chave de cada envio impede duplicar; o reenvio para no primeiro "fora do ar" e desiste depois de 5 tentativas.
- A contagem "registradas no governo" mostra que nada é duplicado. Animais fictícios, até 6 vacinas por vez.
- Cada situação tem cor e nome escrito. Só a mensagem do último acontecimento é anunciada ao leitor de tela.

## Painel no bloco do Controle Financeiro
- Fica no lugar da imagem (`- Gráfico: financeiro`), no mesmo painel claro. O print antigo continua em `conteudo/arquivos/projetos/`, sem uso.
- Seis meses de entradas e saídas em colunas; cada mês é um botão que troca o resumo (entradas, saídas, resultado) e os gastos por categoria. Abaixo, o orçamento do último mês com o semáforo do app: atenção a partir de 80% do limite, estourado acima de 100%, sempre com o texto da situação junto da cor.
- Dados: `src/dados/controle-financeiro.json`, feito pelo `scripts/gerar-dados-financeiro.py`, que roda o gerador de demonstração do próprio app (semente 2026) sem banco, com a data fixada em 30/11/2026. A regra do semáforo está em `src/lib/financeiro.ts`, testada.
- O painel é mais alto que o texto: no computador, a lista "O que o app faz" desse projeto fica na coluna da esquerda, embaixo dos botões, em vez de no fim do bloco.
- Os valores não usam algarismos de largura fixa (`tabular-nums`): na Schibsted Grotesk isso alarga também a vírgula ("R$ 320 ,50").
- Entradas usam o verde e saídas o violeta do gráfico de salários. As classes das barras se chamam `de-entrada` e `de-saida` porque `entrada` já é a animação da abertura.

## Calculadora no bloco da Calculadora de gasto veicular
- Fica no lugar da imagem (`- Gráfico: calculadora` em `conteudo/projetos.md`), no mesmo painel claro do gráfico de salários. O print antigo continua em `conteudo/arquivos/projetos/`, sem uso.
- O visitante muda distância, preço do litro, percurso (cidade, estrada ou misto), ida e volta e uma praça de pedágio, e o custo é recalculado na hora.
- A conta é a do app (`src/lib/viagem.ts`, testada com o resultado do print: 26 km, misto, R$ 6,50 dão R$ 13,49). Misto é a média harmônica dos consumos; pedágio de um sentido conta uma vez na ida e volta.
- Dados copiados do repositório em `src/dados/calculadora.json`: o Fiesta 2014 (consumo do Inmetro) e as praças com tarifa. Se o app mudar as tarifas, copie de novo.
- Sem JavaScript, aparece o resultado inicial calculado na geração do site. Só o custo total é anunciado ao leitor de tela.
- Rota e mapa ficam de fora: dependem da API do OpenRouteService.

## Cores
O contraste dos textos foi calculado e fica em 6,6 ou mais, exceto no bloco do projeto 3, que fica entre 4,7 e 6,4 (o mínimo recomendado é 4,5).

| Uso | Claro | Escuro |
|---|---|---|
| Fundo | `#F3F8F4` | `#10241B` |
| Texto | `#10261C` | `#E6F2EA` |
| Texto secundário | `#3B5346` | `#A9C4B5` |
| Botão e link | `#14633D` | `#8FD6AE` |
| Texto do botão | `#FFFFFF` | `#0B1F16` |
| Gráfico: homens | `#1B8A55` | `#2FA56A` |
| Gráfico: mulheres | `#7A5BC7` | `#9B82E8` |
| Faixa da Formação | `#E3EFE6` | `#173026` |
| Projeto 1 e Contato, com texto `#F4F9F1` | `#14533A` | `#1A4A35` |
| Projeto 2, com texto `#10331F` (claro) e `#E6F2EA` (escuro) | `#CFE8D3` | `#17362A` |
| Projeto 3, com texto `#FFFFFF` | `#1F7A50` | `#236B49` |

Verde e violeta continuam distintos para quem tem daltonismo (testado nos dois temas).

## Tipografia e regras de estilo
- Fonte única: Schibsted Grotesk, licença livre, servida pelo próprio site (pacote `@fontsource-variable/schibsted-grotesk`).
- Animações leves, inspiradas no site Circuito Rio Antigo (visto em 14/12), mas mais curtas: cada bloco aparece uma vez, com opacidade e uma subida de 18 px (0,6 s), e os que entram juntos têm 80 ms de diferença. A abertura sobe ao carregar. Botões, caixas de contato, etiquetas e imagens de projeto reagem ao mouse (sobem 2 a 4 px ou ampliam 4%). Sem bibliotecas, sem contadores, sem efeito que se repita ao voltar a rolar.
- Como funciona: o bloco leva `data-anim`; um script no fim de `layouts/Base.astro` observa a rolagem e acrescenta a classe `visivel`. A classe `anim` só entra no `<html>` se o navegador tiver `IntersectionObserver` e o visitante não tiver pedido menos movimento; sem ela (ou sem JavaScript) tudo aparece parado. Na impressão também.
- Tema claro por padrão, mesmo com o aparelho no escuro. O botão do menu troca de tema e a escolha fica salva no navegador.
- Evitar: azul como cor principal, manchas desfocadas, título em duas cores, rótulos em maiúsculas, cartões todos iguais com sombra.

## Técnica
- Astro, site estático. Motivo: gera páginas prontas e leves, e o conteúdo fica separado do layout.
- O site lê os textos de `conteudo/`. Campo vazio ou com `[PREENCHER]` não aparece.
- Imagens de projeto ficam em `conteudo/arquivos/projetos/`. O Astro publica tudo que estiver nessa pasta, por isso ela é separada de foto, currículo e certificados.
- Seção com `- Mostrar no site:` só aparece se a resposta for "sim".
- Projeto novo: adicionar uma seção numerada em `conteudo/projetos.md`. Com "Pergunta", vira bloco grande. Cada projeto usa `Imagem` ou `Gráfico`, nunca os dois.
- Fora da primeira versão: tudo que está em `IDEIAS.md`.

## Etapas
Uma por vez. Ao fim de cada uma: rodar o projeto, conferir no celular e no computador, registrar um commit e mostrar ao João.

- [x] 1. Conteúdo atualizado, desenho salvo, Git local iniciado.
- [x] 2. Base em Astro: cores, fonte, menu e temas claro e escuro. Pronto quando o build passa e a página abre nos dois tamanhos.
- [x] 3. Abertura com o gráfico. Pronto quando dá para entender quem é e o que busca em poucos segundos.
- [x] 4. Projetos, com imagens tiradas dos repositórios e reduzidas. Pronto quando os links funcionam e as imagens estão leves.
- [x] 5. Sobre, Formação, Certificados e Contato. Pronto quando nenhum `[PREENCHER]` aparece.
- [x] 6. Revisão: acessibilidade, teclado, links (incluindo abrir cada verificação de certificado), peso e dados pessoais.
- [ ] 7. GitHub e Vercel, com confirmação do João antes de cada push ou publicação.
