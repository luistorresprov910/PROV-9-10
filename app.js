// Conexión de producción a Supabase; utiliza solo la clave pública en el navegador.
const SUPABASE_URL = 'https://mbhssbfjwraphbcaqmwd.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_FaPVT6fLfM1Y0l2UBQWM8g_xqinYbHs';
const supabaseReady = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY && window.supabase);
const sb = supabaseReady ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;
const products = [
  {id:'p5',page:'anillo-cruz-jerusalen.html',name:'Anillo Cruz de Jerusalén',price:84.99,desc:'Acero inoxidable · cruz de Jerusalén en relieve',image:'assets/catalog/ring-05-templar-cross-pro.jpg',gallery:['assets/catalog/ring-05-templar-cross-pro.jpg','assets/catalog/ring-05-templar-cross-detalle.jpg'],url:'https://www.everfulwholesale.com/es/products/mens-knights-templar-shield-cross-ring-bible-verse-evfp44q3qp'},
  {id:'p6',page:'anillo-cruz-ancha.html',name:'Anillo Cruz Ancha',price:74.99,desc:'Acero inoxidable · cruz calada de estilo limpio',image:'assets/catalog/ring-06-classic-cross-pro.jpg',gallery:['assets/catalog/ring-06-classic-cross-pro.jpg','assets/catalog/ring-06-classic-cross-detalle.jpg'],url:'https://www.everfulwholesale.com/es/products/mens-knights-templar-shield-cross-ring-bible-verse-evfp44q3qp'},
  {id:'p7',page:'anillo-corona-espinas.html',name:'Anillo Corona de Espinas',price:89.99,desc:'Acero inoxidable · diseño inspirado en la Pasión',image:'assets/catalog/ring-07-crown-thorns-pro.jpg',gallery:['assets/catalog/ring-07-crown-thorns-pro.jpg','assets/catalog/ring-07-crown-thorns-detalle.jpg'],url:'https://www.everfulwholesale.com/es/products/mens-knights-templar-shield-cross-ring-bible-verse-evfp44q3qp'},
  {id:'p8',page:'anillo-ichthys-plata.html',name:'Anillo Ichthys Plata',price:69.99,desc:'Acero inoxidable · símbolo Ichthys',image:'assets/catalog/ring-08-ichthys-pro.jpg',gallery:['assets/catalog/ring-08-ichthys-pro.jpg','assets/catalog/ring-08-ichthys-detalle.jpg'],url:'https://www.everfulwholesale.com/es/products/mens-knights-templar-shield-cross-ring-bible-verse-evfp44q3qp'},
  {id:'p9',page:'anillo-cruz-trenzada.html',name:'Anillo Cruz Trenzada',price:79.99,desc:'Acero inoxidable · banda trenzada con cruz',image:'assets/catalog/ring-09-braided-cross-pro.jpg',gallery:['assets/catalog/ring-09-braided-cross-pro.jpg','assets/catalog/ring-09-braided-cross-detalle.jpg'],url:'https://www.everfulwholesale.com/es/products/mens-knights-templar-shield-cross-ring-bible-verse-evfp44q3qp'},
  {id:'p10',page:'anillo-alfa-omega.html',name:'Anillo Alfa y Omega',price:84.99,desc:'Acero inoxidable · símbolos Alfa y Omega',image:'assets/catalog/ring-10-alpha-omega-pro.jpg',gallery:['assets/catalog/ring-10-alpha-omega-pro.jpg','assets/catalog/ring-10-alpha-omega-detalle.jpg'],url:'https://www.everfulwholesale.com/es/products/mens-knights-templar-shield-cross-ring-bible-verse-evfp44q3qp'},
  {id:'p11',page:'anillo-padre-nuestro.html',name:'Anillo Padre Nuestro',price:89.99,desc:'Acero inoxidable · oración grabada alrededor',image:'assets/catalog/ring-11-lords-prayer-pro.jpg',gallery:['assets/catalog/ring-11-lords-prayer-pro.jpg','assets/catalog/ring-11-lords-prayer-detalle.jpg'],url:'https://www.everfulwholesale.com/es/products/mens-knights-templar-shield-cross-ring-bible-verse-evfp44q3qp'},
  {id:'p12',page:'anillo-cruz-martillada.html',name:'Anillo Cruz Martillada',price:84.99,desc:'Acero inoxidable · textura martillada y cruz dorada',image:'assets/catalog/ring-12-hammered-gold-cross-pro.jpg',gallery:['assets/catalog/ring-12-hammered-gold-cross-pro.jpg','assets/catalog/ring-12-hammered-gold-cross-detalle.jpg'],url:'https://www.everfulwholesale.com/es/products/mens-knights-templar-shield-cross-ring-bible-verse-evfp44q3qp'},
  {id:'p13',page:'anillo-iv-plus.html',name:'Anillo IV +',price:74.99,desc:'Acero inoxidable · inscripción IV y cruz',image:'assets/catalog/ring-13-roman-cross-pro.jpg',gallery:['assets/catalog/ring-13-roman-cross-pro.jpg','assets/catalog/ring-13-roman-cross-detalle.jpg'],url:'https://www.everfulwholesale.com/es/products/mens-knights-templar-shield-cross-ring-bible-verse-evfp44q3qp'},
  {id:'p14',page:'anillo-escudo-templario.html',name:'Anillo Escudo Templario',price:89.99,desc:'Acero inoxidable · escudo y cruz templaria',image:'assets/catalog/ring-14-templar-shield-pro.jpg',gallery:['assets/catalog/ring-14-templar-shield-pro.jpg','assets/catalog/ring-14-templar-shield-detalle.jpg'],url:'https://www.everfulwholesale.com/es/products/mens-knights-templar-shield-cross-ring-bible-verse-evfp44q3qp'},
  {id:'p15',page:'anillo-cruz-carbono.html',name:'Anillo Cruz Carbono',price:79.99,desc:'Acero inoxidable · acabado oscuro efecto carbono',image:'assets/catalog/ring-15-carbon-cross-pro.jpg',gallery:['assets/catalog/ring-15-carbon-cross-pro.jpg','assets/catalog/ring-15-carbon-cross-detalle.jpg'],url:'https://www.everfulwholesale.com/es/products/mens-knights-templar-shield-cross-ring-bible-verse-evfp44q3qp'},
];
const euro=n=>new Intl.NumberFormat('es-ES',{style:'currency',currency:'EUR'}).format(n);
let cart=JSON.parse(localStorage.getItem('prov910_cart')||'[]');let authMode='login';
const $=s=>document.querySelector(s);
function renderProducts(){
 const search=$('#productSearch');
 if(!search) return;
 const query=search.value.trim().toLocaleLowerCase('es');
 const visible=products.filter(p=>`${p.name} ${p.desc}`.toLocaleLowerCase('es').includes(query));
 const pdfProducts=visible.filter(p=>/^p(5|6|7|8|9|10|11|12|13|14|15)$/.test(p.id));
 const card=p=>`<article class="product-card product-card-link"><a class="product-card-main" href="${p.page}" aria-label="Ver ${p.name}"><div class="product-photo"><img loading="lazy" src="${p.image}" alt="${p.name}" onerror="this.onerror=null;this.style.display='none';this.parentElement.classList.add('image-pending');this.parentElement.insertAdjacentHTML('beforeend','<span>Fotografía del proveedor pendiente</span>')"></div><h3>${p.name}</h3><p class="product-meta">${p.desc}</p><div class="product-price">${euro(p.price)}</div></a>${p.finishes?`<div class="product-card-finish"><label for="card-finish-${p.id}">ACABADO</label><select id="card-finish-${p.id}" class="card-finish-select" data-finish-card="${p.id}"><option value="">Selecciona un acabado</option>${p.finishes.map(x=>`<option value="${x}">${x}</option>`).join('')}</select></div>`:''}<a class="product-view-link" href="${p.page}">VER PRODUCTO <span aria-hidden="true">→</span></a></article>`;
 let html='';
 if(pdfProducts.length) html+=`<div class="product-group-heading"><p class="eyebrow">COLECCIÓN PRINCIPAL</p><h3>Los 11 diseños del catálogo</h3><p>Todos los modelos del PDF, cada uno con su fotografía propia.</p></div>${pdfProducts.map(card).join('')}`;
 $('#productGrid').innerHTML=html;
 $('#productSearchCount').textContent=query?`${visible.length} de ${products.length} diseños encontrados`:`${products.length} diseños disponibles`;
 $('#noProducts').classList.toggle('hidden',visible.length!==0);
 document.querySelectorAll('[data-finish-card]').forEach(sel=>{
   const id=sel.dataset.finishCard;
   try{const saved=sessionStorage.getItem('prov910_finish_'+id);if(saved)sel.value=saved;}catch(e){}
   sel.addEventListener('change',()=>{try{if(sel.value)sessionStorage.setItem('prov910_finish_'+id,sel.value);else sessionStorage.removeItem('prov910_finish_'+id);}catch(e){}});
 });
}
function saveCart(){localStorage.setItem('prov910_cart',JSON.stringify(cart));renderCart();}
function addToCart(id){const size=$('#size-'+id)?.value;if(!size){alert('Selecciona una talla antes de añadir el anillo.');return;}const p=products.find(x=>x.id===id);const variant=p?.finishes?$('#finish-'+id)?.value:'';if(p?.finishes&&!variant){alert('Selecciona un acabado antes de añadir el anillo.');return;}const item=cart.find(x=>x.id===id&&x.size===size&&(x.variant||'')===variant);if(item)item.qty++;else cart.push({id,size,variant,qty:1});saveCart();openCart();}
function renderCart(){const count=cart.reduce((a,x)=>a+x.qty,0);$('#cartCount').textContent=count;const host=$('#cartItems');if(!host)return;if(!cart.length){host.innerHTML='<p class="empty">Tu cesta está vacía.</p>';}else{host.innerHTML=cart.map((x,i)=>{const p=products.find(y=>y.id===x.id);if(!p)return '';return `<div class="cart-line"><img src="${p.image}" alt=""><div><strong>${p.name}</strong><small>Talla ${x.size}${x.variant?` · Acabado ${x.variant}`:''} · Cantidad ${x.qty}</small><small>${euro(p.price*x.qty)}</small></div><button class="remove" data-remove="${i}">Quitar</button></div>`}).join('');host.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{cart.splice(+b.dataset.remove,1);saveCart();});}$('#cartTotal').textContent=euro(cart.reduce((a,x)=>a+(products.find(p=>p.id===x.id)?.price||0)*x.qty,0));}
function openCart(){$('#cartDrawer').classList.remove('hidden');$('#scrim').classList.remove('hidden');}function closeCart(){$('#cartDrawer').classList.add('hidden');$('#scrim').classList.add('hidden');}
function showModal(id){
 const modal=$('#'+id);if(!modal)return;
 modal.__previousFocus=document.activeElement;
 document.body.classList.add('modal-open');
 modal.classList.remove('hidden');modal.setAttribute('aria-hidden','false');
 modal.setAttribute('role','dialog');modal.setAttribute('aria-modal','true');
 requestAnimationFrame(()=>{
  const target=modal.querySelector('#accountProfile:not(.hidden) input:not([type="hidden"]),input:not([type="hidden"]):not([readonly]),button:not([data-close]),a[href],select,textarea');
  target?.focus({preventScroll:true});
 });
}
function hideModal(id){
 const modal=$('#'+id);if(!modal)return;
 modal.classList.add('hidden');modal.setAttribute('aria-hidden','true');
 if(!document.querySelector('.modal:not(.hidden)'))document.body.classList.remove('modal-open');
 modal.__previousFocus?.focus?.({preventScroll:true});
}
$('#cartBtn').onclick=openCart;$('#closeCart').onclick=closeCart;$('#scrim').onclick=closeCart;document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>hideModal(b.dataset.close));document.querySelector('a[href="#privacy"]').onclick=e=>{e.preventDefault();showModal('privacy')};document.querySelector('a[href="#terms"]').onclick=e=>{e.preventDefault();showModal('terms')};if($('#openLead'))$('#openLead').onclick=()=>showModal('leadModal');if($('#accountBtn'))$('#accountBtn').onclick=async()=>{try{const {data,error}=sb?await sb.auth.getSession():{data:{session:null},error:null};if(error)throw error;if(data.session){location.href='perfil.html';return;}showModal('accountModal');setAuthMode('login');}catch(error){console.warn('No se pudo comprobar la sesión:',error);showModal('accountModal');setAuthMode('login');}};$('#menuBtn').onclick=()=>$('#nav').classList.toggle('open');
if($('#contactForm'))$('#contactForm').onsubmit=e=>{e.preventDefault();const d=new FormData(e.target);const subject=encodeURIComponent('Consulta desde la web PROV 9:10');const body=encodeURIComponent(`Nombre: ${d.get('name')}\nCorreo: ${d.get('email')}\n\n${d.get('message')}`);$('#contactMsg').textContent='Se abrirá tu aplicación de correo para enviar el mensaje.';location.href=`mailto:hola@prov910.com?subject=${subject}&body=${body}`;};
const PROV910_AUTH_REDIRECT = 'https://luistorresprov910.github.io/PROV-9-10/index.html';
const KLAVIYO_PUBLIC_KEY = 'VEYywA';
const KLAVIYO_EMAIL_LIST_ID = 'WQw9pU';
const KLAVIYO_REVISION = '2026-10-15';
let passwordRecoveryMode = false;
let currentAuthSession = null;
let authBusy = false;
function setAuthMode(mode){
 authMode=mode;
 if(authPasswordInput)authPasswordInput.autocomplete=mode==='signup'?'new-password':'current-password';
 $('#authTitle').textContent=mode==='login'?'Iniciar sesión':'Crear cuenta';
 $('#authSubmit').textContent=mode==='login'?'Iniciar sesión':'Crear cuenta';
 $('#authNameWrap').classList.toggle('hidden',mode==='login');
 $('#authConsentWrap').classList.toggle('hidden',mode==='login');
 $('#authForm [name="name"]').required=mode==='signup';
 $('#authForm [name="guideConsent"]').required=false;
 $('#authLegalWrap')?.classList.toggle('hidden',mode==='login');
 $('#authMarketingWrap')?.classList.toggle('hidden',mode==='login');
 $('#authForm [name="privacyConsent"]').required=mode==='signup';
 $('#toggleAuth').textContent=mode==='login'?'¿No tienes cuenta? Crear cuenta':'¿Ya tienes cuenta? Iniciar sesión';
 $('#forgotPasswordBtn')?.classList.toggle('hidden',mode!=='login'||passwordRecoveryMode);
 if(authResendButton) authResendButton.classList.add('hidden');
}
function syncAuthUI(session){
 currentAuthSession=session||null;
 const signedIn=Boolean(currentAuthSession);
 const accountButton=$('#accountBtn');
 if(accountButton){accountButton.textContent='♙';accountButton.setAttribute('aria-label',signedIn?'Abrir mi perfil':'Iniciar sesión');accountButton.title=signedIn?'Mi perfil':'Iniciar sesión';accountButton.classList.toggle('account-signed-in',signedIn);}
 $('#guideAccess')?.classList.add('hidden');
 $('#accountProfile')?.classList.toggle('hidden',!signedIn);
 $('#logoutBtn')?.classList.toggle('hidden',!signedIn);
 $('#toggleAuth')?.classList.toggle('hidden',signedIn);
 $('#forgotPasswordBtn')?.classList.toggle('hidden',signedIn||authMode!=='login');
 $('#authForm')?.classList.toggle('hidden',signedIn);
 $('#authMessage')?.classList.toggle('hidden',signedIn);
 $('#authOtpForm')?.classList.add('hidden');
 $('#authResendButton')?.classList.add('hidden');
 if(signedIn){
   $('#authTitle').textContent='Mi perfil';
   $('#authMessage').textContent='';
   loadAccountProfile(currentAuthSession);
 }else{
   setAuthMode('login');
 }
}
async function loadAccountProfile(session){
 if(!sb||!session?.user)return;
 const user=session.user;
 const nameInput=$('#profileName');
 const emailView=$('#profileEmail');
 const createdView=$('#profileCreated');
 const loginView=$('#profileLastLogin');
 const greeting=$('#profileGreeting');
 if(emailView)emailView.textContent=user.email||'—';
 if(createdView)createdView.textContent=user.created_at?new Intl.DateTimeFormat('es-ES',{dateStyle:'long'}).format(new Date(user.created_at)):'—';
 if(loginView)loginView.textContent=user.last_sign_in_at?new Intl.DateTimeFormat('es-ES',{dateStyle:'medium',timeStyle:'short'}).format(new Date(user.last_sign_in_at)):'Sesión actual';
 try{
  const {data,error}=await sb.from('profiles').select('full_name,guide_accessed_at,guide_consent_at,marketing_consent_at').eq('id',user.id).maybeSingle();
  if(error)throw error;
  const name=data?.full_name||user.user_metadata?.name||'';
  if(nameInput&&document.activeElement!==nameInput)nameInput.value=name;
  if(greeting)greeting.textContent=name?('Hola, '+name.split(/\s+/)[0]):'Bienvenido/a';
  const guideGranted=Boolean(data?.guide_consent_at);
  const guideStatus=$('#profileGuideStatus');
  if(guideStatus)guideStatus.textContent=!guideGranted?'No has solicitado acceso a la guía.':data?.guide_accessed_at?'Guía disponible · descargada anteriormente':'Guía cristiana gratuita disponible en tu cuenta';
  $('#profileGuideLink')?.classList.toggle('hidden',!guideGranted);
  $('#guideAccess')?.classList.toggle('hidden',!guideGranted);
  const marketingStatus=$('#profileMarketingStatus');
  if(marketingStatus)marketingStatus.textContent=data?.marketing_consent_at?'Has solicitado recibir novedades y ofertas.':'No estás suscrito/a a correos promocionales.';
  await loadAccountOrders(user.id);
 }catch(error){console.warn('No se pudo cargar el perfil:',error);}
}
async function loadAccountOrders(userId){
 const host=$('#profileOrders');
 if(!host||!sb)return;
 host.innerHTML='<p class="account-empty">Consultando tus pedidos…</p>';
 try{
  const {data,error}=await sb.from('orders').select('id,amount_total,currency,payment_status,items,created_at').eq('user_id',userId).order('created_at',{ascending:false}).limit(20);
  if(error)throw error;
  if(!data?.length){host.innerHTML='<div class="account-empty"><strong>Aún no tienes pedidos.</strong><span>Cuando realices tu primera compra, podrás consultar aquí el estado y el resumen.</span></div>';return;}
  host.innerHTML=data.map(order=>{
   const date=new Intl.DateTimeFormat('es-ES',{dateStyle:'medium'}).format(new Date(order.created_at));
   const amount=(Number(order.amount_total||0)/100).toLocaleString('es-ES',{style:'currency',currency:String(order.currency||'eur').toUpperCase()});
   const status=({paid:'Pagado',pending:'Pendiente',failed:'No completado',refunded:'Reembolsado'})[String(order.payment_status||'').toLowerCase()]||'En proceso';
   const items=Array.isArray(order.items)?order.items.map(item=>String(item.name||item.product_name||'Producto')).join(', '):'Pedido PROV 9:10';
   return '<article class="account-order"><div><strong>'+date+'</strong><span>'+items.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))+'</span></div><div class="account-order-total"><strong>'+amount+'</strong><small>'+status+'</small></div></article>';
  }).join('');
 }catch(error){
  console.warn('No se pudieron cargar los pedidos:',error);
  host.innerHTML='<p class="account-empty">No se ha podido consultar el historial en este momento.</p>';
 }
}
const profileForm=$('#profileForm');
profileForm?.addEventListener('submit',async event=>{
 event.preventDefault();
 if(!sb||!currentAuthSession)return;
 const button=profileForm.querySelector('button[type="submit"]');
 const message=$('#profileSaveMessage');
 const fullName=String(new FormData(profileForm).get('full_name')||'').trim();
 if(!fullName){message.textContent='Escribe tu nombre.';return;}
 button.disabled=true;button.textContent='Guardando…';
 try{
  const {data:updated,error:authError}=await sb.auth.updateUser({data:{name:fullName}});
  if(authError)throw authError;
  const {error:profileError}=await sb.from('profiles').update({full_name:fullName}).eq('id',currentAuthSession.user.id);
  if(profileError)throw profileError;
  if(updated?.user)currentAuthSession={...currentAuthSession,user:updated.user};
  message.textContent='Tus datos se han actualizado correctamente.';
  await loadAccountProfile(currentAuthSession);
  if(typeof syncKlaviyoProfile==='function')await syncKlaviyoProfile(currentAuthSession);
 }catch(error){message.textContent=error.message||'No se han podido guardar los cambios.';}
 finally{button.disabled=false;button.textContent='Guardar cambios';}
});
const authForm=$('#authForm');
// Acceso más cómodo: autocompletado correcto y opción para ver la contraseña.
const authEmailInput=authForm?.querySelector('[name="email"]');
const authPasswordInput=authForm?.querySelector('[name="password"]');
if(authEmailInput){authEmailInput.autocomplete='username';authEmailInput.inputMode='email';authEmailInput.autocapitalize='none';authEmailInput.spellcheck=false;}
if(authPasswordInput){
 authPasswordInput.autocomplete='current-password';
 const passwordLabel=authPasswordInput.closest('label');
 if(passwordLabel&&!authForm.querySelector('.password-toggle')){
  const toggle=document.createElement('button');
  toggle.type='button';toggle.className='text-btn password-toggle';toggle.textContent='Mostrar contraseña';
  toggle.setAttribute('aria-pressed','false');
  toggle.addEventListener('click',()=>{
   const visible=authPasswordInput.type==='password';
   authPasswordInput.type=visible?'text':'password';
   toggle.textContent=visible?'Ocultar contraseña':'Mostrar contraseña';
   toggle.setAttribute('aria-pressed',String(visible));
  });
  passwordLabel.insertAdjacentElement('afterend',toggle);
 }
}
const forgotPasswordButton=$('#forgotPasswordBtn');
forgotPasswordButton?.addEventListener('click',async()=>{
 const email=String(new FormData(authForm).get('email')||'').trim().toLowerCase();
 if(!email){$('#authMessage').textContent='Escribe tu correo para enviarte el enlace de recuperación.';authForm.querySelector('[name="email"]').focus();return;}
 if(!sb){$('#authMessage').textContent='No se ha podido conectar con Supabase.';return;}
 forgotPasswordButton.disabled=true;
 $('#authMessage').textContent='Enviando enlace para restablecer la contraseña…';
 try{
  const {error}=await sb.auth.resetPasswordForEmail(email,{redirectTo:PROV910_AUTH_REDIRECT});
  if(error)throw error;
  $('#authMessage').textContent='Si el correo está registrado, recibirás un enlace para crear una nueva contraseña.';
 }catch(error){$('#authMessage').textContent=error.message||'No se ha podido enviar el enlace.';}
 finally{forgotPasswordButton.disabled=false;}
});
const authResendButton=document.createElement('button');
let resendCooldownUntil=0;
authResendButton.type='button';
authResendButton.className='text-btn hidden';
authResendButton.textContent='Reenviar código de confirmación';
function startResendCooldown(seconds=60){
 resendCooldownUntil=Date.now()+seconds*1000;
 authResendButton.disabled=true;
 const tick=()=>{
   const remaining=Math.ceil((resendCooldownUntil-Date.now())/1000);
   if(remaining>0){
     authResendButton.textContent='Reintentar en '+remaining+' s';
     setTimeout(tick,1000);
   }else{
     authResendButton.disabled=false;
     authResendButton.textContent='Reenviar código de confirmación';
   }
 };
 tick();
}
authResendButton.addEventListener('click',async()=>{
 if(!sb){$('#authMessage').textContent='No se ha podido conectar con Supabase.';return;}
 if(Date.now()<resendCooldownUntil)return;
 const email=String(new FormData(authForm).get('email')||'').trim().toLowerCase();
 if(!email){$('#authMessage').textContent='Escribe tu correo electrónico primero.';return;}
 authResendButton.disabled=true;
 $('#authMessage').textContent='Enviando un nuevo código…';
 try{
   const {error}=await sb.auth.resend({type:'signup',email});
   if(error) throw error;
   $('#authMessage').textContent='Si la cuenta necesita confirmación, recibirás un nuevo código. Introduce siempre el código más reciente.';
   startResendCooldown(60);
 }catch(error){
   const msg=String(error.message||'');
   const wait=Number(msg.match(/after (\d+) seconds/i)?.[1]||60);
   if(error.status===429||/security purposes|rate limit/i.test(msg)){
     $('#authMessage').textContent='Supabase limita los reenvíos por seguridad. Espera '+wait+' segundos antes de volver a solicitarlo.';
     startResendCooldown(wait);
   }else{
     authResendButton.disabled=false;
     $('#authMessage').textContent=msg||'No se ha podido reenviar el correo. Espera un momento e inténtalo otra vez.';
   }
 }
});

authForm?.insertAdjacentElement('afterend',authResendButton);
const authOtpForm=document.createElement('form');
authOtpForm.id='authOtpForm';authOtpForm.className='auth-otp-form hidden';
authOtpForm.innerHTML='<p class="eyebrow">VERIFICACIÓN DE CORREO</p><p class="otp-intro">Hemos enviado un código de un solo uso a:</p><p class="otp-email" id="authOtpEmail"></p><label for="authOtpCode">Código de confirmación<input id="authOtpCode" name="token" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="8" pattern="[0-9]{6,8}" placeholder="Introduce el código" required></label><button class="btn btn-dark" type="submit" id="authOtpSubmit">Confirmar correo</button><button class="text-btn" type="button" id="authOtpBack">Volver a iniciar sesión</button>';
authForm?.insertAdjacentElement('afterend',authOtpForm);
authOtpForm.appendChild(authResendButton);
let pendingSignupEmail='';
function showSignupOtp(email){
 pendingSignupEmail=String(email||'').trim().toLowerCase();
 if(authEmailInput)authEmailInput.value=pendingSignupEmail;
 authForm?.classList.add('hidden');
 authOtpForm.classList.remove('hidden');
 $('#authOtpEmail').textContent=pendingSignupEmail;
 $('#authTitle').textContent='Confirma tu correo';
 $('#toggleAuth')?.classList.add('hidden');
 $('#forgotPasswordBtn')?.classList.add('hidden');
 authResendButton.classList.remove('hidden');
 authResendButton.textContent='Reenviar código de confirmación';
 $('#authMessage').textContent='Abre el correo de PROV 9:10, copia el código y escríbelo aquí. Si no lo ves, revisa Spam o Promociones.';
 requestAnimationFrame(()=>$('#authOtpCode')?.focus({preventScroll:true}));
}
$('#authOtpBack')?.addEventListener('click',()=>{
 authOtpForm.classList.add('hidden');
 authForm?.classList.remove('hidden');
 authResendButton.classList.add('hidden');
 $('#toggleAuth')?.classList.remove('hidden');
 setAuthMode('login');
 $('#authMessage').textContent='Introduce tu correo y contraseña para acceder.';
});
authOtpForm.addEventListener('submit',async event=>{
 event.preventDefault();
 if(authBusy)return;
 const token=String(new FormData(authOtpForm).get('token')||'').replace(/\s+/g,'');
 const email=pendingSignupEmail||String(authEmailInput?.value||'').trim().toLowerCase();
 if(!email||!/^\d{6,8}$/.test(token)){
  $('#authMessage').textContent='Introduce el código numérico que aparece en el correo.';
  return;
 }
 if(!sb){$('#authMessage').textContent='No se ha podido conectar con el servicio de cuentas. Recarga la página.';return;}
 const button=$('#authOtpSubmit');
 authBusy=true;button.disabled=true;button.textContent='VERIFICANDO…';
 $('#authMessage').textContent='Comprobando tu código…';
 try{
  const {data,error}=await sb.auth.verifyOtp({email,token,type:'email'});
  if(error)throw error;
  authOtpForm.classList.add('hidden');
  authResendButton.classList.add('hidden');
  authForm?.classList.remove('hidden');
  pendingSignupEmail='';
  if(data.session){
   syncAuthUI(data.session);
   if(document.body.dataset.page==='profile'){location.href='perfil.html';return;}
   location.href='perfil.html';
  }else{
   syncAuthUI(null);
   setAuthMode('login');
   if(authEmailInput)authEmailInput.value=email;
   $('#authMessage').textContent='Correo confirmado. Ya puedes iniciar sesión con tu contraseña.';
  }
 }catch(error){
  const msg=String(error.message||'');
  $('#authMessage').textContent=/expired|invalid|not found|token/i.test(msg)
   ?'El código no es válido o ha caducado. Solicita uno nuevo y utiliza el último que recibas.'
   :(msg||'No se ha podido confirmar el correo. Inténtalo de nuevo.');
  authResendButton.classList.remove('hidden');
 }finally{
  authBusy=false;button.disabled=false;button.textContent='Confirmar correo';
 }
});

async function downloadMemberGuide(event){
 event?.preventDefault();
 if(!sb||!currentAuthSession){
   $('#authMessage').textContent='Inicia sesión para acceder a la guía.';
   showModal('accountModal');
   return;
 }
 const link=$('#guideAccess a');
 if(link){link.textContent='Preparando descarga…';link.setAttribute('aria-disabled','true');}
 try{
   const {data:consentProfile,error:consentError}=await sb.from('profiles').select('guide_consent_at').eq('id',currentAuthSession.user.id).maybeSingle();
   if(consentError)throw consentError;
   if(!consentProfile?.guide_consent_at)throw new Error('Esta guía es un regalo opcional. Solicita el acceso marcando la casilla correspondiente al crear tu cuenta.');
   const {data:prepared,error:prepareError}=await sb.functions.invoke('ensure-prov910-guide',{body:{}});
   if(prepareError||!prepared?.ready) throw prepareError||new Error(prepared?.error||'No se ha podido preparar la guía.');
   const {data,error}=await sb.storage.from('prov910-guides').createSignedUrl('guia-prov910.pdf',300,{download:true});
   if(error) throw error;
   await sb.from('profiles').update({guide_accessed_at:new Date().toISOString()}).eq('id',currentAuthSession.user.id);
   location.href=data.signedUrl;
 }catch(error){
   $('#authMessage').textContent='No se ha podido preparar la descarga. '+(error.message||'Inténtalo de nuevo en unos minutos.');
 }finally{
   if(link){link.textContent='Descargar guía cristiana';link.removeAttribute('aria-disabled');}
 }
}
const profileGuideLink=$('#profileGuideLink');
if(profileGuideLink)profileGuideLink.addEventListener('click',downloadMemberGuide);
const guideLink=$('#guideAccess a');
if(guideLink){
 guideLink.removeAttribute('download');
 guideLink.href='#';
 guideLink.addEventListener('click',downloadMemberGuide);
}
$('#toggleAuth').onclick=()=>setAuthMode(authMode==='login'?'signup':'login');
if(authForm) authForm.onsubmit=async e=>{
 e.preventDefault();
 if(authBusy)return;
 if(!sb){$('#authMessage').textContent='No se ha podido conectar con Supabase. Recarga la página e inténtalo de nuevo.';return;}
 const form=e.currentTarget,button=$('#authSubmit');
 const d=new FormData(form),email=String(d.get('email')||'').trim().toLowerCase(),password=String(d.get('password')||'');
 if(!password||(!passwordRecoveryMode&&!email)){$('#authMessage').textContent=passwordRecoveryMode?'Escribe tu nueva contraseña.':'Completa el correo y la contraseña.';return;}
 authBusy=true;button.disabled=true;authResendButton.classList.add('hidden');
 $('#authMessage').textContent=authMode==='login'?'Iniciando sesión…':'Creando tu cuenta…';
 try{
   let result;
   if(passwordRecoveryMode){
     result=await sb.auth.updateUser({password});
     if(result.error)throw result.error;
     passwordRecoveryMode=false;
     const recoveryEmail=$('#authForm [name="email"]');
     if(recoveryEmail){recoveryEmail.required=true;recoveryEmail.readOnly=false;}
     const recoveryPassword=$('#authForm [name="password"]');
     if(recoveryPassword){recoveryPassword.autocomplete='current-password';recoveryPassword.placeholder='';recoveryPassword.value='';}
     const {data:{session:recoveredSession}}=await sb.auth.getSession();
     syncAuthUI(recoveredSession);
     $('#authMessage').textContent='Contraseña actualizada correctamente.';
     return;
   }else if(authMode==='login'){
     result=await sb.auth.signInWithPassword({email,password});
   }else{
     result=await sb.auth.signUp({email,password,options:{data:{
       name:String(d.get('name')||'').trim(),
       guide_consent:d.get('guideConsent')?'true':'false',
       privacy_consent:d.get('privacyConsent')?'true':'false',
       marketing_consent:d.get('marketingConsent')?'true':'false'
     }}});
   }
   if(result.error) throw result.error;
   if(result.data.session){
     syncAuthUI(result.data.session);
     location.href='perfil.html';
     return;
   }else if(authMode==='signup'){
     showSignupOtp(email);
   }else{
     $('#authMessage').textContent='No se ha iniciado sesión. Comprueba que has confirmado tu correo y que la contraseña es correcta.';
     authResendButton.classList.remove('hidden');
   }
 }catch(err){
   const msg=String(err.message||'');
   if(/email not confirmed/i.test(msg)||err.code==='email_not_confirmed'){
     showSignupOtp(email);
     $('#authMessage').textContent='Tu correo todavía no está confirmado. Introduce el código que recibiste o solicita uno nuevo.';
   }else if(/invalid login credentials/i.test(msg)){
     $('#authMessage').textContent='El correo o la contraseña no son correctos. Si todavía no has confirmado el correo, solicita un nuevo enlace.';
     authResendButton.classList.remove('hidden');
   }else if(/user already registered/i.test(msg)){
     $('#authMessage').textContent='Ese correo ya tiene una cuenta. Cambia a «Iniciar sesión».';
   }else{
     $('#authMessage').textContent=msg||'No se ha podido completar la operación. Comprueba tus datos e inténtalo de nuevo.';
   }
 }finally{authBusy=false;button.disabled=false;}
};
$('#logoutBtn').onclick=async()=>{
 if(!sb)return;
 const {error}=await sb.auth.signOut();
 if(error){$('#authMessage').textContent=error.message;return;}
 syncAuthUI(null);
 if(document.body.dataset.page==='profile'){location.href='index.html';return;}
 $('#authMessage').textContent='Has cerrado sesión.';
};
async function klaviyoRequest(path,body){
 const response=await fetch('https://a.klaviyo.com/client/'+path+'?company_id='+encodeURIComponent(KLAVIYO_PUBLIC_KEY),{
  method:'POST',
  headers:{'accept':'application/vnd.api+json','content-type':'application/vnd.api+json','revision':KLAVIYO_REVISION},
  body:JSON.stringify(body)
 });
 if(!response.ok)throw new Error('Klaviyo '+response.status+': '+(await response.text()).slice(0,240));
 return response;
}
async function trackKlaviyoSignup(user){
 if(!user?.email)return;
 try{
  await klaviyoRequest('events',{
   data:{type:'event',attributes:{
    properties:{source:'PROV 9:10 website',event_type:'customer_account_created'},
    unique_id:'prov910-account-created-'+user.id,
    metric:{data:{type:'metric',attributes:{name:'Account Created'}}},
    profile:{data:{type:'profile',attributes:{
     email:user.email,
     external_id:user.id,
     first_name:String(user.user_metadata?.name||'').trim(),
     locale:'es-ES'
    }}}
   }}
  });
 }catch(error){console.warn('Klaviyo account-created event was not tracked:',error);}
}
async function trackKlaviyoLogin(user){
 if(!user?.email)return;
 try{
  await klaviyoRequest('events',{
   data:{type:'event',attributes:{
    properties:{source:'PROV 9:10 website',event_type:'customer_login'},
    unique_id:'prov910-account-login-'+user.id+'-'+Date.now(),
    metric:{data:{type:'metric',attributes:{name:'Account Login'}}},
    profile:{data:{type:'profile',attributes:{
     email:user.email,
     external_id:user.id,
     first_name:String(user.user_metadata?.name||'').trim(),
     locale:'es-ES'
    }}}
   }}
  });
 }catch(error){console.warn('Klaviyo account-login event was not tracked:',error);}
}
async function syncKlaviyoProfile(session){
 const user=session?.user;
 if(!user?.email)return;
 try{
  await klaviyoRequest('profiles',{
   data:{type:'profile',attributes:{
    email:user.email,
    external_id:user.id,
    first_name:String(user.user_metadata?.name||'').trim(),
    locale:'es-ES',
    properties:{account_source:'PROV 9:10 website'}
   }}
  });
  const {data:profile}=await sb.from('profiles').select('marketing_consent_at').eq('id',user.id).maybeSingle();
  if(profile?.marketing_consent_at){
   const createdAt=Date.parse(user.created_at||'');
   const accountCreatedRecently=Number.isFinite(createdAt)&&Date.now()>=createdAt&&Date.now()-createdAt<48*60*60*1000;
   if(accountCreatedRecently) await trackKlaviyoSignup(user);
   const key='prov910_klaviyo_optin_'+user.id;
   if(!localStorage.getItem(key)){
    await klaviyoRequest('subscriptions',{
     data:{type:'subscription',attributes:{
      custom_source:'Registro web PROV 9:10',
      profile:{data:{type:'profile',attributes:{
       email:user.email,
       external_id:user.id,
       first_name:String(user.user_metadata?.name||'').trim(),
       subscriptions:{email:{marketing:{consent:'SUBSCRIBED'}}}
      }}}
     },relationships:{list:{data:{type:'list',id:KLAVIYO_EMAIL_LIST_ID}}}}
    });
    localStorage.setItem(key,'1');
   }
  }
 }catch(error){console.warn('Klaviyo profile sync was not completed:',error);}
}
if(sb){
 sb.auth.getSession().then(({data,error})=>{if(!error){syncAuthUI(data.session);if(data.session)syncKlaviyoProfile(data.session);if(document.body.dataset.page==='profile'){if(data.session){$('#memberProfilePage')?.classList.remove('hidden');$('#profileLoading')?.classList.add('hidden');loadAccountProfile(data.session);}else{location.replace('index.html?cuenta=login');}}else if(location.search.includes('cuenta=login')&&!data.session){showModal('accountModal');setAuthMode('login');}}}).catch(()=>{if(document.body.dataset.page==='profile'){const loading=$('#profileLoading');if(loading)loading.textContent='No se ha podido comprobar tu sesión. Recarga la página.';}else{$('#authMessage').textContent='No se ha podido recuperar la sesión. Recarga la página.';}});
 sb.auth.onAuthStateChange((event,session)=>{
  syncAuthUI(session);
  if(session&&(event==='SIGNED_IN'||event==='INITIAL_SESSION'))syncKlaviyoProfile(session);
  if(session&&event==='SIGNED_IN')trackKlaviyoLogin(session.user);
  if(event==='PASSWORD_RECOVERY'){
   passwordRecoveryMode=true;
   syncAuthUI(null);
   setAuthMode('login');
   $('#authForm')?.classList.remove('hidden');
   $('#toggleAuth')?.classList.add('hidden');
   $('#logoutBtn')?.classList.add('hidden');
   const recoveryEmail=$('#authForm [name="email"]');
   if(recoveryEmail){recoveryEmail.required=false;recoveryEmail.value=session?.user?.email||'';recoveryEmail.readOnly=true;}
   const recoveryPassword=$('#authForm [name="password"]');
   if(recoveryPassword){recoveryPassword.value='';recoveryPassword.autocomplete='new-password';recoveryPassword.placeholder='Nueva contraseña';}
   $('#authTitle').textContent='Nueva contraseña';
   $('#authSubmit').textContent='Guardar nueva contraseña';
   $('#forgotPasswordBtn')?.classList.add('hidden');
   $('#authMessage').textContent='Escribe tu nueva contraseña para completar el cambio.';
   showModal('accountModal');
  }
 });
}
const leadForm=$('#leadForm');
if(leadForm) leadForm.addEventListener('submit',async e=>{
 e.preventDefault();
 const form=e.currentTarget;
 if(!form.reportValidity())return;
 const d=new FormData(form),name=String(d.get('name')||'').trim(),email=String(d.get('email')||'').trim();
 if(!name||!email)return;
 if(sb&&!currentAuthSession){
   const {data}=await sb.auth.getSession();
   currentAuthSession=data.session||null;
 }
 if(currentAuthSession){
   hideModal('leadModal');
   showModal('accountModal');
   $('#authMessage').textContent='Tu cuenta ya tiene acceso. Pulsa «Descargar guía cristiana».';
   return;
 }
 setAuthMode('signup');
 $('#authForm [name="guideConsent"]').checked=true;
 $('#authForm [name="privacyConsent"]').checked=true;
 $('#authForm [name="name"]').value=name;
 $('#authForm [name="email"]').value=email;
 $('#authMessage').textContent='Solo falta crear tu contraseña. Después de confirmar tu correo podrás iniciar sesión y descargar la guía.';
 hideModal('leadModal');
 showModal('accountModal');
});
const checkoutButton=$('#checkoutBtn');if(checkoutButton){checkoutButton.disabled=true;checkoutButton.textContent='PAGO ONLINE PRÓXIMAMENTE';$('#checkoutNote').textContent='El pago online estará disponible cuando se configure Stripe y se validen las condiciones de envío y devolución.';}
$('#checkoutBtn').onclick=async()=>{if(!cart.length){$('#checkoutNote').textContent='Añade algún producto antes de continuar.';return;}if(!sb){$('#checkoutNote').textContent='Pago no activado: configura Supabase y Stripe siguiendo LEEME. No se realizará ningún cobro.';return;}$('#checkoutNote').textContent='Conectando con el sistema de pago…';const {data:{session}}=await sb.auth.getSession();if(!session){$('#checkoutNote').textContent='Inicia sesión o crea una cuenta antes de pagar.';showModal('accountModal');return;}const {data,error}=await sb.functions.invoke('create-checkout',{body:{items:cart}});if(error||!data?.url){$('#checkoutNote').textContent='No se ha podido iniciar el pago. Revisa la configuración de Stripe.';return;}location.href=data.url;};
function renderProductDetail(){
 const host=$('#productDetail'); if(!host) return;
 const id=document.body.dataset.productId||new URLSearchParams(location.search).get('id');
 const p=products.find(x=>x.id===id);
 if(!p){host.innerHTML='<div class="product-not-found"><p class="eyebrow">COLECCIÓN PROV 9:10</p><h1>Producto no encontrado</h1><a class="btn btn-dark" href="productos.html">Volver a productos</a></div>';return;}
 document.title=`${p.name} | PROV 9:10`;
 const gallery=(p.gallery&&p.gallery.length?p.gallery:[p.image]);
 host.innerHTML=`<a class="back-to-products" href="productos.html">← Volver a la colección</a><div class="detail-layout"><div class="detail-gallery"><div class="detail-photo"><img id="detailMainImage" src="${gallery[0]}" alt="${p.name}" onerror="this.onerror=null;this.style.display='none';this.parentElement.classList.add('image-pending');this.parentElement.insertAdjacentHTML('beforeend','<span>Fotografía del proveedor pendiente</span>')"></div>${gallery.length>1?`<div class="detail-thumbnails" role="group" aria-label="Vistas del producto">${gallery.map((src,i)=>`<button class="detail-thumb ${i===0?'active':''}" type="button" data-gallery-src="${src}" aria-label="${i===0?'Vista principal':'Ver detalle'}"><img src="${src}" alt=""></button>`).join('')}</div>`:''}</div><div class="detail-info"><p class="eyebrow">PROV 9:10 · ANILLOS CON SIGNIFICADO</p><h1>${p.name}</h1><p class="detail-price">${euro(p.price)}</p><p class="detail-description">${p.desc}. Una pieza de estilo atemporal, pensada para llevar contigo un símbolo de aquello en lo que crees.</p><div class="detail-rule"></div>${p.finishes?`<label class="detail-size-label" for="finish-${p.id}">ELIGE EL ACABADO</label><select class="detail-size detail-finish" id="finish-${p.id}"><option value="">Selecciona un acabado</option>${p.finishes.map(x=>`<option value="${x}">${x}</option>`).join('')}</select><p class="finish-hint">Elige el acabado que prefieras para este diseño.</p>`:''}<label class="detail-size-label" for="size-${p.id}">ELIGE TU TALLA</label><select class="detail-size" id="size-${p.id}"><option value="">Selecciona una talla</option>${[16,17,18,19,20,21,22,23].map(x=>`<option value="${x}">${x}</option>`).join('')}</select><button class="btn btn-dark detail-add" data-add="${p.id}">AÑADIR A LA CESTA</button><p class="detail-note">Acero inoxidable · Diseño masculino · PROV 9:10</p><div class="detail-rule"></div><details class="detail-accordion"><summary>Detalles del producto</summary><p>${p.desc}. Consulta la disponibilidad de tallas y las características exactas antes de realizar tu pedido.</p></details><details class="detail-accordion"><summary>Envíos y devoluciones</summary><p>La información definitiva sobre plazos de envío, devoluciones y garantías se publicará cuando se confirme con el proveedor.</p></details></div></div><section class="product-reviews section" id="product-reviews"><div class="section-heading"><div><p class="eyebrow">OPINIONES DE CLIENTES</p><h2>Reseñas de este anillo</h2></div><a class="home-text-link" href="reviews.html">VER TODAS LAS RESEÑAS ↗</a></div><p class="reviews-status" id="productReviewsStatus">Cargando opiniones…</p><div class="reviews-list" id="productReviewsList"></div><form class="review-form product-review-form" id="productReviewForm"><h3>Deja tu reseña</h3><label>Tu nombre<input name="display_name" maxlength="50" required placeholder="Cómo quieres aparecer"></label><label>Valoración</label><div class="rating-input" role="radiogroup" aria-label="Valoración de 1 a 5 estrellas"><label><input type="radio" name="rating" value="1" required><span>★</span></label><label><input type="radio" name="rating" value="2"><span>★</span></label><label><input type="radio" name="rating" value="3"><span>★</span></label><label><input type="radio" name="rating" value="4"><span>★</span></label><label><input type="radio" name="rating" value="5"><span>★</span></label></div><label>Título<input name="title" maxlength="80" required placeholder="Resume tu experiencia"></label><label>Tu opinión<textarea name="body" rows="4" maxlength="1000" required placeholder="Cuéntanos qué te ha parecido…"></textarea></label><button class="btn btn-dark" type="submit">ENVIAR RESEÑA →</button><p class="form-note" id="productReviewMessage">Tu reseña se enviará a PROV 9:10 y podrá verla todo el mundo.</p></form></section>`;
 host.querySelectorAll('[data-gallery-src]').forEach(btn=>btn.addEventListener('click',()=>{
   const main=host.querySelector('#detailMainImage');
   if(main){main.style.opacity='0.35';setTimeout(()=>{main.src=btn.dataset.gallerySrc;main.style.opacity='1';},100);}
   host.querySelectorAll('.detail-thumb').forEach(x=>x.classList.toggle('active',x===btn));
 }));
 const finishSelect=host.querySelector(`#finish-${p.id}`);
 if(finishSelect){try{const saved=sessionStorage.getItem('prov910_finish_'+p.id);if(saved&&p.finishes.includes(saved))finishSelect.value=saved;}catch(e){} finishSelect.addEventListener('change',()=>{try{if(finishSelect.value)sessionStorage.setItem('prov910_finish_'+p.id,finishSelect.value);else sessionStorage.removeItem('prov910_finish_'+p.id);}catch(e){}});}
 const add=host.querySelector('[data-add]'); if(add)add.onclick=()=>addToCart(p.id);
}

// Transiciones discretas entre páginas y al abrir fichas de producto.
document.addEventListener('click',event=>{
 const link=event.target.closest('a[href]');
 if(!link||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||link.target==='_blank'||link.hasAttribute('download'))return;
 const url=new URL(link.href,location.href);
 if(url.origin!==location.origin||url.pathname===location.pathname&&url.search===location.search||url.hash&&url.pathname===location.pathname)return;
 if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 event.preventDefault();
 document.documentElement.classList.add('page-leaving');
 window.setTimeout(()=>{location.href=url.href;},125);
});


// Reseñas compartidas: se conectan directamente al REST API de Supabase.
// Esto evita depender de que la librería supabase-js cargue para las reseñas.
async function initReviews(){
 const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const productId=document.body.dataset.productId||new URLSearchParams(location.search).get('id')||null;
 const globalList=document.querySelector('#reviewsList');
 const productList=document.querySelector('#productReviewsList');
 const form=globalList?document.querySelector('#reviewForm'):document.querySelector('#productReviewForm');
 const status=globalList?document.querySelector('#reviewsStatus'):document.querySelector('#productReviewsStatus');
 const message=globalList?document.querySelector('#reviewFormMessage'):document.querySelector('#productReviewMessage');
 const list=globalList||productList;
 if(!list||!status)return;
 const apiUrl=SUPABASE_URL.replace(/\/$/,'')+'/rest/v1/reviews';
 const headers={apikey:SUPABASE_ANON_KEY,Authorization:'Bearer '+SUPABASE_ANON_KEY,'Content-Type':'application/json'};
 const render=rows=>{
  if(!rows?.length){list.innerHTML='<div class="reviews-empty"><span>✧</span><h3>Aún no hay reseñas</h3><p>Cuando se comparta la primera opinión, aparecerá aquí.</p></div>';return;}
  list.innerHTML=rows.map(r=>`<article class="review-card"><div class="review-stars" aria-label="${Number(r.rating)} de 5 estrellas">${'★'.repeat(Math.max(0,Math.min(5,Number(r.rating)||0)))}${'☆'.repeat(5-Math.max(0,Math.min(5,Number(r.rating)||0)))}</div><h3>${esc(r.title)}</h3><p>${esc(r.body)}</p><div class="review-byline"><strong>${esc(r.display_name)}</strong><span>${new Date(r.created_at).toLocaleDateString('es-ES',{year:'numeric',month:'long'})}</span></div></article>`).join('');
 };
 const load=async()=>{
  status.textContent='Cargando reseñas…';
  const params=new URLSearchParams({select:'display_name,rating,title,body,created_at,product_id',status:'eq.approved',order:'created_at.desc',limit:'100'});
  if(productId)params.set('product_id','eq.'+productId);
  const response=await fetch(apiUrl+'?'+params.toString(),{headers});
  if(!response.ok){const detail=await response.text();throw new Error(`Supabase (${response.status}): ${detail.slice(0,260)}`);}
  const rows=await response.json();
  render(rows);
  status.textContent=productId?`${rows.length} reseñas de este anillo`:`${rows.length} reseñas publicadas`;
 };
 try{await load();}
 catch(err){console.error('PROV 9:10 reviews load error:',err);status.textContent='No se han podido cargar las reseñas. '+err.message;}
 if(form)form.addEventListener('submit',async e=>{
  e.preventDefault();if(!form.reportValidity())return;
  const button=form.querySelector('button[type="submit"]');const d=new FormData(form);
  const payload={display_name:String(d.get('display_name')||'').trim(),rating:Number(d.get('rating')),title:String(d.get('title')||'').trim(),body:String(d.get('body')||'').trim(),product_id:productId||String(d.get('product_id')||'').trim()||null,status:'pending'};
  if(payload.display_name.length<2||payload.body.length<10||payload.title.length<2||payload.rating<1||payload.rating>5){message.textContent='Revisa los campos. La opinión debe tener un título y al menos 10 caracteres.';return;}
  button.disabled=true;button.textContent='GUARDANDO…';message.textContent='Enviando tu reseña…';
  try{
   const response=await fetch(apiUrl,{method:'POST',headers:{...headers,Prefer:'return=minimal'},body:JSON.stringify(payload)});
   if(!response.ok){const detail=await response.text();throw new Error(`Supabase (${response.status}): ${detail.slice(0,260)}`);}
   form.reset();message.textContent='¡Gracias! Tu reseña se ha enviado y aparecerá cuando el equipo la haya revisado.';
   await load();
  }catch(err){console.error('PROV 9:10 review submit error:',err);message.textContent='No se ha podido enviar la reseña. '+err.message;}
  finally{button.disabled=false;button.textContent='ENVIAR RESEÑA →';}
 });
}

$('#year').textContent=new Date().getFullYear();renderProducts();renderProductDetail();renderCart();initReviews();if($('#productSearch'))$('#productSearch').addEventListener('input',renderProducts);if($('#clearProductSearch'))$('#clearProductSearch').onclick=()=>{$('#productSearch').value='';renderProducts();$('#productSearch').focus();};
// Regalo de bienvenida: popup automático para visitantes sin sesión.
const leadModal=$('#leadModal');
if(leadModal){
 const leadTitle=leadModal.querySelector('h2');
 const leadIntro=leadModal.querySelector('.modal-card > p:not(.eyebrow)');
 const leadSubmit=leadModal.querySelector('#leadForm button[type="submit"]');
 if(leadTitle)leadTitle.textContent='Crea tu cuenta y recibe GRATIS la guía cristiana';
 if(leadIntro)leadIntro.textContent='Al crear tu cuenta gratuita en PROV 9:10 te regalamos nuestra guía práctica de consejos cristianos para fortalecer tu fe cada día.';
 if(leadSubmit)leadSubmit.innerHTML='Crear mi cuenta y recibir la guía <span aria-hidden="true">→</span>';
 const showWelcomeGift=async()=>{
  try{
   if(sessionStorage.getItem('prov910_lead_seen'))return;
   if(sb){
    const {data}=await sb.auth.getSession();
    if(data?.session){sessionStorage.setItem('prov910_lead_seen','1');return;}
   }
   if(!document.querySelector('.modal:not(.hidden)')){
    showModal('leadModal');
    sessionStorage.setItem('prov910_lead_seen','1');
   }
  }catch(error){
   if(!document.querySelector('.modal:not(.hidden)'))showModal('leadModal');
  }
 };
 setTimeout(showWelcomeGift,3500);
}
// Los modales permanecen centrados y bloquean el fondo hasta cerrarse.
document.addEventListener('keydown',event=>{
 if(event.key==='Escape'){
  const opened=[...document.querySelectorAll('.modal:not(.hidden)')];
  const top=opened[opened.length-1];
  if(top&&!passwordRecoveryMode)hideModal(top.id);
 }
});
document.querySelectorAll('.modal').forEach(modal=>{
 modal.addEventListener('click',event=>{
  // El clic en el fondo no cierra el diálogo accidentalmente.
  if(event.target===modal)event.preventDefault();
 });
});
// Mark the popup as seen when the visitor closes it manually.
document.querySelectorAll('[data-close="leadModal"]').forEach(b=>b.addEventListener('click',()=>{try{sessionStorage.setItem('prov910_lead_seen','1')}catch(e){}}));
if('serviceWorker'in navigator&&location.protocol.startsWith('http')){navigator.serviceWorker.register('./service-worker.js').then(()=>{navigator.serviceWorker.addEventListener('controllerchange',()=>{try{if(!sessionStorage.getItem('prov910_sw_reload_v9')){sessionStorage.setItem('prov910_sw_reload_v9','1');location.reload();}}catch(e){location.reload();}});}).catch(()=>{});}