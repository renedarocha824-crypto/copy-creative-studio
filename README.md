# Copy & Creative Studio

Aplicativo web mobile-first, em português, para organizar briefings e gerar prompts de marketing para usar no ChatGPT — sem API, sem chave e sem integração paga.

## O que já funciona

- Geração de prompts para páginas de vendas, criativos de anúncios e conteúdo para redes sociais.
- Briefing com oferta, público, preço, benefício, provas, tom de voz e canal.
- Botão para copiar o prompt e colar no ChatGPT.
- Histórico local dos últimos 20 projetos, com opção de apagar.
- Interface responsiva para celular e desktop.
- Sem dependências JavaScript externas e sem envio de dados a um servidor. Os projetos ficam no `localStorage` do navegador.

## Como usar

1. Abra `index.html` no navegador ou publique o repositório no GitHub Pages.
2. Preencha o briefing e escolha o tipo de conteúdo.
3. Toque em **Gerar meu prompt** e depois em **Copiar prompt**.
4. Abra o ChatGPT, cole o prompt e continue a conversa. Copie a resposta final para onde quiser.

O app cria instruções para o ChatGPT; ele não gera respostas automaticamente. A utilização do ChatGPT depende da sua conta e dos limites aplicáveis ao seu plano.

## Publicar com GitHub Pages

No repositório, abra **Settings → Pages**, escolha **Deploy from a branch**, selecione `main` e a pasta `/ (root)`, e salve. Quando o deploy terminar, o GitHub mostrará o link público do site.

## Privacidade e segurança

Os dados do briefing e os prompts não saem do navegador por meio deste app; são armazenados localmente no dispositivo. Limpar os dados do site/navegador pode apagar o histórico. Não inclua informações confidenciais. O Google Fonts é carregado remotamente para tipografia; se preferir nenhum recurso externo, remova o `@import` de `styles.css` e as fontes alternativas serão usadas.

## Licença

MIT. Consulte o arquivo `LICENSE` para os termos completos.
