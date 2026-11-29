#!/bin/sh
# Publica o app (paginas + /api com o banco D1). Uso, no Git Bash, dentro da pasta do repositorio:
#   sh publicar.sh <pasta-temporaria-nova>
# Opcao --so-montar: so monta a pasta (para ensaiar com "wrangler pages dev").
set -e
destino="$1"; [ -n "$destino" ] || { echo "informe a pasta de montagem"; exit 1; }
mkdir -p "$destino/public" "$destino/functions/api"
for f in index.html manifest.json sw.js robots.txt _headers icone2-apple.png icone2-192.png icone2-512.png icone2-maskable-512.png; do cp "$f" "$destino/public/"; done
cp -r fig "$destino/public/"
cp functions/api/dados.js "$destino/functions/api/"
cp wrangler.toml "$destino/"
[ "$2" = "--so-montar" ] && exit 0
cd "$destino" && wrangler.cmd pages deploy --branch main --commit-dirty=true
