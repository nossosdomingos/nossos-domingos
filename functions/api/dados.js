// Dados do casal no Cloudflare D1. Uma unica linha (id 'casal') com um JSON.
// So le e altera: nao cria nem apaga a linha, para um aparelho novo nunca sobrescrever tudo.
const CAMPO = /^(orcamento|restaurantes|meses\.\d{4}_\d{2}|ocultas\.[a-f0-9]{10})$/;
const LIMITE = 200 * 1024;

const resposta = (corpo, status = 200) => new Response(JSON.stringify(corpo), {
  status,
  headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex', 'x-content-type-options': 'nosniff' }
});

const objeto = v => v !== null && typeof v === 'object' && !Array.isArray(v);
function valido(campo, v) {
  if (campo === 'orcamento') return typeof v === 'number' && Number.isFinite(v) && v > 0;
  if (campo === 'restaurantes') return Array.isArray(v) && v.every(r => objeto(r) && typeof r.id === 'string' && typeof r.nome === 'string');
  if (campo.startsWith('ocultas.')) return v === 0 || v === 1;
  return objeto(v) && Object.values(v).every(x => typeof x === 'string');
}

export async function onRequestGet({ request, env }) {
  const linha = await env.DB.prepare("SELECT dados, versao FROM casal WHERE id = 'casal'").first();
  if (!linha) return resposta({ erro: 'sem dados' }, 503);
  const pedida = Number(new URL(request.url).searchParams.get('v'));
  if (pedida === linha.versao) return resposta({ versao: linha.versao });
  return resposta({ versao: linha.versao, dados: JSON.parse(linha.dados) });
}

export async function onRequestPost({ request, env }) {
  // so aceita pedidos vindos do proprio app
  if (request.headers.get('origin') !== new URL(request.url).origin) return resposta({ erro: 'origem' }, 403);
  const texto = await request.text();
  if (texto.length > LIMITE) return resposta({ erro: 'grande demais' }, 413);
  let parcial;
  try { parcial = JSON.parse(texto); } catch (e) { return resposta({ erro: 'formato' }, 400); }
  const campos = objeto(parcial) ? Object.entries(parcial) : [];
  if (!campos.length || campos.length > 24 || !campos.every(([c, v]) => CAMPO.test(c) && valido(c, v))) return resposta({ erro: 'campo' }, 400);
  const comandos = campos.map(([c, v]) => {
    const [grupo, chave] = c.split('.');
    const caminho = chave ? `$.${grupo}."${chave}"` : `$.${grupo}`;
    // json_insert cria a lista de apagadas na primeira vez e nao mexe se ja existir
    return env.DB.prepare("UPDATE casal SET dados = json_set(json_insert(dados, '$.ocultas', json('{}')), ?1, json(?2)), versao = versao + 1, atualizado = datetime('now') WHERE id = 'casal' AND length(dados) + length(?2) < 500000")
      .bind(caminho, JSON.stringify(v));
  });
  const feitos = await env.DB.batch(comandos);
  if (feitos.some(r => !r.meta.changes)) return resposta({ erro: 'nao gravou' }, 503);
  const linha = await env.DB.prepare("SELECT versao FROM casal WHERE id = 'casal'").first();
  return resposta({ versao: linha.versao });
}
