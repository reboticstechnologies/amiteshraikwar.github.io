document.getElementById('year').textContent = new Date().getFullYear();
const btn=document.getElementById('menuBtn'), nav=document.getElementById('navLinks');
btn?.addEventListener('click',()=>nav.classList.toggle('open'));
document.querySelectorAll('[data-email]').forEach(el=>el.textContent=window.SITE_DATA.email);
document.querySelectorAll('[data-domain]').forEach(el=>el.textContent=window.SITE_DATA.domain);
document.querySelectorAll('[data-links]').forEach(el=>{
  el.innerHTML=window.SITE_DATA.links.map((x,i)=>`<a class="link-row" href="${x.url}" target="_blank" rel="noopener"><span><strong>${x.label}</strong><small>${x.note}</small></span><span class="mono">↗</span></a>`).join('');
});
