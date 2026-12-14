# Portfólio de João Vitor Mello

Site pessoal, visualmente agradável, para mostrar quem sou e meus projetos.
Objetivo: conseguir minha primeira oportunidade na área de dados.
Quem visita: principalmente recrutadores, muitas vezes pelo celular.

## Conteúdo
- A fonte da verdade é a pasta `conteudo/`. Não invente informações, datas, cargos, cursos nem números.
- Campo marcado com `[PREENCHER]` não aparece no site. Antes de publicar, me liste o que ainda falta.
- Seções da primeira versão: Sobre e contatos, Formação, Cursos e certificações, Projetos.
- Em projetos de grupo, deixe claro que foi em grupo e qual foi o meu papel.

## Design e qualidade
- Bom primeiro no celular, depois no computador. Tema claro e escuro.
- Identidade própria, ligada a dados, sem cara de template genérico.
- Sem barras de porcentagem de habilidade.
- Acessível (contraste, navegação por teclado, texto alternativo) e leve.

## Técnica
- Proposta a confirmar no plano: site estático em Astro, com o conteúdo separado do layout,
  para que adicionar um projeto ou certificado seja só editar um arquivo.
- Hospedagem: Vercel (plano gratuito Hobby, só para uso pessoal e não comercial), publicando a partir do GitHub (usuário jvmelllo).
- Só serviços gratuitos. Se algo exigir pagamento ou tornar o site comercial, me avise antes.

## Como trabalhar comigo
- Responda em português.
- Mudança grande: apresente o plano e espere minha aprovação antes de editar.
- Uma etapa por vez. Ao terminar, rode o projeto, confira o resultado no preview (celular e computador) e me diga o que mudou em poucas linhas.
- Só diga que está pronto depois de o build passar e os links terem sido conferidos.
- Peça confirmação antes de instalar programas no computador, fazer push ou publicar.
- Sou estudante: quando tomar uma decisão técnica, explique o motivo em uma ou duas frases.

## Privacidade
- Nunca coloque no site ou no repositório: CPF, RG, endereço, telefone (salvo se eu pedir), chaves ou senhas.
- Antes de publicar um certificado ou currículo, me lembre de conferir se o arquivo tem dados pessoais.

## Comandos
- `npm install`: baixa os pacotes (só na primeira vez ou depois de clonar).
- `npm run dev`: abre o site em http://localhost:4321 e atualiza a cada edição.
- `npm test`: testa a leitura dos textos de `conteudo/`.
- `npm run build`: gera o site final em `dist/`.
- `npm run preview`: mostra o site final gerado.
