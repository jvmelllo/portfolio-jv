# Portfólio · João Vitor Mello

Site pessoal com meus projetos de análise de dados e BI, minha formação e meus certificados.

**Acesse:** https://joaovitormello.vercel.app

Sou estudante de Sistemas de Informação no IBMR e busco minha primeira oportunidade em análise de dados e BI.

## O que tem no site

- **Projetos** em cards. Cada card abre uma janela com o projeto completo, e quatro deles têm uma parte interativa para testar sem instalar nada:
  - Monitor de Equidade Salarial: gráfico dos salários por cargo, com dados fictícios
  - Controle Financeiro: painel de entradas, saídas e orçamento
  - Calculadora de Gasto Veicular (RJ): custo de uma viagem com combustível e pedágio
  - Sistema de Clínica Veterinária (em grupo): simulação da regra de comunicar vacinas ao governo
  - Penalty Shootout (em grupo): jogo 2D de pênaltis no navegador
- **Formação** em linha do tempo
- **Certificados** com link de verificação
- **Contato**

## Tecnologias

- [Astro](https://astro.build): site estático, sem framework de JavaScript no navegador
- HTML, CSS e TypeScript, com tema claro e escuro
- Testes com o `node --test`
- Hospedagem gratuita na [Vercel](https://vercel.com), publicada a cada push na branch `main`

O conteúdo fica separado do layout: textos, projetos e certificados estão em arquivos Markdown na pasta `conteudo/`. Para adicionar um projeto ou certificado, basta editar um arquivo.

## Como rodar

Precisa do Node.js 22 ou mais novo.

```bash
npm install      # baixa os pacotes
npm run dev      # abre em http://localhost:4321
npm test         # testa a leitura dos arquivos de conteúdo
npm run build    # gera o site final em dist/
```

## Estrutura

```
conteudo/        textos do site (perfil, projetos, formação, certificados) e imagens
src/components/  partes da página (cards, janela do projeto, linha do tempo...)
src/lib/         leitura do conteúdo e cálculos das partes interativas, com testes
src/dados/       dados fictícios usados nas demonstrações
docs/            decisões de design (cores, tipografia, acessibilidade)
```

## Contato

- LinkedIn: [linkedin.com/in/joão-vitor-mello-689940213](https://www.linkedin.com/in/jo%C3%A3o-vitor-mello-689940213/)
- E-mail: mellojoaov@gmail.com
