const $ = selector => document.querySelector(selector)
const paths = {
  home:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  log:'M4 9a9 9 0 1 1 0 7M3 4v6h6M12 7v5l3 2',
  pilot:'M5 21V4q4-2 7 0t8 0v10q-4 2-8 0t-7 0',
  globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20',
  down:'M6 9l6 6 6-6', add:'M5 12h14M12 5v14',
  total:'M5 3h14v18H5z M9 8h6M9 12h6M9 16h3',
  late:'M10.3 4a2 2 0 0 1 3.4 0l8 14a2 2 0 0 1-1.7 3H4a2 2 0 0 1-1.7-3zM12 9v4m0 4v.2',
  soon:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
  approved:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M8 12l3 3 5-6',
  search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',
  filter:'M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M17 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
  alert:'M3 10l18-7-7 18-3-8zM11 13L21 3',
  close:'M6 6l12 12M6 18L18 6',
  more:'M4 12h.1m7.9 0h.1m7.9 0h.1'
}
const icon = key => `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[key]}"/></svg>`
const escapeText = str => String(str).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const day = time => {
  const d = new Date(time)
  return new Date(d - d.getTimezoneOffset()*60000).toISOString().slice(0,16)
}
const today = () => day(Date.now()).slice(0,10)
const pictures = ['curry','1601050690597-df0568f70950','1546833999-b9f581a1996d','1512621776951-a57141f2eefd','1603894584373-5ac82b2ae398','1551024506-0bccd828d307']
const samples = [
  ['Sharma Wedding','North Indian Buffet','Priya Sharma','Arjun Mehta',-135],
  ['Mehta Engagement','Chaat & Starters','Rohan Mehta','Neha Rao',-45],
  ['TechNova Lunch','Corporate Thali','Ananya Iyer','Vikram Shah',35],
  ['Kapoor Brunch','Continental Spread','Karan Kapoor','Anjali Das',90],
  ['Patel Reception','Mughlai Dinner','Nisha Patel','Amit Jain',230],
  ['Diya’s Birthday','Dessert Bar','Sneha Rao','Rahul Roy',310],
  ['Singh Sangeet','Punjabi Buffet','Manoj Singh','Riya Das',-180],
  ['Iyer Anniversary','South Indian Feast','Asha Iyer','Ravi Kumar',-120]
].map(([name,menu,person,next,minutes], i) => ({
  name, menu, person, next, due:Date.now()+minutes*60000, approved:i>=6, sample:true, picture:i%6
}))
let data = {items:samples, alerts:[], teams:[{},{},{}], lang:'en'}
try { data = JSON.parse(localStorage.getItem('delayBeacon')) || data } catch { alert(copy.error[0]) }
let page='home', filter='all', query='', logDate=today()
const t = key => copy[key][['en','hi','mr','ta'].indexOf(data.lang)]
const dateText = time => {
  const date = new Date(time)
  const prefix = day(time).startsWith(today()) ? t('today') : date.toLocaleDateString(data.lang+'-IN',{day:'numeric', month:'short'})
  return `${prefix}, ${date.toLocaleTimeString(data.lang+'-IN',{hour:'numeric',minute:'2-digit',hour12:true}).replace(/am|pm/g,s=>s.toUpperCase())}`
}
function save() {
  try { localStorage.setItem('delayBeacon',JSON.stringify(data)); return true }
  catch { alert(t('error')); return false }
}
const main = $('main'), modal = $('dialog')
$('#globe').innerHTML=icon('globe')
$('#down').innerHTML=icon('down')
$('#language').value=data.lang
$('#language').onchange=e=>{ data.lang=e.target.value; save(); render() }
const states = ['all','late','soon','pending','approved']
function render() {
  document.documentElement.lang=data.lang
  document.title=`Delay Beacon · ${t(page)}`
  $('nav').innerHTML=['home','log','pilot'].map(key=>`<button data-page="${key}" aria-pressed="${page===key}">${icon(key)}${t(key)}</button>`).join('')
  if(page==='log') return showLog()
  if(page==='pilot') return showPilot()
  main.innerHTML=`<section class="hero"><div class="wrap">
    <h1>${t('title')}</h1><p>${t('intro')}</p>
    <button class="primary" id="add">${icon('add')}${t('add')}</button>
  </div></section>
  <div class="wrap">
    <div class="stats"></div>
    <section class="panel">
      <div class="toolbar"><h2>${t('queue')}</h2>
        <label class="search">${icon('search')}<input type="search" aria-label="${t('search')}" placeholder="${t('search')}" value="${escapeText(query)}"></label>
        <label class="filter">${icon('filter')}<select aria-label="${t('status')}">${states.map(s=>`<option value="${s}" ${filter===s?'selected':''}>${t(s)}</option>`).join('')}</select>${icon('down')}</label>
      </div>
      <div class="row heads">${['event','person','due','status','action'].map(k=>`<span>${t(k)}</span>`).join('')}</div>
      <div id="rows"></div>
    </section>
    ${data.items.some(i=>i.sample)?`<button id="clear">${t('clear')}</button>`:''}
  </div>`
  $('.search input').oninput=e=>{query=e.target.value; refresh()}
  $('.filter select').onchange=e=>{filter=e.target.value;refresh()}
  refresh()
}
function refresh(){
  const now=Date.now()
  $('.stats').innerHTML=['total','late','soon','approved'].map(k=>`<button data-state="${k}" class="${k}">
    <span class="tile">${icon(k)}</span><span>${t(k)}<strong>${data.items.filter(i=>k==='total'||stage(i,now)===k).length}</strong></span></button>`).join('')
  $('#rows').innerHTML=data.items.map((item,i)=>{
    const s=stage(item,now)
    if(filter!=='all'&&s!==filter) return ''
    if(![item.name,item.menu,item.person,item.next].join(' ').toLowerCase().includes(query.trim().toLowerCase())) return ''
    const initials=item.person.split(/\s+/).slice(0,2).map(w=>Array.from(w)[0]).join('').toUpperCase()
    return `<div class="row">
      <button class="event" data-edit="${i}">${item.sample?`<img src="${pictures[item.picture]}.jpg" alt="">`:`<span class="tile">${icon('total')}</span>`}
        <span>${escapeText(item.name)}<small>${escapeText(item.menu)}</small></span></button>
      <span class="person"><span class="avatar">${escapeText(initials)}</span>${escapeText(item.person)}</span>
      <span class="deadline ${s}">${dateText(item.due)}</span>
      <span class="pill ${s}">${t(s)}</span>
      <div class="actions">${item.approved?icon('approved'):`<button class="send" data-alert="${i}">${icon('alert')}${t('alert')}</button>`}
      <button class="more" data-edit="${i}" aria-label="${t('edit')}: ${escapeText(item.name)}">${icon('more')}</button></div>
    </div>`
  }).join('')||`<p class="empty">${t('empty')}</p>`
}
function openDialog(title, body, submit, onSave){
  modal.innerHTML=`<form><div class="heading"><h2 id="heading">${title}</h2><button type="button" id="close" aria-label="${t('close')}">${icon('close')}</button></div>
    ${body}<button class="primary">${submit}</button></form>`
  $('#close').onclick=()=>modal.close()
  $('dialog form').onsubmit=e=>{
    e.preventDefault()
    onSave(Object.fromEntries(new FormData(e.target)))
    save(); modal.close(); render()
  }
  modal.showModal()
}
function edit(index){
  const old=data.items[index]||{}
  openDialog(t(old.name?'edit':'add'),`
    ${['name','menu','person','next','phone'].map(k=>`<label>${t(k)}
      <input name="${k}" maxlength="85" value="${escapeText(old[k]||'')}" ${k==='phone'?'type="tel" pattern="[+]?[1-9][0-9]{7,14}" placeholder="+91…"':'required pattern=".*\\S.*"'}></label>`).join('')}
    <label>${t('due')}<input name="deadline" type="datetime-local" required value="${day(old.due??Date.now()+3600000)}"></label>
    <div class="heading"><label><input type="checkbox" name="approved" ${old.approved?'checked':''}> ${t('approved')}</label>
    ${old.name?`<button type="button" id="remove">${t('remove')}</button>`:''}</div>`,t('save'),values=>{
      const item={...old,...values,approved:!!values.approved,due:new Date(values.deadline).getTime(),sample:false}
      if(old.name) data.items[index]=item
      else data.items.unshift(item)
      filter='all';query=''
    })
  if(old.name) $('#remove').onclick=()=>{
    if(confirm(`${t('remove')}: ${old.name}?`)){data.items.splice(index,1);save();modal.close();render()}
  }
}
function notify(item){
  const fields={'@':item.next,'#':`${item.name} (${item.menu})`,'%':item.person,'$':dateText(item.due)}
  const msg=t('message').replace(/[@#%$]/g,k=>fields[k])
  const phone=(item.phone||'').replace(/\D/g,'')
  openDialog(t('alert'),`<b>${t('next')}: ${escapeText(item.next)}</b>
    <textarea readonly rows="5" aria-label="${t('alert')}">${escapeText(msg)}</textarea>
    <a target="_blank" rel="noopener noreferrer" href="https://wa.me/${phone}?text=${encodeURIComponent(msg)}">WhatsApp ↗</a>`,t('confirm'),()=>{
      data.alerts.unshift({name:item.name,next:item.next,time:Date.now(),day:today(),avoided:false})
      page='log'; logDate=today()
    })
}
function showLog(){
  const counts=totals(data.alerts,logDate)
  main.innerHTML=`<section class="wrap sub"><div class="heading"><h1>${t('log')}</h1>
    <input type="date" aria-label="${t('log')}" value="${logDate}"></div>
    <p>${t('sent')}: ${counts.sent} · ${t('avoided')}: ${counts.avoided}</p>
    <div class="panel">${data.alerts.map((a,i)=>a.day===logDate?`<div class="entry">
      <div><b>${escapeText(a.name)} → ${escapeText(a.next)}</b><small>${dateText(a.time)}</small></div>
      <label><input type="checkbox" data-log="${i}" ${a.avoided?'checked':''}> ${t('avoidedOne')}</label></div>`:'').join('')||`<p class="empty">${t('none')}</p>`}</div></section>`
  $('.sub input').onchange=e=>{logDate=e.target.value||today();showLog()}
  main.querySelectorAll('[data-log]').forEach(el=>el.onchange=()=>{
    data.alerts[el.dataset.log].avoided=el.checked;save();showLog()
  })
}
function showPilot(){
  main.innerHTML=`<section class="wrap sub"><h1>${t('pilot')}</h1><p>${t('offer')} · VA-00311</p>
    ${data.teams.map((team,i)=>`<form class="panel entry">
      <label>${t('team')} ${i+1}<input required name="team" value="${escapeText(team.team||'')}"></label>
      <label>${t('status')}<select name="status">${['pending','invited','accepted','declined'].map(k=>`<option value="${k}" ${team.status===k?'selected':''}>${t(k)}</option>`).join('')}</select></label>
      <label>${t('notes')}<textarea rows="2" name="notes">${escapeText(team.notes||'')}</textarea></label>
      <button class="primary">${t('save')}</button></form>`).join('')}</section>`
  main.querySelectorAll('form').forEach((form,i)=>{
    form.oninput=()=>form.querySelector('button').textContent=t('save')
    form.onsubmit=e=>{
      e.preventDefault(); data.teams[i]=Object.fromEntries(new FormData(form))
      if(save()) form.querySelector('button').textContent=t('saved')
    }
  })
}
document.addEventListener('click',e=>{
  const button=e.target.closest('button')
  if(!button) return
  const d=button.dataset
  if(d.page){page=d.page;render()}
  if(d.state){filter=d.state==='total'?'all':d.state;$('.filter select').value=filter;refresh()}
  if(d.edit!==undefined||button.id==='add') edit(d.edit)
  if(d.alert!==undefined) notify(data.items[d.alert])
  if(button.id==='clear'&&confirm(t('clear')+'?')){
    data.items=data.items.filter(item=>!item.sample);save();render()
  }
})
render()
setInterval(()=>{if(page==='home'&&!modal.open&&!document.activeElement.closest('.row,.stats')) refresh()},30000)
