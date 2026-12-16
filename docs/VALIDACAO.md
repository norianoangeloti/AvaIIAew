# Validação da entrega

Verificações realizadas em 15/12/2026 com exemplos fictícios.

## Testes automatizados da lógica

```bash
npm test
```

**18 testes passaram.** Os 13 cenários do motor cobrem normalização de acentos, fronteiras entre palavras, sinônimos, títulos de seção, limites de pontuação, entradas vazias, primeiro emprego, informações do LinkedIn, pesos de requisitos, termos manuais, ausência de requisitos, deduplicação e propriedades herdadas.

Os outros cinco testes cobrem a preservação dos tipos de diagnóstico, descarte de registros corrompidos, consistência das pontuações, IDs duplicados, limite de 100 registros e importação com limite de 60.000 caracteres.

Esses testes verificam as regras implementadas. Eles não demonstram precisão em recrutamento nem substituem a revisão com currículos de profissões e formatos variados.

## Interface no navegador

Os fluxos foram conferidos no Microsoft Edge com as seguintes áreas de visualização:

| Dispositivo simulado | Área |
|---|---|
| Computador | 1440 × 1000 |
| Celular | 390 × 844 |
| Tablet | 768 × 844 |

| Fluxo | Resultado |
|---|---|
| Navegação e apresentação | Telas, menu responsivo e identidade verde verificados nos temas claro e escuro. |
| Currículo | Exemplo analisado, com oito critérios e recomendações. |
| Perfil profissional | Campos manuais e nove critérios de revisão conferidos. |
| Vaga | Comparação de competências, requisitos identificados e resultado conferidos. |
| Histórico | Salvar com confirmação, recarregar, abrir, excluir e limpar diagnósticos verificados. |
| Registros inválidos | Recuperação do histórico preserva registros válidos sem interromper a aplicação. |
| TXT | Importação e apresentação do conteúdo no formulário verificadas. |
| PDF de entrada | Extração real de texto pelo PDF.js e pelo worker local verificada. |
| Texto extenso | Importação acima de 60.000 caracteres recusada, preservando o conteúdo anterior do formulário. |
| Relatório | Impressão e geração de um arquivo PDF verificadas. |
| Rede | Durante o uso testado, as solicitações do aplicativo foram GET para a própria origem, sem upload de currículo ou chamadas de análise externas. |

O teste de PDF utilizou um documento com texto selecionável. Isso não valida OCR ou leitura de todos os formatos possíveis de PDF.

## Publicação em subpasta

Dois testes de integração do servidor de hospedagem verificaram o caminho `/AvaIIAew/`, o redirecionamento para a URL com barra final, os arquivos estáticos, os cabeçalhos de cache e a restrição de acesso a arquivos internos. Esses testes pertencem à hospedagem e são separados dos 18 testes de lógica incluídos neste repositório.

O endereço público [https://techmind.pro.br/AvaIIAew/](https://techmind.pro.br/AvaIIAew/) foi conferido em 15/12/2026. A página e os arquivos de CSS, logo, scripts e worker PDF responderam corretamente; o endereço sem barra final redireciona para a versão canônica.

As capturas em `docs/images/` mostram a visão geral, a revisão do currículo, a comparação com vagas e a tela de celular.

## Limites que permanecem

O catálogo possui 73 competências e sinônimos; negações, termos relacionados e títulos de seção não previstos podem produzir resultados incompletos. A leitura de PDF exige texto selecionável e não realiza OCR. O histórico depende do navegador e não é sincronizado.

Não foi realizada uma auditoria completa de acessibilidade nem uma validação da rubrica com profissionais de recrutamento. O teste de interface nesta entrega utilizou um navegador; outros navegadores e dispositivos reais ainda podem apresentar diferenças.
