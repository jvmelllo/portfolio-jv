# Projetos
Resumos montados a partir dos READMEs dos seus repositórios. Revise tudo. A ordem aqui é a ordem no site.
Cada projeto vira um card; ao clicar, abre uma janela com tudo. "Pergunta" é o título do card e da janela, e "Resposta" vem logo abaixo na janela. Projeto sem pergunta aparece no fim, com o nome como título.
"Área" aparece no card, antes dos selos. "Barras do card" desenha a prévia do card em barras ("Rótulo: valor; Rótulo: valor"); sem ela, o card mostra a parte do app (Gráfico) ou a imagem.
Só entra no site o projeto com número no título. A imagem fica em arquivos/projetos/ e precisa da descrição, que é lida por leitores de tela.
"Funcionalidades" lista o que o app faz, em itens "Termo: descrição" separados por ponto e vírgula (máximo de 6). Aparece na janela do projeto.
"Gráfico" mostra no lugar da imagem uma parte do app feita pelo próprio site: "salarios" (projeto 1), "financeiro" (projeto 2) ou "calculadora" (projeto 3) ou "clinica" (projeto 4). Um projeto usa imagem ou gráfico, não os dois.

## 1. Monitor de Equidade Salarial
- Pergunta: Quanto da diferença de salário sobra no mesmo cargo?
- Área: Análise de dados
- Resposta: Na base fictícia, a diferença média entre homens e mulheres é de 13,7%. Comparando pessoas com o mesmo cargo, tempo de empresa e escolaridade, sobram 6,3% (intervalo de confiança de 95%: 4,4% a 8,3%).
- Resumo: painel que mede o hiato salarial de gênero em uma base de colaboradores e separa quanto da diferença permanece comparando cargo, tempo de empresa e escolaridade.
- Tecnologias: Python, pandas, NumPy, SciPy, Matplotlib, Streamlit, pytest
- Destaques: regressão com intervalo de confiança, 79 testes, relatório em Excel. Dados fictícios.
- Origem: começou como trabalho de Gestão e Qualidade de Software (IBMR) e foi refeito como projeto de análise de dados.
- Meu papel: projeto individual, desenvolvido com apoio de IA (Claude)
- Repositório: https://github.com/jvmelllo/equidade-salarial-GQS
- Demo: https://equidade-salarial-gqs.streamlit.app/ (Se aparecer um aviso em inglês de que o app está dormindo, clique no botão azul e espere até um minuto. Isso acontece por conta da hospedagem gratuita do Streamlit.)
- Gráfico: salarios
- Barras do card: Diferença média: 13,7%; No mesmo cargo: 6,3%

## 2. Controle Financeiro
- Pergunta: Para onde foi o dinheiro do mês?
- Área: Painel financeiro
- Resposta: O painel mostra entradas, saídas e gastos por categoria, compara com o orçamento e avisa quando um limite está perto de estourar.
- Resumo: aplicativo para acompanhar fluxo de caixa, definir orçamentos e metas e receber alertas de gastos.
- Tecnologias: Python, MySQL, Streamlit, Plotly, pandas, pytest, Ollama (IA local opcional)
- Destaques: cerca de 250 testes automatizados, código em camadas, importação de CSV, demonstração com dados fictícios.
- Repositório: https://github.com/jvmelllo/controle-financeiro
- Demo: https://controle-financeiro-7gu49mqhtedyohdvceqzqd.streamlit.app/ (Se aparecer um aviso em inglês de que o app está dormindo, clique no botão azul e espere até um minuto. Isso acontece por conta da hospedagem gratuita do Streamlit.)
- Funcionalidades: Lançamentos: entradas e saídas com histórico, filtros, edição e exclusão; Dashboard: saldo, entradas × saídas, gastos por categoria e evolução do saldo, com período ajustável; Orçamento mensal: limite por categoria com semáforo (dentro do limite, atenção a partir de 80% e estourado); Metas de reserva: contribuições, progresso, prazo e reserva sugerida; Assistente: alertas com sugestões por regras e chat opcional com IA local; Importação de CSV: modelo pronto, validação linha a linha e detecção de duplicados
- Gráfico: financeiro

## 3. Calculadora de Gasto Veicular (RJ)
- Pergunta: Quanto custa esta viagem de carro?
- Área: Calculadora
- Resposta: A partir da origem e do destino, o app calcula distância, tempo, combustível e pedágio no estado do Rio de Janeiro.
- Resumo: informa distância, tempo, combustível e pedágio de uma viagem de carro no estado do Rio de Janeiro.
- Tecnologias: Python, Streamlit, API do OpenRouteService, dados do OpenStreetMap
- Destaques: três formas de usar (web, terminal e planilha Excel), tarifas de pedágio com fonte e vigência.
- Repositório: https://github.com/jvmelllo/calculadora-gasto-veicular
- Demo: https://calculadora-gasto-veicular-rj.streamlit.app/ (Se aparecer um aviso em inglês de que o app está dormindo, clique no botão azul e espere até um minuto. Isso acontece por conta da hospedagem gratuita do Streamlit.)
- Funcionalidades: Rota: origem e destino em texto ou coordenadas, com distância, tempo sem trânsito e o caminho no mapa; Combustível: custo pelo consumo na cidade, na estrada ou misto e pelo preço do litro, com opção de ida e volta; Pedágio: escolha das praças, cada uma com fonte e data de vigência da tarifa; Veículos: já vem com um Fiesta 2014 e permite incluir outros carros informando o consumo na cidade e na estrada; Três formas de usar: web, terminal ou planilha Excel; Memória no navegador: lembra a última consulta e não guarda nada no servidor
- Gráfico: calculadora

## 4. Sistema de Clínica Veterinária
- Área: Sistema web
- Resumo: sistema web para gestão de clínica veterinária, com API própria, API governamental simulada e consulta ao ViaCEP.
- Tecnologias: Python, Flask, MySQL, HTML, CSS, JavaScript
- Contexto: projeto em grupo da faculdade (Projeto Integrador SDM). O professor pediu um sistema web para uma clínica veterinária, com API própria, uma API governamental simulada e consulta ao ViaCEP, e com a regra de comunicar ao governo toda vacina antirrábica aplicada. Dados fictícios.
- Meu papel: responsável por todo o desenvolvimento
- Repositório: https://github.com/jvmelllo/sdm-clinica-vet
- Gráfico: clinica

## 5. Penalty Shootout
- Área: Jogo
- Resumo: jogo 2D de pênaltis no navegador, com ranking global.
- Tecnologias: Unity, C#, WebGL, dreamlo
- Contexto: projeto em grupo da faculdade (IBMR). O professor pediu um jogo casual 2D em Unity para navegador e celular, com controles por clique ou toque e placar online.
- Meu papel: responsável por todo o desenvolvimento
- Repositório: https://github.com/jvmelllo/penalty-game
- Jogar: https://jvamm.itch.io/penalty-shootout
- Imagem: penalty-shootout.png
- Descrição da imagem: Tela do jogo em uma partida: o goleiro de camisa amarela está no gol, a bola aparece em primeiro plano, e o placar mostra 2 gols e recorde de 2.

## Em construção: Risco nas rodovias federais do RJ
- Mostrar no site: só quando houver algo para ver [PREENCHER quando publicar]
- Resumo planejado: análise de dados da PRF em camadas (bruto, limpo, análise), com atualização mensal.
- Tecnologias planejadas: pandas, DuckDB, GitHub Actions, Streamlit
