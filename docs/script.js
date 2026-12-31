const menu=document.querySelector('.mobile-toggle'), nav=document.querySelector('#navlinks');
menu.addEventListener('click',()=>{const opened=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(opened));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));
const tabs={downloads:['Do link ao arquivo final.','Cole um link, escolha vídeo ou áudio, selecione o formato e o destino. Acompanhe as transferências em tempo real.','Tela Downloads do AVD'],history:['Tudo fica mais fácil de encontrar.','Pesquise por título, endereço ou estado. Abra arquivos e pastas ou consulte os registros técnicos de uma tarefa.','Tela Histórico do AVD'],settings:['Ferramentas e dados sob controle.','Verifique a detecção de FFmpeg e FFprobe, configure o caminho das ferramentas e acesse a pasta de dados locais.','Tela Configurações do AVD']};
document.querySelectorAll('[data-tab]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-tab]').forEach(t=>t.setAttribute('aria-selected',String(t===b)));const [h,p,alt]=tabs[b.dataset.tab];document.querySelector('#tab-detail h3').textContent=h;document.querySelector('#tab-detail p').textContent=p;const img=document.querySelector('#tab-image');img.src='assets/avd-'+b.dataset.tab+'.png';img.alt=alt;}));
const format=document.querySelector('#format'),quality=document.querySelector('#quality'),result=document.querySelector('#result');let type='video';
function opt(el,values){el.replaceChildren(...values.map(v=>{const o=document.createElement('option');o.textContent=v;return o}));}
function qualities(){const lossless=type==='audio'&&format.value==='FLAC';opt(quality,type==='video'?['1080p','Melhor disponível','2160p (4K)','720p','480p']:lossless?['Sem perdas (FLAC)']:['192 kbps','64 kbps','96 kbps','128 kbps','160 kbps','256 kbps','320 kbps']);quality.disabled=lossless}
function reset(){opt(format,type==='video'?['MP4','MKV']:['MP3','M4A','FLAC']);qualities();result.textContent='Selecione as opções e simule uma tarefa.'}
document.querySelectorAll('[data-type]').forEach(b=>b.addEventListener('click',()=>{type=b.dataset.type;document.querySelectorAll('[data-type]').forEach(x=>{x.classList.toggle('selected',x===b);x.setAttribute('aria-pressed',String(x===b))});reset()}));
format.addEventListener('change',qualities);document.querySelector('#simulate').addEventListener('click',()=>{result.textContent='Simulação: tarefa '+format.value+' · '+quality.value+' · '+document.querySelector('#organize').value+'. Nenhum arquivo foi baixado.'});reset();

// Switch installation instructions, retaining accessible default Windows content.
document.querySelectorAll('[data-install]').forEach(button=>button.addEventListener('click',()=>{
  document.querySelectorAll('[data-install]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  document.querySelectorAll('[data-install-panel]').forEach(panel=>panel.hidden=panel.dataset.installPanel!==button.dataset.install);
}));

document.querySelectorAll('[data-copy]').forEach(button=>button.addEventListener('click',async()=>{
  const command=document.getElementById(button.dataset.copy).textContent;
  const status=button.closest('article').querySelector('.copy-status');
  try{await navigator.clipboard.writeText(command);button.textContent='Copiado';status.textContent='Comando copiado.'}
  catch(e){status.textContent='Selecione o comando e copie manualmente.'}
}));
