const NUM="5492926463686";
const wa=(txt)=>`https://wa.me/${NUM}?text=${encodeURIComponent(txt)}`;
const gen="Hola Wagner Store! Me gustaría recibir información sobre sus productos.";
["hdWa","ftWa","fab"].forEach(i=>document.getElementById(i).href=wa(gen));

/* Ilustraciones SVG (sin imágenes externas) */
const phone=(c,x=0,y=0,s=1,tri=true)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect width="100" height="200" rx="18" fill="${c}"/><rect x="3" y="3" width="94" height="194" rx="15" fill="#0b0b0d" opacity=".18"/>${tri?`<rect x="10" y="10" width="42" height="42" rx="11" fill="#0b0b0d" opacity=".55"/><circle cx="23" cy="23" r="7" fill="#1d1d1f" stroke="#777" stroke-width="1.5"/><circle cx="40" cy="23" r="7" fill="#1d1d1f" stroke="#777" stroke-width="1.5"/><circle cx="31.500" cy="40" r="7" fill="#1d1d1f" stroke="#777" stroke-width="1.5"/>`:`<circle cx="22" cy="22" r="8" fill="#1d1d1f" stroke="#777" stroke-width="1.5"/><circle cx="22" cy="42" r="8" fill="#1d1d1f" stroke="#777" stroke-width="1.5"/>`}<path d="M50 105c-3-5-9-3-9 2 0 6 9 11 9 11s9-5 9-11c0-5-6-7-9-2z" fill="#fff" opacity=".35" transform="translate(0 20)"/></g>`;
const art={
 phone:c=>`<svg viewBox="0 0 160 240"><g>${phone(c,30,18,1)}</g></svg>`,
 case:c=>`<svg viewBox="0 0 160 240"><g>${phone(c,30,18,1)}</g><circle cx="80" cy="140" r="26" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="3"/><circle cx="80" cy="140" r="20" fill="none" stroke="#000" stroke-opacity=".12" stroke-width="2"/></svg>`,
 buds:c=>`<svg viewBox="0 0 160 240"><rect x="38" y="120" width="84" height="76" rx="30" fill="${c}" stroke="#d2d2d7"/><line x1="38" y1="150" x2="122" y2="150" stroke="#d2d2d7"/><g fill="${c}" stroke="#d2d2d7"><ellipse cx="62" cy="70" rx="14" ry="16"/><rect x="58" y="72" width="8" height="42" rx="4"/><ellipse cx="98" cy="70" rx="14" ry="16"/><rect x="94" y="72" width="8" height="42" rx="4"/></g></svg>`,
 max:c=>`<svg viewBox="0 0 160 240"><path d="M36 130V100a44 44 0 0188 0v30" fill="none" stroke="#a1a1a6" stroke-width="7" stroke-linecap="round"/><rect x="24" y="116" width="28" height="64" rx="14" fill="${c}"/><rect x="108" y="116" width="28" height="64" rx="14" fill="${c}"/></svg>`,
 glass:c=>`<svg viewBox="0 0 160 240"><g opacity=".9">${phone("#d2d2d7",30,18,1,false)}</g><rect x="26" y="14" width="108" height="208" rx="22" fill="${c}" fill-opacity=".18" stroke="${c}" stroke-width="2.500"/><path d="M40 34l50-14M40 60l78-22" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/></svg>`
};

const P=[
 {n:"iPhone 16 Pro Max 256GB",d:"Titanio Desierto · Chip A18 Pro · Cámara de 48 MP",p:1299,c:"iPhones",a:"phone",k:"#c9b8a3"},
 {n:"iPhone 16 Pro 128GB",d:"Titanio Natural · Pantalla de 6,3\" ProMotion",p:1099,c:"iPhones",a:"phone",k:"#b8b5ae"},
 {n:"iPhone 16 128GB",d:"Ultramarino · Botón de Control de cámara",p:829,c:"iPhones",a:"phone",k:"#7f9cf5",t:0},
 {n:"iPhone 15 128GB",d:"Negro · USB-C · Dynamic Island",p:699,c:"iPhones",a:"phone",k:"#3a3a3c",t:0},
 {n:"iPhone 14 128GB",d:"Azul · Chip A15 Bionic · Cámara dual",p:599,c:"iPhones",a:"phone",k:"#a8c5e0",t:0},
 {n:"iPhone 13 128GB",d:"Medianoche · Excelente relación precio-calidad",p:489,c:"iPhones",a:"phone",k:"#2c2c34",t:0},
 {n:"Funda MagSafe Silicona",d:"Para iPhone 16 Pro Max · Rojo · Imán integrado",p:49,c:"Fundas",a:"case",k:"#d9363e"},
 {n:"Funda MagSafe Transparente",d:"Para iPhone 15 Pro · Compatible con carga MagSafe",p:45,c:"Fundas",a:"case",k:"#e6e6ea"},
 {n:"Funda Antigolpes Reforzada",d:"Para iPhone 14 · Negro · Protección militar",p:29,c:"Fundas",a:"case",k:"#2a2a2d"},
 {n:"AirPods Pro 2da Gen",d:"USB-C · Cancelación activa de ruido",p:249,c:"Auriculares",a:"buds",k:"#ffffff"},
 {n:"AirPods 4",d:"Audio espacial · Estuche de carga USB-C",p:149,c:"Auriculares",a:"buds",k:"#ffffff"},
 {n:"AirPods Max",d:"Medianoche · Over-ear con cancelación de ruido",p:549,c:"Auriculares",a:"max",k:"#2c2c34"}
];
const cats=["Todos","iPhones","Fundas","Auriculares","Vidrios Templados"];
const $=id=>document.getElementById(id);
const tabs=$("tabs"),grid=$("grid");
$("heroArt").innerHTML=`<svg viewBox="0 0 480 250">${phone("#c9b8a3",90,20,1.1)}${phone("#2c2c34",190,10,1.2)}${phone("#7f9cf5",300,20,1.1,false)}</svg>`;

function render(cat){
  tabs.querySelectorAll(".tab").forEach(b=>b.classList.toggle("on",b.dataset.c===cat));
  grid.innerHTML=P.filter(x=>cat==="Todos"||x.c===cat).map(x=>{
    const msg=`Hola Wagner Store! Me interesa comprar el ${x.n} (USD $${x.p}). ¿Tienen stock?`;
    const svg=x.a==="phone"?art.phone(x.k):art[x.a](x.k);
    return `<article class="card"><div class="art">${x.a==="phone"&&x.t===0?`<svg viewBox="0 0 160 240">${phone(x.k,30,18,1,false)}</svg>`:svg}</div>
    <span class="tag">${x.c}</span><h3>${x.n}</h3><p>${x.d}</p>
    <div class="price">USD $${x.p.toLocaleString("en-US")}<small>USD</small></div>
    <a class="btn btn-wa" target="_blank" rel="noopener" href="${wa(msg)}">Comprar por WhatsApp</a></article>`}).join("");
}
cats.forEach(c=>{const b=document.createElement("button");b.className="tab";b.textContent=c;b.dataset.c=c;b.onclick=()=>render(c);tabs.appendChild(b)});
document.querySelectorAll("[data-go]").forEach(a=>a.addEventListener("click",()=>render(a.dataset.go)));
render("Todos");
