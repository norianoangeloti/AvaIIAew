# Enviar o projeto ao GitHub

O pacote foi organizado para conter o código, os exemplos fictícios, a documentação e as capturas do projeto. `node_modules/`, arquivos de ambiente e logs não devem ser enviados.

## Pelo navegador

1. Entre na sua conta GitHub e crie um repositório, por exemplo `AvaIIAew`.
2. Escolha a visibilidade apropriada para que a avaliação do concurso consiga acessar o código.
3. Extraia o ZIP em seu computador.
4. Use **Add file → Upload files** e envie o conteúdo da pasta do projeto. O `index.html` e o `README.md` devem ficar na raiz do repositório.
5. Confirme o envio e abra o README para verificar as imagens e os links.
6. Copie o endereço real desse repositório para a apresentação na comunidade.

Se o GitHub limitar o tamanho ou a quantidade do upload pelo navegador, envie por Git ou GitHub Desktop. O diretório `vendor/` contém os recursos locais do PDF.js; conserve também a licença dessa dependência.

## Pelo Git

Abra um terminal dentro da pasta extraída e execute:

```bash
git init
git add .
git commit -m "Publica o projeto AvaIIAew"
git branch -M main
```

Crie o repositório na sua conta. Depois, execute os comandos de conexão e envio exibidos pelo próprio GitHub para esse repositório. Antes do envio, confira `git status` e a lista de arquivos adicionados.

## Demonstração

A demonstração está publicada no endereço:

[https://techmind.pro.br/AvaIIAew/](https://techmind.pro.br/AvaIIAew/)

Por usar caminhos relativos e navegação por fragmento, a aplicação também pode ser hospedada como arquivos estáticos. Para uma instalação com leitura de PDF, inclua os arquivos de `vendor/` e use HTTP/HTTPS.

## Para a publicação na comunidade

Use o texto de `APRESENTACAO.md`, acrescente o link real do repositório e anexe fotos ou vídeo. As capturas em `docs/images/` usam dados fictícios e podem ser usadas na apresentação.
