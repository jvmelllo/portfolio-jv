# Desenho do site

Aprovado por João Vitor em 14/12/2026. Referência visual da abertura: abra `docs/referencia-abertura.html` no navegador.

## Objetivo
Ajudar a conseguir a primeira oportunidade em análise de dados e BI. Quem lê é um recrutador com pouco tempo,
muitas vezes no celular. Em poucos segundos ele precisa entender quem é o João, ver uma prova de que ele
analisa dados e saber como entrar em contato.

Seria um fracasso se: parecesse template genérico, lembrasse o site do amigo usado como referência (só de estrutura,
não de visual), dependesse das demos do Streamlit para convencer (elas dormem) ou expusesse dado pessoal.

## Direções consideradas
- **A. Nuvem de dados com as perguntas da B (escolhida):** abre com um gráfico real de um projeto. Mostra análise de dados antes de qualquer leitura.
- **B. Perguntas:** blocos verdes com a pergunta de cada projeto. Forte, mas o João aparecia pouco na abertura.
- **C. Relatório com filtros:** filtro por ferramenta, como no Power BI. Deixava visível que ainda não há projeto em Power BI.

## Estrutura: página única
Menu: Projetos, Sobre, Formação, Certificados, Contato. O item da seção atual fica marcado.

1. **Abertura:** nome, título do `perfil.md`, botões (Ver projetos, GitHub, LinkedIn, E-mail) e o gráfico. No celular: nome, frase, botões e depois o gráfico.
2. **Projetos:** os três principais em blocos de verde alternados. Cada um traz pergunta, resposta, imagem, ferramentas, meu papel e links. Clínica e Penalty vêm menores, identificados como projetos em grupo.
3. **Sobre e habilidades:** dados primeiro, desenvolvimento depois. Sem barras de porcentagem.
4. **Formação:** IBMR, disciplinas em destaque e o Ânima Social.
5. **Certificados:** 6 em destaque, 7 em "Ver mais" e uma linha do Microsoft Learn.
6. **Contato:** e-mail, LinkedIn e GitHub. Sem formulário e sem telefone.

## Gráfico da abertura
- Dados: `data/dados_exemplo.csv` do repositório `jvmelllo/equidade-salarial-GQS` (400 pessoas fictícias, 9 cargos). Cópia em `src/dados/equidade-salarial.csv`.
- Forma: uma linha por cargo, um ponto por pessoa, mulheres acima e homens abaixo, com um traço na média de cada grupo. Salário em escala logarítmica.
- A legenda diz sempre: "Dados fictícios do Monitor de Equidade Salarial".
- É um SVG desenhado na geração do site, sem biblioteca. Tocar ou passar o mouse num cargo mostra as duas médias.
- Tem texto alternativo e uma tabela que qualquer pessoa pode abrir. É por ela que leitor de tela e teclado chegam às médias.
- O título do gráfico ("A média das mulheres é menor em 8 dos 9 cargos") é contado a partir dos dados, não escrito à mão.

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
- O conteúdo aparece na hora, sem animação de entrada. Respeitar a preferência por menos movimento.
- Evitar: azul como cor principal, manchas desfocadas, título em duas cores, rótulos em maiúsculas, cartões todos iguais com sombra.

## Técnica
- Astro, site estático. Motivo: gera páginas prontas e leves, e o conteúdo fica separado do layout.
- O site lê os textos de `conteudo/`. Campo vazio ou com `[PREENCHER]` não aparece.
- Imagens de projeto ficam em `conteudo/arquivos/projetos/`. O Astro publica tudo que estiver nessa pasta, por isso ela é separada de foto, currículo e certificados.
- Seção com `- Mostrar no site:` só aparece se a resposta for "sim".
- Projeto novo: adicionar uma seção numerada em `conteudo/projetos.md`. Com "Pergunta", vira bloco grande.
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
