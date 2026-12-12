# Nossos domingos: resumo para retomar (11/12/2026)

Gerado pela conversa original "APP NOSSOS DOMINGOS" (projeto PESSOAL).

## O app
PWA do Daniel e da Malu. Controla saídas de domingo, com orçamento de R$ 360/mês dividido pelos domingos. Cada domingo recebe um lugar (restaurante e preço médio) ou "em casa". Mostra a sobra do mês e o teto por domingo vazio. Cada lugar tem uma figurinha de cachorro, e a abertura sorteia uma figurinha. A primeira aba é "Saídas" e haverá novas abas no futuro. Dados compartilhados na nuvem, noindex, instalável. A Malu não usa Claude, só o celular (iPhone) ou o PC.

## Repositório e publicação
- GitHub: nossosdomingos/nossos-domingos (antes nossosdomingos.github.io, trocado em 10/12/2026). GitHub Pages desligado, não religar.
- Site: https://nossos-domingos.pages.dev (Cloudflare Pages).
- Banco: D1 "nossos-domingos", via /api/dados (functions/api/dados.js, linha 'casal' em JSON). Firebase e GitHub Pages não são usados.
- **Push NÃO publica.** Publicar só quando o Daniel pedir: `sh publicar.sh <pasta temporária>` (wrangler), no PC do Daniel via Remote Control. A nuvem não tem token do Cloudflare.
- Clone no PC: C:\Users\silva\projetos\nossos-domingos. A pasta temporária deve ficar fora de C:\Users\silva, por causa de um wrangler.jsonc solto que aponta para Downloads.
- Estado: último commit d50c57e publicado e conferido (figurinhas ?v=9, cache domingos-v14, API JSON, versão 74 dos dados).
- Arquivos do app: index.html, sw.js, manifest, fig/*.webp (118 figurinhas). Existe CLAUDE.md.
- Fluxo de branch: sessão Nuvem faz push direto na main (decisão do Daniel).

## Decisões de design e comportamento
- Tocar o número grande da data digita só o dia (mês fixo). Grava em meses.AAAA_MM.nX, valida de 1 ao último dia, sem repetir dia, Esc cancela. O app entende dia da semana (nem sempre é domingo).
- Visual: Fraunces + Nunito, rosa suave e ameixa. A conta do mês virou trilha por domingo, e tocar num pedaço abre a escolha. Ícones SVG, sem emoji. Capa com título e 2 figurinhas flutuantes com balancinho ao toque. Corações quando o mês fecha sem estourar. Animações com mola, e a janela sobe com mola (princípios do reel @ericsampx).
- Rejeitado: versão sem movimento ("sem graça"), figurinhas tortas ou giradas, redonda dentro de quadrado, recortada solta sem quadrado, bordas borradas, sobra branca.
- Restaurado: carrossel da faixa se movendo, abertura com figurinha subindo devagar, corações e nome devagar. A parada era causada por "efeitos de animação" desligados no Windows somados a uma regra que cortava animações. A regra foi removida e agora anima sempre.

## Figurinhas
- Arquivo quadrado, figurinha completa sempre que possível. Se o original tem faixa borrada, sobra branca ou bicho minúsculo, reenquadrar para ocupar o quadrado sem cortar a cabeça e sem mudar muito. O Daniel aceitou expandir com IA, mas só usou recortes.
- Recortada transparente (tipo "r") fica em quadrado branco aproximada. A pomerânia redonda 72acd3cf52 virou normal.
- Cada mudança sobe ?v= em endereco() e domingos-vN no sw.js (hoje v=9 / domingos-v14). Originais no git f746330.
- Ficam como estão de propósito: "Apenas assobios", emoji laranja mordendo a mão, "Help me", "Alerta de resenha", as borradas de propósito (gato bege, emoji chorando), d6844a6369, 10ab0625bd, 3015198033.

## Pendências
- Aguardando o "pode apagar" do Daniel para mandar C:\Users\silva\wrangler.jsonc à Lixeira (risco de o deploy enviar a pasta Downloads).
- Figurinha ruim: o Daniel manda print e a gente ajusta.
- Não conferido no celular dele: abertura, corações e ícone na tela inicial (testes só em Chrome com banco falso).
- Futuro: novas abas e notificações (o sw.js já tem o gancho).

## Preferências do Daniel
- Português simples e informal. Código no GitHub e banco no Cloudflare, sempre.
- "Fez, publicou" direto após testar. O CLAUDE.md diz publicar só quando pedir, e na prática a permissão do PC pede ok.
- Ícone e capa ao salvar na tela inicial. Sem visual com cara de IA: estilo do casal, rosa suave e figurinhas.
