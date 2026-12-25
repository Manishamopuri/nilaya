(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var P=[
{id:1,n:"Clay mug set (2)",c:"Kitchen",p:899,o:1199,r:4.8,e:"☕",bg:"#fbd9a8",t:"Bestseller"},
{id:2,n:"Jute planter",c:"Living",p:649,o:0,r:4.6,e:"🪴",bg:"#c9ead6",t:""},
{id:3,n:"Soy wax candle",c:"Living",p:399,o:499,r:4.7,e:"🕯️",bg:"#e6d4f7",t:"Sale"},
{id:4,n:"Cotton throw blanket",c:"Bedroom",p:1799,o:0,r:4.9,e:"🧣",bg:"#ffd6d1",t:"New"},
{id:5,n:"Brass serving spoon",c:"Kitchen",p:549,o:0,r:4.4,e:"🥄",bg:"#fff0b8",t:""},
{id:6,n:"Linen pillow cover",c:"Bedroom",p:699,o:899,r:4.5,e:"🛏️",bg:"#d3e4ff",t:"Sale"},
{id:7,n:"Desk lamp, warm glow",c:"Workspace",p:1499,o:0,r:4.7,e:"💡",bg:"#ffe3b0",t:"New"},
{id:8,n:"Teak desk organiser",c:"Workspace",p:1199,o:0,r:4.6,e:"🗂️",bg:"#e5d3bd",t:""}
];
var CATS=[["Kitchen","🍳","#fbd9a8"],["Living","🛋️","#c9ead6"],["Bedroom","🌙","#d3e4ff"],["Workspace","💻","#ffd6d1"]];
var ART={
1:`<ellipse cx='100' cy='136' rx='72' ry='8' fill='#0002'/><rect x='38' y='62' width='50' height='62' rx='10' fill='#c2693d'/><path d='M88 76h10a12 12 0 0 1 0 28H88' fill='none' stroke='#c2693d' stroke-width='8'/><rect x='38' y='62' width='50' height='10' rx='5' fill='#a5522c'/><rect x='108' y='78' width='46' height='46' rx='9' fill='#2a2f8f'/><path d='M154 90h8a10 10 0 0 1 0 22h-8' fill='none' stroke='#2a2f8f' stroke-width='7'/><rect x='108' y='78' width='46' height='9' rx='4' fill='#1d2170'/><path d='M56 50q6-10 0-18M70 50q6-10 0-18' stroke='#fff' stroke-width='3' fill='none' opacity='.8' stroke-linecap='round'/>`,
2:`<ellipse cx='100' cy='140' rx='44' ry='7' fill='#0002'/><path d='M70 98h60l-8 40H78z' fill='#c9a26b'/><rect x='66' y='92' width='68' height='12' rx='4' fill='#b08650'/><path d='M100 92C92 66 76 56 62 58c4 20 18 32 38 34zM100 92c8-30 24-42 40-40-4 22-18 34-40 40zM100 92c-2-30 0-48 0-62 12 14 12 40 0 62z' fill='#2f8f5b'/>`,
3:`<ellipse cx='100' cy='138' rx='48' ry='7' fill='#0002'/><rect x='68' y='76' width='64' height='58' rx='12' fill='#fff' stroke='#7b5ea7' stroke-width='3'/><rect x='76' y='100' width='48' height='22' rx='4' fill='#f2d6a8'/><path d='M100 76v-14' stroke='#333' stroke-width='3'/><path d='M100 60c-9-9-3-18 0-26 3 8 9 17 0 26z' fill='#f2a33a'/><path d='M100 58c-4-4-1-9 0-13 2 4 4 9 0 13z' fill='#ffe08a'/>`,
4:`<rect x='42' y='92' width='116' height='40' rx='8' fill='#e8685c'/><rect x='48' y='62' width='104' height='34' rx='8' fill='#fff'/><rect x='42' y='92' width='116' height='9' fill='#f2a33a'/><rect x='48' y='78' width='104' height='6' fill='#2a2f8f'/><path d='M50 120h100' stroke='#fff' stroke-width='3' stroke-dasharray='6 6'/>`,
5:`<g transform='rotate(-35 100 80)'><ellipse cx='100' cy='40' rx='26' ry='32' fill='#d9a21b'/><ellipse cx='100' cy='40' rx='19' ry='25' fill='#f0c24a'/><rect x='95' y='68' width='10' height='76' rx='5' fill='#d9a21b'/></g>`,
6:`<path d='M44 44q56-12 112 0 10 36 0 72-56 12-112 0-10-36 0-72z' fill='#fff' stroke='#7b9be0' stroke-width='3'/><path d='M70 98h60M70 112h60' stroke='#7b9be0' stroke-width='3' stroke-linecap='round' opacity='.6'/><circle cx='100' cy='72' r='14' fill='#2a2f8f' opacity='.85'/>`,
7:`<ellipse cx='100' cy='142' rx='38' ry='7' fill='#0002'/><rect x='78' y='130' width='44' height='8' rx='4' fill='#2a2f8f'/><path d='M100 130L84 84l30-26' fill='none' stroke='#2a2f8f' stroke-width='7' stroke-linecap='round' stroke-linejoin='round'/><path d='M98 36l38 14-14 28z' fill='#f2a33a'/><path d='M130 84l22 34h-46z' fill='#fff6c8' opacity='.7'/>`,
8:`<ellipse cx='100' cy='138' rx='58' ry='7' fill='#0002'/><rect x='48' y='84' width='104' height='50' rx='8' fill='#9a6a3a'/><rect x='48' y='84' width='104' height='10' rx='4' fill='#b98550'/><path d='M82 84v50M118 84v50' stroke='#7a5128' stroke-width='3'/><path d='M62 84l-4-34M72 84l4-28' stroke='#2a2f8f' stroke-width='5' stroke-linecap='round'/><path d='M100 84l-2-40' stroke='#e8685c' stroke-width='5' stroke-linecap='round'/><path d='M136 84l6-30M128 84l-2-24' stroke='#0e7c7b' stroke-width='5' stroke-linecap='round'/>`};
function art(id){return "<svg class='art' viewBox='0 0 200 160' role='img' aria-label='Product illustration'>"+ART[id]+"</svg>"}
var state={cat:"All",q:"",sort:"",cart:{},user:null};
function sg(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}}
function ss(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
state.cart=sg("nilaya:cart")||{};state.user=sg("nilaya:session");
var inr=function(n){return "₹"+n.toLocaleString("en-IN")};

function toast(m){var t=$("#toast");t.textContent=m;t.classList.add("on");clearTimeout(toast.h);toast.h=setTimeout(function(){t.classList.remove("on")},2200)}

/* routing */
function route(){
  var h=(location.hash||"#home").slice(1);
  if(["home","login","signup"].indexOf(h)<0){h="home"}
  ["home","login","signup"].forEach(function(v){$("#view-"+v).classList.toggle("hide",v!==h)});
  if((h==="login"||h==="signup")&&state.user){location.hash="#home";return}
  window.scrollTo(0,0);
  document.title=(h==="login"?"Log in":h==="signup"?"Sign up":"Home goods, made to be lived with")+" – Nilaya";
}
window.addEventListener("hashchange",route);
$$("[data-scroll]").forEach(function(a){a.addEventListener("click",function(e){e.preventDefault();if(location.hash&&location.hash!=="#home"){location.hash="#home"}var id=a.getAttribute("href").slice(1);setTimeout(function(){var el=document.getElementById(id);if(el)el.scrollIntoView({behavior:"smooth"})},60)})});

/* catalogue */
function stars(r){var f=Math.round(r);return "★★★★★".slice(0,f)+"☆☆☆☆☆".slice(0,5-f)}
function renderChips(){
  var names=["All"].concat(CATS.map(function(c){return c[0]}),["Saved"]);
  $("#chips").innerHTML=names.map(function(n){return '<button class="chip" aria-pressed="'+(state.cat===n)+'" data-cat="'+n+'">'+n+'</button>'}).join("");
  $$("[data-cat]").forEach(function(b){b.onclick=function(){state.cat=b.dataset.cat;renderChips();renderGrid()}});
}
function renderGrid(){
  var list=P.filter(function(p){return (state.cat==="All"||(state.cat==="Saved"?!!wish[p.id]:p.c===state.cat))&&p.n.toLowerCase().indexOf(state.q.toLowerCase())>-1});
  if(state.sort==="asc")list.sort(function(a,b){return a.p-b.p});
  if(state.sort==="desc")list.sort(function(a,b){return b.p-a.p});
  if(state.sort==="rate")list.sort(function(a,b){return b.r-a.r});
  $("#grid").innerHTML=list.length?list.map(function(p){
    return '<article class="card"><div class="thumb" style="background:'+p.bg+'">'+art(p.id)+(p.t?'<span class="tag">'+p.t+'</span>':'')+'<button class="heart" data-wish="'+p.id+'" aria-pressed="'+!!wish[p.id]+'" aria-label="Save '+p.n+' to wishlist">'+(wish[p.id]?'♥':'♡')+'</button><button class="qv" data-qv="'+p.id+'">Quick view</button></div><div class="body"><span class="cat">'+p.c+'</span><h3>'+p.n+'</h3><span class="stars" aria-label="Rated '+p.r+' out of 5">'+stars(p.r)+' <small style="color:var(--muted)">'+p.r+'</small></span><div class="price-row"><span class="price">'+inr(p.p)+(p.o?'<s>'+inr(p.o)+'</s>':'')+'</span><button class="btn" data-add="'+p.id+'" aria-label="Add '+p.n+' to cart">Add</button></div></div></article>'
  }).join(""):'<div class="empty">'+(state.cat==="Saved"&&!state.q?"Nothing saved yet. Tap the heart on any product to keep it here.":"No products match your search. Try a different word or choose All.")+'</div>';
  $$("[data-add]").forEach(function(b){b.onclick=function(){add(+b.dataset.add)}});
  $$("[data-wish]").forEach(function(b){b.onclick=function(){toggleWish(+b.dataset.wish)}});
  $$("[data-qv]").forEach(function(b){b.onclick=function(){openQV(+b.dataset.qv)}});
}
$("#cats").innerHTML=CATS.map(function(c){return '<button class="cat-tile" style="background:'+c[2]+'" data-pick="'+c[0]+'">'+art({Kitchen:1,Living:2,Bedroom:4,Workspace:7}[c[0]])+'<b>'+c[0]+'</b></button>'}).join("");
$$("[data-pick]").forEach(function(b){b.onclick=function(){state.cat=b.dataset.pick;renderChips();renderGrid();$("#shop").scrollIntoView({behavior:"smooth"})}});
$("#q").addEventListener("input",function(e){state.q=e.target.value;renderGrid()});
$("#sort").addEventListener("change",function(e){state.sort=e.target.value;renderGrid()});

/* cart */
function save(){ss("nilaya:cart",state.cart)}
function add(id){state.cart[id]=(state.cart[id]||0)+1;save();renderCart();toast("Added to cart")}
function setQty(id,d){state.cart[id]=(state.cart[id]||0)+d;if(state.cart[id]<=0)delete state.cart[id];save();renderCart()}
function renderCart(){
  var ids=Object.keys(state.cart),count=0,sub=0;
  var rows=ids.map(function(id){var p=P.filter(function(x){return x.id==id})[0];if(!p)return "";var q=state.cart[id];count+=q;sub+=q*p.p;
    return '<div class="line"><div class="t" style="background:'+p.bg+'">'+art(p.id)+'</div><div><b>'+p.n+'</b><div class="qty"><button data-d="-1" data-id="'+id+'" aria-label="Decrease">−</button><span>'+q+'</span><button data-d="1" data-id="'+id+'" aria-label="Increase">+</button></div></div><b>'+inr(p.p*q)+'</b></div>'}).join("");
  $("#cartCount").textContent=count;
  $("#cartBody").innerHTML=rows||'<p style="color:var(--muted);text-align:center;padding:40px 0">Your cart is empty. Add something you love from the shop.</p>';
  var ship=sub>=999||!sub?0:79;var disc=state.coupon&&sub?150:0;
  $("#cartFoot").innerHTML=count?'<div class="ship"><small>'+(sub>=999?'You unlocked free delivery 🎉':'Add '+inr(999-sub)+' more for free delivery')+'</small><div class="meter"><i style="width:'+Math.min(100,sub/9.99)+'%;background:var(--accent)"></i></div></div><div class="sum"><span>Subtotal</span><span>'+inr(sub)+'</span></div><div class="sum"><span>Delivery</span><span>'+(ship?inr(ship):"Free")+'</span></div>'+(disc?'<div class="sum"><span>Coupon NILAYA150</span><span>−'+inr(disc)+'</span></div>':'')+'<div class="sum total"><span>Total</span><span>'+inr(sub+ship-disc)+'</span></div><form class="coupon" id="cpn"><input id="cpnIn" placeholder="Coupon code" aria-label="Coupon code"><button class="btn ghost" type="submit">Apply</button></form><button class="btn big" style="width:100%" id="checkout">Checkout</button>':'';
  $$("[data-d]").forEach(function(b){b.onclick=function(){setQty(b.dataset.id,+b.dataset.d)}});
  var cp=$("#cpn");if(cp)cp.onsubmit=function(e){e.preventDefault();var v=$("#cpnIn").value.trim().toUpperCase();if(v==="NILAYA150"){state.coupon=true;toast("Coupon applied: ₹150 off");renderCart()}else{toast("That code isn't valid. Try NILAYA150")}};
  var co=$("#checkout");if(co)co.onclick=function(){
    if(!state.user){toggleCart(false);toast("Log in to place your order");location.hash="#login";return}
    state.cart={};save();renderCart();toggleCart(false);toast("Order placed. Thank you, "+state.user.name.split(" ")[0]+"!")}
}
function toggleCart(on){$("#drawer").classList.toggle("on",on);$("#scrim").classList.toggle("on",on);$("#drawer").setAttribute("aria-hidden",!on)}
$("#cartBtn").onclick=function(){toggleCart(true)};$("#closeCart").onclick=$("#scrim").onclick=function(){toggleCart(false)};
document.addEventListener("keydown",function(e){if(e.key==="Escape"){toggleCart(false);$("#qv").classList.remove("on")}});

/* theme */
$("#themeBtn").onclick=function(){var r=document.documentElement,d=r.dataset.theme?r.dataset.theme==="dark":matchMedia("(prefers-color-scheme:dark)").matches;r.dataset.theme=d?"light":"dark"};

/* auth */
function sha(s){if(!(window.crypto&&crypto.subtle))return Promise.resolve(btoa(unescape(encodeURIComponent(s))));
  return crypto.subtle.digest("SHA-256",new TextEncoder().encode(s)).then(function(b){return Array.prototype.map.call(new Uint8Array(b),function(x){return x.toString(16).padStart(2,"0")}).join("")})}
function err(id,m){var e=$('[data-for="'+id+'"]');if(e)e.textContent=m||"";var i=document.getElementById(id);if(i)i.setAttribute("aria-invalid",m?"true":"false")}
var emailRe=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
function setUser(u){state.user=u;ss("nilaya:session",u);paintUser()}
function paintUser(){var u=state.user;$("#guestNav").classList.toggle("hide",!!u);$("#userNav").classList.toggle("hide",!u);if(u)$("#hello").textContent="Hi, "+u.name.split(" ")[0]}
$("#logout").onclick=function(){state.user=null;try{localStorage.removeItem("nilaya:session")}catch(e){}paintUser();toast("You are logged out");location.hash="#home"};
$$("[data-toggle]").forEach(function(b){b.onclick=function(){var i=document.getElementById(b.dataset.toggle),s=i.type==="password";i.type=s?"text":"password";b.textContent=s?"Hide":"Show"}});
function strength(v){var s=0;if(v.length>=8)s++;if(/[A-Z]/.test(v)&&/[a-z]/.test(v))s++;if(/\d/.test(v))s++;if(/[^A-Za-z0-9]/.test(v))s++;return s}
$("#sPass").addEventListener("input",function(e){var s=strength(e.target.value),m=$("#meter");m.style.width=(s*25)+"%";m.style.background=["#c0362c","#c0362c","#f2a33a","#1a7f4b","#1a7f4b"][s]});

$("#signupForm").addEventListener("submit",function(e){
  e.preventDefault();var n=$("#sName").value.trim(),em=$("#sEmail").value.trim().toLowerCase(),p=$("#sPass").value,p2=$("#sPass2").value,ok=true;
  function chk(id,bad,msg){err(id,bad?msg:"");if(bad)ok=false}
  chk("sName",n.length<2,"Enter your full name.");
  chk("sEmail",!emailRe.test(em),"Enter a valid email, like you@example.com.");
  chk("sPass",strength(p)<3||p.length<8,"Use 8+ characters with upper and lower case letters and a number.");
  chk("sPass2",p!==p2,"Passwords don't match.");
  chk("terms",!$("#terms").checked,"Accept the terms to continue.");
  if(!ok)return;
  var users=sg("nilaya:users")||{};
  if(users[em]){err("sEmail","This email already has an account. Log in instead.");return}
  sha(p).then(function(h){users[em]={name:n,hash:h};ss("nilaya:users",users);setUser({name:n,email:em});toast("Welcome to Nilaya, "+n.split(" ")[0]+"!");location.hash="#home"})
});
$("#loginForm").addEventListener("submit",function(e){
  e.preventDefault();var em=$("#lEmail").value.trim().toLowerCase(),p=$("#lPass").value,ok=true;$("#lErr").textContent="";
  err("lEmail",emailRe.test(em)?"":"Enter a valid email, like you@example.com.");if(!emailRe.test(em))ok=false;
  err("lPass",p?"":"Enter your password.");if(!p)ok=false;if(!ok)return;
  var users=sg("nilaya:users")||{},u=users[em];
  if(!u){$("#lErr").textContent="No account found for this email. Sign up to create one.";return}
  sha(p).then(function(h){if(h!==u.hash){$("#lErr").textContent="Incorrect password. Check it and try again.";return}
    setUser({name:u.name,email:em});toast("Welcome back, "+u.name.split(" ")[0]+"!");location.hash="#home"})
});
$("#forgot").onclick=function(e){e.preventDefault();toast("Password reset isn't available in this demo")};
$("#guest").onclick=function(){setUser({name:"Guest",email:""});toast("Browsing as guest");location.hash="#home"};
$("#news").addEventListener("submit",function(e){e.preventDefault();toast("You're in! Use code NILAYA150 at checkout.");$("#newsEmail").value=""});

var wish=sg("nilaya:wish")||{};
function toggleWish(id){if(wish[id])delete wish[id];else wish[id]=1;ss("nilaya:wish",wish);wc();toast(wish[id]?"Saved to wishlist":"Removed from wishlist");renderGrid()}
function openQV(id){var p=P.filter(function(x){return x.id==id})[0];$("#qvArt").style.background=p.bg;$("#qvArt").innerHTML=art(p.id);
$("#qvInfo").innerHTML='<span class="cat">'+p.c+'</span><h2 style="font-size:1.8rem">'+p.n+'</h2><span class="stars">'+stars(p.r)+' '+p.r+'</span><div class="price" style="font-size:1.6rem">'+inr(p.p)+(p.o?'<s>'+inr(p.o)+'</s>':'')+'</div><p style="color:var(--muted)">Handpicked by our team and packed in recycled materials. Ships in 2 days with free 30-day returns.</p><button class="btn big" id="qvAdd">Add to cart</button>';
$("#qvAdd").onclick=function(){add(id);$("#qv").classList.remove("on")};$("#qv").classList.add("on")}
$("#qvx").onclick=function(){$("#qv").classList.remove("on")};
$("#qv").addEventListener("click",function(e){if(e.target.id==="qv")e.target.classList.remove("on")});
function tick(){var n=new Date(),e=new Date(n);e.setHours(24,0,0,0);var s=Math.floor((e-n)/1000);[["cdh",3600],["cdm",60],["cds",1]].forEach(function(a){var v=Math.floor(s/a[1]);s-=v*a[1];$("#"+a[0]).textContent=String(v).padStart(2,"0")})}
tick();setInterval(tick,1000);
$$("[data-count]").forEach(function(el){var t=+el.dataset.count,d=el.dataset.suf||"",k=0,f=!!el.dataset.dec;var iv=setInterval(function(){k+=t/40;if(k>=t){k=t;clearInterval(iv)}el.textContent=(f?k.toFixed(1):Math.round(k).toLocaleString("en-IN"))+d},30)});
var prog=$("#prog");
window.addEventListener("scroll",function(){var h=document.documentElement.scrollHeight-innerHeight;prog.style.width=(h>0?scrollY/h*100:0)+"%"},{passive:true});
var stg=$(".stage");
if(stg&&matchMedia("(hover:hover)").matches){var hr=$(".hero");hr.addEventListener("mousemove",function(e){var r=stg.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;stg.style.setProperty("--ry",(x*14)+"deg");stg.style.setProperty("--rx",(-y*14)+"deg")});hr.addEventListener("mouseleave",function(){stg.style.setProperty("--ry","0deg");stg.style.setProperty("--rx","0deg")})}
$("#grid").addEventListener("mousemove",function(e){var c=e.target.closest(".card");if(!c)return;var r=c.getBoundingClientRect();c.style.setProperty("--mx",(e.clientX-r.left)+"px");c.style.setProperty("--my",(e.clientY-r.top)+"px")});
var cmdSel=0,cmdItems=[];
function cmdRender(){var q=$("#cmdIn").value.toLowerCase().trim();
 var pages=[["Go to home","#home","🏠"],["Log in","#login","🔑"],["Sign up","#signup","✨"],["Open cart","cart","🛍"]];
 cmdItems=pages.filter(function(x){return !q||x[0].toLowerCase().indexOf(q)>-1}).map(function(x){return {t:x[0],s:"Page",e:x[2],go:x[1]}}).concat(P.filter(function(p){return q&&p.n.toLowerCase().indexOf(q)>-1}).map(function(p){return {t:p.n,s:inr(p.p),e:p.e,id:p.id}}));
 cmdSel=Math.min(cmdSel,Math.max(cmdItems.length-1,0));
 $("#cmdList").innerHTML=cmdItems.length?cmdItems.map(function(x,i){return '<button data-i="'+i+'" aria-selected="'+(i===cmdSel)+'"><span>'+x.e+'</span>'+x.t+'<small>'+x.s+'</small></button>'}).join(""):'<p style="padding:16px;color:var(--muted)">Nothing matches that search. Try “mug” or “lamp”.</p>';
 $$("#cmdList button").forEach(function(b){b.onclick=function(){cmdRun(+b.dataset.i)}})}
function cmdRun(i){var x=cmdItems[i];if(!x)return;closeCmd();if(x.id){openQV(x.id)}else if(x.go==="cart"){toggleCart(true)}else{location.hash=x.go}}
function openCmd(){$("#cmd").classList.add("on");$("#cmdIn").value="";cmdSel=0;cmdRender();setTimeout(function(){$("#cmdIn").focus()},30)}
function closeCmd(){$("#cmd").classList.remove("on")}
$("#cmdBtn").onclick=openCmd;
$("#cmd").addEventListener("click",function(e){if(e.target.id==="cmd")closeCmd()});
$("#cmdIn").addEventListener("input",function(){cmdSel=0;cmdRender()});
$("#cmdIn").addEventListener("keydown",function(e){if(e.key==="ArrowDown"){e.preventDefault();cmdSel=Math.min(cmdSel+1,cmdItems.length-1);cmdRender()}else if(e.key==="ArrowUp"){e.preventDefault();cmdSel=Math.max(cmdSel-1,0);cmdRender()}else if(e.key==="Enter"){cmdRun(cmdSel)}});
document.addEventListener("keydown",function(e){if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();openCmd()}else if(e.key==="Escape")closeCmd()});
function wc(){$("#wishCount").textContent=Object.keys(wish).length}
$("#wishBtn").onclick=function(){state.cat="Saved";state.q="";$("#q").value="";if(location.hash&&location.hash!=="#home"){location.hash="#home"}renderChips();renderGrid();setTimeout(function(){$("#shop").scrollIntoView({behavior:"smooth"})},80)};
if(matchMedia("(hover:hover)").matches){$$(".btn.big").forEach(function(b){b.addEventListener("mousemove",function(e){var r=b.getBoundingClientRect();b.style.transform="translate("+((e.clientX-r.left-r.width/2)*.15)+"px,"+((e.clientY-r.top-r.height/2)*.25)+"px)"});b.addEventListener("mouseleave",function(){b.style.transform=""})})}
wc();
renderChips();setTimeout(renderGrid,450);renderCart();paintUser();route();
})();
