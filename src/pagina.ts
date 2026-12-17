export const PAGE = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>ARA 1161</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,sans-serif;background:radial-gradient(900px 520px at 12% -10%,#22d3ee55,transparent),radial-gradient(820px 520px at 112% 112%,#2dd4bf44,transparent),#04141c;color:#f4f7fb}
.wrap{max-width:1180px;margin:auto;padding:22px}
header{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between}
.pill{display:inline-flex;flex-wrap:wrap;gap:6px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);border-radius:999px;padding:6px;backdrop-filter:blur(12px)}
.pill button{border:0;border-radius:999px;padding:8px 16px;background:transparent;color:#e6edf5;font-weight:700;cursor:pointer}
.pill button.on{background:linear-gradient(90deg,#22d3ee,#2dd4bf);color:#10131c}
h1{font-size:clamp(30px,5vw,54px);margin:20px 0 4px;line-height:1.05}.sub{color:#c3cede;max-width:760px;line-height:1.55}
.grid{display:grid;grid-template-columns:minmax(290px,430px) 1fr;gap:18px;margin-top:22px}
@media(max-width:860px){.grid{grid-template-columns:1fr}}
.card{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);border-radius:28px;padding:22px;backdrop-filter:blur(14px);box-shadow:0 24px 60px rgba(0,0,0,.35);min-width:0}
.big{font-size:clamp(48px,8vw,76px);font-weight:850;line-height:1;color:#22d3ee}
.kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:14px;margin-top:14px}
.kpi{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);border-radius:20px;padding:16px;overflow-wrap:anywhere}
.kpi b{font-size:clamp(22px,3vw,32px);display:block}.kpi span{color:#b9c7d8;font-size:12px;text-transform:uppercase;letter-spacing:.08em}
label{display:block;margin:12px 0;color:#c3cede;font-size:14px}
input,textarea{width:100%;margin-top:6px;border-radius:14px;border:1px solid rgba(255,255,255,.22);background:rgba(0,0,0,.35);color:#fff;padding:12px;font-size:16px}
textarea{min-height:150px;font-family:monospace;font-size:13px}
.btn{border:0;border-radius:999px;padding:13px 24px;font-weight:850;background:linear-gradient(90deg,#22d3ee,#2dd4bf);color:#10131c;cursor:pointer;margin-top:10px}
.row{display:flex;flex-wrap:wrap;gap:8px 14px;justify-content:space-between;padding:11px 15px;border-radius:15px;background:rgba(255,255,255,.06);margin-top:9px;border-left:6px solid #22d3ee;overflow-wrap:anywhere}
.note{color:#aebdd0;font-size:14px;line-height:1.55;margin-top:18px}
.hexes{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;padding:8px 0}.hex{width:104px;height:92px;clip-path:polygon(25% 0,75% 0,100% 50%,75% 100%,25% 100%,0 50%);background:linear-gradient(150deg,#22d3ee,#2dd4bf);color:#04222b;display:flex;align-items:center;justify-content:center;font-weight:850;text-align:center;padding:10px}.hex.alt{background:rgba(255,255,255,.12);color:#c9f4fb}
</style></head><body><div class="wrap">
<header><div class="pill"><strong style="padding:8px 10px">ARA 1161</strong></div>
<nav class="pill" aria-label="Language"><button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button></nav></header>
<h1 data-i18n="title"></h1><p class="sub" data-i18n="subtitle"></p>
<div class="grid">
<section class="card"><h2 data-i18n="hero"></h2><div class="hexes"><div class="hex">EN</div><div class="hex alt">PT</div><div class="hex">ES</div><div class="hex alt">1–42</div><div class="hex" id="bighex">?</div><div class="hex alt">✓</div></div><p class="note" data-i18n="heronote"></p></section>
<section class="card"><h2 data-i18n="results"></h2><div class="kpis" id="kpis"></div><div id="list"></div></section>
</div>
<section class="card" style="margin-top:18px"><h2 data-i18n="form"></h2><p class="note" data-i18n="formhint"></p>
<label><span data-i18n="f_term"></span><input id="f-term" type="text" value="ultrasound"></label>
<button class="btn" id="run" data-i18n="run"></button><p id="msg" class="note"></p></section>
<p class="note" data-i18n="limits"></p><p class="note" data-i18n="privacy"></p>
</div>
<script>
const I18N={"en": {"title": "Pregnancy Guide", "subtitle": "Pregnancy words in plain language — no jargon, on your machine only.", "ok": "Updated locally.", "err": "Check the values and try again.", "limits": "It does not replace an obstetrician or any health professional. It only organizes information you provide; for symptoms, pain, bleeding, reduced fetal movement or any worry, seek professional care promptly.", "privacy": "Local and private: 127.0.0.1 only, no account, no telemetry, nothing leaves this machine.", "hero": "Word hexagons", "heronote": "Each hexagon is a word explained simply. Type a term below in any of the three languages.", "results": "Plain-language explanation", "form": "Explain a term", "formhint": "Try: ultrasound, trimester, placenta, contractions, folic acid, due date, prenatal, cervix. Or a week number 1-42.", "run": "Explain simply", "f_term": "Term or week", "k_term": "Term", "k_week": "Week guide", "example": "Example", "ask": "When to ask", "alsoknown": "Also known as"}, "pt": {"title": "Guia de Gestantes", "subtitle": "Palavras da gestação em linguagem simples — sem jargão, só na sua máquina.", "ok": "Atualizado localmente.", "err": "Confira os valores e tente de novo.", "limits": "Não substitui obstetra nem qualquer profissional de saúde. Apenas organiza as informações que você fornece; diante de sintomas, dor, sangramento, redução dos movimentos do bebê ou qualquer preocupação, procure atendimento profissional sem demora.", "privacy": "Local e privado: só 127.0.0.1, sem conta, sem telemetria, nada sai desta máquina.", "hero": "Hexágonos de palavras", "heronote": "Cada hexágono é uma palavra explicada de forma simples. Digite um termo abaixo em qualquer um dos três idiomas.", "results": "Explicação em linguagem simples", "form": "Explique um termo", "formhint": "Tente: ultrassom, trimestre, placenta, contrações, ácido fólico, data prevista, pré-natal, colo do útero. Ou um número de semana 1-42.", "run": "Explicar simples", "f_term": "Termo ou semana", "k_term": "Termo", "k_week": "Guia da semana", "example": "Exemplo", "ask": "Quando perguntar", "alsoknown": "Também chamado de"}, "es": {"title": "Guía de Embarazo", "subtitle": "Palabras del embarazo en lenguaje sencillo — sin jerga, solo en tu máquina.", "ok": "Actualizado localmente.", "err": "Revisa los valores e inténtalo de nuevo.", "limits": "No sustituye a un obstetra ni a ningún profesional de la salud. Solo organiza la información que aportas; ante síntomas, dolor, sangrado, reducción de los movimientos del bebé o cualquier preocupación, busca atención profesional sin demora.", "privacy": "Local y privado: solo 127.0.0.1, sin cuenta, sin telemetría, nada sale de esta máquina.", "hero": "Hexágonos de palabras", "heronote": "Cada hexágono es una palabra explicada de forma sencilla. Escribe un término abajo en cualquiera de los tres idiomas.", "results": "Explicación en lenguaje sencillo", "form": "Explica un término", "formhint": "Prueba: ecografía, trimestre, placenta, contracciones, ácido fólico, fecha probable, prenatal, cuello uterino. O un número de semana 1-42.", "run": "Explicar sencillo", "f_term": "Término o semana", "k_term": "Término", "k_week": "Guía de la semana", "example": "Ejemplo", "ask": "Cuándo preguntar", "alsoknown": "También llamado"}};
let lang=localStorage.getItem("ara1161-lang")||"en"; if(!I18N[lang])lang="en";
let data=null,custom=false;
function el(id){return document.getElementById(id);}
function kpi(l,v){return '<div class="kpi"><span>'+l+'</span><b>'+v+'</b></div>';}
function row(a,b){return '<div class="row"><strong>'+a+'</strong><span>'+b+'</span></div>';}
function num(id){return parseFloat(el(id).value);}
function apply(){document.documentElement.lang=lang==="pt"?"pt-BR":lang;
 document.querySelectorAll("[data-i18n]").forEach(function(e){e.textContent=I18N[lang][e.dataset.i18n];});
 document.querySelectorAll("[data-lang]").forEach(function(b){b.classList.toggle("on",b.dataset.lang===lang);});
 if(data)render(); if(!custom)loadDemo();}
function loadDemo(){fetch("/api/demo?lang="+lang).then(function(r){return r.json();}).then(function(d){data=d;render();}).catch(function(){});}
function render(){var d=data,t=I18N[lang]; if(!d)return;
el("bighex").textContent=(d.term||"?").slice(0,10);
 el("kpis").innerHTML=kpi(t.k_term,d.term)+kpi(t.alsoknown,d.also_known||"—");
 el("list").innerHTML=row(d.plain,"")+row(t.example,d.example)+row(t.ask,d.when_to_ask);
}
document.querySelectorAll("[data-lang]").forEach(function(b){b.onclick=function(){lang=b.dataset.lang;localStorage.setItem("ara1161-lang",lang);apply();};});
el("run").onclick=function(){var body;
 try{body=payload();}catch(e){el("msg").textContent=I18N[lang].err;return;}
 fetch("/api/explain",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)})
 .then(function(r){if(!r.ok)throw 0;return r.json();})
 .then(function(d){data=d;custom=true;render();el("msg").textContent=I18N[lang].ok;})
 .catch(function(){el("msg").textContent=I18N[lang].err;});};
function payload(){
return {term:el("f-term").value,lang:lang};
}
apply();
</script></body></html>`;
