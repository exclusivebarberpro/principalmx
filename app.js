(() => {
const C = window.CONFIG, $ = id => document.getElementById(id);
const meta = new Date(C.lanzamiento).getTime();
const el = (tag, props = {}, ...hijos) => { const e = Object.assign(document.createElement(tag), props); e.append(...hijos); return e; };
const wa = (suc, txt) => `https://wa.me/${C.sucursales[suc].whatsapp}?text=${encodeURIComponent(txt)}`;
const guarda = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
const lee = k => { try { return localStorage.getItem(k); } catch { return null; } };
let previa = false;

/* ---------- vistas ---------- */
function vista() {
  const menu = previa || Date.now() >= meta;
  document.body.dataset.vista = menu ? "menu" : "espera";
  $("menu").hidden = !menu;
  document.querySelector("meta[name=theme-color]").content = menu ? "#fdf8f0" : "#170c06";
  $("aviso-previa").hidden = !previa;
  if (!menu) acomoda();
}
function cambia(v) { previa = v; vista(); scrollTo(0, 0); }

/* ---------- cuenta regresiva ---------- */
const dos = n => String(n).padStart(2, "0");
function tic() {
  const r = Math.ceil((meta - Date.now()) / 1000); // ceil: llega a 0 justo en la fecha
  if (r <= 0) {
    clearInterval(reloj);
    if ($("hoja").open) $("hoja").addEventListener("close", vista, { once: true }); else vista();
    return;
  }
  $("d").textContent = dos(Math.floor(r / 86400));
  $("h").textContent = dos(Math.floor(r / 3600) % 24);
  $("m").textContent = dos(Math.floor(r / 60) % 60);
  $("s").textContent = dos(r % 60);
}
const zona = { timeZone: "America/Mexico_City" };
$("fecha").textContent = "Disponibles desde el " + new Date(meta).toLocaleDateString("es-MX", { weekday: "long", day: "numeric", month: "long", ...zona });

// La rosca ocupa del 53% al 100% de la foto: se alinea con el hueco bajo el reloj.
const fondo = document.querySelector(".fondo"), hueco = document.querySelector(".hueco");
function acomoda() {
  const h = fondo.offsetWidth * 834 / 922;
  hueco.style.height = h * .47 + "px";
  fondo.style.top = hueco.offsetTop + hueco.offsetHeight - h + 4 + "px";
}
new ResizeObserver(acomoda).observe(document.querySelector(".cartel"));

/* ---------- botón oculto: 3 toques en la corona ---------- */
let toques = 0, espera;
$("corona").onclick = () => {
  clearTimeout(espera); espera = setTimeout(() => toques = 0, 900);
  if (++toques === 3) { toques = 0; cambia(true); }
};
$("volver").onclick = () => cambia(false);

/* ---------- diálogos ---------- */
document.querySelectorAll("dialog").forEach(d => {
  d.querySelector(".cerrar").onclick = () => d.close();
  d.addEventListener("click", e => { if (e.target === d) d.close(); });
});

document.querySelectorAll("[data-sucursales]").forEach(c => c.append(...C.sucursales.map((s, i) =>
  el("label", {}, el("input", { type: "radio", name: c.dataset.sucursales, value: i }), el("span", { textContent: s.nombre })))));
const elegida = n => document.querySelector(`input[name="${n}"]:checked`)?.value;

/* ---------- preorden ---------- */
function exito(nombre, suc, demo) {
  $("registro").hidden = true; $("listo").hidden = false;
  $("listo-t").textContent = `Listo, ${nombre}. Ya estás en la lista.`;
  $("listo-p").textContent = "El día del lanzamiento te escribimos por WhatsApp y te mandamos el menú.";
  $("saludo").querySelector("span").textContent = `Escribir a La Principal ${C.sucursales[suc].nombre}`;
  $("saludo").href = wa(suc, `Hola, soy ${nombre}. Ya preordené mi Rosca Gourmet y quiero recibir el menú.`);
  $("demo").hidden = !demo;
}
$("abrir").onclick = () => {
  const previo = C.hoja && lee("rosca-registro");
  if (previo) exito(previo, lee("rosca-sucursal") || 0, false); else { $("registro").hidden = false; $("listo").hidden = true; }
  $("hoja").showModal();
};
$("registro").onsubmit = async e => {
  e.preventDefault();
  const f = e.target, nombre = f.nombre.value.trim();
  let tel = f.tel.value.replace(/\D/g, "");
  if (tel.length > 10) tel = tel.replace(/^521?(?=\d{10}$)/, "");
  const falla = (t, campo) => { $("error").textContent = t; campo?.focus(); };
  if (!nombre) return falla("Escribe tu nombre.", f.nombre);
  if (tel.length !== 10) return falla("Tu WhatsApp debe tener 10 dígitos.", f.tel);
  const suc = elegida("suc");
  if (suc == null) return falla("Elige la sucursal.", document.querySelector("[name=suc]"));
  falla("");
  if (!C.hoja) { exito(nombre, suc, true); $("listo-t").focus(); return; }
  const b = $("enviar"), t = b.firstElementChild;
  b.disabled = true; t.textContent = "Guardando…";
  try {
    const r = await fetch(C.hoja, { method: "POST", body: JSON.stringify({ nombre, tel, cantidad: f.cant.value, sucursal: C.sucursales[suc].nombre, web: f.web.value }) });
    if (!(await r.json()).ok) throw 0;
    guarda("rosca-registro", nombre); guarda("rosca-sucursal", suc);
    exito(nombre, suc, false); $("listo-t").focus();
  } catch { falla("No se pudo guardar. Revisa tu internet e intenta otra vez."); }
  finally { b.disabled = false; t.textContent = "Preordenar"; }
};
$("compartir").onclick = async () => {
  const texto = "Ya vienen las Roscas Gourmet de La Principal. Preordena la tuya:";
  if (navigator.share) { try { await navigator.share({ text: texto, url: location.href }); } catch {} }
  else open("https://wa.me/?text=" + encodeURIComponent(texto + " " + location.href), "_blank", "noopener");
};

/* ---------- menú ---------- */
let sabor = 0, foto = 0, tam = 0;
const pedido = new Map(); // "sabor-tamaño" -> cantidad
const pesos = n => "$" + n.toLocaleString("es-MX");
const marca = (caja, i) => [...caja.children].forEach((b, k) => b.setAttribute("aria-pressed", k === i));
const mini = r => r.fotos[0] ? el("img", { src: r.fotos[0].src, alt: "" }) : el("i", { innerHTML: '<svg class="cor"><use href="#i-corona"/></svg>' });

const calma = matchMedia("(prefers-reduced-motion: reduce)");
const reinicia = (e, clase) => { e.classList.remove(clase); void e.offsetWidth; e.classList.add(clase); };
let abierto = -1;
// Abre la tarjeta desde el círculo y acerca la foto a ese punto; tocar otra vez la cierra.
function punto(i) {
  const p = C.roscas[sabor].fotos[foto]?.puntos[i], g = $("globo"), l = $("lienzo");
  if (!p || i === abierto) i = -1;
  abierto = i;
  [...$("puntos").children].forEach((b, k) => b.setAttribute("aria-expanded", k === i));
  $("puntos").classList.toggle("alguno", i >= 0);
  l.style.transform = i >= 0 ? "scale(1.22)" : "";
  if (i < 0) { g.classList.remove("abierto"); return; }
  $("pista").classList.add("fuera");
  l.style.transformOrigin = `${p.x}% ${p.y}%`;
  g.style.setProperty("--x", p.x + "%"); g.style.setProperty("--y", p.y + "%");
  g.classList.toggle("arriba", p.y >= 55);
  g.querySelector("b").textContent = p.titulo; g.querySelector("p").textContent = p.texto;
  reinicia(g, "abierto");
}
$("escena").addEventListener("click", e => { if (abierto >= 0 && !e.target.closest("button")) punto(-1); });

function ponFoto(i) {
  punto(-1); foto = i;
  const r = C.roscas[sabor], f = r.fotos[i], img = $("foto");
  img.hidden = !f; $("sinfoto").hidden = !!f;
  if (!f) { $("puntos").replaceChildren(); return; }
  if (img.getAttribute("src") && img.getAttribute("src") !== f.src && !calma.matches) {   // funde la foto anterior con la nueva
    const vieja = el("img", { src: img.src, alt: "", className: "vieja" });
    img.after(vieja); setTimeout(() => vieja.remove(), 500);
  }
  img.src = f.src; img.alt = `Rosca ${r.nombre}, ${f.vista.toLowerCase()}`;
  $("puntos").replaceChildren(...f.puntos.map((p, k) => {
    const b = el("button", { className: "punto", type: "button", onclick: () => punto(k) });
    b.style.setProperty("--d", k * .35 + "s"); b.style.left = p.x + "%"; b.style.top = p.y + "%"; b.setAttribute("aria-label", p.titulo); return b;
  }));
  marca($("vistas"), i);
}
function ponTam(i) { tam = i; marca($("tamanos"), i); }
function ponSabor(i) {
  punto(-1); sabor = i; const r = C.roscas[i];
  ["nombre", "texto", "tamanos"].forEach(id => reinicia($(id), "cambia"));
  marca($("sabores"), i);
  $("nombre").textContent = r.nombre; $("texto").textContent = r.texto;
  $("vistas").hidden = r.fotos.length < 2;
  $("vistas").replaceChildren(...r.fotos.map((f, k) => el("button", { type: "button", textContent: f.vista, onclick: () => ponFoto(k) })));
  $("tamanos").replaceChildren(...r.tamanos.map((t, k) => el("button", { type: "button", onclick: () => ponTam(k) }, t.nombre, el("b", { textContent: pesos(t.precio) }))));
  ponFoto(0); ponTam(Math.max(0, r.tamanos.findIndex(t => t.nombre === "Mediana")));
}
function pintaPedido() {
  let n = 0, total = 0;
  $("lista").replaceChildren(...[...pedido].map(([k, c]) => {
    const [s, t] = k.split("-").map(Number), r = C.roscas[s], z = r.tamanos[t];
    n += c; total += z.precio * c;
    const paso = (txt, d, voz) => { const b = el("button", { type: "button", textContent: txt, onclick: () => { suma(k, d); if (!pedido.size) $("pedido").close(); } }); b.setAttribute("aria-label", `${voz} ${r.nombre} ${z.nombre}`); return b; };
    return el("li", {}, mini(r),
      el("div", {}, el("b", { textContent: r.nombre }), el("small", { textContent: `${z.nombre}, ${pesos(z.precio)}` })),
      paso("−", -1, "Quitar"), el("b", { textContent: c }), paso("+", 1, "Agregar"));
  }));
  $("barra").hidden = !n; $("barra-n").textContent = n;
  $("total").textContent = "Total: " + pesos(total);
}
function suma(k, d) { const c = (pedido.get(k) || 0) + d; c > 0 ? pedido.set(k, c) : pedido.delete(k); pintaPedido(); }

$("sabores").append(...C.roscas.map((r, i) => el("button", { type: "button", onclick: () => ponSabor(i) }, mini(r), el("small", { textContent: r.linea }), r.corto)));
for (const linea of new Set(C.roscas.map(r => r.linea))) {
  $("precios").append(el("h3", { textContent: linea === "Gourmet" ? "Gourmet" : "Tradicionales" }), ...C.roscas.map((r, i) => r.linea !== linea ? "" :
    el("button", { type: "button", onclick: () => { ponSabor(i); $("escena").scrollIntoView({ behavior: "smooth" }); $("sabores").children[i].scrollIntoView({ block: "nearest", inline: "center" }); } },
      el("b", { textContent: r.nombre }), el("span", {}, ...r.tamanos.map(t => el("span", {}, t.nombre + " ", el("b", { textContent: pesos(t.precio) })))))));
}
$("contacto").append("Pedidos por WhatsApp", ...C.sucursales.map((s, i) => el("a", { href: wa(i, "Hola, quiero información de las roscas."), target: "_blank", rel: "noopener" },
  `${s.nombre} ${s.whatsapp.slice(2).replace(/(...)(...)(....)/, "$1 $2 $3")}`)));
let aviso;
$("agregar").onclick = () => {
  suma(`${sabor}-${tam}`, 1); reinicia($("agregar"), "hecho"); reinicia($("barra-n"), "salta");
  $("agregar").textContent = "✓ Agregada"; clearTimeout(aviso);
  aviso = setTimeout(() => { $("agregar").textContent = "Agregar a mi pedido"; $("agregar").classList.remove("hecho"); }, 1300);
};
$("barra").onclick = () => $("pedido").showModal();
const dia = ms => new Date(ms).toLocaleDateString("en-CA", zona);
$("ped-dia").min = $("ped-dia").value = dia(Math.max(meta, Date.now()));
$("mandar").onclick = () => {
  const nombre = $("ped-nom").value.trim(), f = $("ped-dia").value;
  if (!nombre || !f) { $("ped-error").textContent = "Escribe tu nombre y el día."; return; }
  const suc = elegida("ped-suc");
  if (suc == null) { $("ped-error").textContent = "Elige la sucursal."; return; }
  $("ped-error").textContent = "";
  const fecha = new Date(f + "T12:00").toLocaleDateString("es-MX", { weekday: "long", day: "numeric", month: "long" });
  const filas = [...pedido].map(([k, c]) => { const [s, t] = k.split("-"), r = C.roscas[s], z = r.tamanos[t]; return `• ${c} × ${r.nombre} (${r.linea.toLowerCase()}), ${z.nombre.toLowerCase()}: ${pesos(z.precio * c)}`; });
  open(wa(suc, `Hola, soy ${nombre}. Quiero pedir para el ${fecha} en ${C.sucursales[suc].nombre}:\n${filas.join("\n")}\n${$("total").textContent}`), "_blank", "noopener");
};

/* ---------- entrada: termina sola o con un toque ---------- */
history.scrollRestoration = "manual"; // al recargar, siempre empieza arriba
const finIntro = () => document.body.classList.remove("intro");
scrollTo(0, 0);
setTimeout(finIntro, 2600);
addEventListener("pointerdown", finIntro, { once: true });

ponSabor(0);
const reloj = setInterval(tic, 1000);
vista(); tic();
document.fonts?.ready.then(acomoda);
})();
