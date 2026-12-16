# Situação do projeto

O AvaIIAew é um MVP educacional com uma proposta definida: apoiar a revisão de informações profissionais usando critérios explicados, executados no navegador.

| Critério | Situação observada |
|---|---|
| Criatividade e originalidade | Reúne revisão de currículo, perfil e vaga em uma experiência local. A combinação e a apresentação são o foco da proposta; não há modelo de IA próprio. |
| Organização do código | HTML, CSS, motor de regras e interface separados. O motor e o validador do histórico podem ser executados em testes sem depender do DOM. Algumas funções de interface ainda são extensas. |
| Funcionalidade | O núcleo contempla três avaliadores, recomendações, histórico opcional com validação dos registros, impressão e importação de texto/TXT/PDF. |
| Tecnologias | HTML5, CSS3, JavaScript, SVG, LocalStorage e Node.js para servir e testar. PDF.js é a biblioteca de leitura de PDF. |
| Interface | Identidade verde, temas claro/escuro e navegação por telas. As capturas e verificações da entrega estão em `VALIDACAO.md`. |
| Documentação | Instruções para executar, método de pontuação, decisões técnicas, privacidade e apresentação do projeto. |
| Complexidade e execução | Escopo concentrado no frontend e em um motor de regras. Não há autenticação, banco remoto, integração com LinkedIn ou IA generativa. |

## O que o nome “IA” significa nesta versão

O destaque existe na identidade do projeto. Tecnicamente, o AvaIIAew não usa aprendizado de máquina nem gera respostas por inteligência artificial. Ele aplica regras, expressões regulares, um catálogo de competências e cálculos de pontuação. O auxílio de IA no desenvolvimento desta entrega está declarado no README e não altera esse funcionamento.

## Próximos aprimoramentos

- Ampliar e revisar os critérios com exemplos anonimizados de mais áreas profissionais.
- Separar funções maiores da interface em componentes menores.
- Melhorar o reconhecimento de formatos e títulos de seção diferentes.
- Validar a experiência com mais navegadores e tecnologias assistivas.

O projeto deve ser apresentado com as funcionalidades existentes e seus limites. A escolha da categoria e o resultado da avaliação pertencem à organização do concurso.
