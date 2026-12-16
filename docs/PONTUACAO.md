# Método de pontuação

As notas são indicadores educacionais do AvaIIAew. Não representam aprovação em processos seletivos, ranking do LinkedIn ou uma avaliação de ATS. As regras estão em `js/engine.js` e podem ser conferidas pelos testes.

## Revisão do currículo

São oito critérios, com máximo total de 100 pontos.

| Critério | Máximo | Como os pontos são obtidos |
|---|---:|---|
| Contato | 10 | Padrão de e-mail: 6; padrão de telefone: 4. |
| Resumo profissional | 15 | Resumo encontrado: 5; pelo menos 15 palavras: 5; entre 15 e 100 palavras e correspondência com algum termo do objetivo, quando informado: 5. |
| Experiências e projetos | 20 | Pelo menos 8 palavras: 8; verbo de ação: 6; data reconhecida ou modo primeiro emprego com pelo menos 20 palavras: 6. |
| Formação | 10 | Conteúdo reconhecido: 5; pelo menos 5 palavras: mais 5. |
| Competências | 15 | Seção reconhecida: 5; até 10 conforme a quantidade de competências do catálogo ou o conteúdo da seção. |
| Evidências e portfólio | 10 | Projeto com pelo menos 5 palavras: 6; link reconhecido no currículo: 4. |
| Resultados e contexto | 10 | Indício quantitativo: 6; verbo de ação com pelo menos 20 palavras em experiências/projetos: 4. |
| Organização textual | 10 | Pelo menos três seções com conteúdo: 5; pelo menos 50 palavras: 3; presença de quebra de linha: 2. Com menos de três seções, cada uma vale 1,5 ponto. |

O motor reconhece títulos como Resumo, Experiência, Formação, Competências e Projetos. Projetos, estágio e voluntariado podem contribuir para a revisão de experiências. Na verificação de objetivo, o termo é procurado no currículo, não apenas dentro do resumo.

Um número no texto é somente um indício de contexto; o aplicativo não confirma se um resultado é verdadeiro. Uma rubrica que pontua portfólio e links também não é igualmente adequada a todas as profissões. O diagnóstico deve orientar a revisão, sem incentivar a invenção de informações.

## Revisão das informações do LinkedIn

São nove critérios: foto autodeclarada (5), capa autodeclarada (5), título (20), Sobre (20), experiências (20), competências (10), destaques/projetos (10), recomendações autodeclaradas (5) e formação (5).

O aplicativo utiliza os campos preenchidos pelo usuário. Não acessa a conta do LinkedIn, não lê fotografias e não calcula alcance ou visibilidade. Foto, capa e recomendações indicam somente a presença declarada desses itens, não capacidade profissional.

O modelo de título reúne o objetivo e até cinco competências informadas, limitado a 220 caracteres. É uma composição de texto por regra, não uma resposta de IA, e deve ser revisado antes do uso.

## Comparação com uma vaga

O catálogo inicial contém 73 competências e seus sinônimos. A busca normaliza acentos e caixa e usa fronteiras entre termos para evitar confundir, por exemplo, Java com JavaScript. O usuário pode acrescentar requisitos fora do catálogo.

A classificação depende das linhas e de marcadores como “obrigatórios”, “requisitos” e “diferenciais”. Os pesos são:

- Obrigatório ou não classificado: **2**.
- Desejável: **1**.

```text
correspondência = arredondar(100 × pesos dos termos encontrados / pesos dos termos identificados)
```

Sem requisitos reconhecidos, o resultado fica sem nota, em vez de criar uma porcentagem sem base.

## Limites de interpretação

O motor identifica padrões e menções. Ele não compreende contexto como um modelo de linguagem, não confirma domínio de uma competência e pode produzir falsos positivos em frases com negação. Termos relacionados, como SQL e SQL Server, podem ser reconhecidos juntos. Seções com títulos diferentes dos previstos também podem deixar de ser identificadas.

Uma competência ausente do texto não comprova falta de conhecimento. Revise os termos e descreva apenas experiências e habilidades reais.
