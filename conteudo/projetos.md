# Projetos
Resumos montados a partir dos READMEs dos seus repositórios. Revise tudo. A ordem aqui é a ordem no site.
"Pergunta" é a frase grande que abre o projeto no site, e "Resposta" vem logo abaixo. Projeto sem pergunta aparece menor, no fim.
Só entra no site o projeto com número no título. A imagem fica em arquivos/projetos/ e precisa da descrição, que é lida por leitores de tela.

## 1. Monitor de Equidade Salarial
- Pergunta: Quanto da diferença de salário sobra no mesmo cargo?
- Resposta: Na base fictícia, a diferença média entre homens e mulheres é de 13,7%. Comparando pessoas com o mesmo cargo, tempo de empresa e escolaridade, sobram 6,3% (intervalo de confiança de 95%: 4,4% a 8,3%).
- Resumo: painel que mede o hiato salarial de gênero em uma base de colaboradores e separa quanto da diferença permanece comparando cargo, tempo de empresa e escolaridade.
- Tecnologias: Python, pandas, NumPy, SciPy, Matplotlib, Streamlit, pytest
- Destaques: regressão com intervalo de confiança, 79 testes, relatório em Excel. Dados fictícios.
- Origem: começou como trabalho de Gestão e Qualidade de Software (IBMR) e foi refeito como projeto de análise de dados.
- Meu papel: projeto individual, desenvolvido com apoio de IA (Claude)
- Repositório: https://github.com/jvmelllo/equidade-salarial-GQS
- Demo: https://equidade-salarial-gqs.streamlit.app/ (Se aparecer um aviso em inglês de que o app está dormindo, clique no botão azul e espere até um minuto.)
- Imagem: equidade-salarial.png
- Descrição da imagem: Gráfico com três estimativas do hiato salarial: 14,7% sem controles, 13,2% controlando tempo de empresa e escolaridade, e 6,3% controlando também o cargo.
- Legenda da imagem: O modelo parte de 14,7%, e não dos 13,7% das médias, porque usa o logaritmo do salário.

## 2. Controle Financeiro
- Pergunta: Para onde foi o dinheiro do mês?
- Resposta: O painel mostra entradas, saídas e gastos por categoria, compara com o orçamento e avisa quando um limite está perto de estourar.
- Resumo: aplicativo para acompanhar fluxo de caixa, definir orçamentos e metas e receber alertas de gastos.
- Tecnologias: Python, MySQL, Streamlit, Plotly, pandas, pytest, Ollama (IA local opcional)
- Destaques: cerca de 250 testes automatizados, código em camadas, importação de CSV, demonstração com dados fictícios.
- Meu papel: responsável pelo desenvolvimento
- Repositório: https://github.com/jvmelllo/controle-financeiro
- Demo: https://controle-financeiro-7gu49mqhtedyohdvceqzqd.streamlit.app/ (Se aparecer um aviso em inglês de que o app está dormindo, clique no botão azul e espere até um minuto.)
- Imagem: controle-financeiro.png
- Descrição da imagem: Gráfico de rosca dos gastos por categoria: lazer 33,8%, alimentação 26%, transporte 21,2% e assinaturas 19%.
- Legenda da imagem: Gastos por categoria, com dados fictícios.

## 3. Calculadora de gasto veicular (RJ)
- Pergunta: Quanto custa essa viagem de carro?
- Resposta: A partir da origem e do destino, o app calcula distância, tempo, combustível e pedágio no estado do Rio de Janeiro.
- Resumo: informa distância, tempo, combustível e pedágio de uma viagem de carro no estado do Rio de Janeiro.
- Tecnologias: Python, Streamlit, API do OpenRouteService, dados do OpenStreetMap
- Destaques: três formas de usar (web, terminal e planilha Excel), tarifas de pedágio com fonte e vigência.
- Meu papel: responsável pelo desenvolvimento
- Repositório: https://github.com/jvmelllo/calculadora-gasto-veicular
- Demo: https://calculadora-gasto-veicular-rj.streamlit.app/ (Se aparecer um aviso em inglês de que o app está dormindo, clique no botão azul e espere até um minuto.)
- Imagem: calculadora-gasto-veicular.png
- Descrição da imagem: Tela de resultado: custo total de R$ 13,49 em uma viagem de 26 km e 30 minutos, sem pedágio.
- Legenda da imagem: Resultado de uma viagem de 26 km.

## 4. Sistema de Clínica Veterinária
- Resumo: sistema web para gestão de clínica veterinária, com API própria, API governamental simulada e consulta ao ViaCEP.
- Tecnologias: Python, Flask, MySQL, HTML, CSS, JavaScript
- Contexto: projeto em grupo da faculdade (Projeto Integrador SDM). Dados fictícios.
- Meu papel: responsável por todo o desenvolvimento
- Repositório: https://github.com/jvmelllo/sdm-clinica-vet
- Imagem: clinica-veterinaria.png
- Descrição da imagem: Painel da clínica com totais de tutores, animais e consultas, e a situação das comunicações com o governo.

## 5. Penalty Shootout
- Resumo: jogo 2D de pênaltis no navegador, com ranking global.
- Tecnologias: Unity, C#, WebGL, dreamlo
- Contexto: projeto em grupo da faculdade (IBMR).
- Meu papel: responsável por todo o desenvolvimento
- Repositório: https://github.com/jvmelllo/penalty-game
- Jogar: https://jvamm.itch.io/penalty-shootout
- Imagem: [PREENCHER] (print do jogo, colocar em arquivos/projetos/)
- Descrição da imagem: [PREENCHER]

## Em construção: Risco nas rodovias federais do RJ
- Mostrar no site: só quando houver algo para ver [PREENCHER quando publicar]
- Resumo planejado: análise de dados da PRF em camadas (bruto, limpo, análise), com atualização mensal.
- Tecnologias planejadas: pandas, DuckDB, GitHub Actions, Streamlit
