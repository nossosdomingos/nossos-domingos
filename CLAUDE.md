# Nossos domingos: regras fixas

- O site é **https://nossos-domingos.pages.dev**. Nunca usar nem divulgar o endereço `github.io`: o nome do repositório é só um nome.
- Dados no Cloudflare D1 `nossos-domingos` (via `/api/dados`). GitHub Pages e Firebase não são mais usados.
- `git push` não publica. Publicar **só quando o Daniel pedir**, com `sh publicar.sh <pasta temporária>` (sem isso a API fica de fora). Subir o número do cache em `sw.js` a cada versão.
- Depois de um push, o GitHub Pages pode religar sozinho (endereço antigo, sem os dados): conferir e desligar em Settings > Pages > Branch = None > Save.
- Nunca tirar o site (`pages.dev`) do ar sem o Daniel pedir.
