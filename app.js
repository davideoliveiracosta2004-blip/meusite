if(window.top!==window.self){try{window.top.location=window.self.location}catch(e){document.documentElement.hidden=true}}
document.getElementById('year').textContent=new Date().getFullYear();
(function(){var h=new Date().getHours(),g=h<12?"bom dia":h<18?"boa tarde":"boa noite";var m="Olá, "+g+"! 👋 Tudo bem?\n\nGostaria de saber como está o movimento na *Deley Barbearia* neste momento. 💈\n\n⏳ Há fila de espera?\n🕒 Consigo ser atendido agora ou seria melhor chegar mais tarde?\n\nDesde já, agradeço! 🙏";document.querySelectorAll('a[href^="https://wa.me/"]').forEach(function(a){a.href="https://wa.me/5528999492311?text="+encodeURIComponent(m)})})();

(function(){
var $=function(q,c){return(c||document).querySelector(q)},$$=function(q,c){return Array.prototype.slice.call((c||document).querySelectorAll(q))};
var WA="https://wa.me/5528999492311?text=",PIX="";
function hi(){var h=new Date().getHours();return h<12?"bom dia":h<18?"boa tarde":"boa noite"}
function brl(v){return "R$ "+v.toFixed(2).replace(".",",")}
var SV=[["Corte máquina (1 pente)",30],["Corte",45],["Barba",40],["Pigmentação",30],["Bigode",14],["Máquina + Barba",10],["Pezinho",17],["Sobrancelha",17],["Luzes",90],["Listra",8]],sel={};
SV.forEach(function(s,i){var b=document.createElement("button");b.type="button";b.className="row";b.setAttribute("aria-pressed","false");var sp=document.createElement("span");sp.textContent=s[0];var pr=document.createElement("b");pr.textContent=brl(s[1]);b.appendChild(sp);b.appendChild(pr);b.onclick=function(){sel[i]=!sel[i];b.setAttribute("aria-pressed",String(!!sel[i]));calc()};$("#plist").appendChild(b)});
function calc(){var it=[],sum=0;SV.forEach(function(s,i){if(sel[i]){it.push(s[0]);sum+=s[1]}});
var combo=it.indexOf("Corte")>-1&&it.indexOf("Barba")>-1&&it.indexOf("Sobrancelha")>-1,save=combo?12:0,card=$("#cardfee").checked&&it.length>0;
sum-=save;if(card)sum+=3;
$("#total").textContent=brl(it.length?sum:0);$("#combo").hidden=!combo;$("#save").textContent=brl(save);
$("#sel").textContent=it.length?it.join(" · "):"Nenhum serviço selecionado.";
var lines=SV.filter(function(s,i){return sel[i]}).map(function(s){return "• "+s[0]+" — "+brl(s[1])});
if(combo)lines.push("🎁 Combo Especial aplicado (desconto de "+brl(save)+")");
var m="Olá, "+hi()+"! 👋 Tudo bem?\n\nGostaria de fazer:\n"+lines.join("\n")+"\n\n💰 Total estimado: "+brl(sum)+(card?" (com taxa do cartão)":"")+"\n\n🕒 Como está o movimento agora? Consigo ser atendido neste momento ou seria melhor chegar mais tarde?\n\nDesde já, agradeço! 🙏";
var a=$("#send");a.setAttribute("aria-disabled",it.length?"false":"true");a.href=it.length?WA+encodeURIComponent(m):"#"}
$("#cardfee").onchange=calc;calc();
var pb=$("#pixbtn");if(PIX){pb.hidden=false;pb.onclick=function(){navigator.clipboard.writeText(PIX).then(function(){pb.textContent="Chave copiada ✓"})}}
var figs=$$(".shot"),chips=$$(".chip"),lb=$("#lb"),li=$("#lbimg"),vis=[],cur=0;
chips.forEach(function(c){c.onclick=function(){chips.forEach(function(x){x.classList.remove("on")});c.classList.add("on");figs.forEach(function(f){f.hidden=!(c.dataset.k==="Todos"||f.dataset.cat===c.dataset.k)})}});
function show(i){cur=(i+vis.length)%vis.length;var im=$("img",vis[cur]);li.src=im.src;li.alt=im.alt;lb.classList.add("open")}
figs.forEach(function(f){f.onclick=function(){vis=figs.filter(function(x){return !x.hidden});show(vis.indexOf(f))}});
$(".p",lb).onclick=function(e){e.stopPropagation();show(cur-1)};$(".n",lb).onclick=function(e){e.stopPropagation();show(cur+1)};
lb.onclick=function(){lb.classList.remove("open")};
document.addEventListener("keydown",function(e){if(!lb.classList.contains("open"))return;if(e.key==="Escape")lb.classList.remove("open");if(e.key==="ArrowLeft")show(cur-1);if(e.key==="ArrowRight")show(cur+1)});
var car=$("#avaliacoes .cards");$("#prev").onclick=function(){car.scrollBy({left:-340,behavior:"smooth"})};$("#next").onclick=function(){car.scrollBy({left:340,behavior:"smooth"})};
var H={0:null,1:[480,1140],2:[450,1170],3:[450,1170],4:[450,1170],5:[450,1170],6:[480,1020]},DN=["domingo","segunda","terça","quarta","quinta","sexta","sábado"];
function fm(m){var h=Math.floor(m/60),r=m%60;return h+"h"+(r?("0"+r).slice(-2):"")}
function st(){var o={};new Intl.DateTimeFormat("en-US",{timeZone:"America/Sao_Paulo",weekday:"short",hour:"numeric",minute:"numeric",hour12:false}).formatToParts(new Date()).forEach(function(q){o[q.type]=q.value});var n={Sun:0,Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6}[o.weekday],t=(+o.hour%24)*60+ +o.minute,h=H[n],x;
if(h&&t>=h[0]&&t<h[1]){x="🟢 Aberto agora · fecha às "+fm(h[1])}else{var w;if(h&&t<h[0]){w="hoje às "+fm(h[0])}else{for(var i=1;i<=7;i++){var k=(n+i)%7;if(H[k]){w=(i===1?"amanhã":DN[k])+" às "+fm(H[k][0]);break}}}x="🔴 Fechado agora · abre "+w}
$("#status").textContent=x}
st();setInterval(st,60000);
if("IntersectionObserver" in window&&!matchMedia("(prefers-reduced-motion:reduce)").matches){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.1});$$(".section-head,#servicos .card,.shot,.row,details,.hours-location .card").forEach(function(e){e.classList.add("reveal");io.observe(e)})}
})();

(function(){var t=document.querySelector("#topbar button");if(t)t.addEventListener("click",function(){t.parentNode.remove()});
var m=document.getElementById("mail");if(m){var ad=["davideoliveiracosta2004","gmail.com"].join("@"),a=document.createElement("a");a.href="mailto:"+ad;a.textContent=ad;m.appendChild(a)}})();
