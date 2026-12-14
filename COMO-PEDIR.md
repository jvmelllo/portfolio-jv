# Como pedir as coisas ao Claude Code

## Antes de começar
1. App do Claude > aba **Code** > ambiente **Local** > **Open folder** > `C:\dev\portfolio-jv`.
2. Na linha abaixo da caixa de texto, escolha o **modo de permissão** e o **modelo**.

| Momento | Modo | Modelo sugerido |
|---|---|---|
| Planejar o site, decidir visual e estrutura | Plan | Opus 5.5 |
| Construir etapa por etapa | Manual (você aprova cada mudança) | Sonnet 5.5 |
| Atualizar textos, adicionar um curso | Accept edits | Haiku 5.5 ou Sonnet 5.5 |
| Revisão final antes de publicar | Plan | Opus 5.5 |

## Pedidos prontos (copie e cole)

### 1. Planejamento (Plan + Opus)
> Leia o CLAUDE.md e tudo em conteudo/. Antes de qualquer código, faça as perguntas que faltam, uma por vez.
> Depois proponha 3 direções visuais diferentes, descrevendo cores, fontes e a organização da primeira tela,
> diga qual você recomenda e por quê, e entregue um plano em etapas pequenas. Não edite nada até eu aprovar.

### 2. Construção (Manual + Sonnet)
> Plano aprovado. Execute somente a etapa 1. Quando terminar, rode o projeto, abra o preview,
> confira em tela de celular e de computador e me mostre antes de seguir para a próxima.

### 3. Ajuste visual
> No preview, [onde] está [problema]. Eu queria [resultado]. Mude só isso e me mostre o antes e depois.

### 4. Revisão (Plan + Opus)
> Revise o site como um recrutador da área de dados que tem 30 segundos. O que ele entende, o que falta,
> o que está confuso? Confira também links, celular, acessibilidade e dados pessoais expostos.
> Liste os problemas por prioridade, sem editar ainda.

### 5. Publicação
> Prepare o projeto para publicar: git, repositório no meu GitHub (jvmelllo) e deploy na Vercel.
> Me guie passo a passo e peça confirmação antes de cada push ou publicação.

### 6. Atualização depois do site no ar
> Atualizei conteudo/[arquivo]. Aplique no site, confira o build e o preview e me mostre o resultado.

## Hábitos que ajudam
- Um assunto por conversa. Terminou uma etapa grande, abra uma sessão nova.
- Diga o objetivo e como saber se ficou bom, não só "melhora o site".
- Erro? Cole a mensagem inteira ou um print.
- Peça um commit a cada etapa que funcionar, para poder voltar atrás.
