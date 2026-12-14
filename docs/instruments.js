function specimen(src,alt,captionText){
 return '<details class="specimen"><summary>'+alt+'</summary><img class="facsimile" loading="lazy" src="assets/'+src+'" alt="'+alt+'"><p>'+captionText+'</p></details>';
}
function traceEvent(){
 const probe=String.fromCharCode(65+channel);
 const value=[42,field.spike?620:40,39][channel];
 const object=probe+'-03';
 const steps=[
 ['Kafka · Bronze',t('Two arrivals','Deux arrivées'),t('Offsets 103 and 109 both carry event','Les offsets 103 et 109 transportent le même événement')+' '+object+'.'],
 ['Spark · Silver',t('One observation','Une observation'),t('Group both arrivals by their stable event ID. The later delivery contributes zero extra measurements.','Regrouper les livraisons par identifiant stable. La seconde ne produit aucune mesure supplémentaire.')],
 ['Iceberg · Gold',value+' ms',t('The event belongs to the 22:30 window. Its round-trip time contributes once to the window statistics.','Cet événement appartient à la fenêtre de 22 h 30. Son aller-retour contribue une seule fois aux statistiques.')]];
 return `<section class="folio eventfile"><small>${t('Synthetic event trace','Trace d’événement fictive')} / ${object}</small><h2>${t('Follow one observation','Suivre une observation')}</h2><div class="trace-stages">${steps.map(([name,measure,body])=>`<details><summary><small>${name}</small><strong>${measure}</strong></summary><p>${body}</p></details>`).join('')}</div></section>`;
}
function retrieval(){
 const steps=topic?[
 [t('Ingest','Importer'),'PDF',t('Read the shop policy as text.','Lire le règlement de la boutique sous forme de texte.')],
 [t('Split','Découper'),'800 / 100',t('Keep 100 overlapping characters between successive 800-character chunks.','Conserver un chevauchement de 100 caractères entre passages de 800 caractères.')],
 [t('Embed','Encoder'),'BGE',t('Represent passages with BAAI/bge-small-en-v1.5 and persist their vectors in ChromaDB.','Encoder les passages avec BAAI/bge-small-en-v1.5 puis conserver leurs vecteurs dans ChromaDB.')],
 [t('Retrieve','Rechercher'),'Top 2',t('Embed the question and select the two nearest passages. The example return clause supplies the answer context.','Encoder la question et sélectionner les deux passages les plus proches. La clause de retour fournit ici le contexte de la réponse.')],
 [t('Answer','Répondre'),'Groq',t('The application sends context to the language model. The local exhibit displays the prepared answer and its source.','L’application transmet le contexte au modèle de langage. Cette démonstration affiche une réponse préparée et sa source.')]]:
 [['Flask',t('Question','Question'),t('Receive the stock question in the chat endpoint.','Recevoir la question sur le stock via le point d’entrée de conversation.')],['LangChain',t('Tool selection','Choix d’outil'),t('The agent exposes structured Odoo tools alongside document search.','L’agent dispose d’outils Odoo structurés et de recherche documentaire.')],['XML-RPC','L07',t('Read the sample stock record. Nine on hand minus two reserved leaves seven available.','Lire le stock fictif. Neuf unités présentes moins deux réservées laissent sept unités disponibles.')]];
 return `<section class="folio"><small>${t('Source notebook','Carnet des sources')}</small><h2>${topic?t('From page to passage','De la page au passage'):t('From question to record','De la question à la fiche')}</h2><div class="trace-stages">${steps.map(([name,id,body])=>`<details><summary><small>${id}</small><strong>${name}</strong></summary><p>${body}</p></details>`).join('')}</div>${specimen('assistant-ui.webp',t('Original chat interface','Interface de conversation originale'),t('Local rendering of the repository template before a question is submitted.','Rendu local du modèle d’interface du dépôt avant envoi d’une question.'))}</section>`;
}
function annotatedLens(k){
 const rows=(pairs)=>'<dl class="register">'+pairs.map(([a,b])=>'<div><dt>'+a+'</dt><dd>'+b+'</dd></div>').join('')+'</dl>';
 const label=t('Inspect the transformation','Examiner la transformation');
 const data=[null,
 [[t('Consent','Consentement'),t('Local sample coordinates','Coordonnées fictives locales')],['PostGIS',t('Distance ≤ ','Distance ≤ ')+radius+' m'],[t('Admitted places','Lieux retenus'),[180,420,780].filter(m=>m<=radius).join(' m · ')+' m']],
 [['WNTR','R → T → LA / LB'],[t('Sensor','Capteur'),t('Inlet · minute ','Entrée · minute ')+minute],[t('Detection rule','Règle de détection'),'ΔQ ≥ 0.50 L/s · ΔH ≤ −0.10 m · ×3']],
 [['Bronze','partition 0 · offsets 103 / 109'],['Silver',String.fromCharCode(65+channel)+'-03 × 1'],['Gold','22:30 · '+[42,field.spike?620:40,39][channel]+' ms']],
 [['Odoo','S17 · 850 MAD'],[t('Allocations','Affectations'),matched?'P01 + P02':'P01'],['SQL',matched?'850 − 600 − 250 = 0 MAD':'850 − 600 = 250 MAD']],
 topic?[['ChromaDB','BAAI/bge-small-en-v1.5'],[t('Retrieval','Recherche'),'k = 2'],[t('Context','Contexte'),t('Returns.pdf · §2','Retours.pdf · §2')]]:[['Odoo','L07'],['XML-RPC',t('Stock record','Fiche de stock')],[t('Availability','Disponibilité'),'9 − 2 = 7']]];
 return '<div class="annotation"><small>'+label+'</small>'+rows(data[k])+'</div>';
}
