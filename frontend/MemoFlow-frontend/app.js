const $=id=>document.getElementById(id);
const STORAGE='memoflow.notes.v2', LABELS='memoflow.labels.v2', THEME='memoflow.theme.v1';
let notes=JSON.parse(localStorage.getItem(STORAGE)||'null')||[
 {id:'sample1',title:'Bem-vindo ao MemoFlow 👋',body:'Este é seu espaço para capturar ideias, organizar tarefas e lembrar do que importa. Clique em uma nota para editar.',type:'text',checks:[],color:'mint',labels:['Pessoal'],pinned:true,archived:false,trashed:false,reminder:'',created:Date.now()-20000,updated:Date.now()-10000},
 {id:'sample2',title:'Planejamento da semana',body:'',type:'checklist',checks:[{text:'Organizar prioridades',done:true},{text:'Revisar tarefas do projeto',done:false},{text:'Separar um tempo para estudar',done:false}],color:'yellow',labels:['Trabalho'],pinned:false,archived:false,trashed:false,reminder:'',created:Date.now()-50000,updated:Date.now()-30000},
 {id:'sample3',title:'Uma ideia para depois',body:'Criar uma área para acompanhar hábitos e pequenas metas do mês.',type:'text',checks:[],color:'lavender',labels:['Ideias'],pinned:false,archived:false,trashed:false,reminder:'',created:Date.now()-90000,updated:Date.now()-80000}
];
let labels=JSON.parse(localStorage.getItem(LABELS)||'null')||['Pessoal','Trabalho','Ideias'];
let currentId=null,editorColor='default',editorType='text',editorLabels=[],currentView='notes',activeLabel=null,layout='grid',toastTimer;
const colorNames={default:'',rose:'color-rose',peach:'color-peach',yellow:'color-yellow',mint:'color-mint',blue:'color-blue',lavender:'color-lavender'};
function persist(){localStorage.setItem(STORAGE,JSON.stringify(notes));localStorage.setItem(LABELS,JSON.stringify(labels))}
function toast(msg){const t=$('toast');t.textContent=msg;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),2200)}
function esc(s=''){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function dateText(ts){return new Date(ts).toLocaleDateString('pt-BR',{day:'2-digit',month:'short'})}
function reminderText(s){if(!s)return '';const d=new Date(s);return '◷ '+d.toLocaleString('pt-BR',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'})}
function activeNotes(){return notes.filter(n=>!n.trashed&&!n.archived)}
function render(){
 const q=$('searchInput').value.trim().toLowerCase();
 const navTitles={notes:'Minhas notas',reminders:'Lembretes',labels:'Etiquetas',archive:'Arquivo',trash:'Lixeira'};
 $('crumbTitle').textContent=activeLabel||navTitles[currentView];
 $('countNotes').textContent=activeNotes().length;$('countArchive').textContent=notes.filter(n=>n.archived&&!n.trashed).length;$('countTrash').textContent=notes.filter(n=>n.trashed).length;
 $('labelNav').innerHTML=labels.map(l=>`<button class="label-link" data-label="${esc(l)}"><span class="label-dot"></span>${esc(l)}</button>`).join('');
 document.querySelectorAll('.label-link').forEach(b=>b.onclick=()=>{currentView='notes';activeLabel=b.dataset.label;render()});
 const page={notes:['Suas ideias, em fluxo','Tudo o que você precisa lembrar, em um só lugar.','Anotações'],reminders:['No tempo certo','Notas com lembretes para você não esquecer.','Lembretes'],labels:['Organize por assunto','Encontre suas notas por etiquetas.','Etiquetas'],archive:['Guardado com carinho','Notas arquivadas ficam por aqui.','Arquivo'],trash:['Lixeira','Notas excluídas ficam aqui até serem removidas.','Lixeira']}[currentView];
 $('pageTitle').textContent=page[0];$('pageSubtitle').textContent=page[1];$('sectionTitle').textContent=activeLabel||page[2];$('quickCreate').style.display=currentView==='notes'&&!activeLabel?'block':'none';
 let list=notes.filter(n=>{
  if(currentView==='archive')return n.archived&&!n.trashed;
  if(currentView==='trash')return n.trashed;
  if(currentView==='reminders')return !n.archived&&!n.trashed&&n.reminder;
  if(currentView==='labels')return !n.archived&&!n.trashed;
  return !n.archived&&!n.trashed&&(!activeLabel||n.labels.includes(activeLabel));
 }).filter(n=>!q||(`${n.title} ${n.body} ${n.checks.map(c=>c.text).join(' ')} ${n.labels.join(' ')}`).toLowerCase().includes(q));
 const sort=$('sortSelect').value;list.sort((a,b)=>sort==='title'?a.title.localeCompare(b.title):sort==='created'?a.created-b.created:b.updated-a.updated);
 const pinned=currentView==='notes'&&!activeLabel?list.filter(n=>n.pinned):[];
 const rest=currentView==='notes'&&!activeLabel?list.filter(n=>!n.pinned):list;
 $('pinnedHeading').style.display=pinned.length?'flex':'none';$('othersHeading').style.display=pinned.length&&rest.length?'flex':'none';
 $('pinnedGrid').innerHTML=pinned.map(cardHTML).join('');$('notesGrid').innerHTML=rest.map(cardHTML).join('');
 $('pinnedGrid').className='notes-grid '+(layout==='list'?'list-layout':'');$('notesGrid').className='notes-grid '+(layout==='list'?'list-layout':'');
 $('resultCount').textContent=`${list.length} ${list.length===1?'nota':'notas'}`;
 $('emptyState').style.display=list.length?'none':'block';
 $('emptyState').querySelector('h3').textContent=q?'Nenhuma nota encontrada':'Nada por aqui ainda';
 $('emptyState').querySelector('p').textContent=q?'Tente buscar por outro termo.':'Crie uma anotação para começar a organizar suas ideias.';
 bindCards();
}
function cardHTML(n){
 const checks=n.type==='checklist'?`<div class="note-checks">${n.checks.slice(0,5).map(c=>`<label class="note-check"><input type="checkbox" ${c.done?'checked':''} disabled><span>${esc(c.text)}</span></label>`).join('')}${n.checks.length>5?`<small>+${n.checks.length-5} itens</small>`:''}</div>`:`<div class="note-body">${esc(n.body)}</div>`;
 const labelsHTML=n.labels.map(l=>`<span class="note-tag">${esc(l)}</span>`).join('');
 const actions=n.trashed?`<button data-action="restore" title="Restaurar">↶</button><button data-action="delete" title="Excluir definitivamente">×</button>`:currentView==='archive'?`<button data-action="unarchive" title="Restaurar ao espaço">↶</button><button data-action="trash" title="Mover para lixeira">♲</button>`:`<button data-action="pin" title="Fixar">📌</button><button data-action="archive" title="Arquivar">▣</button><button data-action="trash" title="Mover para lixeira">♲</button>`;
 return `<article class="note-card ${colorNames[n.color]||''}" data-id="${n.id}"><span class="pin-mark">${n.pinned&&!n.archived&&!n.trashed?'📌':''}</span><h3>${esc(n.title||'Sem título')}</h3>${checks}<div class="note-meta">${labelsHTML}</div>${n.reminder?`<div class="reminder-chip">${esc(reminderText(n.reminder))}</div>`:''}<div class="note-footer"><span>${dateText(n.updated)}</span><div class="card-actions">${actions}</div></div></article>`;
}
function bindCards(){
 document.querySelectorAll('.note-card').forEach(el=>{
  el.addEventListener('click',e=>{if(e.target.closest('.card-actions'))return;const n=notes.find(x=>x.id===el.dataset.id);if(n&&!n.trashed)openEditor(n)});
  el.querySelectorAll('[data-action]').forEach(b=>b.onclick=e=>{e.stopPropagation();cardAction(el.dataset.id,b.dataset.action)});
 });
}
function cardAction(id,action){const n=notes.find(x=>x.id===id);if(!n)return;
 if(action==='pin'){n.pinned=!n.pinned;toast(n.pinned?'Nota fixada':'Nota desafixada')}
 if(action==='archive'){n.archived=true;n.pinned=false;toast('Nota arquivada')}
 if(action==='unarchive'){n.archived=false;toast('Nota restaurada')}
 if(action==='trash'){n.trashed=true;n.archived=false;n.pinned=false;toast('Movida para a lixeira')}
 if(action==='restore'){n.trashed=false;toast('Nota restaurada')}
 if(action==='delete'){if(!confirm('Excluir esta nota permanentemente?'))return;notes=notes.filter(x=>x.id!==id);toast('Nota excluída definitivamente')}
 persist();render();
}
function openEditor(n=null){
 currentId=n?.id||null;editorColor=n?.color||'default';editorType=n?.type||'text';editorLabels=[...(n?.labels||[])];
 $('editorTitle').value=n?.title||'';$('editorBody').value=n?.body||'';$('reminderInput').value=n?.reminder||'';
 $('editorKicker').textContent=n?'EDITAR ANOTAÇÃO':'NOVA ANOTAÇÃO';
 $('editorBackdrop').classList.add('open');setEditorType();renderEditorLabels();closePopovers();
 if(editorType==='checklist')renderChecks(n?.checks||[]);
 setTimeout(()=>$('editorTitle').focus(),50);
}
function closeEditor(){ $('editorBackdrop').classList.remove('open');closePopovers() }
function setEditorType(){const isList=editorType==='checklist';$('textEditorWrap').hidden=isList;$('checklistEditor').hidden=!isList;$('addChecklistRow').hidden=!isList;$('typeToggle').innerHTML=isList?'✎ <span>Texto</span>':'☑ <span>Lista</span>'}
function renderChecks(items){$('checklistEditor').innerHTML=items.map((c,i)=>checkRow(c.text,c.done,i)).join('')}
function checkRow(text='',done=false,i=0){return `<div class="check-row"><input type="checkbox" ${done?'checked':''} aria-label="Concluído"><input type="text" value="${esc(text)}" placeholder="Item da lista"><button type="button" aria-label="Remover item">×</button></div>`}
$('checklistEditor').addEventListener('click',e=>{if(e.target.tagName==='BUTTON')e.target.closest('.check-row').remove()});
function currentChecks(){return [...$('checklistEditor').querySelectorAll('.check-row')].map(r=>({done:r.querySelector('[type=checkbox]').checked,text:r.querySelector('[type=text]').value.trim()})).filter(c=>c.text)}
function save(){
 const title=$('editorTitle').value.trim(),body=$('editorBody').value.trim(),checks=currentChecks();
 if(!title&&!body&&!checks.length){toast('Escreva algo antes de salvar');return}
 const now=Date.now(),old=notes.find(n=>n.id===currentId);
 const item={id:currentId||String(now),title,body,type:editorType,checks,color:editorColor,labels:editorLabels,reminder:$('reminderInput').value,pinned:old?.pinned||false,archived:old?.archived||false,trashed:false,created:old?.created||now,updated:now};
 if(old)Object.assign(old,item);else notes.unshift(item);
 persist();closeEditor();render();toast('Anotação salva');
}
function closePopovers(){document.querySelectorAll('.popover').forEach(p=>p.classList.remove('open'))}
function togglePopover(id){const p=$(id),was=p.classList.contains('open');closePopovers();if(!was)p.classList.add('open')}
function renderEditorLabels(){$('editorLabels').innerHTML=editorLabels.map(l=>`<span class="note-tag">${esc(l)}</span>`).join('')}
function addLabel(){const l=prompt('Nome da nova etiqueta:');if(!l||!l.trim())return;const v=l.trim();if(!labels.includes(v))labels.push(v);persist();render();toast('Etiqueta criada')}
$('createBtn').onclick=()=>openEditor();$('quickOpen').onclick=()=>openEditor();$('emptyCreate').onclick=()=>openEditor();$('closeEditor').onclick=closeEditor;$('saveNote').onclick=save;
$('editorBackdrop').addEventListener('click',e=>{if(e.target===$('editorBackdrop'))closeEditor()});
$('typeToggle').onclick=()=>{editorType=editorType==='text'?'checklist':'text';setEditorType();if(editorType==='checklist'&&!$('checklistEditor').children.length)renderChecks([{text:'',done:false}])};
$('addChecklistRow').onclick=()=>{$('checklistEditor').insertAdjacentHTML('beforeend',checkRow('',false,$('checklistEditor').children.length));$('checklistEditor').lastElementChild.querySelector('[type=text]').focus()};
$('colorToggle').onclick=()=>togglePopover('colorPopover');$('reminderToggle').onclick=()=>togglePopover('reminderPopover');$('labelToggle').onclick=()=>{renderLabelChoices();togglePopover('labelsPopover')};
document.querySelectorAll('.swatch').forEach(b=>b.onclick=()=>{editorColor=b.dataset.color;closePopovers()});
function renderLabelChoices(){$('labelChoices').innerHTML=labels.length?labels.map(l=>`<label class="label-choice"><input type="checkbox" value="${esc(l)}" ${editorLabels.includes(l)?'checked':''}>${esc(l)}</label>`).join(''):'<small>Nenhuma etiqueta criada.</small>';$('labelChoices').querySelectorAll('input').forEach(i=>i.onchange=()=>{editorLabels=i.checked?[...editorLabels,i.value]:editorLabels.filter(x=>x!==i.value);renderEditorLabels()})}
$('applyReminder').onclick=()=>{if(!$('reminderInput').value){toast('Escolha data e horário');return}closePopovers();toast('Lembrete adicionado à nota')};
$('removeReminder').onclick=()=>{$('reminderInput').value='';closePopovers()};
$('manageLabels').onclick=()=>{closeEditor();addLabel()};
$('addLabelBtn').onclick=addLabel;
document.querySelectorAll('.nav-item').forEach(b=>b.onclick=()=>{currentView=b.dataset.view;activeLabel=null;document.querySelectorAll('.nav-item').forEach(x=>x.classList.toggle('active',x===b));render();$('sidebar').classList.remove('open')});
$('searchInput').addEventListener('input',()=>{ $('clearSearch').style.display=$('searchInput').value?'block':'none';render()});
$('clearSearch').onclick=()=>{$('searchInput').value='';$('clearSearch').style.display='none';render()};
$('sortSelect').onchange=render;
document.querySelectorAll('[data-layout]').forEach(b=>b.onclick=()=>{layout=b.dataset.layout;document.querySelectorAll('[data-layout]').forEach(x=>x.classList.toggle('selected',x===b));render()});
$('themeBtn').onclick=()=>{document.body.classList.toggle('dark');localStorage.setItem(THEME,document.body.classList.contains('dark')?'dark':'light')};
$('mobileMenu').onclick=()=>$('sidebar').classList.toggle('open');
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();$('searchInput').focus()}if(e.key==='Escape'){closeEditor();$('sidebar').classList.remove('open')}if((e.ctrlKey||e.metaKey)&&e.key==='Enter'&&$('editorBackdrop').classList.contains('open'))save()});
$('dateLabel').textContent=new Date().toLocaleDateString('pt-BR',{weekday:'long',day:'2-digit',month:'long'}).toUpperCase();
if(localStorage.getItem(THEME)==='dark')document.body.classList.add('dark');
$('clearSearch').style.display='none';render();
