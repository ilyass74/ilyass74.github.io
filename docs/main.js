const $=s=>document.querySelector(s), main=$('main'),v=$('video'),story=$('#story'),reduce=matchMedia('(prefers-reduced-motion: reduce)')
let page=0, guard, audio, delay, locked=false
let fr=false
const tr=(en,f)=>fr?f:en
const names=['Marrakech','ANSUF','AQUA NEXUS','NERVE','Money Trail','Odoo GenAI','Ilyass Chakir']
const starts=[0,1,8,10,12,14,16],slugs=['intro','ansuf','aqua','nerve','money','ai','ilyass']
const chapter=()=>starts.findLastIndex(n=>page>=n)
const contact=()=>'<div class="contacts"><a href="mailto:chakirilyass16@gmail.com">Email ↗</a><a href="https://github.com/ilyass74" target="_blank" rel="noopener">GitHub ↗</a><a href="https://ma.linkedin.com/in/ilyass-chakir-ab7201254" target="_blank" rel="noopener">LinkedIn ↗</a><a href="assets/Ilyass-Chakir.pdf" download="Ilyass-Chakir.pdf">CV ↓</a></div>'
const panel=$('aside'), dialog=$('dialog'), article=$('article')
let target=1,vision=false,visited=new Set()
const sky=$('#sky'),pan=$('#panorama'),hud=$('#hud')
const times=['','18:42','20:15','22:30','23:45','01:20','05:48']
const points=[[0,0],[12,59],[33.5,74],[51.6,32],[67,61],[88,48]]
const places=()=>fr?['','La médina','La fontaine','Les toits','Le souk','La bibliothèque','À l’aube']:['','Medina gate','The fountain','The rooftops','The souk','The library','First light']
const cues=()=>fr?['','Comment guider un visiteur dans les ruelles de Marrakech ?','Comment repérer une fuite sous la place ?','Quelle sonde révèle un ralentissement du réseau ?','Une facture suffit-elle à prouver un règlement ?','Où trouver les stocks et les règles de retour ?','Le jour se lève sur Marrakech. Découvrez mon parcours.']:['','How do you find your way through the Medina?','Can you detect a leak beneath the square?','Which rooftop probe caught the slowdown?','A merchant is closing up. Has the invoice been paid?','Where should an assistant look for stock figures and store policies?','The city wakes up. Meet the engineer behind these five projects.']
const tech=()=>fr?['','Géolocalisation','Détection de fuites','Télémétrie','Rapprochement','Recherche documentaire']:['','Geospatial search','Leak detection','Network telemetry','Reconciliation','Document retrieval']
for(let k=1;k<=5;k++){
 const b=document.createElement('button')
 b.className='place';b.style.setProperty('--x',points[k][0]+'%');b.style.setProperty('--y',points[k][1]+'%')
 b.onclick=()=>{target=k;go(starts[k])}
 b.onfocus=()=>{if(!page){target=k;paint(false)}}
 b.onpointermove=e=>{if(target!==k&&!page&&e.pointerType==='mouse'&&target!==6){target=k;paint(false)}}
 pan.append(b)
}
function paint(center=true){
 $('#vision').hidden=false
 const loc=places()
 $('#hero').hidden=target===6;$('#hero small').textContent=tr('Scroll for the tour · Select a landmark','Défilez ou choisissez un lieu')
 $('#dawn').style.opacity=target===6?1:0
 sky.style.setProperty('--night',target===6?0:(target-1)*.22)
 sky.classList.toggle('xray',vision&&target!==6)
 main.classList.toggle('xray',vision&&target!==6)
 $('#vision').setAttribute('aria-pressed',vision)
 pan.querySelectorAll('button').forEach((b,i)=>{
  let k=i+1;b.hidden=target===6;b.classList.toggle('done',visited.has(k));b.classList.toggle('selected',k===target)
  const html='<span>'+(visited.has(k)?'✓ ':'')+(vision?tech()[k]:loc[k])+'</span>'
  if(b.innerHTML!==html)b.innerHTML=html; b.setAttribute('aria-label',loc[k]+' · '+names[k])
 })
 $('.clock').textContent='Marrakech   /   '+times[target]+'   ·   '+loc[target]
 $('#hud h1').textContent=names[target]
 $('#hud p').textContent=cues()[target]
 $('#tour').textContent=target===6?tr('Meet Ilyass','Mon parcours')+' ↗':tr('Explore','Explorer')+' ↗'
 $('#compass span').textContent='0'+target+' / 06'
 $('#stage').textContent=tr('Visited ','Visités ')+visited.size+' / 5'
 if(center)sky.scrollTo({left:pan.clientWidth*(target===6?.77:points[target][0]/100)-sky.clientWidth/2,behavior:reduce.matches?'instant':'smooth'})
}
function shift(d){target=(target-1+d+6)%6+1;paint()}
$('#next').onclick=()=>shift(1);$('#prev').onclick=()=>shift(-1)
$('#tour').onclick=()=>go(starts[target])
$('#citylink').onclick=()=>go(0)
$('#stage').onclick=()=>page?advance():modal('menu')
function advance(){target=Math.min(6,chapter()+1);go(0)}
const book=$('#book'),t=tr
let radius=500,minute=4,channel=1,matched=false,topic=1
function heading(k,field,lead){
 return '<div class="headline"><small>0'+k+' / '+field+'</small><h1>'+names[k]+'</h1><div class="lead">'+lead+'</div></div>'
}
function detail(title,body){return '<div><h3>'+title+'</h3><p>'+body+'</p></div>'}
function button(key,label,on=false){return '<button data-do="'+key+'" aria-pressed="'+on+'">'+label+'</button>'}
function summary(k){
 const [stack,repo]=[[],['Next.js · TypeScript · FastAPI · PostGIS'],['Python · WNTR · pandas · scikit-learn','aqua-sentinel'],['Kafka · Spark Structured Streaming · Iceberg','nerve'],['Odoo · PostgreSQL · dbt · Streamlit','money-trail'],['Flask · LangChain · ChromaDB · Groq','odoo-genai-assistant']][k]
 return '<div class="credits"><div><small>'+t('Built with','Technologies')+'</small><p>'+stack+'</p></div><button data-do="tech">Owl Vision ↗</button>'+(repo?'<a target="_blank" rel="noopener" href="https://github.com/ilyass74/'+repo+'">GitHub ↗</a>':'<small>'+t('Private project','Projet privé')+'</small>')+'</div><div class="exit"><button data-do="sky">← Marrakech</button><button data-do="next">'+t('Next stop','Étape suivante')+' · '+places()[k+1]+' →</button></div>'
}
function medina(){
 return atlas()+
 '<div class="walk"><div><small>'+t('Around Me · sample distances','Autour de moi · distances fictives')+'</small><h2>'+t('How far would you walk?','Jusqu’où iriez-vous à pied ?')+'</h2><div class="choices">'+[250,500,1000].map(n=>button('r'+n,n+' m',n===radius)).join('')+'</div></div><div class="itinerary" aria-live="polite">'+[t('Bakery','Boulangerie'),t('Courtyard café','Café avec patio'),t('Pottery workshop','Atelier de poterie')].map((name,i)=>'<div class="'+([180,420,780][i]<=radius?'near':'far')+'"><b>0'+(i+1)+'</b>'+name+'<strong>'+[180,420,780][i]+' m</strong></div>').join('')+'<p>'+t('In range','Dans le rayon')+' · '+[180,420,780].filter(n=>n<=radius).length+'/3 · '+(radius<420?t('The café is outside this radius. Try 500 m.','Le café est hors de ce rayon. Essayez 500 m.'):t('The café is 420 m away.','Le café est à 420 m.'))+'</p></div></div>'+
 '<div class="columns">'+detail(t('Why distance matters','Pourquoi la distance compte'),t('A recommendation across town is little help on a short break. With permission, the app sends the visitor’s location to my API. PostGIS filters the search radius and sorts the results by distance.','Une adresse à l’autre bout de la ville aide peu pendant une pause. Avec autorisation, mon API reçoit la position. PostGIS filtre les adresses dans le rayon demandé et les classe par distance.'))+
 detail('Rafiq & Rafika',t('The companions draw on curated local content. I linked cultural notes to their sources for review. The Darija feature gives visitors phrases they can say aloud, like “Lma, afak” for “Water, please.”','Les compagnons utilisent des contenus locaux sélectionnés. J’ai relié les notes culturelles à leurs sources pour faciliter la validation. Le module darija propose des expressions utiles comme « Lma, afak » pour demander de l’eau.'))+
 detail('Explore Together',t('Friends can shortlist stops and vote privately. This gives a group a way to decide where to go without one person having to choose for everyone.','Les amis peuvent présélectionner des lieux puis voter en privé. Le groupe choisit ainsi sa prochaine étape sans laisser une seule personne décider pour tous.'))+'</div>'
}
function water(){
 const flows=field.leak?[1,1.03,1.64,1.68,1.65,1.66]:[1,1.03,1.01,1.02,1,1.01],p=field.leak?[12,12,11.88,11.86,11.85,11.87]:[12,12,12,12,12,12]
 let streak=0
 flows.slice(0,minute+1).forEach((f,i)=>streak=f>=1.5&&p[i]<=11.9?streak+1:0)
 const path=flows.map((f,i)=>(i?'L':'M')+(28+i*110)+' '+(200-214*(f-1))).join(' ')
 return heading(2,t('Water networks · Leak detection','Réseaux d’eau · Détection de fuites'),t('I built a simulator to test how quickly a water operator could spot a hidden leak from changes in flow and pressure.','J’ai conçu un simulateur pour mesurer le délai de détection d’une fuite invisible à partir du débit et de la pression.'))+
 pipework()+'<div class="watergrid"><div class="monitor"><small>'+t('Simulated inlet flow · L/s','Débit entrant simulé · L/s')+'</small><svg viewBox="0 0 610 246" role="img" aria-label="'+t('Flow rises at minute two','Le débit augmente à la deuxième minute')+'"><path d="M28 200H578M28 150H578M28 40H578" stroke="#336273"/><path d="M28 93H578" stroke="#efc682" stroke-dasharray="5 5"/><text x="28" y="82">1.50</text><path d="'+path+'" stroke="#73ebda" fill="none" stroke-width="4"/>'+flows.map((f,i)=>'<circle cx="'+(28+i*110)+'" cy="'+(200-214*(f-1))+'" r="'+(minute===i?10:4)+'" fill="'+(minute===i?'#ffd497':'#76dbcd')+'"/><text x="'+(12+i*110)+'" y="235">0'+i+'m</text>').join('')+'</svg><label>'+t('Move through the readings','Parcourir les mesures')+'<input id="scrub" type="range" min="0" max="5" value="'+minute+'"></label></div>'+
 '<div class="readout" aria-live="polite"><small>'+t('Minute','Minute')+' 0'+minute+'</small><h2>'+(streak>=3?t('Leak alert','Alerte fuite'):streak?t('Watching','À surveiller'):t('Normal','Normal'))+'</h2><b>'+flows[minute].toLocaleString(fr?'fr':'en',{minimumFractionDigits:2,maximumFractionDigits:2})+' L/s &nbsp; / &nbsp; '+p[minute].toFixed(2)+' m</b><p>'+t('Abnormal readings in a row','Mesures anormales de suite')+' · '+streak+'</p><p>'+t('Flow must rise by 0.50 L/s and pressure head must fall by 0.10 m for three readings. With the leak active, the first alert comes at minute four.','Le débit doit augmenter de 0,50 L/s et la hauteur de pression baisser de 0,10 m sur trois relevés. Fuite active, la première alerte arrive à la minute quatre.')+'</p></div></div>'+
 '<div class="research"><div>'+detail(t('Would a model catch more leaks?','Un modèle détecte-t-il plus de fuites ?'),t('I generated hydraulic scenarios with WNTR and compared rules, water balances and machine learning. The chart shows two model versions on 64 simulated days. The slider above illustrates the rule alone.','J’ai simulé des scénarios hydrauliques avec WNTR et comparé règles, bilans et apprentissage automatique. Le graphique compare deux versions sur 64 jours simulés. Le curseur illustre uniquement la règle.'))+
 detail(t('31 of 32 detected','31 fuites sur 32 détectées'),t('V2 detected 31 leaks, but only 15 within five minutes. That gap is why I track detection time and false alarms alongside coverage. The original repository is called AQUA Sentinel.','La V2 a repéré 31 fuites, dont seulement 15 en cinq minutes. Je suis donc aussi les délais et les fausses alertes. Le dépôt initial porte le nom AQUA Sentinel.'))+'</div><img loading="lazy" src="assets/results.png" alt="AQUA Sentinel · V1 / V2"></div>'
}
function network(){
 const data=[[40,39,41,42,42,40],[40,41,39,field.spike?620:40,41,40],[41,39,41,39,40,40]]
 return '<div class="invest">'+heading(3,t('Network incident investigation','Investigation d’incidents réseau'),t('When a connection slows down, an average can hide who was affected. I built NERVE to trace an alert back to the individual measurements behind it.','Quand une connexion ralentit, une moyenne peut masquer les utilisateurs touchés. J’ai créé NERVE pour relier chaque alerte aux mesures qui la justifient.'))+'<div class="signal"><small>'+t('Incident replay · synthetic data','Relecture d’incident · données simulées')+'</small><h2>'+t('Trace a round trip.','Suivre un aller-retour.')+'</h2><p>'+t('Select a row to inspect the round-trip time.','Choisissez une ligne pour examiner le temps aller-retour.')+'</p>'+
 button('spike',field.spike?t('Remove latency spike','Retirer le pic'):t('Inject latency','Injecter une latence'),field.spike)+data.map((row,i)=>'<button data-do="probe'+i+'" class="probe" aria-pressed="'+(i===channel)+'"><b>'+String.fromCharCode(i+65)+'</b><svg viewBox="0 0 300 60"><polyline points="'+row.map((n,j)=>[j*58+4,54-n*.078].join(',')).join(' ')+'" fill="none" stroke="currentColor" stroke-width="2.5"/></svg><strong>'+Math.max(...row)+' ms</strong></button>').join('')+
 '<div class="observation" aria-live="polite"><small>'+t('Probe','Sonde')+' '+String.fromCharCode(65+channel)+'</small><p>'+data[channel].join(' → ')+' ms</p>'+(channel===1&&field.spike?t('B reaches 620 ms and returns to 41 ms. Compare A and C before assuming a network-wide outage.','B atteint 620 ms puis revient à 41 ms. Comparez A et C avant de conclure à une panne générale.'):t('The readings stay close to 40 ms. There is no matching spike here.','Les mesures restent proches de 40 ms. Aucun pic comparable sur cette sonde.'))+'</div></div></div>'+
 '<div class="sequence">'+detail('01 / Kafka',t('I keep raw messages with their offsets so the original evidence stays traceable.','Je conserve les messages bruts avec leurs offsets pour retrouver les observations initiales.'))+detail('02 / Spark',t('I remove duplicates before grouping events into time windows. Repeated deliveries could otherwise inflate an incident.','Je déduplique les événements avant de les regrouper par fenêtre temporelle. Une nouvelle livraison pourrait sinon amplifier un incident.'))+detail('03 / Iceberg',t('I link each summary back to the data. In a separate project test with delays and duplicates, 1,100 messages yielded 1,000 unique events.','Je relie les synthèses aux données. Dans un test distinct avec retards et doublons, 1 100 messages ont donné 1 000 événements uniques.'))+'</div><img loading="lazy" class="console" alt="NERVE · Observation console" src="assets/nerve.png">'
}
function money(){
 const row=(a,b,c)=>'<div class="line"><b>'+a+'</b><span>'+b+'</span><strong>'+c+'</strong></div>'
 return heading(4,t('Financial controls · Odoo','Contrôle financier · Odoo'),t('An invoice records a sale. To find out what a customer still owes, I built Money Trail to match invoices to payments and keep the evidence for each decision.','Une facture enregistre une vente. Pour connaître le reste à payer, j’ai créé Money Trail afin de rapprocher factures et paiements et de conserver les justificatifs de chaque décision.'))+
 '<div class="ledger"><div><small>'+t('Souk · Sample account','Souk · Compte fictif')+'</small><h2>'+t('The lantern seller','Le marchand de lanternes')+'</h2>'+
 row('S17',t('Lanterns · Invoice','Lanternes · Facture'),'850 MAD')+row('P01',t('Payment allocated','Paiement affecté'),'−600 MAD')+row('P02',matched?t('Transfer allocated','Virement affecté'):t('Transfer pending','Virement en attente'),(matched?'−':'')+'250 MAD')+
 '<div class="balance" aria-live="polite">'+t('Outstanding','Solde dû')+'<b>'+(matched?'0':'250')+' MAD</b></div></div><div class="review"><small>'+t('Review · Transfer P02','Contrôle · Virement P02')+'</small><h3>'+t('Reference S17','Référence S17')+'</h3><p>'+(matched?t('Both payments are linked to S17. The original invoice is unchanged. Undo the match to see the outstanding amount return.','Les deux paiements sont affectés à S17. La facture reste intacte. Annulez le rapprochement pour retrouver le solde précédent.'):t('The transfer has the same reference as the invoice. It will only reduce the balance once it is linked.','La référence correspond à la facture. Le virement ne réduira le solde qu’après affectation.'))+'</p>'+button('match',matched?t('Undo match','Annuler le rapprochement'):t('Match transfer →','Affecter le virement →'),matched)+'</div></div>'+
 '<div class="columns">'+detail(t('Why I built it','Le besoin'),t('While working on Odoo migrations, I handled data from different business systems. I wanted a way to explain each balance down to the source record.','Lors de migrations Odoo, j’ai manipulé des données provenant de plusieurs systèmes. Je voulais pouvoir justifier chaque solde en remontant à la pièce source.'))+
 detail(t('What I built','Ma réalisation'),t('Python validates incoming records. PostgreSQL and dbt calculate balances. A Streamlit interface brings the documents and human review history together.','Python valide les lignes importées. PostgreSQL et dbt calculent les soldes. Une interface Streamlit réunit les pièces et l’historique des contrôles.'))+
 detail(t('Local validation','Validation locale'),t('I imported 89 records and passed 21 dbt tests in a local run. This example uses invented amounts so visitors can explore the logic safely.','J’ai importé 89 enregistrements et réussi 21 tests dbt en local. Les montants présentés ici sont fictifs.'))+'</div>'
}
function assistant(){
 const q=[t('How many lanterns are in stock?','Combien de lanternes reste-t-il ?'),t('How long do customers have to return a lantern?','Quel est le délai de retour pour une lanterne ?')]
 const doc=topic===1
 return heading(5,t('Business assistant · ERP & document search','Assistant métier · ERP et recherche documentaire'),t('I built an assistant that answers business questions by checking Odoo for current records and searching company documents for written policies.','J’ai développé un assistant qui consulte les données à jour dans Odoo et recherche les procédures dans les documents de l’entreprise.'))+
 '<div class="workbench"><div class="chat"><small>'+t('Try a question · Fictional shop','Choisir une question · Boutique fictive')+'</small><div class="choices">'+q.map((a,i)=>button('ask'+i,a,i===topic)).join('')+'</div><div class="answer" aria-live="polite"><small>Odoo GenAI</small><h2>'+(doc?t('Customers have 14 days after purchase.','Les clients ont 14 jours après l’achat.'):t('Seven lanterns are available.','Sept lanternes sont disponibles.'))+'</h2><p>'+(doc?t('I found the return period in the shop’s written policy. The stock record has no information about returns.','Le règlement de la boutique précise le délai. La fiche de stock ne contient aucune règle de retour.'):t('The inventory shows nine units on hand and two reserved. The assistant checks the stock record because availability changes with sales.','Le stock indique neuf unités présentes et deux réservées. L’assistant consulte cette fiche car les ventes modifient la disponibilité.'))+'</p></div></div>'+
 '<div class="evidence"><small>'+t('Evidence · sample data','Source · données fictives')+'</small><h3>'+(doc?t('Returns.pdf · § 2','Retours.pdf · § 2'):'Odoo · SKU L07')+'</h3><blockquote>'+(doc?t('“Return items within 14 days of purchase with the original receipt.”','« Les retours sont possibles dans les 14 jours suivant l’achat, sur présentation du ticket. »'):t('On hand 9  −  Reserved 2  =  Available 7','En stock 9  −  Réservées 2  =  Disponibles 7'))+'</blockquote><small>'+t('How it was found','Méthode de recherche')+'</small><p>'+(doc?t('Document retrieval → ChromaDB → relevant passage','Recherche documentaire → ChromaDB → passage pertinent'):t('Inventory tool → Odoo XML-RPC → stock record','Outil de stock → Odoo XML-RPC → fiche produit'))+'</p></div></div>'+
 '<div class="columns">'+detail(t('Why I built it','Le besoin'),t('People working in an ERP also need information stored outside it. I wanted one place to ask a question without already knowing where to search.','Les utilisateurs d’un ERP ont aussi besoin de documents externes. Je voulais leur permettre de poser une question sans savoir où chercher.'))+
 detail(t('How the project works','Fonctionnement'),t('I connected Flask and LangChain to Odoo tools for stock, sales and invoices. For documents, I index passages with Hugging Face embeddings, retrieve the two closest passages and give them to the model.','J’ai relié Flask et LangChain aux outils Odoo de stock, ventes et facturation. Pour les documents, j’indexe les passages avec des embeddings Hugging Face et transmets les deux extraits les plus proches au modèle.'))+
 detail(t('What this demo shows','Limites de la démo'),t('Switch questions to compare the evidence. This offline example uses two scripted answers. It makes no live model or ERP requests.','Changez de question pour comparer les sources. Cette démonstration hors ligne utilise deux réponses préparées, sans appel à un modèle ni à un ERP.'))+'</div>'
}
function renderCase(k,refresh=false){
 const pos=book.scrollTop
 const openDetails=refresh?Array.from(book.querySelectorAll('details'),d=>d.open):[]
 book.dataset.k=k
 book.classList.toggle('technical',vision && k<6)
 const extras=[null,productNotes,comparison,traceEvent,ledgerNotes,retrieval]
 book.innerHTML=k===6?deskView():'<div class="sheet">'+(vision?lens(k):'')+[null,medina,water,network,money,assistant][k]()+extras[k]()+notebook(k)+summary(k)+'</div>'
 if(vision && k<6){
  const instrument=book.querySelector(['','.walk','.hydro','.signal','.ledger','.evidence'][k])
  instrument.insertAdjacentHTML('afterend',annotatedLens(k))
 }
 book.querySelectorAll('details').forEach((d,i)=>{if(openDetails[i])d.open=true})
 $('#vision').hidden=k===6
 $('#vision').setAttribute('aria-pressed',String(vision))
 $('#vision').textContent=vision?t('Experience mode','Mode expérience'):'Owl Vision'
 book.scrollTop=refresh?pos:0
 if(refresh)book.firstElementChild.style.animation='none';if(!refresh)book.focus({preventScroll:true})
}
book.onclick=e=>{
 const b=e.target.closest('[data-do]')
 if(!b)return
 const a=b.dataset.do
 if(a==='tech')return toggleLens()
 if(a==='profile')return modal('profile')
 if(a==='leak')field.leak=!field.leak
 if(a==='spike')field.spike=!field.spike
 if(a==='phrase')field.phrase=!field.phrase
 if(a==='vote')field.votes=!field.votes
 if(a.startsWith('screen'))field.screen=Number(a.slice(6))
 if(a.startsWith('desk'))field.desk=Number(a.slice(4))
 if(a.startsWith('model'))field.version=Number(a.slice(5))
 if(a==='sky')return go(0)
 if(a==='next')return advance()
 if(a.startsWith('r'))radius=+a.slice(1)
 if(a.startsWith('probe'))channel=+a.slice(-1)
 if(a==='match'){matched=!matched;field.reviews.push(matched)}
 if(a.startsWith('ask'))topic=+a.slice(-1)
 renderCase(chapter(),true)
 book.querySelector('[data-do="'+a+'"]')?.focus({preventScroll:true})
}
book.onchange=e=>{
 if(e.target.id!=='screen-picker')return
 field.screen=Number(e.target.value)
 renderCase(1,true)
 book.querySelector('#screen-picker').focus({preventScroll:true})
}
book.oninput=e=>{
 if(e.target.id!=='scrub')return
 minute=+e.target.value
 const fresh=document.createElement('div');fresh.innerHTML=water()
 if(vision){book.querySelector('.lens').outerHTML=lens(2);book.querySelector('.annotation').outerHTML=annotatedLens(2)}
 for(const sel of ['.readout','.monitor svg'])book.querySelector(sel).replaceWith(fresh.querySelector(sel))
}

$('#homeCity').onclick=()=>go(0)
function controls(){
 $('#lang').textContent=fr?'EN':'FR';$('#menu').textContent=tr('Chapters','Chapitres');$('#sound').textContent=audio?tr('Sound on','Son actif'):tr('Sound off','Son coupé')
 $('#about').textContent=tr('Recruiter','Recruteur')
 $('#close').setAttribute('aria-label',tr('Close','Fermer'))
 $('#prev').setAttribute('aria-label',tr('Previous place','Lieu précédent'))
 $('#next').setAttribute('aria-label',tr('Next place','Lieu suivant'))
 $('#vision').textContent=vision?tr('Experience mode','Mode expérience'):'Owl Vision'
 $('#pin').textContent=tr('Inspect fountain','Voir la fontaine')
 $('#filmprofile').textContent=tr('Recruiter ↗','Recruteur ↗')
 $('#skip').textContent=tr('Skip intro ↗','Passer ↗')
 $('#back').textContent=page?tr('← Back','← Retour'):tr('↺ Replay','↺ Revoir')
 $('#stage').textContent=page?'0'+chapter()+' / 06  ·  '+names[chapter()]:'Marrakech'
 $('#plot text').textContent=tr('FLOW · L/s','DÉBIT · L/s')
}
function orient(){
 $('#back').textContent=page?tr('← Back','← Retour'):tr('↺ Film','↺ Film')
 $('#citylink').hidden=!page
 $('#citylink').textContent=tr('↑ City','↑ Ville')
 $('#stage').textContent=page===16?tr('Profile','Profil'):tr('Next stop →','Étape suivante →')
 $('#stage').onclick=()=>page===16?modal('profile'):page?advance():modal('menu')
 if(!page)paint(false)
}
function draw(i){
 controls()
 orient()
 if(i)renderCase(chapter())
 else paint()
}
function go(i){
 if(i===undefined)return
 clearTimeout(delay)
 page=i
 const k=chapter()
 if(k){target=k;if(k<=5)visited.add(k)}
 book.hidden=!(k>=1&&k<=6)
 main.className=!book.hidden?'reading':i?'open '+['','gate','lab','net','bill','ai','desk'][k]:'map'
 main.style.setProperty('--loc',(points[k]?.[0]||50)+'%')
 sky.inert=!!i
 hud.hidden=$('#hero').hidden=!!i
 story.hidden=panel.hidden=$('#plot').hidden=$('#pin').hidden=true
 locked=true
 controls();orient()
 if(!i)paint()
 delay=setTimeout(()=>{
  story.hidden=true;draw(i,!!i);locked=false
 },!reduce.matches&&i===16?450:0)
 ambience()
 try{history.replaceState(null,'','#'+slugs[k])}catch{}
}
function back(){
 if(!v.hidden)return stop()
 if(!page)return play()
 go(({3:1,4:1,6:4,9:8,11:10,13:12,15:14})[page]||0)
}
$('#back').onclick=back
function iris(){
 if(!reduce.matches){
 const cover=document.createElement('div')
 cover.style.cssText='position:absolute;inset:0;pointer-events:none;z-index:5;background:#040711 url(assets/end.webp) 57% 46% / cover'
 main.append(cover)
 const anim=cover.animate([{clipPath:'circle(110vmax at 57% 46%)',opacity:1},{clipPath:'circle(18vmax at 57% 46%)',opacity:.98,offset:.54},{clipPath:'circle(0 at 57% 46%)',opacity:0}],{duration:1100,easing:'ease-in-out'})
 anim.onfinish=()=>cover.remove()
 }
 stop()
}
const portraitFilm = matchMedia('(orientation: portrait) and (max-width: 900px)')
// Horizontal subject centres measured against the original landscape frames.
const filmCentres = [[0,.615], [1.2,.63], [2.4,.62], [3.6,.55], [4.5,.52], [5.2,.51], [6,.45], [6.7,.46], [7.2,.565], [10.08,.565]]
let frameHandle
function framePortraitFilm(time) {
 if (!portraitFilm.matches || v.hidden || !v.videoWidth) return
 const fraction = Math.min(1, v.clientWidth * v.videoHeight / (v.clientHeight * v.videoWidth))
 const next = filmCentres.findIndex(([seconds]) => seconds > time)
 let centre = filmCentres.at(-1)[1]
 if (next > 0) {
  const [t0, x0] = filmCentres[next - 1], [t1, x1] = filmCentres[next]
  const f = (time - t0) / (t1 - t0)
  centre = x0 + (x1 - x0) * f * f * (3 - 2 * f)
 }
 const offset = fraction < 1 ? (centre - fraction / 2) / (1 - fraction) : .5
 main.style.setProperty('--film-focus', Math.max(0, Math.min(1, offset)) * 100 + '%')
 main.style.setProperty('--film-progress', String(v.duration > 0 ? Math.min(1, time / v.duration) : 0))
}
function followFilm() {
 if (frameHandle != null) v.cancelVideoFrameCallback(frameHandle)
 frameHandle = undefined
 if (v.hidden || !portraitFilm.matches) return
 framePortraitFilm(v.currentTime)
 if (!v.requestVideoFrameCallback) return
 const update = (_, frame) => {
  framePortraitFilm(frame.mediaTime)
  if (!v.hidden && portraitFilm.matches) frameHandle = v.requestVideoFrameCallback(update)
 }
 frameHandle = v.requestVideoFrameCallback(update)
}
portraitFilm.addEventListener('change', followFilm)
v.addEventListener('loadedmetadata', () => framePortraitFilm(v.currentTime))
v.addEventListener('timeupdate', () => { if (!v.requestVideoFrameCallback) framePortraitFilm(v.currentTime) })
function stop(){clearTimeout(guard);v.pause();v.hidden=true;followFilm();$('#skip').hidden=true;$('#filmprofile').hidden=true;$('#ui').inert=false;$('#ui').hidden=false;try{sessionStorage.setItem('unseen-played','1')}catch{}}
function play(){v.currentTime=0;v.hidden=false;main.style.setProperty('--film-progress','0');followFilm();$('#skip').hidden=false;$('#filmprofile').hidden=false;$('#ui').inert=true;$('#ui').hidden=true;guard=setTimeout(stop,5500);v.play().catch(stop)}
$('#filmprofile').onclick=()=>{stop();modal('profile')};$('#skip').onclick=stop;v.onended=iris;v.onplaying=()=>clearTimeout(guard);v.onerror=()=>{stop();$('#back').hidden=!page}
v.onwaiting=()=>{clearTimeout(guard);guard=setTimeout(stop,5000)}
let flow
function ambience(){
 if(flow){flow.stop();flow=null}if(!audio||page<8||page>9)return
 const a=audio
 {
 let b=a.createBuffer(1,a.sampleRate*3,a.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*.055
 flow=a.createBufferSource();let filter=a.createBiquadFilter();flow.buffer=b;flow.loop=true;filter.type='bandpass';filter.frequency.value=1800;flow.connect(filter).connect(a.destination);flow.start()
 }

}
$('#sound').onclick=()=>{if(audio){audio.close();audio=null}else{audio=new AudioContext();audio.resume()}controls();orient();v.muted=!audio;ambience()}
function modal(which){
 const jump=(i,label)=>'<button class="jump" data-to="'+i+'">'+label+'</button>'
 const projects=names.map((name,i)=>jump(starts[i],'<small>0'+i+'</small>'+name)).join('')
 const en=tr
 const stacks=['','Next.js → FastAPI → PostGIS','WNTR → pandas → scikit-learn','Kafka → Spark → Iceberg','Odoo → PostgreSQL → dbt → Streamlit','Flask → LangChain → Odoo / ChromaDB']
 const note='<p>'+en('Explore five independent projects through a fictional timeline in Marrakech. Select a landmark or scroll to follow the route. All interactive readings and transactions are simulated.','Cinq projets indépendants au fil d’une nuit imaginaire à Marrakech. Sélectionnez un lieu ou faites défiler le parcours. Mesures et transactions interactives sont simulées.')+'</p>'
 let html=''
 if(which==='menu')html='<h2>'+en('Chapters','Chapitres')+'</h2>'+note+jump('profile',en('Recruiter overview ↗','Profil recruteur ↗'))+projects
 else html='<small>EMSI · Marrakech</small><h2>Ilyass Chakir</h2>'+contact()+'<p>'+en('Fifth-year Data & AI engineering student seeking a 4–5 month final-year internship in Casablanca or Marrakech from 1 February 2027.','Élève ingénieur en cinquième année Data et IA. Je cherche un stage PFE à Casablanca ou Marrakech, de 4 à 5 mois à partir du 1er février 2027.')+'</p><h3>B Tel Bureautique · 2025</h3><p>'+en('After my Odoo internship I continued as a freelancer. I worked with restaurants, suppliers and riads on CRM, billing, inventory, data migration and training.','Après mon stage Odoo, j’ai poursuivi la collaboration en freelance. J’ai accompagné restaurants, fournisseurs et riads sur le CRM, la facturation, les stocks, la migration et la formation.')+'</p><h3>'+en('Tools & training','Outils et formations')+'</h3><p>Python · SQL · TypeScript · Kafka · Spark · dbt · Airflow · Docker · PostGIS · RAG</p><p>2026 — Data Science (Udemy) · Introduction to Big Data (UC San Diego) · Introduction to NoSQL Databases (IBM) · Using Python to Access Web Data (University of Michigan)</p><h3>'+en('Selected work','Projets')+'</h3>'+names.slice(1,6).map((n,k)=>jump(starts[k+1],n)+'<code>'+stacks[k+1]+'</code>').join('')
 article.innerHTML=html;article.querySelector('h2').id='dialog-title';dialog.showModal();dialog.scrollTop=0
 article.querySelectorAll('[data-to]').forEach(b=>b.onclick=()=>{dialog.close();if(b.dataset.to==='profile')modal('profile');else go(+b.dataset.to)})
}
function toggleLens(){
 if(chapter()===6)return modal('profile')
 vision=!vision
 if(page)renderCase(chapter(),true)
 else paint(false)
 $('#vision').textContent=vision?t('Experience mode','Mode expérience'):'Owl Vision'
}
$('#menu').onclick=()=>modal('menu');$('#vision').onclick=toggleLens;$('#about').onclick=()=>modal('profile');$('#close').onclick=()=>dialog.close()
$('#lang').onclick=()=>{fr=!fr;document.documentElement.lang=fr?'fr':'en';if(!locked){if(page){controls();orient();renderCase(chapter(),true)}else draw(0,false)};try{localStorage.lang=fr?'fr':'en'}catch{}}

function navigate(forward){
 if(locked||dialog.open||!v.hidden)return
 if(!page){if(forward)go(starts[target]);else shift(-1);return}
 if(!forward)return back()
 if(page===16)return
 if(!book.hidden)return
}
document.onkeydown=e=>{if(dialog.open)return;if(!book.hidden){if(e.key==='Escape')go(0);return}if(!page&&v.hidden&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();shift(e.key==='ArrowRight'?1:-1);return}if(e.key==='Escape'&&(page||!v.hidden))back();else if(['ArrowDown','ArrowUp'].includes(e.key)&&!e.repeat){e.preventDefault();navigate(e.key==='ArrowDown')}}
let last=0,y,touchX
addEventListener('wheel',e=>{
 if(!book.hidden||dialog.open||!v.hidden||Math.abs(e.deltaY)<5)return
 const now=performance.now(),prev=last;last=now
 if(now-prev<200||story.contains(e.target)&&story.scrollHeight>story.clientHeight+2)return
 navigate(e.deltaY>0)
},{passive:true})
main.ontouchstart=e=>{y=e.touches[0].clientY;touchX=e.touches[0].clientX}
main.ontouchend=e=>{if(!book.hidden||dialog.open||!v.hidden)return;
 const dx=e.changedTouches[0].clientX-touchX,dy=e.changedTouches[0].clientY-y
 if(!page&&Math.abs(dx)>52&&Math.abs(dx)>Math.abs(dy)*1.3){shift(dx<0?1:-1);return}
 if(story.contains(e.target)&&story.scrollHeight>story.clientHeight+2)return;const d=y-e.changedTouches[0].clientY;if(Math.abs(d)>56)navigate(d>0)}
let seen=false;try{seen=sessionStorage.getItem('unseen-played');fr=localStorage.lang==='fr'}catch{}
document.documentElement.lang=fr?'fr':'en'

const recruiterRoute=location.hash==='#recruiter'
const start=slugs.indexOf(location.hash.slice(1))
go(starts[start]||0)
if(recruiterRoute)modal('profile');else if(start<1&&!seen&&!reduce.matches)play()
window.onhashchange=()=>{const i=slugs.indexOf(location.hash.slice(1));if(i>=0){stop();go(starts[i])}}
