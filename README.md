# AvaIIAew

Uma ferramenta educacional para revisar currículos, organizar informações do perfil profissional e comparar competências com vagas.

[Abrir demonstração](https://techmind.pro.br/AvaIIAew/)

![Visão geral do AvaIIAew](docs/images/visao-geral.png)

## A proposta

Quem está procurando uma oportunidade nem sempre sabe quais informações revisar no currículo ou como relacionar sua experiência aos requisitos de uma vaga. O AvaIIAew reúne essas tarefas em uma interface com identidade verde, temas claro e escuro e resultados explicados por critério.

O projeto é um **MVP de aprendizagem e prática de programação**. A análise acontece no navegador, por regras escritas em JavaScript. Apesar do destaque para “IA” no nome, esta versão **não utiliza IA generativa, modelo de linguagem ou API de inteligência artificial**.

## Funcionalidades

- **Currículo:** oito critérios de revisão, incluindo contato, resumo, experiências, projetos, formação e competências.
- **Perfil profissional:** nove critérios para informações copiadas do LinkedIn, sem acessar a conta ou pedir credenciais.
- **Comparação com vagas:** catálogo de 73 competências e sinônimos, requisitos obrigatórios e desejáveis e inclusão de termos adicionais.
- **Resultados explicados:** pontuação, critérios atendidos e sugestões para revisão.
- **Histórico opcional:** até 100 diagnósticos neste navegador, com exclusão individual ou total.
- **Relatórios:** impressão e opção de salvar como PDF pela janela do navegador.
- **Importação:** texto colado e TXT; leitura de PDF com texto selecionável pelo PDF.js incluído nesta entrega.
- **Interface:** navegação por telas, temas claro/escuro e adaptação para computador, tablet e celular.

A pontuação representa os critérios do projeto. Ela não é uma nota oficial do LinkedIn ou de um sistema ATS, não comprova domínio de competências e não prevê contratação.

## Executar localmente

### Com Node.js

Requer Node.js 20 ou superior. Na pasta do projeto, execute:

```bash
npm start
```

Abra [http://127.0.0.1:4180](http://127.0.0.1:4180). Não é necessário instalar dependências para usar texto, TXT e os avaliadores. Para encerrar o servidor, pressione `Ctrl+C` no terminal.

No Windows, `INICIAR.bat` também inicia essa versão. Para escolher outra porta no PowerShell:

```powershell
$env:PORT = 4181
npm start
```

### Sem servidor

Abra `index.html` em um navegador atual. Texto colado e TXT funcionam sem instalação. Para usar o leitor PDF e ter um endereço local estável para o histórico, prefira o servidor HTTP.

### Leitor PDF

Esta entrega inclui os arquivos locais do PDF.js 4.10.38 em `vendor/`, com a licença da dependência. Para usar a importação de PDF, abra o projeto por HTTP/HTTPS. Se precisar instalar ou reconstruir os arquivos do leitor:

```bash
npm run pdf:install
npm start
```

Também existe o atalho `INSTALAR_LEITOR_PDF.bat`. A instalação baixa a dependência do npm; a leitura do currículo ocorre depois no navegador. São aceitos arquivos de até 10 MB e PDFs com texto selecionável de até 50 páginas. O conteúdo importado pode ter até 60.000 caracteres; textos maiores são recusados com uma orientação, sem corte silencioso. PDFs digitalizados sem camada de texto precisam de transcrição ou OCR externo. A exportação de relatórios pela impressão não depende desse leitor.

## Experimentar

1. Entre em **Avaliar currículo** e clique em **Preencher exemplo**.
2. Analise, confira os critérios e edite o texto para comparar os resultados.
3. Abra **Avaliar LinkedIn** e **Match de vagas** para testar os outros exemplos.
4. Salve um diagnóstico, visite **Meu histórico** e recarregue a página.
5. Em um resultado, clique em **Imprimir / PDF**.

Os arquivos em `examples/` e os exemplos da interface são fictícios.

## Tecnologias e decisões

| Tecnologia | Uso |
|---|---|
| HTML5 | Estrutura, formulários e navegação |
| CSS3 | Layout com Grid/Flexbox, identidade verde, temas e impressão |
| JavaScript | Regras de análise, interface, gráficos SVG e eventos |
| LocalStorage | Histórico autorizado pelo usuário e preferência de tema |
| Node.js | Servidor estático local e testes automatizados |
| PDF.js | Leitura local de PDFs com texto |

A separação entre `engine.js` e `app.js` permite testar a lógica sem abrir um navegador. Não há banco de dados remoto, autenticação, integração com LinkedIn ou serviço externo de análise.

## Estrutura

```text
AvaIIAew/
├── index.html
├── assets/logo.svg
├── css/style.css
├── js/
│   ├── engine.js          # Regras, catálogo e pontuação
│   ├── history.js         # Validação de registros e limites de importação
│   └── app.js             # Formulários, telas, histórico e relatórios
├── examples/              # Dados fictícios para experimentar
├── vendor/                # Leitor PDF e licença da dependência
├── tests/                 # Testes do projeto
├── docs/                  # Método, arquitetura, privacidade e validação
├── server.cjs
├── setup-pdf.cjs
├── package.json
├── INICIAR.bat
├── INSTALAR_LEITOR_PDF.bat
└── APRESENTACAO.md
```

## Testes

```bash
npm test
```

Os testes do motor usam o executor nativo do Node.js e não exigem instalação de bibliotecas. O registro das verificações e seus limites está em [Validação](docs/VALIDACAO.md).

## Dados e privacidade

O texto dos currículos, dos perfis e das vagas fica na memória da página. O aplicativo não o envia a um servidor de análise. O histórico só é salvo após confirmação e guarda o diagnóstico e os termos reconhecidos, sem o texto integral nem o arquivo original.

LocalStorage não é criptografado. O histórico pertence ao perfil do navegador, pode ser visto por quem usa esse mesmo perfil e não é sincronizado entre dispositivos. A hospedagem pública pode registrar acessos HTTP; isso é diferente de receber o conteúdo digitado nos avaliadores.

Leia [Privacidade](docs/PRIVACIDADE.md), [Pontuação](docs/PONTUACAO.md) e [Arquitetura](docs/ARQUITETURA.md).

## Desenvolvimento com auxílio de IA

A revisão e a evolução desta entrega contaram com auxílio de IA na implementação, na organização e na documentação. Isso é uma ferramenta usada no desenvolvimento. Os resultados apresentados pelo AvaIIAew continuam sendo calculados por regras determinísticas documentadas no próprio código.

## Publicar o código

Este pacote contém os arquivos para criar um repositório. O link de um repositório GitHub só passa a existir depois do envio para a sua conta. O passo a passo está em [Publicação no GitHub](docs/GITHUB.md), e o texto de apresentação está em [APRESENTACAO.md](APRESENTACAO.md).
