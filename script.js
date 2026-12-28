document.getElementById('f').onsubmit=e=>{e.preventDefault();const v=i=>document.getElementById(i).value.trim();
const t="Olá! Sou "+v('n')+" e tenho interesse em "+v('m')+"."+(v('o')?" "+v('o'):"");
window.open("https://wa.me/5579998730056?text="+encodeURIComponent(t),"_blank","noopener")}
