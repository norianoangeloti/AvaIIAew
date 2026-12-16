# Arquitetura

O AvaIIAew é uma aplicação estática. O navegador executa a análise; o servidor apenas entrega os arquivos HTML, CSS, JavaScript e os recursos do leitor PDF.

## Responsabilidades

| Arquivo | Responsabilidade |
|---|---|
| `index.html` | Estrutura da página, navegação e regiões de conteúdo |
| `css/style.css` | Identidade verde, temas, componentes, responsividade e impressão |
| `js/engine.js` | Normalização, catálogo, critérios e cálculo das pontuações |
| `js/history.js` | Validação dos diagnósticos salvos e do limite de texto importado |
| `js/app.js` | Eventos, formulários, importação, apresentação de resultados e histórico |
| `server.cjs` | Servidor estático local, com uma lista de arquivos públicos permitidos |
| `setup-pdf.cjs` | Cópia do leitor PDF.js e da licença para `vendor/` |
| `tests/` | Verificações automatizadas do projeto |

`engine.js` não depende do DOM nem do armazenamento. Ele exporta a mesma API para o navegador e para os testes do Node.js. `history.js` também funciona nos dois ambientes e filtra registros inválidos, remove campos que não devem ser persistidos e mantém até 100 diagnósticos válidos, sem IDs duplicados. Essa separação facilita conferir o cálculo sem depender da interface.

## Fluxo de uma análise

1. O usuário cola um texto ou importa um arquivo TXT/PDF com texto.
2. O aplicativo apresenta o conteúdo para revisão.
3. O motor normaliza acentos e caixa, identifica padrões e procura termos do catálogo.
4. Currículo e perfil recebem pontos por critérios; a vaga utiliza correspondência ponderada.
5. A interface mostra o resultado, as evidências reconhecidas e as recomendações.
6. O usuário decide se deseja salvar o diagnóstico ou imprimir o relatório.

As telas usam fragmentos de URL, como `#curriculo`, `#linkedin` e `#vagas`. Por isso, o mesmo conjunto de arquivos pode funcionar na raiz de um servidor local ou dentro de `/AvaIIAew/`. No endereço público, a barra final mantém a resolução correta dos caminhos relativos.

## Persistência

| Local | Conteúdo |
|---|---|
| Memória da página | Rascunhos, texto importado e último currículo da sessão |
| `ava-iiaew.history.v1` no LocalStorage | Até 100 diagnósticos salvos após confirmação |
| `ava-iiaew.theme` no LocalStorage | Preferência entre tema claro e escuro |

O histórico guarda resultados, critérios, observações e termos reconhecidos. Ele não guarda o arquivo original, o texto integral, o cargo informado ou o modelo de título sugerido. Termos adicionais digitados pelo usuário podem fazer parte do diagnóstico salvo.

O armazenamento pertence ao perfil e à origem do navegador. A versão em `localhost` e a demonstração em `techmind.pro.br` possuem históricos distintos. Limpar os dados do navegador também pode remover os registros.

## Leitura de PDF

A biblioteca e o worker do PDF.js são carregados de `vendor/`, somente quando o usuário importa um PDF. A extração ocorre no dispositivo; não há serviço remoto de conversão, OCR ou análise. A importação exige HTTP/HTTPS e um documento com texto selecionável. Arquivos maiores que 10 MB, PDFs com mais de 50 páginas e textos extraídos com mais de 60.000 caracteres são recusados. O aplicativo informa o limite em vez de cortar o conteúdo sem aviso.

## Evolução possível

Uma próxima etapa pode separar os componentes maiores de `app.js`, ampliar o catálogo e testar as regras com exemplos anonimizados de mais profissões. Geração de currículos, entrevistas, contas de usuários, sincronização e IA generativa ainda não são funcionalidades do projeto.
