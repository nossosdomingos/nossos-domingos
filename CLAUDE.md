# Nossos domingos: regras fixas

- O site é **https://nossos-domingos.pages.dev**. Não existe mais endereço `github.io` (o repositório virou `nossosdomingos/nossos-domingos` em 10/12/2026 e o GitHub Pages foi desligado: não religar).
- Dados no Cloudflare D1 `nossos-domingos` (via `/api/dados`). GitHub Pages e Firebase não são mais usados.
- `git push` não publica. Publicar **só quando o Daniel pedir**, com `sh publicar.sh <pasta temporária>` (sem isso a API fica de fora). Subir o número do cache em `sw.js` a cada versão.
- Nunca tirar o site (`pages.dev`) do ar sem o Daniel pedir.
