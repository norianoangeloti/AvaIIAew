# Dados e privacidade

## O que é processado

O texto de currículos, perfis e vagas é analisado no próprio navegador. A aplicação não envia esses documentos a uma API, não utiliza IA generativa e não pede login ou senha do LinkedIn. Não existe backend de análise nem banco de dados remoto do AvaIIAew.

O leitor PDF.js utiliza arquivos locais em `vendor/`. A instalação ou reconstrução da biblioteca baixa a dependência do npm, sem enviar currículos. Depois de instalada, a extração do texto acontece no dispositivo.

## O que fica salvo

Rascunhos e o conteúdo original ficam na memória da página. Recarregar ou fechar a página encerra essa sessão. A tela **Privacidade e método** também permite limpar os rascunhos.

O histórico é opcional e exige confirmação para salvar. Ele contém diagnóstico, pontuações, observações geradas, competências e termos reconhecidos, incluindo requisitos adicionados manualmente. Não guarda o texto integral do currículo, o arquivo importado, o objetivo informado ou o modelo de título sugerido.

Os dados ficam no LocalStorage daquele perfil de navegador. Não são criptografados nem sincronizados entre aparelhos. Quem usa o mesmo perfil pode consultar o histórico; em um dispositivo compartilhado, prefira não salvar ou apague os registros ao terminar.

## Hospedagem pública

O navegador solicita os arquivos necessários para abrir o site e, se houver importação de PDF, os arquivos da biblioteca. A infraestrutura de hospedagem pode registrar informações técnicas desses acessos HTTP. O conteúdo digitado nos avaliadores não é incluído nessas solicitações pelo aplicativo.

Não há telemetria de uso dentro do AvaIIAew, envio de currículos ou conexão de análise com serviços de terceiros.

## Exclusão e relatórios

É possível apagar um diagnóstico ou todo o histórico. A exclusão no aplicativo não remove relatórios impressos ou arquivos PDF que o usuário já tenha salvo no dispositivo.

## Critérios e limites

A análise não utiliza idade, raça, gênero, deficiência, religião ou aparência como critérios. Os itens de foto, capa e recomendações do perfil são autodeclarações de completude. Nenhuma imagem da pessoa é analisada.

A pontuação é um apoio educacional para revisar informações, não uma decisão de recrutamento. O projeto não verifica a veracidade do texto nem oferece garantia de contratação.
