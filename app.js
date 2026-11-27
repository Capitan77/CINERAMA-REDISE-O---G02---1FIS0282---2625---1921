/* CINERAMA — prototipo educativo. Sin backend, cobros reales ni validación interdispositivo. */
'use strict';
const app = document.querySelector('#app');
const DATA = {
 movies: [
  {id:'doomsday',title:'Avengers: Doomsday',genre:'Acción · Ciencia ficción',minutes:150,rating:'+13',poster:'1.jpg',status:'Preventa',tag:'Marvel',synopsis:'Una nueva amenaza pone a prueba a los héroes del universo Marvel. Una historia llena de acción y grandes decisiones.'},
  {id:'supergirl',title:'Supergirl',genre:'Aventura · Ciencia ficción',minutes:125,rating:'+13',poster:'2.jpg',status:'Cartelera',tag:'Estreno',synopsis:'Una aventura intergaláctica de valentía, identidad y nuevas alianzas en el universo DC.'},
  {id:'grogu',title:'The Mandalorian and Grogu',genre:'Aventura · Ciencia ficción',minutes:130,rating:'APT',poster:'3.jpg',status:'Cartelera',tag:'Familiar',synopsis:'Una nueva misión en una galaxia muy, muy lejana pone a prueba al Mandaloriano y a Grogu.'},
  {id:'spiderman',title:'Spider-Man: Brand New Day',genre:'Acción · Aventura',minutes:145,rating:'+13',poster:'4.jpg',status:'Preventa',tag:'Marvel',synopsis:'Una nueva etapa para el héroe arácnido, con nuevos desafíos y encuentros inesperados.'},
  {id:'asterix',title:'Astérix',genre:'Animación · Comedia',minutes:100,rating:'APT',poster:'5.jpg',status:'Cartelera',tag:'Familiar',synopsis:'El universo de Astérix llega con humor, ingenio y una aventura para toda la familia.'},
  {id:'batman',title:'Batman: Knightfall',genre:'Acción · Suspenso',minutes:145,rating:'+13',poster:'6.jpg',status:'Próximamente',tag:'DC',synopsis:'Gotham enfrenta tiempos difíciles en una nueva aventura del Caballero Oscuro.'},
  {id:"hoppers",title:"Hoppers",genre:"Animación · Aventura",minutes:105,rating:'Por confirmar',poster:"new1.jpg",status:"Cartelera",tag:'Demo',synopsis:'Consulta la información y las funciones publicadas para esta película.'},
  {id:"findelmundo",title:"El día del fin del mundo",genre:"Acción · Suspenso",minutes:115,rating:'Por confirmar',poster:"new2.jpg",status:"Cartelera",tag:'Demo',synopsis:'Consulta la información y las funciones publicadas para esta película.'},
  {id:"avatar",title:"Avatar: Fuego y ceniza",genre:"Ciencia ficción · Aventura",minutes:180,rating:'Por confirmar',poster:"new3.jpg",status:"Cartelera",tag:'Demo',synopsis:'Consulta la información y las funciones publicadas para esta película.'},
  {id:"cabra",title:"La cabra",genre:"Animación · Familiar",minutes:100,rating:'Por confirmar',poster:"new4.jpg",status:"Cartelera",tag:'Demo',synopsis:'Consulta la información y las funciones publicadas para esta película.'},
  {id:"alerta",title:"Alerta extinción",genre:"Acción · Ciencia ficción",minutes:112,rating:'Por confirmar',poster:"new5.jpg",status:'Próximamente',tag:'Demo',synopsis:'Consulta la información y las funciones publicadas para esta película.'},
  {id:"zootopia",title:"Zootopia 2",genre:"Animación · Familiar",minutes:112,rating:'Por confirmar',poster:"new6.jpg",status:"Cartelera",tag:'Demo',synopsis:'Consulta la información y las funciones publicadas para esta película.'},
  {id:"scream",title:"Scream 7",genre:"Terror · Suspenso",minutes:110,rating:'Por confirmar',poster:"new7.jpg",status:"Cartelera",tag:'Demo',synopsis:'Consulta la información y las funciones publicadas para esta película.'},
  {id:"ayuda",title:"¡Ayuda!",genre:"Suspenso · Terror",minutes:105,rating:'Por confirmar',poster:"new8.jpg",status:"Cartelera",tag:'Demo',synopsis:'Consulta la información y las funciones publicadas para esta película.'},
  {id:"anaconda",title:"Anaconda",genre:"Aventura · Comedia",minutes:115,rating:'Por confirmar',poster:"new9.jpg",status:'Próximamente',tag:'Demo',synopsis:'Consulta la información y las funciones publicadas para esta película.'},
  {id:"devilprada",title:"El diablo viste a la moda 2",genre:"Comedia · Drama",minutes:110,rating:'Por confirmar',poster:"devilprada.jpg",status:'Próximamente',tag:'Demo',synopsis:'Consulta la información, novedades y funciones de esta película.'},
  {id:"mariogalaxy",title:"Super Mario Galaxy: La película",genre:"Animación · Aventura",minutes:110,rating:'Por confirmar',poster:"mariogalaxy.jpg",status:"Preventa",tag:'Demo',synopsis:'Consulta la información, novedades y funciones de esta película.'},
  {id:"ovejas",title:"Ovejas detectives",genre:"Animación · Comedia",minutes:110,rating:'Por confirmar',poster:"ovejas.jpg",status:"Pr\u00f3ximamente",tag:'Demo',synopsis:'Consulta la información, novedades y funciones de esta película.'},
  {id:"amos",title:"Amos del universo",genre:"Acción · Fantasía",minutes:110,rating:'Por confirmar',poster:"amos.jpg",status:'Próximamente',tag:'Demo',synopsis:'Consulta la información, novedades y funciones de esta película.'},
  {id:"michael",title:"Michael",genre:"Música · Drama",minutes:110,rating:'Por confirmar',poster:"michael.jpg",status:'Próximamente',tag:'Demo',synopsis:'Consulta la información, novedades y funciones de esta película.'},
  {id:"mortalkombat",title:"Mortal Kombat II",genre:"Acción · Fantasía",minutes:110,rating:'Por confirmar',poster:"mortalkombat.jpg",status:"Preventa",tag:'Demo',synopsis:'Consulta la información, novedades y funciones de esta película.'},
  {id:"minions",title:"Minions 3",genre:"Animación · Comedia",minutes:110,rating:'Por confirmar',poster:"minions.jpg",status:"Pr\u00f3ximamente",tag:'Demo',synopsis:'Consulta la información, novedades y funciones de esta película.'},
  {id:"toystory",title:"Toy Story 5",genre:"Animación · Familiar",minutes:110,rating:'Por confirmar',poster:"toystory.jpg",status:"Preventa",tag:'Demo',synopsis:'Consulta la información, novedades y funciones de esta película.'},
  {id:"momia",title:"La posesión de la momia",genre:"Terror · Suspenso",minutes:110,rating:'Por confirmar',poster:"momia.jpg",status:"Pr\u00f3ximamente",tag:'Demo',synopsis:'Consulta la información, novedades y funciones de esta película.'},
  {id:"obsesion",title:"Obsesión",genre:"Suspenso · Drama",minutes:110,rating:'Por confirmar',poster:"obsesion.jpg",status:"Pr\u00f3ximamente",tag:'Demo',synopsis:'Consulta la información, novedades y funciones de esta película.'},
  {id:"scarymovie",title:"Scary Movie",genre:"Comedia · Terror",minutes:110,rating:'Por confirmar',poster:"scarymovie.jpg",status:'Próximamente',tag:'Demo',synopsis:'Consulta la información, novedades y funciones de esta película.'},
  {id:"drama",title:"El drama",genre:"Drama · Romance",minutes:110,rating:'Por confirmar',poster:"drama.jpg",status:"Pr\u00f3ximamente",tag:'Demo',synopsis:'Consulta la información, novedades y funciones de esta película.'}
 ],
 venues:['Cinerama Miraflores','Cinerama Callao','Cinerama Arequipa','Cinerama Trujillo'],
 times:['13:10','15:40','18:20','20:50','22:10'],
 snacks:[
  {id:'pop',name:'Popcorn clásico',desc:'Popcorn recién preparado con sabor a cine.',price:15.9,img:'popcorn-realista.png',tag:'Más pedido'},
  {id:'combo',name:'Combo Cinerama',desc:'Popcorn + gaseosa + hot dog.',price:30.9,img:'combo-realista.png',tag:'Combo'},
  {id:'soda',name:'Gaseosa grande',desc:'Bebida fría para acompañar tu función.',price:9.9,img:'gaseosa-realista.png',tag:'Bebida'},
  {id:'nachos',name:'Nachos con queso',desc:'Crujientes nachos con queso cremoso.',price:16.9,img:'nachos-realista.png',tag:'Snack'},
  {id:'hot',name:'Hot dog especial',desc:'Pan suave, salchicha y salsas.',price:13.9,img:'hotdog-realista.png',tag:'Snack'},
  {id:'caramel',name:'Popcorn caramelo',desc:'Popcorn dulce con cobertura de caramelo.',price:17.9,img:'caramelo-realista.png',tag:'Dulce'}
 ],
 faqs:[
  {q:'¿Cómo compro mis entradas?',a:'Ingresa a Cartelera y selecciona la película que deseas ver. En su ficha podrás consultar la información disponible y elegir la sede, la fecha y el horario de la función.\n\nDespués, pulsa la opción para seleccionar asientos, marca los lugares disponibles y revisa el resumen de tu pedido. Continúa a Pago y confirma los datos para generar tu comprobante. Puedes encontrarlo posteriormente en la sección Mis entradas de tu cuenta.'},
  {q:'¿Cómo selecciono mis asientos?',a:'Después de elegir la película y la función, accederás al plano de la sala. Los asientos disponibles se muestran en un tono neutro, los ocupados no se pueden seleccionar y los que elijas se resaltan en rojo.\n\nToca o haz clic en un asiento para seleccionarlo; vuelve a pulsarlo si deseas quitarlo. Puedes elegir hasta seis asientos por función. Comprueba las filas y los números en el resumen antes de continuar a la compra.'},
  {q:'¿Debo iniciar sesión?',a:'Puedes consultar la cartelera, explorar los próximos estrenos, revisar las películas y conocer los productos de confitería sin haber iniciado sesión.\n\nPara completar el proceso de compra y consultar tus comprobantes en Mis entradas, necesitas acceder a tu cuenta. Si todavía no tienes una, utiliza la opción de registro; si olvidaste tu contraseña, puedes iniciar el proceso de recuperación desde la pantalla de acceso.'},
  {q:'¿Cómo descargo mi entrada?',a:'Cuando finalizas el proceso de compra, la página muestra un comprobante con los datos de la película, la función y los asientos seleccionados. El comprobante reúne los asientos de esa compra bajo un mismo código.\n\nPara volver a consultarlo, inicia sesión y entra en Mi cuenta > Mis entradas. Abre el movimiento correspondiente y utiliza la opción para descargar o imprimir el comprobante en PDF. Los códigos generados por este prototipo no son válidos para ingresar a una función real.'},
  {q:'¿Cómo canjeo mis snacks?',a:'En Confitería puedes explorar los productos, añadirlos al carrito y ajustar sus cantidades antes de continuar. Si tu pedido incluye snacks, el comprobante muestra un código específico para ellos, distinto del código de tus entradas.\n\nConserva ese código junto con el detalle de los productos solicitados. En esta versión de Cinerama el canje se representa como parte del prototipo: el código no permite retirar productos en una confitería real.'},
  {q:'¿Qué pasa si el pago falla?',a:'Si aparece un aviso de error o el proceso se interrumpe antes de confirmar la operación, revisa el mensaje y comprueba que hayas completado los pasos solicitados. Puedes volver al resumen de compra para revisar los asientos y productos antes de intentarlo nuevamente.\n\nEsta página utiliza un proceso de pago representativo: no solicita datos bancarios reales ni realiza cargos. Si no se ha generado un comprobante, no consideres que la operación haya terminado.'},
  {q:'¿Los horarios y precios son oficiales?',a:'No. Las películas, fechas, horarios, disponibilidad de asientos, precios y promociones que aparecen en esta versión sirven para mostrar el funcionamiento de la experiencia de compra. Pueden no coincidir con la programación o las tarifas reales del cine.\n\nPara adquirir entradas válidas, conocer los horarios definitivos o consultar precios vigentes, debes verificar la información en los canales oficiales del establecimiento. Este sitio no emite entradas reales.'}
 ]
};
DATA.movies=DATA.movies.filter(m=>!["devilprada.jpg", "mariogalaxy.jpg", "ovejas.jpg", "amos.jpg", "michael.jpg", "mortalkombat.jpg", "minions.jpg", "toystory.jpg", "momia.jpg", "obsesion.jpg", "scarymovie.jpg", "drama.jpg"].includes(m.poster));

DATA.movies.unshift(
{id:'jumanji',title:'Jumanji: Open World',genre:'Aventura · Fantasía',minutes:110,rating:'Por confirmar',poster:'jumanji.webp',status:'Próximamente',tag:'Demo',synopsis:'Consulta la información y las novedades de esta película.'},
{id:'godzilla',title:'Godzilla Minus Zero',genre:'Acción · Ciencia ficción',minutes:110,rating:'Por confirmar',poster:'godzilla.webp',status:'Próximamente',tag:'Demo',synopsis:'Consulta la información y las novedades de esta película.'},
{id:'streetfighter',title:'Street Fighter',genre:'Acción · Aventura',minutes:110,rating:'Por confirmar',poster:'streetfighter.webp',status:'Cartelera',tag:'Demo',synopsis:'Consulta la información y las novedades de esta película.'},
{id:'johnwick',title:'John Wick',genre:'Acción · Suspenso',minutes:110,rating:'Por confirmar',poster:'johnwick.webp',status:'Cartelera',tag:'Demo',synopsis:'Consulta la información y las novedades de esta película.'},
{id:'f1',title:'F1: La película',genre:'Drama · Acción',minutes:110,rating:'Por confirmar',poster:'f1.webp',status:'Cartelera',tag:'Demo',synopsis:'Consulta la información y las novedades de esta película.'},
{id:'deadpool',title:'Deadpool & Wolverine',genre:'Acción · Comedia',minutes:110,rating:'Por confirmar',poster:'deadpool.webp',status:'Cartelera',tag:'Demo',synopsis:'Consulta la información y las novedades de esta película.'},
{id:'endgame',title:'Avengers: Endgame',genre:'Acción · Ciencia ficción',minutes:110,rating:'Por confirmar',poster:'endgame.webp',status:'Cartelera',tag:'Demo',synopsis:'Consulta la información y las novedades de esta película.'},
{id:'sonic4',title:'Sonic 4',genre:'Animación · Aventura',minutes:110,rating:'Por confirmar',poster:'sonic4.webp',status:'Cartelera',tag:'Demo',synopsis:'Consulta la información y las novedades de esta película.'},
{id:'bumblebee',title:'Bumblebee',genre:'Acción · Ciencia ficción',minutes:110,rating:'Por confirmar',poster:'bumblebee.webp',status:'Cartelera',tag:'Demo',synopsis:'Consulta la información y las novedades de esta película.'},
{id:'bladerunner',title:'Blade Runner 2049',genre:'Ciencia ficción · Drama',minutes:110,rating:'Por confirmar',poster:'bladerunner.webp',status:'Próximamente',tag:'Demo',synopsis:'Consulta la información y las novedades de esta película.'},
{id:'blackadam',title:'Black Adam',genre:'Acción · Fantasía',minutes:110,rating:'Por confirmar',poster:'blackadam.webp',status:'Cartelera',tag:'Demo',synopsis:'Consulta la información y las novedades de esta película.'},
{id:'raya',title:'Raya y el último dragón',genre:'Animación · Fantasía',minutes:110,rating:'Por confirmar',poster:'raya.webp',status:'Cartelera',tag:'Demo',synopsis:'Consulta la información y las novedades de esta película.'},
{id:'alita',title:'Alita: Battle Angel',genre:'Acción · Ciencia ficción',minutes:110,rating:'Por confirmar',poster:'alita.webp',status:'Cartelera',tag:'Demo',synopsis:'Consulta la información y las novedades de esta película.'},
{id:'spiderverse',title:'Spider-Man: Un nuevo universo',genre:'Animación · Acción',minutes:110,rating:'Por confirmar',poster:'spiderverse.webp',status:'Próximamente',tag:'Demo',synopsis:'Consulta la información y las novedades de esta película.'},
{id:'pacificrim',title:'Pacific Rim',genre:'Acción · Ciencia ficción',minutes:110,rating:'Por confirmar',poster:'pacificrim.webp',status:'Cartelera',tag:'Demo',synopsis:'Consulta la información y las novedades de esta película.'},
{id:'rocky',title:'Rocky Balboa',genre:'Drama · Deportes',minutes:110,rating:'Por confirmar',poster:'rocky.webp',status:'Cartelera',tag:'Demo',synopsis:'Consulta la información y las novedades de esta película.'}
);
// Combos e imágenes creados para el catálogo académico de confitería (V35).
// Se agregan sin alterar los seis productos originales ni borrar compras anteriores.
const EXTRA_SNACKS_V35=[
  {id:'cine-total',name:'Combo Cine Total',desc:'Popcorn grande, nachos, 2 hot dogs, 2 gaseosas y golosinas.',price:44.9,img:'combo-cine-total.webp',tag:'Combo'},
  {id:'infantil-dino',name:'Combo Infantil Dinosaurio',desc:'Popcorn, gaseosa, hot dog, gomitas y juguete de dinosaurio.',price:29.9,img:'combo-infantil-dino.webp',tag:'Con juguete'},
  {id:'romantico',name:'Combo para Dos',desc:'Dos popcorn, dos gaseosas, brownies y dulces para compartir.',price:36.9,img:'combo-para-dos.webp',tag:'Promoción'},
  {id:'doble-pop',name:'Dúo de Popcorn',desc:'Dos popcorn con presentación especial para compartir.',price:27.9,img:'duo-popcorn.webp',tag:'Para compartir'},
  {id:'familiar',name:'Combo Familiar',desc:'Popcorn grande, hamburguesa, hot dog, nachos y gaseosas.',price:59.9,img:'combo-familiar.webp',tag:'Familiar'},
  {id:'robot',name:'Combo Coleccionable',desc:'Popcorn, gaseosa, gomitas y figura de robot de colección.',price:39.9,img:'combo-coleccionable.webp',tag:'Con juguete'},
  {id:'dulce',name:'Combo Dulce',desc:'Popcorn, bebida, churros, caramelos y dulces.',price:32.9,img:'combo-dulce.webp',tag:'Dulce'},
  {id:'fiesta',name:'Combo Celebración',desc:'Popcorn, dos gaseosas, cupcakes, dulces y regalo decorativo.',price:49.9,img:'combo-celebracion.webp',tag:'Promoción'}
];
DATA.snacks.push(...EXTRA_SNACKS_V35);
const storeKey='cinerama-demo-v7';
let persisted={};try{persisted=JSON.parse(localStorage.getItem(storeKey)||'{}')}catch{}
const ADMIN_KEY='cinerama-ux-admin-v12';
let adminData={};try{adminData=JSON.parse(localStorage.getItem(ADMIN_KEY)||'{}')}catch{}
if(Array.isArray(adminData.movies)) DATA.movies=adminData.movies;
if(Array.isArray(adminData.snacks)){DATA.snacks=adminData.snacks;for(const s of EXTRA_SNACKS_V35){if(!DATA.snacks.some(x=>x.id===s.id))DATA.snacks.push(s)}}
if(Array.isArray(adminData.venues)) DATA.venues=adminData.venues;
if(Array.isArray(adminData.times)) DATA.times=adminData.times;
// Cuentas ficticias locales: no hay autenticación real ni sincronización entre dispositivos.
const ACCOUNT_KEY='cinerama-demo-accounts-v8';
let accounts=[];
try { const saved=JSON.parse(localStorage.getItem(ACCOUNT_KEY)||'[]');if(Array.isArray(saved))accounts=saved; }catch{}
function saveAccounts(){try{localStorage.setItem(ACCOUNT_KEY,JSON.stringify(accounts));return true}catch{return false}}
function findAccount(email){return accounts.find(a=>a.email===email.toLowerCase())}
// Recuperación ficticia local: sin servicios de correo ni SMS. No usar como autenticación real.
const recoveryAttempts=Object.create(null);
const recoveryDemo={email:'',channel:'',code:'',expires:0,verified:false,tries:0};
function resetRecovery(){Object.assign(recoveryDemo,{email:'',channel:'',code:'',expires:0,verified:false,tries:0})}
function recoveryAllowed(email){return (recoveryAttempts[email]||0)>=3}
function clearRecoveryFor(email){delete recoveryAttempts[email];resetRecovery()}
function demoRecoveryCode(){const n=new Uint32Array(1);if(globalThis.crypto?.getRandomValues)crypto.getRandomValues(n);else n[0]=Math.floor(Math.random()*4294967295);return String(n[0]%1000000).padStart(6,'0')}
function validPhone(v){return /^9\d{8}$/.test(String(v).replace(/\s/g,''))}
function recoveryError(msg){const el=document.querySelector('#recovery-error');if(el)el.textContent=msg}

function demoSalt(){const nums=new Uint32Array(4);if(globalThis.crypto&&crypto.getRandomValues)crypto.getRandomValues(nums);else for(let i=0;i<nums.length;i++)nums[i]=Math.floor(Math.random()*4294967295);return Array.from(nums,n=>n.toString(16)).join('')}
async function demoPasswordHash(password,salt){
 const data=new TextEncoder().encode(`cinerama-educativo:${salt}:${password}`);
 if(globalThis.crypto?.subtle){const buf=await crypto.subtle.digest('SHA-256',data);return 'sha256:'+Array.from(new Uint8Array(buf),b=>b.toString(16).padStart(2,'0')).join('')}
 // Solo compatibilidad sin conexión con navegadores locales; NO es seguro para cuentas reales.
 let h=2166136261;for(const n of data){h^=n;h=Math.imul(h,16777619)}return 'demo:'+String(h>>>0);
}
// Imágenes administrables: IndexedDB guarda archivos grandes; localStorage solo guarda referencias.
const MEDIA_CACHE=Object.create(null);
let mediaDatabasePromise;
function mediaDatabase(){
 if(mediaDatabasePromise)return mediaDatabasePromise;
 mediaDatabasePromise=new Promise((resolve,reject)=>{
  if(!('indexedDB' in window)){reject(Error('Este navegador no permite guardar imágenes locales.'));return}
  const req=indexedDB.open('cinerama-media-v15',1);
  req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains('pictures'))req.result.createObjectStore('pictures')};
  req.onsuccess=()=>resolve(req.result);
  req.onerror=()=>reject(Error('No se pudo abrir el almacenamiento de imágenes del navegador.'));
 });return mediaDatabasePromise;
}
async function storeMedia(data){
 if(!data)return null;
 const db=await mediaDatabase(),key='idb:'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
 await new Promise((resolve,reject)=>{const t=db.transaction('pictures','readwrite');t.objectStore('pictures').put(data,key);t.oncomplete=resolve;t.onerror=()=>reject(Error('No se pudo guardar la imagen; revisa el espacio disponible.'));t.onabort=()=>reject(Error('El navegador canceló el guardado de la imagen.'))});
 MEDIA_CACHE[key]=data;return key;
}
const mediaResolved=v=>typeof v==='string'&&v.startsWith('idb:')?(MEDIA_CACHE[v]||''):v;
const adminHeroImages=adminData.banners||{};
const adminSnackBanners=adminData.snackBanners||{};
const adminPromoItems=adminData.promos||null;
function saveAdmin(){try{localStorage.setItem(ADMIN_KEY,JSON.stringify({movies:DATA.movies,snacks:DATA.snacks,venues:DATA.venues,times:DATA.times,banners:adminHeroImages,snackBanners:adminSnackBanners,promos:PROMOS}));return true}catch(e){toast('No hay espacio para guardar más imágenes. Utiliza archivos más ligeros.');return false}}
const demoAdminUnlocked=()=>sessionStorage.getItem('cinerama-demo-admin')==='1';
const mediaPath=v=>!v?'':v.startsWith('idb:')?mediaResolved(v):/^(data:image\/|assets\/)/.test(v)?v:'assets/posters/'+v;
const state={
 theme:persisted.theme||'dark',user:persisted.user||null,bookings:persisted.bookings||[],cart:persisted.cart||{},
 movieId:null,venue:DATA.venues[0],date:nextDates()[0],time:DATA.times[2],seats:[],search:'',genre:'Todas',helpIndex:0,helpMobileOpen:null,heroIndex:0,promoIndex:0,upcomingFilter:'Todas',snackFilter:'todos',authReturn:'cartelera',notice:'',checkoutError:'',mobileMenuOpen:false,
};
// Una sesión anterior de la V7 no demuestra que la persona se haya registrado.
if(state.user){const registered=findAccount(state.user.email||'');if(!registered){state.user=null;save()}else{state.user={name:registered.name,email:registered.email};save()}}
state.justRegisteredEmail='';
const money=n=>new Intl.NumberFormat('es-PE',{style:'currency',currency:'PEN'}).format(n);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const route=()=>decodeURIComponent(location.hash.replace(/^#\/?/,'')||'inicio');
const byId=id=>DATA.movies.find(m=>m.id===id);
const pathImg=m=>mediaPath(m.poster);
const snackImg=m=>m.img.startsWith('idb:')?mediaResolved(m.img):m.img.startsWith('data:image/')?m.img:m.img.startsWith('assets/')?m.img:'assets/snacks/'+m.img;
const dateLabel=s=>new Intl.DateTimeFormat('es-PE',{weekday:'short',day:'numeric',month:'short',timeZone:'UTC'}).format(new Date(s+'T12:00:00Z'));
function nextDates(){const a=[];const d=new Date();for(let i=0;i<6;i++){const t=new Date(d);t.setDate(d.getDate()+i);a.push(`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,'0')}-${String(t.getDate()).padStart(2,'0')}`)}return a}
function save(){localStorage.setItem(storeKey,JSON.stringify({theme:state.theme,user:state.user,bookings:state.bookings,cart:state.cart}))}
function go(id){state.mobileMenuOpen=false;location.hash='#/'+id;if(route()===id)render();window.scrollTo({top:0,behavior:'smooth'})}
// Notificaciones visuales accesibles y compatibles con los dos temas.
function toast(message,variant){
 const box=document.querySelector('#toast');if(!box)return;
 const msg=String(message??'');
 const type=variant||(/guardad|agregado|completad|finalizad|descargad|bienvenido|sesión cerrada|publicado/i.test(msg)?'success':/agotad|ocupad|límite|máximo|no disponible|ya no|sin |vacío|incomplet|incorrect|necesitas|inicia sesión|primero inicia|selecciona|no hay|no permite|error|añade|sube|no se|falta|algunos productos/i.test(msg)?'warning':'info');
 const config={success:{title:'¡Listo!',icon:'check'},warning:{title:'Atención',icon:'alert'},error:{title:'Ocurrió un problema',icon:'alert'},info:{title:'Información',icon:'info'}}[type]||{title:'Información',icon:'info'};
 const icons={check:'<path d="m5 12 4 4L19 6"/>',alert:'<path d="M12 9v4m0 4h.01"/><path d="M10.3 3.85 2.4 17.6A2 2 0 0 0 4.13 20.6h15.74a2 2 0 0 0 1.73-3L13.7 3.85a2 2 0 0 0-3.4 0Z"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10h.01"/>',close:'<path d="M18 6 6 18M6 6l12 12"/>'};
 const svg=(name)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
 box.className='cin-toast cin-toast--'+type;
 box.replaceChildren();
 const icon=document.createElement('span');icon.className='cin-toast__icon';icon.innerHTML=svg(config.icon);
 const content=document.createElement('span');content.className='cin-toast__content';
 const title=document.createElement('strong');title.className='cin-toast__title';title.textContent=config.title;
 const text=document.createElement('span');text.className='cin-toast__message';text.textContent=msg;
 content.append(title,text);
 const close=document.createElement('button');close.type='button';close.className='cin-toast__close';close.setAttribute('aria-label','Cerrar notificación');close.innerHTML=svg('close');
 const bar=document.createElement('span');bar.className='cin-toast__timer';
 box.append(icon,content,close,bar);
 box.setAttribute('role',type==='error'?'alert':'status');
 clearTimeout(toast.timer);
 // Reiniciar la transición y el progreso para mensajes sucesivos.
 box.classList.remove('show');void box.offsetWidth;box.classList.add('show');
 const hide=()=>{box.classList.remove('show');clearTimeout(toast.timer)};
 close.addEventListener('click',hide,{once:true});
 toast.timer=setTimeout(hide,4800);
}
function cartCount(){return Object.values(state.cart).reduce((a,b)=>a+b,0)}
function cartSum(){return DATA.snacks.reduce((a,s)=>a+(state.cart[s.id]||0)*s.price,0)}
function chosenMovie(){return byId(state.movieId)||DATA.movies[1]}
function ticketAmount(){return state.seats.length*19.9}
function occupied(movieId,venue,date,time){ // Stable sample seats for each function. Booked seats are also occupied locally.
 const seed=(`${movieId}${venue}${date}${time}`).split('').reduce((a,c)=>a+c.charCodeAt(0),0);
 const set=new Set();for(let i=0;i<12;i++){const idx=(seed*3+i*37+i*i*7)%108;set.add(idx)}
 for(const b of state.bookings){if(b.movieId===movieId&&b.venue===venue&&b.date===date&&b.time===time){for(const x of b.seats)set.add((x.charCodeAt(0)-65)*12+(Number(x.slice(1))-1))}}return set;
}
const TOTAL_SEATS=108;
function freeSeatCount(movieId,venue,date,time){return Math.max(0,TOTAL_SEATS-occupied(movieId,venue,date,time).size)}
function isSoldOut(movieId,venue,date,time){return freeSeatCount(movieId,venue,date,time)===0}
function invalidSelectedSeats(){if(!state.seats.length||!state.movieId)return [];
 const busy=occupied(state.movieId,state.venue,state.date,state.time);
 return state.seats.filter(seat=>busy.has((seat.charCodeAt(0)-65)*12+Number(seat.slice(1))-1));}
function validateFunction(){const m=byId(state.movieId);if(!m||!['Cartelera','Preventa'].includes(m.status))return 'Esta película ya no tiene venta de entradas habilitada.';
 if(!DATA.venues.includes(state.venue)||!DATA.times.includes(state.time)||!nextDates().includes(state.date))return 'Esta función ya no está disponible. Selecciona una fecha y horario válidos.';
 if(isSoldOut(m.id,state.venue,state.date,state.time))return 'FUNCIÓN AGOTADA: no quedan asientos. Elige otro horario o fecha.';
 const bad=invalidSelectedSeats();if(bad.length)return `Los asientos ${bad.join(', ')} ya no están disponibles. Selecciona otros.`;
 return '';}
function soldOutMessage(){return `<div class="availability-warning" role="status"><strong>FUNCIÓN AGOTADA</strong><span>Esta función ya no tiene asientos libres. Elige otra fecha u horario para continuar.</span></div>`}
function navButton(id,label){return `<button class="navlink ${route()===id?'active':''}" data-go="${id}">${label}</button>`}
function header(){const links=[['cartelera','Cartelera'],['estrenos','Próximos estrenos'],['confiteria','Confitería'],['ayuda','Centro de ayuda']];return `<header class="topbar"><div class="shell nav"><a class="logo" href="#/cartelera" aria-label="Cinerama, inicio">CINE<span>RAMA</span></a><nav class="navlinks" aria-label="Navegación principal">${links.map(([id,label])=>navButton(id,label)).join('')}</nav><div class="navtools"><button class="theme-switch" data-action="toggle-theme" type="button" role="switch" aria-checked="${state.theme==='dark'}" aria-label="Activar modo oscuro" title="Cambiar entre modo claro y oscuro"><span class="theme-switch-track"><span class="theme-switch-thumb"></span></span></button><button class="iconbtn" data-go="carrito" aria-label="Carrito de snacks" title="Carrito"><svg class="cart-svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.5a2 2 0 0 0 2 1.6h9.6a2 2 0 0 0 2-1.6L23 6H6"/></svg>${cartCount()?`<sup class="cart-indicator">${cartCount()}</sup>`:''}</button><button class="btn small accountbtn" data-go="${state.user?'cuenta':'login'}">${state.user?`Hola, ${esc(state.user.name.split(' ')[0])}`:'Iniciar sesión'}</button><button class="iconbtn hamburger ${state.mobileMenuOpen?'open':''}" data-action="toggle-menu" aria-label="${state.mobileMenuOpen?'Cerrar':'Abrir'} menú" aria-expanded="${state.mobileMenuOpen}" aria-controls="mobile-menu"><span class="hamburger-lines"><i></i><i></i><i></i></span></button></div></div><nav id="mobile-menu" class="mobile-drawer ${state.mobileMenuOpen?'visible':''}" aria-label="Menú de navegación móvil">${[...links,['carrito','Mi carrito'],[state.user?'cuenta':'login',state.user?'Mi cuenta':'Iniciar sesión']].map(([id,label])=>`<button class="${route()===id?'active':''}" data-go="${id}">${label}</button>`).join('')}</nav></header>`}
function footer(){return `<footer class="footer"><div class="shell"><div class="footer-top"><div class="footer-brand"><a class="logo" href="#/cartelera">CINE<span>RAMA</span></a><p>Historias que merecen pantalla grande. Explora películas, reserva tus asientos y disfruta cada función.</p></div><div class="footer-col"><h3>EXPLORAR</h3><button data-go="cartelera">Cartelera</button><button data-go="estrenos">Próximos estrenos y preventas</button><button data-go="confiteria">Confitería</button></div><div class="footer-col"><h3>MI EXPERIENCIA</h3><button data-go="mis-entradas">Mis entradas</button><button data-go="carrito">Carrito</button><button data-go="${state.user?'cuenta':'login'}">${state.user?'Mi cuenta':'Iniciar sesión'}</button></div><div class="footer-col"><h3>TE AYUDAMOS</h3><button data-go="ayuda">Centro de ayuda</button><button data-go="ayuda">Compra de entradas</button><button data-go="ayuda">Canje de snacks</button><button data-go="administracion">Administración</button></div></div><div class="footer-bottom"><span>© ${new Date().getFullYear()} Cinerama · Diseño de experiencia digital</span><button data-action="scroll-top">Volver arriba</button></div></div></footer>`}
function movieCard(m){const sale=m.status==='Preventa';return `<article class="moviecard fade"><div class="poster-wrap"><img src="${pathImg(m)}" alt="Póster de ${esc(m.title)}" loading="lazy"><span class="poster-tag ${sale?'presale-tag':''}">${esc(m.status)}</span></div><div class="movie-content"><h3>${esc(m.title)}</h3><div class="movie-meta">${esc(m.genre)} · ${m.minutes} min</div><button class="btn small ${m.status==='Próximamente'?'ghost':''}" data-open-movie="${m.id}">${sale?'Comprar preventa':m.status==='Próximamente'?'Ver detalles':'Ver funciones'} </button></div></article>`}
function movieGrid(movies){return movies.length?`<div class="posters">${movies.map(movieCard).join('')}</div>`:`<div class="empty">No encontramos películas con esos filtros. Prueba otra búsqueda.</div>`}
// La preventa es una selección ficticia y explícita; el resto solo muestra información.
const PREVENTA_PUBLICIDAD=['doomsday','spiderman'];
let PROMOS=adminPromoItems||[
 {title:'Combo de película',subtitle:'Popcorn clásico + bebida grande',badge:'PROMOCIÓN DE COMBO',image:'combo.svg',snack:'combo'},
 {title:'Momento popcorn',subtitle:'El clásico que acompaña cada función',badge:'DESTACADO EN CONFITERÍA',image:'popcorn.svg',snack:'pop'},
 {title:'Plan para compartir',subtitle:'Agrega tu snack favorito a la compra',badge:'SABOR CINERAMA',image:'nachos.svg',snack:'nachos'},
];
function moviePromo(){const m=byId(PREVENTA_PUBLICIDAD[state.heroIndex%PREVENTA_PUBLICIDAD.length]);return `<section class="sale-ad" aria-label="Publicidad de preventa de películas"><img src="${pathImg(m)}" alt="" class="sale-ad-art"><div class="sale-ad-info"><span class="sale-ad-tag">PUBLICIDAD · PREVENTA</span><h2>La próxima gran historia se vive en Cinerama</h2><p><strong>${esc(m.title)}</strong> tiene preventa en el catálogo. Consulta las funciones y elige tus asientos.</p><div class="btnrow"><button class="btn" data-open-movie="${m.id}">Comprar preventa </button><button class="btn ghost" data-go="estrenos">Ver próximos estrenos</button></div></div><div class="sale-ad-controls"><button aria-label="Publicidad anterior" data-action="prev-sale">Anterior</button><span>${(state.heroIndex%PREVENTA_PUBLICIDAD.length)+1} / ${PREVENTA_PUBLICIDAD.length}</span><button aria-label="Publicidad siguiente" data-action="next-sale">Siguiente</button></div></section>`}
function snackPromo(){const promo=PROMOS[state.promoIndex%PROMOS.length];return `<section class="snack-promo snack-banner full-snack-banner" aria-label="Carrusel de promociones de confitería" aria-roledescription="carrusel">
 <img class="snack-banner-wallpaper" src="${mediaResolved(adminSnackBanners[promo.title])||promo.banner||'assets/promos/'+promo.snack+'.jpg'}" alt="" /><div class="snack-banner-shade"></div>
 <div class="snack-promo-copy shell"><span class="eyebrow">CONFITERÍA CINERAMA</span><h2>${esc(promo.title)}</h2><p>${esc(promo.subtitle)}</p></div>
 <div class="snack-promo-controls"><button type="button" class="carousel-arrow carousel-arrow--prev" data-action="prev-promo" aria-label="Promoción anterior"><svg class="carousel-chevron" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5 L8 12 L15 19"/></svg><span class="sr-only">Anterior</span></button><div class="banner-dots">${PROMOS.map((p,i)=>`<button type="button" class="banner-dot ${i===state.promoIndex%PROMOS.length?'active':''}" data-promo="${i}" aria-label="Ver promoción: ${esc(p.title)}"></button>`).join('')}</div><button type="button" class="carousel-arrow carousel-arrow--next" data-action="next-promo" aria-label="Promoción siguiente"><svg class="carousel-chevron" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5 L16 12 L9 19"/></svg><span class="sr-only">Siguiente</span></button></div></section>`}
function hero(){const m=DATA.movies[[1,2,0][state.heroIndex]];return `<div class="hero"><img class="heroart" src="${pathImg(m)}" alt=""/><div class="hero-content"><span class="eyebrow">Cine para sentirlo todo</span><h1>Tu próxima <em>historia</em> comienza aquí.</h1><p>Descubre películas, elige tu función y vive una nueva experiencia. Sin filas, sin complicaciones.</p><div class="hero-actions"><button class="btn" data-go="cartelera">Explorar cartelera </button><button class="btn ghost" data-go="estrenos">Próximos estrenos</button></div><div class="hero-indicators">${[0,1,2].map(i=>`<button class="hero-dot ${i===state.heroIndex?'active':''}" data-hero="${i}" aria-label="Destacado ${i+1}"></button>`).join('')}</div></div></div>`}
function home(){return `<div class="shell">${hero()}${moviePromo()}<section class="section"><div class="section-heading"><div><span class="eyebrow">Descubre el cine</span><h2>En cartelera</h2><p>Elige tu película favorita y comienza tu experiencia.</p></div><button class="btn ghost small" data-go="cartelera">Ver todas </button></div>${movieGrid(DATA.movies.filter(m=>m.status==='Cartelera'))}</section><section class="section"><div class="section-heading"><div><span class="eyebrow">Reserva anticipada</span><h2>Preventa de entradas</h2><p>Consulta las películas disponibles en preventa.</p></div><button class="btn ghost small" data-go="estrenos">Ver preventas </button></div>${movieGrid(DATA.movies.filter(m=>m.status==='Preventa'))}</section><section class="section"><div class="section-heading"><div><span class="eyebrow">Muy pronto</span><h2>Próximos estrenos</h2></div><button class="btn ghost small" data-go="estrenos">Explorar </button></div>${movieGrid(DATA.movies.filter(m=>m.status==='Próximamente'))}</section><section class="section">${snackPromo()}<div class="page-panel snack-highlight"><div><span class="eyebrow">Sabor que acompaña</span><h2 class="page-title">Tu función sabe mejor con snacks </h2><p class="muted">Combos, popcorn y bebidas Cinerama para acompañar tu película.</p></div><button class="btn" data-go="confiteria">Explorar confitería </button></div></section></div>`}
const HERO_BANNER_WEBP_IDS=new Set(['jumanji','godzilla','streetfighter','johnwick','f1','deadpool','endgame','sonic4','bumblebee','bladerunner','blackadam','raya','alita','spiderverse','pacificrim','rocky']);
const bannerSrc=m=>adminHeroImages[m.id]||`assets/banners/${m.id}.${HERO_BANNER_WEBP_IDS.has(m.id)?'webp':'jpg'}`;
// Selección editorial: solo películas con banners horizontales originales proporcionados.
const CINERAMA_WIDE_HERO={pacificrim:'assets/banners/pacificrim-original.webp',endgame:'assets/banners/endgame-original.webp',rocky:'assets/banners/rocky-original.webp',streetfighter:'assets/banners/streetfighter-original.webp',godzilla:'assets/banners/godzilla-original.webp',batman:'assets/banners/batman-original.webp',spiderverse:'assets/banners/spiderverse-original.webp'};
const CINERAMA_CARTELERA_SLIDES=['endgame','pacificrim','godzilla'];
const CINERAMA_ESTRENOS_SLIDES=['batman','spiderverse'];
function bannerMovies(upcoming){
 const curated=upcoming?CINERAMA_ESTRENOS_SLIDES:CINERAMA_CARTELERA_SLIDES;
 const eligible=m=>upcoming?['Próximamente','Preventa'].includes(m.status):m.status==='Cartelera';
 const ids=[...DATA.movies.filter(m=>m.showBanner===true&&Boolean(adminHeroImages[m.id])).map(m=>m.id),...curated,...DATA.movies.filter(m=>Boolean(adminHeroImages[m.id])&&m.showBanner!==false).map(m=>m.id)];
 return [...new Set(ids)].map(byId).filter(m=>m&&eligible(m)&&(Boolean(adminHeroImages[m.id])||Boolean(CINERAMA_WIDE_HERO[m.id]))&&m.showBanner!==false);
}
function cinematicBannerSrc(m){return mediaResolved(adminHeroImages[m.id])||CINERAMA_WIDE_HERO[m.id]||''}
function cinemaBanner(upcoming=false){
 const movies=bannerMovies(upcoming);if(!movies.length)return '';const i=((state.heroIndex%movies.length)+movies.length)%movies.length,m=movies[i];
 const action= m.status==='Preventa'?'Comprar preventa':m.status==='Próximamente'?'Ver detalles':'Ver funciones';
 return `<section class="cinema-banner immersive-banner" aria-label="Carrusel de ${upcoming?'preventas':'películas en cartelera'}" aria-roledescription="carrusel">
 <img class="banner-wallpaper" src="${cinematicBannerSrc(m)}" alt="Banner panorámico de ${esc(m.title)}" fetchpriority="high" decoding="async"/><div class="banner-vignette"></div>
 <div class="banner-layout shell"><div class="banner-copy"><span class="banner-eyebrow">${upcoming?'PRÓXIMOS ESTRENOS · CINERAMA':'EN CARTELERA · CINERAMA'}</span>
 <h2>${esc(m.title)}</h2><p>${esc(m.genre)} <span class="banner-separator">·</span> ${m.minutes} min</p>
 <span class="banner-description">${upcoming?'Descubre los próximos estrenos y consulta las preventas disponibles.':'Grandes historias, una pantalla para vivirlas. Explora las funciones de esta película.'}</span>
 <div class="banner-actions"><button class="btn" data-open-movie="${m.id}">${action} </button><button class="btn banner-secondary" data-go="${upcoming?'cartelera':'estrenos'}">${upcoming?'Ver preventas':'Explorar estrenos'}</button></div>
 </div></div>
 <div class="banner-controls"><button type="button" class="carousel-arrow carousel-arrow--prev" data-action="banner-prev" aria-label="Anterior anuncio"><svg class="carousel-chevron" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5 L8 12 L15 19"/></svg><span class="sr-only">Anterior</span></button><div class="banner-dots">${movies.map((item,j)=>`<button type="button" class="banner-dot ${i===j?'active':''}" data-banner="${j}" aria-label="Ver anuncio ${j+1}: ${esc(item.title)}" aria-current="${i===j}"></button>`).join('')}</div><button type="button" class="carousel-arrow carousel-arrow--next" data-action="banner-next" aria-label="Siguiente anuncio"><svg class="carousel-chevron" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5 L16 12 L9 19"/></svg><span class="sr-only">Siguiente</span></button></div>
 <div class="banner-rail"><span>ESTRENOS PARA SENTIR</span><span>${String(i+1).padStart(2,'0')} / ${String(movies.length).padStart(2,'0')}</span></div>
 </section>`;
}
function catalog(status){const upcoming=status!=='Cartelera';const all=filteredMovies(upcoming);
return `<div class="catalog-page fade">${cinemaBanner(upcoming)}<div class="shell catalog-body"><div class="page-head"><span class="eyebrow">${upcoming?'Próximas películas y preventas':'Ahora en cines'}</span><h1 class="page-title">${upcoming?'Próximos estrenos':'Cartelera'}</h1><p>${upcoming?'No todos los estrenos están en preventa. Filtra las funciones anticipadas de las películas solamente anunciadas.':'Encuentra una película para tu próxima visita. La cartelera se muestra una sola vez.'}</p></div><div class="filters"><input class="field" data-input="search" placeholder="Buscar película..." value="${esc(state.search)}" aria-label="Buscar película"/><select class="select" data-select="genre" aria-label="Filtrar por género">${['Todas','Acción','Aventura','Animación','Terror','Comedia','Suspenso','Ciencia ficción','Drama'].map(g=>`<option ${state.genre===g?'selected':''}>${g}</option>`).join('')}</select>${upcoming?`<div class="upcoming-filters" role="group" aria-label="Filtrar próximos estrenos">${['Todas','Preventa','Próximamente'].map(f=>`<button class="chip ${state.upcomingFilter===f?'active':''}" data-upcoming-filter="${f}" aria-pressed="${state.upcomingFilter===f}">${f==='Todas'?'Todos los estrenos':f==='Preventa'?'En preventa':'Solo próximos'}</button>`).join('')}</div>`:''}</div><div id="filtered-movies">${movieGrid(all)}</div></div></div>`}

function movieDetail(id){const m=byId(id);if(!m)return notFound();const buy=m.status==='Cartelera'||m.status==='Preventa';return `<div class="shell fade"><div class="page-head"><button class="btn ghost small" data-go="${buy?'cartelera':'estrenos'}">Volver</button></div><div class="detail-layout"><img class="detail-poster" src="${pathImg(m)}" alt="Póster de ${esc(m.title)}"><div class="detail-info"><span class="pill">${esc(m.status)}</span><h1>${esc(m.title)}</h1><p>${esc(m.synopsis)}</p><div class="facts"><span class="fact"><strong>GÉNERO</strong>${esc(m.genre)}</span><span class="fact"><strong>DURACIÓN</strong>${m.minutes} min</span><span class="fact"><strong>CLASIFICACIÓN</strong>${esc(m.rating)}</span></div>${buy?`<h2 class="subheading">${m.status==='Preventa'?'Compra en preventa':'Compra tu entrada'}</h2><div class="form-row"><label for="venue">Selecciona tu cine</label><select id="venue" class="select" data-select="venue">${DATA.venues.map(v=>`<option ${state.venue===v?'selected':''}>${esc(v)}</option>`).join('')}</select></div><label style="font-size:13px;font-weight:750">Selecciona la fecha</label><div class="chiprow" style="margin-top:10px">${nextDates().map(d=>`<button class="chip ${state.date===d?'active':''}" data-date="${d}">${dateLabel(d)}</button>`).join('')}</div><h3 class="subheading">Funciones disponibles</h3><div class="times">${DATA.times.map(t=>{const free=freeSeatCount(m.id,state.venue,state.date,t);return `<button class="time ${state.time===t?'active':''} ${free===0?'sold-out':''}" data-time="${t}" ${free===0?'disabled aria-disabled="true"':''} title="${free===0?'Función agotada':`${free} asientos libres`}">${t}${free===0?' · AGOTADA':''}</button>`}).join('')}</div>${isSoldOut(m.id,state.venue,state.date,state.time)?soldOutMessage():`<p class="availability-count" role="status">${freeSeatCount(m.id,state.venue,state.date,state.time)} de ${TOTAL_SEATS} asientos disponibles en esta función.</p>`}<button class="btn" data-begin="${m.id}" style="margin-top:20px" ${isSoldOut(m.id,state.venue,state.date,state.time)?'disabled':''}>${isSoldOut(m.id,state.venue,state.date,state.time)?'Función agotada':'Elegir mis asientos '}</button>`:`<div class="info-banner">Esta película todavía no tiene preventa habilitada.</div><button class="btn ghost" data-go="estrenos" style="margin-top:20px">Ver próximos estrenos</button>`}</div></div></div>`}
function seatPage(){const m=chosenMovie();const used=occupied(m.id,state.venue,state.date,state.time);const soldOut=used.size>=TOTAL_SEATS;let cells='';for(let row=0;row<9;row++){cells+=`<span class="seat-spacer">${String.fromCharCode(65+row)}</span>`;for(let n=1;n<=12;n++){const id=`${String.fromCharCode(65+row)}${n}`;const blocked=used.has(row*12+n-1);const selected=state.seats.includes(id);cells+=`<button type="button" class="seat ${blocked?'occupied':selected?'selected':'available'}" ${blocked?'disabled':''} data-seat="${id}" aria-label="Fila ${String.fromCharCode(65+row)} asiento ${n}, ${blocked?'ocupado':selected?'seleccionado':'disponible'}" aria-pressed="${selected}">${n}</button>`}}return `<div class="shell fade"><div class="page-head"><button class="btn ghost small" data-open-movie="${m.id}">Volver a funciones</button><h1 class="page-title">Selecciona tus asientos</h1><p>Escoge hasta seis asientos disponibles para tu función.</p>${soldOut?soldOutMessage():`<p class="availability-count" role="status">Quedan ${TOTAL_SEATS-used.size} asientos libres.</p>`}</div><div class="checkout-layout"><div class="page-panel"><div class="seat-stage">PANTALLA</div><div class="seat-area"><div class="seat-grid">${cells}</div></div><div class="legend"><span><i class="seatkey"></i> Disponible</span><span><i class="seatkey occ"></i> Ocupado</span><span><i class="seatkey sel"></i> Seleccionado</span></div></div><aside class="page-panel summary"><h3>Resumen de tu función</h3><div class="sum-row"><span>Película</span><strong>${esc(m.title)}</strong></div><div class="sum-row"><span>Cine</span><strong>${esc(state.venue)}</strong></div><div class="sum-row"><span>Fecha</span><strong>${dateLabel(state.date)}</strong></div><div class="sum-row"><span>Hora</span><strong>${state.time}</strong></div><div class="sum-row"><span>Asientos</span><strong>${state.seats.length?state.seats.join(', '):'Sin seleccionar'}</strong></div><div class="total"><span>Entradas</span><span>${money(ticketAmount())}</span></div><button class="btn" data-action="continue-seats" ${state.seats.length&&!soldOut?'':'disabled'}>Continuar compra</button>${soldOut?`<button class="btn ghost" data-open-movie="${m.id}">Elegir otra función</button>`:''}</aside></div></div>`}
function snackCategory(s){
 const name=String(s.name||'').toLocaleLowerCase('es');
 const tag=String(s.tag||'').toLocaleLowerCase('es');
 if(/promoci[oó]n|oferta/.test(tag)||['romantico','fiesta'].includes(s.id))return 'promociones';
 if(/combo|d[uú]o|familiar|para compartir|con juguete/.test(name+' '+tag))return 'combos';
 return 'productos';
}
function snackCard(s){const category=snackCategory(s);
 return `<article class="snackcard fade" data-snack-category="${category}"><div class="snackart"><img src="${snackImg(s)}" loading="lazy" alt="Ilustración de ${esc(s.name)} con diseño Cinerama" /></div><div class="snackbody"><span class="snack-category">${category==='combos'?'Combo':category==='promociones'?'Promoción':'Producto'}</span><h3>${esc(s.name)}</h3><p>${esc(s.desc)}</p><div class="snackbottom"><span class="price">${money(s.price)}</span><button class="btn small" data-add-snack="${s.id}">+ Agregar</button></div></div></article>`}
function filterSnackCards(){
 const list=document.querySelectorAll('#snack-products .snackcard');
 let visible=0;
 list.forEach(card=>{const show=state.snackFilter==='todos'||card.dataset.snackCategory===state.snackFilter;card.hidden=!show;if(show)visible++});
 const noResults=document.querySelector('#snack-empty');if(noResults)noResults.hidden=visible>0;
 const count=document.querySelector('#snack-results-count');if(count)count.textContent=`${visible} producto${visible===1?'':'s'}`;
}
function snacksPage(){
 const cards=DATA.snacks.filter(s=>state.snackFilter==='todos'||snackCategory(s)===state.snackFilter);
 return `<div class="snacks-page fade">${snackPromo()}<div class="shell"><div class="page-head"><span class="eyebrow">Confitería Cinerama</span><h1 class="page-title">El sabor también es parte de la función</h1><p>Descubre productos, combos y promociones. Agrega tus favoritos y canjéalos con un código independiente.</p></div><div class="snack-filter-row"><label for="snack-filter">Filtrar confitería</label><select id="snack-filter" class="select" data-select="snack-category" aria-label="Filtrar productos de confitería"><option value="todos" ${state.snackFilter==='todos'?'selected':''}>Todos los productos</option><option value="combos" ${state.snackFilter==='combos'?'selected':''}>Combos</option><option value="promociones" ${state.snackFilter==='promociones'?'selected':''}>Promociones</option><option value="productos" ${state.snackFilter==='productos'?'selected':''}>Productos individuales</option></select><span id="snack-results-count" class="snack-results-count" aria-live="polite">${cards.length} productos</span></div><div id="snack-products" class="snackgrid">${cards.map(snackCard).join('')}</div>${cards.length?'':`<div class="empty">No hay productos en esta categoría.</div>`}</div></div>`
}

function cartLines(){return DATA.snacks.filter(s=>state.cart[s.id]>0).map(s=>`<div class="cartitem"><img class="miniart" src="${snackImg(s)}" alt=""><div class="cartitem-info"><b>${esc(s.name)}</b><small>${money(s.price)} cada uno</small></div><div class="cartitem-controls"><div class="qty" role="group" aria-label="Cantidad de ${esc(s.name)}"><button type="button" data-qty="${s.id}" data-change="-1" aria-label="Reducir cantidad de ${esc(s.name)}" ${state.cart[s.id]<=1?'disabled title="Mínimo una unidad"':''}>−</button><strong aria-label="${state.cart[s.id]} unidades">${state.cart[s.id]}</strong><button type="button" data-qty="${s.id}" data-change="1" aria-label="Aumentar cantidad de ${esc(s.name)}" ${state.cart[s.id]>=20?'disabled title="Máximo 20 unidades"':''}>+</button></div><button type="button" class="cart-remove-item" data-remove-snack="${s.id}" aria-label="Eliminar ${esc(s.name)} del carrito" title="Eliminar ${esc(s.name)}"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div></div>`).join('')}
function cartPage(){return `<div class="shell fade"><div class="page-head"><span class="eyebrow">Tu selección</span><h1 class="page-title">Carrito de confitería</h1><p>Revisa tus snacks antes de finalizar la compra.</p></div><div class="checkout-layout"><div class="page-panel">${cartCount()?`<div class="cart-items-toolbar"><span class="cart-items-label">Productos seleccionados (${cartCount()})</span><button class="cart-clear-control" type="button" data-action="request-clear-cart" title="Vaciar todos los snacks" aria-label="Vaciar carrito de confitería"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m5 4v7m4-7v7"/></svg><span>Vaciar carrito</span></button></div>`:''}${cartCount()?cartLines():`<div class="empty">Tu carrito está vacío.<div class="gap"></div><button class="btn" data-go="confiteria">Explorar snacks</button></div>`}</div><div class="page-panel summary"><h3>Resumen</h3><div class="sum-row"><span>Snacks (${cartCount()})</span><strong>${money(cartSum())}</strong></div><div class="sum-row"><span>Entradas (${state.seats.length})</span><strong>${money(ticketAmount())}</strong></div><div class="total"><span>Total</span><span>${money(cartSum()+ticketAmount())}</span></div><button class="btn" data-action="go-checkout" ${(cartCount()||state.seats.length)?'':'disabled'}>Continuar a pago</button><button class="btn ghost" data-go="confiteria">Seguir comprando</button></div></div></div>`}
function checkout(){if(!cartCount()&&!state.seats.length)return cartPage();const m=chosenMovie();return `<div class="shell fade"><div class="page-head"><span class="eyebrow">Último paso</span><h1 class="page-title">Finalizar compra</h1><p>Revisa los detalles de tu compra antes de continuar.</p></div><div class="checkout-layout"><div class="page-panel"><h3>Método de pago</h3><p class="payment-safety-note">Esta pantalla no procesa pagos reales ni solicita datos bancarios.</p><div class="form-row"><label for="paymethod">Forma de pago</label><select id="paymethod" class="select"><option>Tarjeta de ejemplo (sin cobro)</option></select></div><div class="form-row"><label>Tarjeta de ejemplo</label><input class="field" value="•••• •••• •••• 4242" readonly aria-label="Tarjeta de ejemplo" /></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><div class="form-row"><label>Vencimiento</label><input class="field" value="12/29" readonly /></div><div class="form-row"><label>CVV</label><input class="field" value="•••" readonly /></div></div><label class="flex" style="margin:12px 0 22px;font-size:13px"><input type="checkbox" id="demoagree"/> Entiendo que no se realizará ningún cargo ni se emitirá una entrada válida.</label><div id="checkoutError" class="error" role="alert">${esc(state.checkoutError)}</div>${state.seats.length?`<p class="availability-count">Disponibilidad pendiente de validación final: ${freeSeatCount(chosenMovie().id,state.venue,state.date,state.time)} asientos libres.</p>`:''}<div class="btnrow"><button class="btn ghost" data-go="confiteria">Añadir snacks</button>${state.seats.length?`<button class="btn ghost" type="button" data-go="asientos">Modificar asientos</button>`:''}<button class="btn" data-action="finish-checkout">Finalizar pedido</button></div><div class="checkout-exit"><button class="checkout-cancel-link" type="button" data-action="request-cancel-purchase"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8.5 8.5l7 7m0-7l-7 7"/></svg><span>Cancelar compra</span></button><p class="checkout-exit-note">Descarta los asientos y snacks de esta compra pendiente.</p></div></div><div class="page-panel summary"><h3>Tu compra</h3>${state.seats.length?`<div class="sum-row"><span>Película</span><strong>${esc(m.title)}</strong></div><div class="sum-row"><span>Cine</span><strong>${esc(state.venue)}</strong></div><div class="sum-row"><span>Fecha</span><strong>${dateLabel(state.date)}</strong></div><div class="sum-row"><span>Hora</span><strong>${state.time}</strong></div><div class="sum-row"><span>Asientos</span><strong>${state.seats.join(', ')}</strong></div>`:''}${DATA.snacks.filter(s=>state.cart[s.id]>0).map(s=>`<div class="sum-row"><span>${state.cart[s.id]} × ${esc(s.name)}</span><strong>${money(s.price*state.cart[s.id])}</strong></div>`).join('')}<div class="purchase-subtotals"><div class="sum-row"><span>Subtotal entradas (${state.seats.length})</span><strong>${money(ticketAmount())}</strong></div><div class="sum-row"><span>Subtotal confitería (${cartCount()})</span><strong>${money(cartSum())}</strong></div></div><div class="total"><span>Total</span><span>${money(cartSum()+ticketAmount())}</span></div></div></div></div>`}
function helpParagraphs(item){return item.a.split('\n\n').map(part=>`<p class="help-text">${esc(part)}</p>`).join('')}
function helpAnswerMarkup(){const item=DATA.faqs[state.helpIndex]||DATA.faqs[0];return `<h2 class="subheading help-desktop-title">${esc(item.q)}</h2>${helpParagraphs(item)}`}
function helpPage(){return `<div class="shell fade"><div class="page-head"><span class="eyebrow">Estamos para ayudarte</span><h1 class="page-title">Centro de ayuda</h1><p>Encuentra respuestas sobre funciones, compra, selección de asientos y descarga de tickets.</p></div><div class="help-layout"><div class="help-nav">${DATA.faqs.map((a,i)=>`<div class="help-entry"><button class="${state.helpIndex===i?'active':''}" data-help="${i}" aria-pressed="${state.helpIndex===i}" aria-expanded="${state.helpMobileOpen===i}" aria-controls="help-mobile-${i}" id="help-question-${i}">${esc(a.q)}</button><div class="help-mobile-answer" id="help-mobile-${i}" role="region" aria-labelledby="help-question-${i}" ${state.helpMobileOpen===i?'':'hidden'}>${helpParagraphs(a)}</div></div>`).join('')}</div><article class="page-panel"><div id="help-answer" class="help-answer">${helpAnswerMarkup()}</div></article></div></div>`}
function loginPage(register=false){const preEmail=register?'':esc(state.justRegisteredEmail||'');return `<div class="shell auth-wrap fade"><form class="auth-card" id="authform" data-register="${register}"><span class="eyebrow">Tu cuenta Cinerama</span><h1>${register?'Crear cuenta':'Iniciar sesión'}</h1><p>Introduce tus datos para continuar. No utilices contraseñas personales.</p>${register?`<div class="form-row"><label for="authname">Nombre para mostrar</label><input class="field" id="authname" name="name" required maxlength="60" autocomplete="name" placeholder="Cómo quieres que te llamemos" /></div><div class="form-row"><label for="authphone">Número de celular</label><input class="field" id="authphone" name="phone" type="tel" inputmode="numeric" pattern="9[0-9]{8}" minlength="9" maxlength="9" required autocomplete="tel" placeholder="9XXXXXXXX" /><small>Número de 9 dígitos que comienza con 9.</small></div><div class="form-row"><label for="authvenue">Cine preferido</label><select class="select" id="authvenue" name="venue">${DATA.venues.map(v=>`<option>${esc(v)}</option>`).join('')}</select></div>`:''}<div class="form-row"><label for="authemail">Correo electrónico</label><input class="field" id="authemail" name="email" type="email" required value="${preEmail}" placeholder="tucorreo@ejemplo.com" autocomplete="email" /></div><div class="form-row"><label for="authpass">Contraseña</label><input class="field" id="authpass" name="pass" type="password" required minlength="${register?6:1}" placeholder="${register?'Mínimo 6 caracteres':'Ingresa tu contraseña'}" autocomplete="${register?'new-password':'current-password'}"/><small>No utilices una contraseña que uses en otros servicios.</small></div>${!register&&state.justRegisteredEmail?'<div class="info-banner" role="status">Cuenta creada. Ahora inicia sesión con el correo y la contraseña que registraste.</div>':''}<div id="auth-error" class="error" role="alert" aria-live="polite"></div><button class="btn" type="submit" style="width:100%;margin-top:19px">${register?'Registrarme':'Iniciar sesión'} </button>${!register?`<div id="recover-entry" class="recovery-entry" hidden><p>¿No recuerdas tu contraseña?</p><button type="button" class="link recovery-link" data-action="recover-open">Recuperar contraseña </button><small>Esta opción se habilita después de 3 intentos fallidos.</small></div>`:''}<p style="text-align:center">${register?'¿Ya tienes una cuenta?':'¿Aún no tienes cuenta?'} <button type="button" class="link" data-go="${register?'login':'registro'}">${register?'Iniciar sesión':'Crear una cuenta'}</button></p></form></div>`}
function recoveryPage(){const account=recoveryDemo.email?findAccount(recoveryDemo.email):null;let step='choice';if(recoveryDemo.verified)step='new';else if(recoveryDemo.code)step='code';const allowed=recoveryDemo.email&&recoveryAllowed(recoveryDemo.email);return `<div class="shell auth-wrap fade"><div class="auth-card recovery-card"><span class="eyebrow">Seguridad de tu cuenta</span><div class="recovery-step-icons"><span class="${step==='choice'?'current':'done'}">1 · Método</span><span class="${step==='code'?'current':step==='new'?'done':''}">2 · Código</span><span class="${step==='new'?'current':''}">3 · Contraseña</span></div><h1>${step==='choice'?'Recupera tu contraseña':step==='code'?'Verifica tu identidad':'Cambiar contraseña'}</h1><p>${step==='choice'?'Elige cómo recibir tu código de autenticación.':step==='code'?'Ingresa el código de 6 dígitos para continuar.':'Establece una nueva contraseña y confírmala.'}</p>${step==='choice'?`<form id="recover-method" class="recovery-form"><div class="form-row"><label for="recovery-email">Correo registrado</label><input class="field" id="recovery-email" name="email" type="email" required autocomplete="email" value="${esc(recoveryDemo.email||state.justRegisteredEmail||'')}" placeholder="tucorreo@ejemplo.com"/></div><span class="recovery-label">Elige el método de recuperación</span><div class="recovery-methods"><label class="recovery-method"><input type="radio" name="channel" value="email" checked/><span><strong>Correo electrónico</strong><small>Recuperación por correo</small></span></label><label class="recovery-method"><input type="radio" name="channel" value="phone"/><span><strong>Número de celular</strong><small>Recuperación por celular</small></span></label></div><div id="recovery-error" class="error" role="alert"></div><button class="btn recovery-primary" type="submit">Enviar código de autenticación </button></form>`:step==='code'?`<form id="recover-code" class="recovery-form"><div class="recovery-target">Código generado para: <strong>${recoveryDemo.channel==='phone'?'celular terminado en '+esc(account?.phone?.slice(-3)||'***'):'correo '+esc(recoveryDemo.email)}</strong></div><div class="recovery-demo-code" role="status"><span>Código de verificación</span><strong>${esc(recoveryDemo.code)}</strong><small>Válido durante 5 minutos · un solo uso</small></div><div class="form-row"><label for="verification-code">Código de autenticación</label><input id="verification-code" class="field code-input" name="code" inputmode="numeric" pattern="[0-9]{6}" maxlength="6" placeholder="000000" required autocomplete="one-time-code"/></div><div id="recovery-error" class="error" role="alert"></div><button class="btn recovery-primary" type="submit">Verificar código </button><button type="button" class="btn ghost recovery-secondary" data-action="recover-resend">Generar otro código</button></form>`:`<form id="recover-new" class="recovery-form"><div class="form-row"><label for="new-password">Nueva contraseña</label><input class="field" id="new-password" name="password" type="password" required minlength="6" autocomplete="new-password" placeholder="Mínimo 6 caracteres"/></div><div class="form-row"><label for="confirm-password">Confirmar nueva contraseña</label><input class="field" id="confirm-password" name="confirm" type="password" required minlength="6" autocomplete="new-password" placeholder="Repite la nueva contraseña"/></div><div id="recovery-error" class="error" role="alert"></div><button class="btn recovery-primary" type="submit">Confirmar cambio </button></form>`}<button type="button" class="link recovery-back" data-go="login">Volver a iniciar sesión</button></div></div>`}

function account(){if(!state.user)return loginPage();return `<div class="shell fade"><div class="page-head"><span class="eyebrow">Área personal</span><h1 class="page-title">Hola, ${esc(state.user.name)}</h1><p>Consulta tus compras y el estado de tus códigos.</p></div><div class="btnrow"><button class="btn" data-go="mis-entradas">Mis entradas (${state.bookings.length})</button><button class="btn ghost" data-go="administracion">Administración</button><button class="btn ghost" data-action="logout">Cerrar sesión</button></div><div style="height:40px"></div></div>`}
// Un código por compra y función; compatible con pedidos de versiones anteriores.
function entranceCode(b){return b.entryCode || (b.tickets && b.tickets[0] && b.tickets[0].code) || ''}
function entranceState(b){const t=b.tickets||[];return t.length&&t.every(x=>x.used)?'Utilizada':t.some(x=>x.used)?'Parcialmente utilizada':'Pendiente'}
function seatLabels(b){return (b.tickets||[]).map(t=>t.seat).join(', ')}
function bookingsPage(){if(!state.user)return loginPage();const orders=state.bookings.filter(b=>b.userEmail===state.user.email);return `<div class="shell fade"><div class="page-head"><span class="eyebrow">Tu actividad</span><h1 class="page-title">Mis entradas y pedidos</h1><p>Consulta tus entradas y los comprobantes de tus pedidos.</p></div>${orders.length?orders.map(b=>`<div class="page-panel" style="margin:16px 0"><div class="between flex" style="flex-wrap:wrap"><div><b>Pedido ${esc(b.id)}</b><p class="muted" style="margin:5px 0">${esc(b.movieTitle||'Solo confitería')} · ${new Date(b.issued).toLocaleString('es-PE')}</p></div><button class="btn small" data-receipt="${esc(b.id)}">Ver comprobante </button></div><div class="chiprow" style="margin-top:12px">${b.tickets.length?`<span class="chip">Entrada ${esc(entranceCode(b))} · ${b.tickets.length} asiento(s): ${esc(seatLabels(b))} · ${esc(entranceState(b))}</span>`:''}${b.snackCode?`<span class="chip">Snacks · ${b.snacksUsed?'Entregados':'Pendientes'}</span>`:''}</div></div>`).join(''):`<div class="empty">Todavía no tienes pedidos.<div class="gap"></div><button class="btn" data-go="cartelera">Explorar cartelera</button></div>`}</div>`}
function receipt(b){
 if(!b)return notFound();
 const codeRow=(name,value)=>`<div>${name}</div><div><b>${esc(value)}</b></div>`;
 const hasTickets=b.tickets&&b.tickets.length>0;
 return `<div class="shell fade print-area"><div class="page-head hide-print"><span class="eyebrow">Compra completada</span><h1 class="page-title">Tu comprobante Cinerama</h1><p>Consulta y descarga el comprobante de tu pedido.</p></div><div class="receipt"><div class="receipt-logo">CINERAMA</div><small>ENTRADA DIGITAL · CINERAMA</small><div class="receipt-rule"></div>${hasTickets?`<div class="receipt-code"><span>Código único de entrada</span><strong>${esc(entranceCode(b))}</strong></div><div class="receipt-grid" style="margin-top:18px">${codeRow('Película',b.movieTitle)}${codeRow('Cine',b.venue)}${codeRow('Fecha',dateLabel(b.date))}${codeRow('Hora',b.time)}${codeRow('Sala','Sala 2')}${codeRow('Asientos',seatLabels(b))}${codeRow('Entradas',String(b.tickets.length))}${codeRow('Estado',entranceState(b))}</div>`:`<p>Compra de productos de confitería.</p>`}${b.snackCode?`<div class="receipt-rule"></div><div class="receipt-snacks"><div class="receipt-code"><span>Código de canje de snacks</span><strong>${esc(b.snackCode)}</strong></div><table><thead><tr><th>Producto</th><th>Cantidad</th></tr></thead><tbody>${b.snacks.map(s=>`<tr><td>${esc(s.name)}</td><td>${s.qty}</td></tr>`).join('')}</tbody></table><p style="font-size:12px;color:#555">Estado: ${b.snacksUsed?'Entregado':'Pendiente de canje'}</p></div>`:''}<div class="receipt-rule"></div><div style="display:flex;justify-content:space-between;font-weight:800"><span>Importe total</span><span>${money(b.total)}</span></div><p style="margin:20px 0 0;font-size:11px;color:#777">Los códigos no permiten el ingreso a salas reales. No es un comprobante tributario.</p></div><div class="receipt-actions hide-print"><button class="btn" data-download="${esc(b.id)}">Descargar PDF</button><button class="btn ghost" data-action="print">Imprimir / guardar como PDF</button><button class="btn ghost" data-go="mis-entradas">Mis pedidos</button></div></div>`;
}

/* Panel de administración local: demostración sin seguridad de servidor. */
function adminPanel(){
 if(!demoAdminUnlocked())return `<div class="shell admin-shell fade"><div class="page-head"><span class="eyebrow">PANEL DE ADMINISTRACIÓN</span><h1 class="page-title">Administración de Cinerama</h1><p>Los cambios en este panel se guardan únicamente en este navegador.</p></div><section class="page-panel admin-access"><h2>Entrar al panel</h2><p>Introduce <strong>DEMO2026</strong> para abrir el panel local.</p><form id="adminunlock" class="admin-row"><input class="field" name="demo" aria-label="Código de verificación" placeholder="Código de verificación" required/><button class="btn">Entrar</button></form><p id="adminerror" role="alert"></p></section></div>`;
 const tabs=[['peliculas','Películas'],['snacks','Confitería'],['funciones','Funciones'],['pedidos','Pedidos']];const tab=state.adminTab==='banners'?'peliculas':state.adminTab||'peliculas';
 let inside='';
 if(tab==='peliculas')inside=`<div class="admin-two"><form class="page-panel admin-form" id="adminmovie"><h2>${state.editMovie?'Editar película':'Agregar película'}</h2><input name="id" type="hidden" value="${esc(state.editMovie||'')}"/><label>Título<input name="title" class="field" required value="${esc(byId(state.editMovie)?.title||'')}" /></label><label>Género<input name="genre" class="field" required value="${esc(byId(state.editMovie)?.genre||'Animación · Aventura')}" /></label><div class="admin-row"><label>Duración (min)<input name="minutes" type="number" min="1" max="360" class="field" value="${byId(state.editMovie)?.minutes||110}" /></label><label>Estado<select name="status" class="select">${['Cartelera','Preventa','Próximamente'].map(x=>`<option ${byId(state.editMovie)?.status===x?'selected':''}>${x}</option>`).join('')}</select></label></div><label>Sinopsis<textarea name="synopsis" class="field" rows="3">${esc(byId(state.editMovie)?.synopsis||'')}</textarea></label><label>Imagen del póster (JPG/PNG/WebP)<input type="file" name="poster" class="field" accept="image/jpeg,image/png,image/webp" /></label><label class="admin-banner-option"><input type="checkbox" name="showBanner" value="yes" ${byId(state.editMovie)&& (adminHeroImages[state.editMovie]||CINERAMA_WIDE_HERO[state.editMovie])&&byId(state.editMovie).showBanner!==false?'checked':''}/><span>Mostrar esta película en el carrusel publicitario</span></label><label>Imagen horizontal del banner (JPG/PNG/WebP)<input type="file" name="banner" class="field" accept="image/jpeg,image/png,image/webp" /></label><div id="admin-banner-preview" class="admin-banner-preview" ${state.editMovie&&(adminHeroImages[state.editMovie]||CINERAMA_WIDE_HERO[state.editMovie])?'':'hidden'}>${state.editMovie&&(adminHeroImages[state.editMovie]||CINERAMA_WIDE_HERO[state.editMovie])?`<img src="${cinematicBannerSrc(byId(state.editMovie))}" alt="Vista previa del banner"/>`:''}<small>Vista previa del banner horizontal</small></div><p class="muted">Activa la casilla y adjunta un banner horizontal. El título, género y duración se completan automáticamente con los datos de la película. Si no activas la casilla, la película seguirá en el catálogo pero no en el carrusel.</p><p class="muted">Para películas nuevas es obligatorio cargar un póster real. Usa imágenes optimizadas para no llenar el almacenamiento.</p><div class="btnrow"><button class="btn" type="submit">Guardar película</button><button class="btn ghost" type="button" data-action="admin-clear">Limpiar</button></div></form><div class="page-panel"><h2>Películas editables (${DATA.movies.length})</h2><div class="admin-movie-controls"><input class="field" id="admin-movie-search" type="search" placeholder="Buscar película por título…" aria-label="Buscar película por título"/><select class="select" id="admin-movie-status" aria-label="Filtrar películas por estado"><option value="Todas">Todos los estados</option><option value="Cartelera">Cartelera</option><option value="Preventa">Preventa</option><option value="Próximamente">Próximamente</option></select><select class="select" id="admin-movie-sort" aria-label="Ordenar películas"><option value="az">Título A–Z</option><option value="za">Título Z–A</option><option value="status">Por estado</option></select></div><p class="muted admin-movie-count" id="admin-movie-count"></p><div class="admin-list" id="admin-movie-list">${[...DATA.movies].sort((a,b)=>a.title.localeCompare(b.title,'es')).map(m=>`<div class="admin-item" data-movie-title="${esc(m.title.toLocaleLowerCase())}" data-movie-status="${esc(m.status)}"><img src="${pathImg(m)}" alt=""><div><strong>${esc(m.title)}</strong><small>${esc(m.status)} · ${m.showBanner&&(adminHeroImages[m.id]||CINERAMA_WIDE_HERO[m.id])?"Banner publicado":"Sin banner publicado"}</small></div><div class="admin-buttons"><button class="btn ghost small" data-admin-edit="${esc(m.id)}">Editar</button><button class="btn ghost small" data-admin-remove="${esc(m.id)}">Eliminar</button></div></div>`).join('')}</div></div></div>`;
 if(tab==='snacks')inside=`<div class="admin-two"><form class="page-panel admin-form" id="adminsnack"><h2>${state.editSnack?'Editar producto':'Agregar producto'}</h2><input type="hidden" name="id" value="${esc(state.editSnack||'')}"/><label>Nombre<input name="name" class="field" required value="${esc(DATA.snacks.find(x=>x.id===state.editSnack)?.name||'')}" /></label><label>Descripción<input name="desc" class="field" value="${esc(DATA.snacks.find(x=>x.id===state.editSnack)?.desc||'')}" /></label><label>Precio (S/)<input name="price" type="number" min="0" step="0.10" class="field" required value="${DATA.snacks.find(x=>x.id===state.editSnack)?.price||15}" /></label><label>Fotografía de producto<input type="file" name="img" accept="image/jpeg,image/png,image/webp" class="field" /></label><button class="btn" type="submit">Guardar producto</button></form><div class="page-panel"><h2>Menú de confitería</h2>${DATA.snacks.map(x=>`<div class="admin-item"><img src="${snackImg(x)}" alt=""><div><b>${esc(x.name)}</b><small>${money(x.price)}</small></div><div class="admin-buttons"><button class="btn ghost small" data-admin-snack-edit="${esc(x.id)}">Editar</button><button class="btn ghost small" data-admin-snack-remove="${esc(x.id)}">Eliminar</button></div></div>`).join('')}</div><section class="page-panel admin-snack-banners"><h2>Banners de confitería</h2><p class="muted">Actualiza las imágenes horizontales del carrusel de promociones de confitería. Los banners de películas se administran desde Películas.</p><div class="admin-banner-list">${PROMOS.map((promo,i)=>`<label class="admin-upload"><div><strong>${esc(promo.title)}</strong><small>Promoción ${i+1} · Banner horizontal</small></div><input data-promo-upload="${i}" type="file" accept="image/jpeg,image/png,image/webp"/></label>`).join('')}</div></section></div>`;
 
 if(tab==='funciones')inside=`<div class="admin-two"><form id="adminfunctions" class="page-panel admin-form"><h2>Sedes y funciones</h2><label>Sedes (una por línea)<textarea class="field" name="venues" rows="7">${esc(DATA.venues.join('\n'))}</textarea></label><label>Horarios (uno por línea)<textarea class="field" name="times" rows="7">${esc(DATA.times.join('\n'))}</textarea></label><button class="btn">Guardar configuración</button></form><div class="page-panel"><h2>Disponibilidad de asientos</h2><p>Los cambios de disponibilidad se guardan únicamente en este navegador.</p><p>Para funciones por película utiliza su estado <b>Cartelera, Preventa o Próximamente</b> en la pestaña Películas.</p></div></div>`;
 if(tab==='pedidos')inside=`<div class="page-panel"><div class="admin-orders-head"><div><h2>Pedidos registrados</h2><p class="muted">${state.bookings.length} movimiento(s) guardado(s) en este navegador.</p></div>${state.bookings.length?`<button type="button" class="btn ghost small admin-danger" data-admin-clear-orders>Eliminar todos los movimientos</button>`:''}</div>${state.bookings.length?state.bookings.map(b=>`<div class="admin-order"><div class="admin-order-heading"><b>${esc(b.id)} · ${esc(b.movieTitle||'Confitería')}</b><button type="button" class="btn ghost small admin-danger" data-admin-remove-order="${esc(b.id)}">Eliminar movimiento</button></div><small>${esc(b.date||'')} · ${money(b.total)} · ${esc(b.userEmail)}</small>${b.tickets.length?`<div class="admin-order-line"><strong>Código único: ${esc(entranceCode(b))} · ${b.tickets.length} asiento(s)</strong></div>`:''}${b.tickets.map(t=>`<div class="admin-order-line"><span>Asiento ${esc(t.seat)} · ${t.used?'Utilizada':'Pendiente'}</span><button class="btn ghost small" data-admin-ticket-order="${esc(b.id)}" data-admin-ticket-seat="${esc(t.seat)}">${t.used?'Revertir':'Marcar usada'}</button></div>`).join('')}${b.snackCode?`<div class="admin-order-line"><span>Snacks: ${esc(b.snackCode)} · ${b.snacksUsed?'Entregados':'Pendientes'}</span><button class="btn ghost small" data-admin-redeem="${esc(b.id)}">${b.snacksUsed?'Revertir':'Marcar entregados'}</button></div>`:''}</div>`).join(''):'<p>Todavía no hay pedidos.</p>'}</div>`;
 return `<div class="shell admin-shell fade"><div class="page-head"><span class="eyebrow">PANEL DE ADMINISTRACIÓN</span><h1 class="page-title">Administración Cinerama</h1><p>Gestiona contenido y pedidos guardados en este navegador.</p></div>${state.lastAdminSavedId?`<div class="info-banner admin-published-notice" role="status"><strong>Película guardada: ${esc(byId(state.lastAdminSavedId)?.title||'')}</strong> ${byId(state.lastAdminSavedId)?.showBanner?'El banner está publicado y disponible en el carrusel.':'La película está guardada en el catálogo (sin banner).'} <button class="btn small" data-admin-preview="${esc(state.lastAdminSavedId)}">Ver en la página </button></div>`:''}<div class="admin-toolbar"><div class="admin-tabs">${tabs.map(([id,label])=>`<button class="chip ${tab===id?'active':''}" data-admin-tab="${id}">${label}</button>`).join('')}</div><button class="btn ghost small" data-action="admin-exit">Salir del panel</button></div>${inside}</div>`
}
function readPicture(file,kind='poster'){return new Promise((resolve,reject)=>{
 if(!file)return resolve(null);
 if(file.size>12_000_000)return reject(Error('Archivo demasiado grande (máximo 12 MB).'));
 if(!/^image\/(jpeg|png|webp)$/.test(file.type))return reject(Error('Usa imágenes JPG, PNG o WebP.'));
 const url=URL.createObjectURL(file),img=new Image();
 img.onerror=()=>{URL.revokeObjectURL(url);reject(Error('No se pudo abrir la imagen.'))};
 img.onload=()=>{try{
  if(kind==='banner'&&img.naturalWidth/img.naturalHeight<1.45){URL.revokeObjectURL(url);reject(Error('El banner debe ser horizontal (recomendado: 1920 × 800). Elige otra imagen.'));return}
  const maxw=kind==='banner'?1920:1300,maxh=kind==='banner'?1080:1500;
  const scale=Math.min(1,maxw/img.naturalWidth,maxh/img.naturalHeight);
  const canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(img.naturalWidth*scale));canvas.height=Math.max(1,Math.round(img.naturalHeight*scale));
  canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);
  const encoded=canvas.toDataURL('image/webp',kind==='banner'?.83:.76);URL.revokeObjectURL(url);
  resolve(encoded);
 }catch(err){URL.revokeObjectURL(url);reject(err)}};img.src=url;
})}
async function adminSubmit(e){e.preventDefault();const f=e.target;const data=new FormData(f);
 if(f.getAttribute('id')==='adminunlock'){if(String(data.get('demo')).trim().toUpperCase()!=='DEMO2026'){document.querySelector('#adminerror').textContent='Código incorrecto';return}sessionStorage.setItem('cinerama-demo-admin','1');render();return}
 if(!demoAdminUnlocked())return;
 try{
 if(f.getAttribute('id')==='adminmovie'){
  const id=data.get('id')||'pel-'+Date.now().toString(36);
  const existing=byId(id);
  const poster=await readPicture(f.elements.poster.files[0]);
  if(!existing&&!poster){toast('Añade un póster para esta película');return}
  // Cargar un banner activa la publicación aunque se haya olvidado marcar la casilla.
  const banner=await readPicture(f.elements.banner.files[0],'banner');
  const wantsBanner=data.get('showBanner')==='yes'||Boolean(banner);
  if(wantsBanner&&!banner&&!adminHeroImages[id]&&!CINERAMA_WIDE_HERO[id]){toast('Sube una imagen horizontal para publicar esta película en el carrusel.');return}
  const savedPoster=poster?await storeMedia(poster):existing?.poster;
  const savedBanner=banner?await storeMedia(banner):null;
  const m={id,title:String(data.get('title')).trim(),genre:String(data.get('genre')).trim(),minutes:Number(data.get('minutes'))||110,rating:existing?.rating||'Por confirmar',poster:savedPoster,status:data.get('status'),tag:existing?.tag||'Demo',synopsis:String(data.get('synopsis')).trim()||'Película del catálogo Cinerama.',showBanner:wantsBanner};
  if(existing)Object.assign(existing,m);else DATA.movies.unshift(m);
  if(!wantsBanner)delete adminHeroImages[id];else if(savedBanner)adminHeroImages[id]=savedBanner;
  state.editMovie=null;state.lastAdminSavedId=id;state.heroIndex=0;
 }
 if(f.getAttribute('id')==='adminsnack'){const id=data.get('id')||'snk-'+Date.now().toString(36);const existing=DATA.snacks.find(x=>x.id===id),img=await readPicture(f.elements.img.files[0]);if(!existing&&!img){toast('Añade una imagen del producto');return}const x={id,name:String(data.get('name')).trim(),desc:String(data.get('desc')).trim(),price:Number(data.get('price'))||0,img:img?await storeMedia(img):existing.img,tag:'Producto'};if(existing)Object.assign(existing,x);else DATA.snacks.unshift(x);state.editSnack=null}
 if(f.getAttribute('id')==='adminfunctions'){DATA.venues=String(data.get('venues')).split(/\r?\n/).map(x=>x.trim()).filter(Boolean);DATA.times=String(data.get('times')).split(/\r?\n/).map(x=>x.trim()).filter(x=>/^([01]?\d|2[0-3]):[0-5]\d$/.test(x));state.venue=DATA.venues[0]||'Cinerama';state.time=DATA.times[0]||'18:00'}
 if(saveAdmin()){toast('Cambios guardados localmente');render()}
 }catch(err){toast(err.message)}
}
async function adminUpload(input){if(!demoAdminUnlocked()||!input.files[0])return;try{const src=await readPicture(input.files[0],'banner');const media=await storeMedia(src);if(input.dataset.bannerUpload){adminHeroImages[input.dataset.bannerUpload]=media;const item=byId(input.dataset.bannerUpload);if(item)item.showBanner=true;}else if(input.dataset.promoUpload!==undefined)adminSnackBanners[PROMOS[Number(input.dataset.promoUpload)].title]=media;if(saveAdmin()){state.lastAdminSavedId=input.dataset.bannerUpload||null;toast('Banner publicado y guardado en este navegador');render()}}catch(e){toast(e.message)}}
function notFound(){return `<div class="shell"><div class="empty" style="margin:80px 0">No se encontró esa página.<div class="gap"></div><button class="btn" data-go="inicio">Volver al inicio</button></div></div>`}
function filterAdminMovies(){const list=document.querySelector('#admin-movie-list');if(!list)return;const q=(document.querySelector('#admin-movie-search')?.value||'').trim().toLocaleLowerCase();const status=document.querySelector('#admin-movie-status')?.value||'Todas',sort=document.querySelector('#admin-movie-sort')?.value||'az';const items=[...list.querySelectorAll('.admin-item')];items.sort((a,b)=>sort==='status'?(a.dataset.movieStatus.localeCompare(b.dataset.movieStatus,'es')||a.dataset.movieTitle.localeCompare(b.dataset.movieTitle,'es')):sort==='za'?b.dataset.movieTitle.localeCompare(a.dataset.movieTitle,'es'):a.dataset.movieTitle.localeCompare(b.dataset.movieTitle,'es'));let count=0;items.forEach(el=>{const shown=el.dataset.movieTitle.includes(q)&&(status==='Todas'||el.dataset.movieStatus===status);el.hidden=!shown;if(shown)count++;list.appendChild(el)});const info=document.querySelector('#admin-movie-count');if(info)info.textContent=`Mostrando ${count} de ${items.length} películas`}
function render(){const r=route();document.body.dataset.theme=state.theme;document.body.dataset.page=r;let body='';if(r==='inicio'||r==='cartelera')body=catalog('Cartelera');else if(r==='estrenos')body=catalog('Próximamente');else if(r==='confiteria')body=snacksPage();else if(r==='ayuda')body=helpPage();else if(r==='asientos')body=seatPage();else if(r==='carrito')body=cartPage();else if(r==='pago')body=checkout();else if(r==='login')body=loginPage();else if(r==='registro')body=loginPage(true);else if(r==='recuperar')body=recoveryPage();else if(r==='cuenta')body=account();else if(r==='mis-entradas')body=bookingsPage();else if(r==='administracion')body=adminPanel();else if(r.startsWith('pelicula/'))body=movieDetail(r.split('/')[1]);else if(r.startsWith('ticket/'))body=receipt(state.bookings.find(b=>b.id===r.split('/')[1]&&state.user?.email===b.userEmail));else body=notFound();app.innerHTML=header()+`<main>${body}</main>`+footer();document.title=`Cinerama · ${r.replaceAll('/',' · ')}`;if(r==='administracion'&&document.querySelector('#admin-movie-list'))filterAdminMovies()}
function addSnack(id){if(!DATA.snacks.some(s=>s.id===id)){toast('Este producto ya no está disponible en confitería.');return}
 if((state.cart[id]||0)>=20){toast('Máximo 20 unidades por producto.');return}
 state.cart[id]=(state.cart[id]||0)+1;save();toast('Snack agregado al carrito');render()}
function startMovie(id){const m=byId(id);if(!m||!['Cartelera','Preventa'].includes(m.status)){toast('Esta película no permite comprar entradas por ahora. Consulta próximos estrenos.');return}
 state.movieId=id;state.seats=[];const issue=validateFunction();if(issue){toast(issue);return}go('asientos')}
// Confirmación local: afecta solo a la compra en curso, nunca al historial.
function closePurchaseDialog(){const dialog=document.getElementById('purchase-confirm-dialog');if(dialog)dialog.remove()}
function openPurchaseDialog(kind){
 closePurchaseDialog();
 const snacksOnly=kind==='cart';
 const overlay=document.createElement('div');
 overlay.id='purchase-confirm-dialog';overlay.className='purchase-dialog-overlay';
 overlay.innerHTML=`<div class="purchase-dialog" role="alertdialog" aria-modal="true" aria-labelledby="purchase-dialog-title" aria-describedby="purchase-dialog-description"><span class="eyebrow">Confirmar acción</span><h2 id="purchase-dialog-title">${snacksOnly?'¿Vaciar carrito?':'¿Descartar la compra en curso?'}</h2><p id="purchase-dialog-description">${snacksOnly?'Se eliminarán todos los productos de confitería de tu carrito. Tus asientos seleccionados se conservarán.':'Se eliminarán los snacks y asientos que todavía no has comprado. Los pedidos ya finalizados y sus comprobantes se conservarán.'}</p><div class="purchase-dialog-buttons"><button type="button" class="btn ghost" data-action="dismiss-purchase">Volver a mi compra</button><button type="button" class="btn purchase-confirm" data-action="confirm-${snacksOnly?'clear-cart':'cancel-purchase'}">${snacksOnly?'Vaciar carrito':'Sí, descartar selección'}</button></div></div>`;
 app.appendChild(overlay);
 overlay.querySelector('[data-action="dismiss-purchase"]').focus();
}
// Confirmación específica: no eliminar un snack por tocar accidentalmente junto al botón +.
function openRemoveSnackDialog(id){
 closePurchaseDialog();
 const product=DATA.snacks.find(x=>x.id===id);
 if(!product||!state.cart[id])return;
 const overlay=document.createElement('div');
 overlay.id='purchase-confirm-dialog';overlay.className='purchase-dialog-overlay';
 overlay.innerHTML=`<div class="purchase-dialog" role="alertdialog" aria-modal="true" aria-labelledby="purchase-dialog-title" aria-describedby="purchase-dialog-description"><span class="eyebrow">Eliminar producto</span><h2 id="purchase-dialog-title">¿Quitar ${esc(product.name)}?</h2><p id="purchase-dialog-description">Se eliminarán las ${state.cart[id]} unidad(es) de este producto del carrito. Las demás compras y asientos no cambiarán.</p><div class="purchase-dialog-buttons"><button type="button" class="btn ghost" data-action="dismiss-purchase">Conservar producto</button><button type="button" class="btn purchase-confirm" data-confirm-remove-snack="${esc(id)}">Sí, eliminar producto</button></div></div>`;
 app.appendChild(overlay);
 overlay.querySelector('[data-action="dismiss-purchase"]').focus();
}
function continueSeats(){const issue=validateFunction();if(issue){state.seats=state.seats.filter(x=>!invalidSelectedSeats().includes(x));toast(issue);render();return}if(!state.seats.length){toast('Selecciona al menos un asiento');return}if(!state.user){state.authReturn='pago';toast('Inicia sesión para continuar tu compra');go('login')}else go('pago')}
function continueCheckout(){if(!cartCount()&&!state.seats.length){toast('Tu carrito está vacío. Agrega una entrada o un snack.');return}if(state.seats.length){const issue=validateFunction();if(issue){toast(issue);go('pelicula/'+state.movieId);return}}if(!state.user){state.authReturn='pago';toast('Primero inicia sesión con una cuenta registrada.');go('login');return}go('pago')}
function newCode(prefix){let v='';try{const a=new Uint8Array(5);crypto.getRandomValues(a);v=Array.from(a,n=>n.toString(36)).join('').toUpperCase().slice(0,8)}catch{v=Math.random().toString(36).slice(2,10).toUpperCase()}return `${prefix}-${v}`}
function finishCheckout(){if(!document.querySelector('#demoagree')?.checked){state.checkoutError='Confirma que entiendes que no se realizarán cargos.';render();return}
 if(!state.user){toast('Necesitas iniciar sesión para finalizar tu compra.');go('login');return}
 if(!cartCount()&&!state.seats.length){toast('No hay productos ni entradas para comprar.');go('carrito');return}
 if(state.seats.length){const issue=validateFunction();if(issue){state.checkoutError=issue;toast(issue);go('pelicula/'+state.movieId);return}}
 const invalidSnacks=Object.keys(state.cart).filter(id=>!DATA.snacks.some(item=>item.id===id));if(invalidSnacks.length){toast('Algunos productos ya no están disponibles. Revisa tu carrito.');invalidSnacks.forEach(id=>delete state.cart[id]);save();go('carrito');return}
 const m=chosenMovie();const booking={id:newCode('PED'),userEmail:state.user.email,issued:new Date().toISOString(),movieId:state.seats.length?m.id:null,movieTitle:state.seats.length?m.title:null,venue:state.venue,date:state.date,time:state.time,seats:[...state.seats],entryCode:state.seats.length?newCode('CIN'):null,tickets:state.seats.map(seat=>({seat,used:false})),snacks:DATA.snacks.filter(s=>state.cart[s.id]).map(s=>({id:s.id,name:s.name,qty:state.cart[s.id],price:s.price})),snackCode:cartCount()?newCode('SNK'):null,snacksUsed:false,total:Number((cartSum()+ticketAmount()).toFixed(2))};state.bookings.unshift(booking);state.seats=[];state.cart={};state.checkoutError='';save();go('ticket/'+booking.id);toast('Pedido completado.')}
async function authSubmit(e){
 e.preventDefault();const form=e.target,submit=form.querySelector('[type="submit"]'),error=document.querySelector('#auth-error');
 if(submit.disabled)return;
 const registering=form.dataset.register==='true';
 const name=registering?(form.querySelector('[name="name"]')?.value||'').trim():'';
 const email=(form.querySelector('[name="email"]')?.value||'').trim().toLowerCase();
 const password=form.querySelector('[name="pass"]')?.value||'';
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||(registering&&password.length<6)||(registering&&!name)||(registering&&!validPhone(form.querySelector('[name="phone"]')?.value||''))||(!registering&&!password)){
   error.textContent='Completa los campos correctamente e introduce una contraseña de al menos 6 caracteres.';return;
 }
 submit.disabled=true;error.textContent='';
 try{
  const existing=findAccount(email);
  if(registering){
   if(existing){error.textContent='Este correo ya está registrado. Inicia sesión con tu cuenta.';return}
   const salt=demoSalt();const passwordHash=await demoPasswordHash(password,salt);
   const record={email,name,phone:form.querySelector('[name="phone"]').value.replace(/\s/g,''),venue:form.querySelector('[name="venue"]').value,salt,passwordHash};
   accounts.push(record);
   if(!saveAccounts()){accounts.pop();error.textContent='No se pudo guardar la cuenta en este navegador.';return}
   state.justRegisteredEmail=email;state.user=null;save();go('login');toast('Registro completado. Inicia sesión para continuar.');return;
  }
  if(!existing){error.textContent='No existe una cuenta registrada con ese correo. Regístrate primero.';return}
  const value=await demoPasswordHash(password,existing.salt);
  if(value!==existing.passwordHash){recoveryAttempts[email]=(recoveryAttempts[email]||0)+1;const tries=recoveryAttempts[email];error.textContent=tries>=3?'Contraseña incorrecta. Puedes usar la opción «Recuperar contraseña» que aparece debajo.':`Contraseña incorrecta. Intento ${tries} de 3 antes de habilitar la recuperación.`;const entry=document.querySelector('#recover-entry');if(entry&&tries>=3)entry.hidden=false;return}
  clearRecoveryFor(email);
  state.user={name:existing.name,email:existing.email};state.venue=existing.venue||DATA.venues[0];
  state.justRegisteredEmail='';save();const dest=state.authReturn||'cuenta';state.authReturn='cuenta';go(dest);toast(`¡Bienvenido, ${existing.name}!`);
 }catch(err){error.textContent='No se pudo comprobar la cuenta local. Intenta nuevamente.'}
 finally{if(document.contains(submit))submit.disabled=false}
}
async function recoverySubmit(e){
 e.preventDefault();const form=e.target,id=form.id;const submit=form.querySelector('[type="submit"]');if(submit?.disabled)return;
 const data=new FormData(form);
 if(id==='recover-method'){
  const email=String(data.get('email')||'').trim().toLowerCase(),channel=String(data.get('channel')||'email');
  if(!recoveryAllowed(email)){recoveryError('Esta opción se activa tras tres intentos incorrectos de contraseña.');return}
  const account=findAccount(email);
  if(!account){recoveryError('No se encontró una cuenta asociada a ese correo.');return}
  if(channel==='phone'&&!validPhone(account.phone||'')){recoveryError('Esta cuenta antigua no tiene celular registrado. Selecciona recuperación por correo.');return}
  recoveryDemo.email=email;recoveryDemo.channel=channel;recoveryDemo.code=demoRecoveryCode();recoveryDemo.expires=Date.now()+300000;recoveryDemo.verified=false;recoveryDemo.tries=0;
  render();toast('Código de verificación generado en pantalla.','info');return;
 }
 if(!recoveryDemo.email||!recoveryAllowed(recoveryDemo.email)){go('login');return}
 if(id==='recover-code'){
  if(Date.now()>recoveryDemo.expires){recoveryDemo.code='';render();toast('El código expiró. Genera uno nuevo desde el método de recuperación.','warning');return}
  const supplied=String(data.get('code')||'').trim();
  if(supplied!==recoveryDemo.code){recoveryDemo.tries++;if(recoveryDemo.tries>=5){recoveryDemo.code='';render();toast('Demasiados códigos incorrectos. Solicita uno nuevo.','warning')}else recoveryError(`Código incorrecto. Te quedan ${5-recoveryDemo.tries} intentos.`);return}
  recoveryDemo.code='';recoveryDemo.verified=true;render();toast('Código verificado correctamente.','success');return;
 }
 if(id==='recover-new'){
  if(!recoveryDemo.verified){go('login');return}
  const password=String(data.get('password')||''),confirm=String(data.get('confirm')||'');
  if(password.length<6){recoveryError('La nueva contraseña debe tener por lo menos 6 caracteres.');return}
  if(password!==confirm){recoveryError('Las contraseñas no coinciden. Vuelve a intentarlo.');return}
  const account=findAccount(recoveryDemo.email);if(!account){recoveryError('No se encontró la cuenta.');return}
  if(submit)submit.disabled=true;
  try{
   const salt=demoSalt(),passwordHash=await demoPasswordHash(password,salt);
   const backupSalt=account.salt,backupHash=account.passwordHash;
   account.salt=salt;account.passwordHash=passwordHash;
   if(!saveAccounts()){account.salt=backupSalt;account.passwordHash=backupHash;recoveryError('No fue posible guardar la contraseña en este navegador.');return}
   const email=account.email;clearRecoveryFor(email);state.justRegisteredEmail=email;go('login');toast('Contraseña actualizada. Ya puedes iniciar sesión.','success');
  }catch{recoveryError('No fue posible actualizar la contraseña.')}finally{if(document.contains(submit))submit.disabled=false}
 }
}
function filteredMovies(upcoming){return DATA.movies.filter(m=>upcoming?m.status!=='Cartelera':m.status==='Cartelera').filter(m=>(!upcoming||state.upcomingFilter==='Todas'||m.status===state.upcomingFilter)&&m.title.toLowerCase().includes(state.search.toLowerCase())&&(state.genre==='Todas'||m.genre.includes(state.genre)))}
function filteredLive(){const all=filteredMovies(route()==='estrenos');const node=document.querySelector('#filtered-movies');if(node)node.innerHTML=movieGrid(all)}
app.addEventListener('submit',e=>{if(e.target.getAttribute('id')==='authform')authSubmit(e);else if(['recover-method','recover-code','recover-new'].includes(e.target.id))recoverySubmit(e);else if((e.target.getAttribute('id')||'').startsWith('admin'))adminSubmit(e)});
app.addEventListener('input',e=>{if(e.target.dataset.input==='search'){state.search=e.target.value;filteredLive()}});
app.addEventListener('change',e=>{
 if(e.target.matches('#adminmovie input[name="banner"]')){
  const input=e.target,check=input.form.elements.showBanner,preview=input.form.querySelector('#admin-banner-preview');
  if(input.files[0]){
   check.checked=true;
   const chosen=URL.createObjectURL(input.files[0]);preview.hidden=false;preview.innerHTML='<img alt="Vista previa del banner seleccionado"/><small>Vista previa del banner horizontal</small>';preview.querySelector('img').src=chosen;
   preview.querySelector('img').onload=()=>URL.revokeObjectURL(chosen);
  }return;
 }
 if(e.target.dataset.bannerUpload||e.target.dataset.promoUpload!==undefined){adminUpload(e.target);return} if(e.target.dataset.select==='snack-category'){state.snackFilter=e.target.value;const grid=document.querySelector('#snack-products');if(grid){const selected=DATA.snacks.filter(s=>state.snackFilter==='todos'||snackCategory(s)===state.snackFilter);grid.innerHTML=selected.map(snackCard).join('');const count=document.querySelector('#snack-results-count');if(count)count.textContent=`${selected.length} producto${selected.length===1?'':'s'}`;let empty=grid.nextElementSibling;if(empty?.classList.contains('empty'))empty.remove();if(!selected.length)grid.insertAdjacentHTML('afterend','<div class="empty">No hay productos en esta categoría.</div>')}}else if(e.target.dataset.select==='genre'){state.genre=e.target.value;filteredLive()}else if(e.target.dataset.select==='venue'){state.venue=e.target.value;state.seats=[];render()}});
app.addEventListener('click',e=>{const t=e.target.closest('button,[data-open-movie]');if(!t)return;
 if(t.dataset.action==='request-clear-cart'){if(cartCount())openPurchaseDialog('cart');return}
 if(t.dataset.action==='request-cancel-purchase'){if(cartCount()||state.seats.length)openPurchaseDialog('all');return}
 if(t.hasAttribute('data-confirm-remove-snack')){const id=t.dataset.confirmRemoveSnack;const product=DATA.snacks.find(x=>x.id===id);if(product&&state.cart[id]){delete state.cart[id];save();closePurchaseDialog();render();toast(`${product.name} eliminado del carrito`,'success')}else closePurchaseDialog();return}
 if(t.dataset.action==='dismiss-purchase'){closePurchaseDialog();return}
 if(t.dataset.action==='confirm-clear-cart'){state.cart={};state.checkoutError='';save();closePurchaseDialog();if(route()==='pago'&&!state.seats.length)go('carrito');else render();toast('Carrito de confitería vaciado','success');return}
 if(t.dataset.action==='confirm-cancel-purchase'){state.cart={};state.seats=[];state.checkoutError='';state.authReturn='cartelera';save();closePurchaseDialog();go('cartelera');toast('Compra cancelada','success');return}
 if(t.dataset.adminPreview){const m=byId(t.dataset.adminPreview);if(!m)return;const upcoming=m.status!=='Cartelera';const listing=bannerMovies(upcoming);state.heroIndex=Math.max(0,listing.findIndex(x=>x.id===m.id));go(upcoming?'estrenos':'cartelera');return}

 if(t.dataset.adminTab){state.adminTab=t.dataset.adminTab;render();return}
 if(t.dataset.adminEdit){state.editMovie=t.dataset.adminEdit;render();return}
 if(t.dataset.adminRemove){if(confirm('¿Eliminar película del prototipo?')){DATA.movies=DATA.movies.filter(m=>m.id!==t.dataset.adminRemove);saveAdmin();render()}return}
 if(t.dataset.adminSnackEdit){state.editSnack=t.dataset.adminSnackEdit;render();return}
 if(t.dataset.adminSnackRemove){if(confirm('¿Eliminar snack del prototipo?')){DATA.snacks=DATA.snacks.filter(m=>m.id!==t.dataset.adminSnackRemove);saveAdmin();render()}return}
   if(t.hasAttribute('data-admin-remove-order')){if(!demoAdminUnlocked())return;const id=t.dataset.adminRemoveOrder;if(confirm('¿Eliminar este movimiento? También se liberarán sus asientos reservados.')){state.bookings=state.bookings.filter(b=>b.id!==id);save();toast('Movimiento eliminado.','success');render()}return}
  if(t.hasAttribute('data-admin-clear-orders')){if(!demoAdminUnlocked())return;if(confirm(`¿Eliminar los ${state.bookings.length} movimientos? Se liberarán los asientos reservados. Esta acción no se puede deshacer.`)){state.bookings=[];save();toast('Historial limpiado.','success');render()}return}
if(t.hasAttribute('data-admin-ticket-order')){if(!demoAdminUnlocked())return;const b=state.bookings.find(b=>b.id===t.dataset.adminTicketOrder);const ticket=b?.tickets.find(x=>x.seat===t.dataset.adminTicketSeat);if(ticket){ticket.used=!ticket.used;save();render()}return}
 if(t.dataset.adminRedeem){const b=state.bookings.find(b=>b.id===t.dataset.adminRedeem);if(b){b.snacksUsed=!b.snacksUsed;save();render()}return}
 if(t.dataset.go){go(t.dataset.go);return}
 if(t.dataset.openMovie){go('pelicula/'+t.dataset.openMovie);return}
 if(t.dataset.upcomingFilter){state.upcomingFilter=t.dataset.upcomingFilter;render();return}
 if(t.dataset.begin){startMovie(t.dataset.begin);return}
 if(t.dataset.banner!==undefined){state.heroIndex=Number(t.dataset.banner);refreshBanner();return}
 if(t.dataset.hero!==undefined){state.heroIndex=Number(t.dataset.hero);render();return}
 if(t.dataset.promo!==undefined){state.promoIndex=Number(t.dataset.promo);refreshSnackPromo();return}
 if(t.dataset.date){if(!nextDates().includes(t.dataset.date)){toast('Esta fecha ya no está disponible.');return}state.date=t.dataset.date;state.seats=[];render();return}
 if(t.dataset.time){if(!DATA.times.includes(t.dataset.time)){toast('Horario no disponible.');return}
 const mId=route().startsWith('pelicula/')?route().split('/')[1]:state.movieId;
 if(mId&&isSoldOut(mId,state.venue,state.date,t.dataset.time)){toast('FUNCIÓN AGOTADA. Selecciona otro horario o fecha.');return}
 state.time=t.dataset.time;state.seats=[];render();return}
 if(t.dataset.seat){const id=t.dataset.seat;
 const unavailable=occupied(chosenMovie().id,state.venue,state.date,state.time);if(unavailable.has((id.charCodeAt(0)-65)*12+Number(id.slice(1))-1)){toast('Ese asiento ya está ocupado. Selecciona otro.');render();return}
 const arr=state.seats;if(arr.includes(id))arr.splice(arr.indexOf(id),1);else if(arr.length>=6){toast('Puedes seleccionar hasta 6 asientos');return}else arr.push(id);render();return}
 if(t.dataset.addSnack){addSnack(t.dataset.addSnack);return}
 if(t.hasAttribute('data-remove-snack')){const id=t.dataset.removeSnack;const product=DATA.snacks.find(s=>s.id===id);if(!product||!state.cart[id])return;openRemoveSnackDialog(id);return}
 if(t.dataset.qty){if(!DATA.snacks.some(s=>s.id===t.dataset.qty)){toast('Producto no disponible.');return}
 const current=state.cart[t.dataset.qty]||0;
 if(current<1)return;
 const next=current+Number(t.dataset.change);
 if(next>20){toast('Máximo 20 unidades por producto.');return}
 if(next<1)return; // Solo la papelera elimina un producto del carrito.
 state.cart[t.dataset.qty]=next;save();render();return}
 if(t.dataset.help!==undefined){const next=Number(t.dataset.help);if(window.matchMedia('(max-width:700px)').matches){state.helpMobileOpen=state.helpMobileOpen===next?null:next;document.querySelectorAll('.help-nav [data-help]').forEach(b=>{const open=Number(b.dataset.help)===state.helpMobileOpen;b.classList.toggle('active',open);b.setAttribute('aria-expanded',String(open));const panel=document.getElementById(b.getAttribute('aria-controls'));if(panel)panel.hidden=!open});return}if(next===state.helpIndex)return;state.helpIndex=next;document.querySelectorAll('.help-nav [data-help]').forEach(b=>{const active=Number(b.dataset.help)===next;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))});const answer=document.querySelector('#help-answer');if(answer){answer.innerHTML=helpAnswerMarkup();answer.classList.remove('help-answer-animate');void answer.offsetWidth;answer.classList.add('help-answer-animate')}return}
 if(t.dataset.receipt){go('ticket/'+t.dataset.receipt);return}
 if(t.dataset.download){const b=state.bookings.find(x=>x.id===t.dataset.download);if(b)downloadPdf(b);return}
 switch(t.dataset.action){case 'banner-next':state.heroIndex++;refreshBanner();break;case 'banner-prev':state.heroIndex=Math.max(0,state.heroIndex+bannerMovies(route()==='estrenos').length-1);refreshBanner();break;case 'next-promo':state.promoIndex=(state.promoIndex+1)%PROMOS.length;refreshSnackPromo();break;case 'prev-promo':state.promoIndex=(state.promoIndex+PROMOS.length-1)%PROMOS.length;refreshSnackPromo();break;case 'next-sale':state.heroIndex=(state.heroIndex+1)%PREVENTA_PUBLICIDAD.length;render();break;case 'prev-sale':state.heroIndex=(state.heroIndex+PREVENTA_PUBLICIDAD.length-1)%PREVENTA_PUBLICIDAD.length;render();break;case 'admin-clear':state.editMovie=null;render();break;case 'admin-exit':sessionStorage.removeItem('cinerama-demo-admin');go('cartelera');break;case 'toggle-theme':state.theme=state.theme==='dark'?'light':'dark';save();render();break;case 'toggle-menu':state.mobileMenuOpen=!state.mobileMenuOpen;render();break;case 'scroll-top':window.scrollTo({top:0,behavior:'smooth'});break;case 'recover-open':{const email=(document.querySelector('#authemail')?.value||'').trim().toLowerCase();if(!recoveryAllowed(email)){toast('Ingresa el correo y realiza 3 intentos fallidos antes de recuperar la contraseña.','warning');break}resetRecovery();recoveryDemo.email=email;go('recuperar');break}case 'recover-resend':{if(!recoveryDemo.email||!recoveryAllowed(recoveryDemo.email)){go('login');break}recoveryDemo.code=demoRecoveryCode();recoveryDemo.expires=Date.now()+5*60*1000;recoveryDemo.tries=0;render();toast('Nuevo código generado','success');break}case 'continue-seats':continueSeats();break;case 'go-checkout':continueCheckout();break;case 'finish-checkout':finishCheckout();break;case 'logout':state.user=null;save();go('inicio');toast('Sesión cerrada');break;case 'print':window.print();break;}
});
app.addEventListener('click',e=>{if(e.target.id==='purchase-confirm-dialog')closePurchaseDialog()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.getElementById('purchase-confirm-dialog'))closePurchaseDialog()});
window.addEventListener('hashchange',()=>{render();window.scrollTo(0,0)});
/* Exportación del comprobante: abre una vista imprimible con el mismo estilo del recibo para guardar como PDF. */
function receiptMarkupForPdf(b){
 const hasTickets=b.tickets.length>0;
 const snackRows=(b.snacks||[]).map(s=>`<tr><td>${esc(s.name)}</td><td>${s.qty}</td></tr>`).join('');
 return `<div class="receipt"><div class="receipt-logo">CINERAMA</div><small>ENTRADA DIGITAL · CINERAMA</small><div class="receipt-rule"></div>${hasTickets?`<div class="receipt-code"><span>Código único de entrada</span><strong>${esc(entranceCode(b))}</strong></div><div class="receipt-grid" style="margin-top:18px"><div>Película</div><b>${esc(b.movieTitle||'')}</b><div>Cine</div><b>${esc(b.venue||'')}</b><div>Fecha</div><b>${dateLabel(b.date)}</b><div>Hora</div><b>${esc(b.time||'')}</b><div>Sala</div><b>Sala 2</b><div>Asientos</div><b>${esc(seatLabels(b))}</b><div>Entradas</div><b>${String(b.tickets.length)}</b><div>Estado</div><b>${esc(entranceState(b))}</b></div>`:`<p>Compra de productos de confitería.</p>`}${b.snackCode?`<div class="receipt-rule"></div><div class="receipt-snacks"><div class="receipt-code"><span>Código de canje de snacks</span><strong>${esc(b.snackCode)}</strong></div><table><thead><tr><th>Producto</th><th>Cantidad</th></tr></thead><tbody>${snackRows}</tbody></table><p class="receipt-note">Estado: ${b.snacksUsed?'Entregado':'Pendiente de canje'}</p></div>`:''}<div class="receipt-rule"></div><div class="receipt-total"><span>Importe total</span><span>${money(b.total)}</span></div><p class="receipt-foot">Los códigos no permiten el ingreso a salas reales. No es un comprobante tributario.</p></div>`;
}
function downloadPdf(b){
 const printWindow=window.open('','_blank','width=900,height=1200');
 if(!printWindow){toast('Permite ventanas emergentes para guardar el comprobante como PDF.','warning');return}
 const doc=printWindow.document;
 const title=`Cinerama_${b.id}`;
 const html=`<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title}</title><style>
  :root{color-scheme:light only}
  *{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}
  @page{size:A4;margin:12mm}
  html,body{margin:0;padding:0;font-family:'DM Sans',Arial,sans-serif;background:#ffffff!important;color:#1b1b20}
  body{padding:24px}
  .print-shell{max-width:760px;margin:0 auto}
  .receipt{background:#ffffff;color:#1b1b20;border-radius:18px;padding:34px 38px;box-shadow:0 18px 45px rgba(0,0,0,.16);border:1px solid #ececf1}
  .receipt-logo{font:900 36px/1 'Arial Black',Arial,sans-serif;letter-spacing:-1.8px;color:#20222b;margin-bottom:8px}
  small{display:block;color:#6f7380;font-size:14px;letter-spacing:.2px}
  .receipt-rule{border-top:1px solid #d9dbe3;margin:24px 0}
  .receipt-code{background:#f2f3f7;border-radius:10px;padding:14px 16px;display:flex;justify-content:space-between;align-items:center;gap:16px;font-weight:800}
  .receipt-code span{color:#3b3e49;font-size:14px}
  .receipt-code strong{font-size:18px;color:#20222b}
  .receipt-grid{display:grid;grid-template-columns:160px 1fr;gap:12px 18px;font-size:15px;align-items:start}
  .receipt-grid div{color:#555b68}
  .receipt-grid b{margin:0;color:#20222b}
  .receipt-snacks{border:1px solid #d9dbe3;border-radius:12px;padding:16px}
  table{border-collapse:collapse;width:100%;margin-top:14px;font-size:14px}
  th,td{padding:9px 8px;text-align:left;border-bottom:1px solid #e3e5eb}
  th{color:#323643;font-size:13px}
  td{color:#20222b}
  .receipt-note{margin:12px 0 0;font-size:12px;color:#636877}
  .receipt-total{display:flex;justify-content:space-between;gap:16px;font-size:24px;font-weight:900;color:#20222b}
  .receipt-foot{margin:18px 0 0;font-size:11.5px;line-height:1.55;color:#777c89}
  @media print{html,body{background:#ffffff!important;padding:0!important;min-height:0!important}.print-shell{background:#ffffff!important}.receipt{box-shadow:none;border:1px solid #dfe3eb;margin:0 auto;max-width:100%}}
 </style></head><body><div class="print-shell">${receiptMarkupForPdf(b)}</div><script>window.addEventListener('load',()=>setTimeout(()=>window.print(),250));window.addEventListener('afterprint',()=>setTimeout(()=>window.close(),150));</script></body></html>`;
 doc.open();
 doc.write(html);
 doc.close();
 toast('Se abrió la vista para guardar el comprobante como PDF');
}
render();
async function hydrateAdminMedia(){
 try{
  // Migra imágenes de versiones anteriores, evitando que un guardado nuevo supere la cuota de localStorage.
  let migrated=false;
  for(const movie of DATA.movies){if(typeof movie.poster==='string'&&movie.poster.startsWith('data:image/')){movie.poster=await storeMedia(movie.poster);migrated=true}}
  for(const snack of DATA.snacks){if(typeof snack.img==='string'&&snack.img.startsWith('data:image/')){snack.img=await storeMedia(snack.img);migrated=true}}
  for(const dict of [adminHeroImages,adminSnackBanners]){for(const key of Object.keys(dict)){if(typeof dict[key]==='string'&&dict[key].startsWith('data:image/')){dict[key]=await storeMedia(dict[key]);migrated=true}}}
  if(migrated)saveAdmin();
  const refs=new Set([...DATA.movies.map(m=>m.poster),...DATA.snacks.map(x=>x.img),...Object.values(adminHeroImages),...Object.values(adminSnackBanners)].filter(v=>typeof v==='string'&&v.startsWith('idb:')));
  if(!refs.size)return;
  const db=await mediaDatabase();await Promise.all([...refs].map(key=>new Promise(resolve=>{
   if(MEDIA_CACHE[key])return resolve();
   const tx=db.transaction('pictures','readonly'),req=tx.objectStore('pictures').get(key);
   req.onsuccess=()=>{if(typeof req.result==='string')MEDIA_CACHE[key]=req.result;resolve()};req.onerror=resolve;
  })));render();
 }catch(err){console.warn('No fue posible recuperar algunas imágenes guardadas:',err)}
}
hydrateAdminMedia();

// Carruseles automáticos: actualización parcial, sin borrar filtros ni formularios.
function refreshBanner(){const el=document.querySelector('.cinema-banner');if(el)el.outerHTML=cinemaBanner(route()==='estrenos')}
function refreshSnackPromo(){const el=document.querySelector('.snack-promo');if(el)el.outerHTML=snackPromo()}
setInterval(()=>{
 if(document.hidden||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 if(document.querySelector('.cinema-banner')){state.heroIndex++;refreshBanner()}
 if(document.querySelector('.snack-promo')){state.promoIndex=(state.promoIndex+1)%PROMOS.length;refreshSnackPromo()}
},6500);

// Filtros del listado administrativo: sin recargar ni reemplazar formularios.
document.addEventListener('input',e=>{if(e.target.id==='admin-movie-search')filterAdminMovies()});
document.addEventListener('change',e=>{if(e.target.id==='admin-movie-status'||e.target.id==='admin-movie-sort')filterAdminMovies()});
