/* Microsoft Clarity · SettleLift existing project ze2d5b2ixy */
(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src='https://www.clarity.ms/tag/'+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)})(window,document,'clarity','script','ze2d5b2ixy');
let siteLocale='en',workflowIndex=0;
const workflowCopy=[
{en:['01 · Capture & follow up','A lead should create work, not disappear.','The prototype links each synthetic lead to a task, alert and unsent draft. Duplicate review is explicit, and conversion preserves those links.'],es:['01 · Captar y dar seguimiento','Un prospecto debe generar seguimiento, no desaparecer.','El prototipo vincula cada prospecto ficticio a una tarea, alerta y borrador sin enviar. La revisión de duplicados es expresa y la conversión conserva esos vínculos.']},
{en:['02 · Prepare enrollment','Keep the version you actually reviewed.','Financial intake and debt accounts feed an unsigned worksheet snapshot. Later edits do not rewrite the packet already generated. Production legal templates and e-signatures remain to be connected.'],es:['02 · Preparar la inscripción','Conserve la versión que realmente revisó.','La admisión financiera y las deudas generan una copia de la hoja sin firmar. Las ediciones posteriores no modifican el paquete generado. Las plantillas legales y firmas de producción están pendientes.']},
{en:['03 · Review & negotiate','Exact terms. Clear reasons.','Offer history and expiration dates sit beside the case. The negotiator desk explains missing information and review states instead of presenting an unexplained score.'],es:['03 · Revisar y negociar','Términos exactos. Motivos claros.','El historial y los vencimientos acompañan al expediente. La mesa del negociador explica la información pendiente y el estado de revisión sin depender de una puntuación opaca.']},
{en:['04 · Plan commitments','Expose the shortfall before the commitment.','The hypothetical planner combines deposits, unpaid installments, buffers and conservative local holds. It shows running balances and the first projected deficit without treating assumptions as verified funds.'],es:['04 · Planificar compromisos','Detecte el déficit antes de comprometer fondos.','El planificador hipotético combina depósitos, cuotas pendientes, márgenes y reservas locales. Muestra saldos y el primer déficit proyectado sin presentar supuestos como fondos verificados.']},
{en:['05 · Keep clients informed','Give the client a simpler view of the journey.','The staff preview demonstrates progress, deliberately shared documents, local messages and exact-revision test offer review. It omits internal notes; real client authentication and delivery are still pending.'],es:['05 · Mantener informado al cliente','Ofrezca una vista más sencilla de su recorrido.','La vista del equipo demuestra progreso, documentos compartidos expresamente, mensajes locales y revisión de una oferta exacta. Omite notas internas; la autenticación y entrega reales aún están pendientes.']}
];
function chooseWorkflow(index){workflowIndex=index;document.querySelectorAll('.workflow-tabs button').forEach((b,i)=>{b.classList.toggle('active',i===index);b.setAttribute('aria-selected',String(i===index));b.tabIndex=i===index?0:-1;b.id='workflow-tab-'+i;b.setAttribute('aria-controls','workflowDetail')});const text=workflowCopy[index][siteLocale],detail=document.querySelector('#workflowDetail');if(detail){detail.setAttribute('aria-labelledby','workflow-tab-'+index);detail.replaceChildren();for(const [tag,value]of [['small',text[0]],['h3',text[1]],['p',text[2]]]){const el=document.createElement(tag);el.textContent=value;detail.appendChild(el)}}}
function toggleSiteLanguage(){siteLocale=siteLocale==='en'?'es':'en';document.documentElement.lang=siteLocale;document.querySelectorAll('[data-es]').forEach(el=>{if(!el.dataset.en)el.dataset.en=el.textContent;el.textContent=siteLocale==='es'?el.dataset.es:el.dataset.en});document.querySelector('#siteLanguage').textContent=siteLocale==='es'?'English':'Español';chooseWorkflow(workflowIndex);chooseParty(partyIndex)}
chooseWorkflow(0);

document.querySelectorAll('.workflow-tabs button').forEach((button,index)=>button.addEventListener('keydown',event=>{let next=index;if(event.key==='ArrowDown'||event.key==='ArrowRight')next=(index+1)%workflowCopy.length;else if(event.key==='ArrowUp'||event.key==='ArrowLeft')next=(index+workflowCopy.length-1)%workflowCopy.length;else if(event.key==='Home')next=0;else if(event.key==='End')next=workflowCopy.length-1;else return;event.preventDefault();chooseWorkflow(next);document.querySelectorAll('.workflow-tabs button')[next].focus()}));
let partyIndex=0;
const partyCopy=[
{en:['The original relationship stays on the record.','Track the source account separately from later owners and collection agencies. A familiar creditor name alone does not establish the current payment recipient.'],es:['La relación original queda en el expediente.','Registre la cuenta original por separado de propietarios posteriores y agencias de cobro. Un nombre conocido no confirma al beneficiario actual.']},
{en:['Ownership changes should leave a trail.','Record the current owner, effective date and authority reference. The prototype preserves routing history instead of overwriting earlier relationships.'],es:['Los cambios de propietario deben dejar historial.','Registre propietario, fecha efectiva y referencia de autoridad. El prototipo conserva el historial sin sustituir relaciones anteriores.']},
{en:['Reach the right team, with the right context.','Maintain department, phone, extension, hours and verification source. The exchange preview limits shared information to the selected case and exact offer.'],es:['Contacte al equipo correcto, con el contexto necesario.','Mantenga departamento, teléfono, extensión, horario y fuente de verificación. La vista del intercambio limita la información al caso y oferta elegidos.']},
{en:['One case. Full context.','Keep Elena’s sample client file connected to the original account, current owner and assigned collector. Review the relationship history and next responsibility together.'],es:['Un expediente. Todo el contexto.','Mantenga el expediente ficticio de Elena conectado con la cuenta original, el propietario actual y el cobrador asignado. Revise juntos el historial de relaciones y la próxima responsabilidad.']},
{en:['The next conversation starts with the right contact.','Use the selected case’s contact route: negotiations department, (555) 010-0184, extension 204. This is a synthetic example; no call is placed.'],es:['La próxima conversación empieza con el contacto correcto.','Use la ruta del expediente seleccionado: departamento de negociación, (555) 010-0184, extensión 204. Es un ejemplo ficticio; no se realiza ninguna llamada.']}
];
function chooseParty(index){if(!Number.isInteger(index)||index<0||index>=partyCopy.length)return;partyIndex=index;document.querySelectorAll('.party-button').forEach((button,i)=>{button.classList.toggle('active',i===index);button.setAttribute('aria-pressed',String(i===index))});const box=document.querySelector('#partyDetail');if(!box)return;box.replaceChildren();for(const [tag,value]of [['h3',partyCopy[index][siteLocale][0]],['p',partyCopy[index][siteLocale][1]]]){const node=document.createElement(tag);node.textContent=value;box.appendChild(node)}}
chooseParty(0);
// Preserve the reader's language across the product pages; no personal data is stored.
const toggleLanguageBeforePreference=toggleSiteLanguage;
toggleSiteLanguage=function(){toggleLanguageBeforePreference();try{localStorage.setItem('settlelift-site-language',siteLocale)}catch{}};
try{if(localStorage.getItem('settlelift-site-language')==='es')toggleSiteLanguage()}catch{}
document.addEventListener('click',event=>{document.querySelectorAll('.product-nav[open]').forEach(menu=>{if(!menu.contains(event.target))menu.open=false})});
document.addEventListener('keydown',event=>{if(event.key==='Escape')document.querySelectorAll('.product-nav[open]').forEach(menu=>{menu.open=false;menu.querySelector('summary').focus()})});
const menuToggle=document.querySelector('.menu-toggle'),mainNavigation=document.querySelector('#main-navigation');
function closeNavigation(){if(!menuToggle||!mainNavigation)return;menuToggle.setAttribute('aria-expanded','false');mainNavigation.classList.remove('open')}
if(menuToggle&&mainNavigation){menuToggle.addEventListener('click',()=>{const open=menuToggle.getAttribute('aria-expanded')!=='true';menuToggle.setAttribute('aria-expanded',String(open));mainNavigation.classList.toggle('open',open)});mainNavigation.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeNavigation));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menuToggle.getAttribute('aria-expanded')==='true'){closeNavigation();menuToggle.focus()}});document.addEventListener('click',e=>{if(!mainNavigation.contains(e.target)&&!menuToggle.contains(e.target))closeNavigation()})}


/* Sitewide motion layer: progressive enhancement only; content stays visible if JS is unavailable. */
(function(){
  const targets=document.querySelectorAll('main > section, .sl-capability-item, .sl-proof-card, .sl-feature-proof, .sl-platform-links, .sl-analytics-chart, .sl-network');
  if(!targets.length)return;
  targets.forEach((node,index)=>{node.classList.add('sl-reveal');node.style.transitionDelay=(Math.min(index,8)*45)+'ms'});
  if(!('IntersectionObserver' in window)){targets.forEach(node=>node.classList.add('sl-visible'));return}
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('sl-visible');observer.unobserve(entry.target)}})
  },{threshold:.12,rootMargin:'0px 0px -40px'});
  targets.forEach(node=>observer.observe(node));
  const hero=document.querySelector('.sl-opening');
  if(hero && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    hero.addEventListener('pointermove',event=>{
      const rect=hero.getBoundingClientRect();
      hero.style.setProperty('--sl-pointer-x',((event.clientX-rect.left)/rect.width*100)+'%');
      hero.style.setProperty('--sl-pointer-y',((event.clientY-rect.top)/rect.height*100)+'%');
    },{passive:true});
  }
})();
