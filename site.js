
(function(){
 var nav=document.querySelector('.nav'),bg=document.querySelector('.burger');
 if(nav&&bg){bg.addEventListener('click',function(){var o=nav.classList.toggle('open');bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'Close menu':'Open menu');bg.textContent=o?'✕':'☰'});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');bg.setAttribute('aria-expanded','false');bg.textContent='☰';bg.focus()}});
  nav.querySelectorAll('.links a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');bg.setAttribute('aria-expanded','false');bg.textContent='☰'})});}
 window.xtoast=function(msg){var t=document.getElementById('xtoast');if(!t){t=document.createElement('div');t.id='xtoast';t.className='xtoast';t.setAttribute('role','status');t.setAttribute('aria-live','polite');document.body.appendChild(t)}t.textContent=msg;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove('show')},2600)};
 window.xvalidate=function(f){var ok=true,first=null;f.querySelectorAll('input,select,textarea').forEach(function(el){
   var old=el.parentNode.querySelector('.xerr');if(old)old.remove();el.removeAttribute('aria-invalid');
   var v=(el.value||'').trim(),msg='';
   if(el.required){if(el.type==='checkbox'){if(!el.checked)msg='Please tick this box to continue.'}else if(!v)msg='Please fill this in.'}
   if(!msg&&v&&el.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v))msg='That email doesn\'t look right. Try name@example.com.';
   if(!msg&&v&&el.type==='tel'&&!/^[+0-9 ()\-]{7,18}$/.test(v))msg='Enter a phone number with 7 to 15 digits.';
   if(!msg&&v&&el.type==='number'&&el.min!==''&&+v<+el.min)msg='Please enter '+el.min+' or more.';
   if(!msg&&v&&el.type==='date'&&el.min&&v<el.min)msg='Please pick a later date.';
   if(!msg&&v&&el.type==='date'&&el.max&&v>el.max)msg='That date is too far ahead.';
   if(!msg&&el.minLength>0&&v&&v.length<el.minLength)msg='Please write at least '+el.minLength+' characters.';
   if(msg){ok=false;el.setAttribute('aria-invalid','true');var s=document.createElement('span');s.className='xerr';s.setAttribute('role','alert');s.textContent=msg;(el.closest('.fld')||el.parentNode).appendChild(s);if(!first)first=el}});
   if(first)first.focus();return ok};
 document.querySelectorAll('form[data-success]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();
   if(f.dataset.custom&&window[f.dataset.custom]&&!window[f.dataset.custom](f))return;
   if(!window.xvalidate(f))return;
   var d=document.createElement('div');d.className='fsuccess';d.setAttribute('role','status');d.tabIndex=-1;
   var msg=f.dataset.success.split('|');d.innerHTML='<b>'+msg[0]+'</b>'+(msg[1]||'');
   var again=document.createElement('button');again.type='button';again.className='btn';again.textContent='Send another';again.onclick=function(){f.reset();d.replaceWith(f);f.querySelectorAll('.fsuccess').forEach(function(x){x.remove()});f.querySelector('input,select,textarea').focus()};
   d.appendChild(again);f.replaceWith(d);d.focus();if(f.dataset.after&&window[f.dataset.after])window[f.dataset.after](f)})});
 window.xfilter=function(opts){var chips=document.querySelectorAll(opts.chips),items=document.querySelectorAll(opts.items),out=opts.count&&document.querySelector(opts.count);
   function run(k){chips.forEach(function(c){c.setAttribute('aria-pressed',c.dataset.f===k)});var n=0;items.forEach(function(it){var cats=(it.dataset.cat||'').split(' ');var show=k==='all'||cats.indexOf(k)>-1;it.classList.toggle('xhide',!show);if(show)n++});if(out)out.textContent=n+' '+(n===1?opts.one:opts.many)+' shown'}
   chips.forEach(function(c){c.addEventListener('click',function(){run(c.dataset.f)})});run('all')};
})();

 window.d2step=function(root,cb){(root||document).querySelectorAll('.stp-c').forEach(function(c){var o=c.querySelector('output'),mn=+o.dataset.min,mx=+o.dataset.max;
   function upd(){var v=+o.textContent;c.querySelector('.qm').disabled=v<=mn;c.querySelector('.qp').disabled=v>=mx}
   c.querySelector('.qp').onclick=function(){var v=+o.textContent;if(v<mx){o.textContent=v+1;upd();cb&&cb()}};
   c.querySelector('.qm').onclick=function(){var v=+o.textContent;if(v>mn){o.textContent=v-1;upd();cb&&cb()}};upd()})};
 window.d2val=function(id){var e=document.getElementById(id);return e?+e.textContent:0};
 window.d2euro=function(n){return '€'+(Math.round(n*100)/100).toFixed(2).replace('.00','')};
 window.d2min=function(){var d=new Date();d.setDate(d.getDate()+1);return d.toISOString().slice(0,10)};
 document.querySelectorAll('input[type=date][data-future]').forEach(function(i){i.min=window.d2min()});
(function(){
 if(document.getElementById('tr-grid'))xfilter({chips:'[data-f]',items:'.tr',count:'#tr-count',one:'trick',many:'tricks'});
 var lines=document.getElementById('tb-lines');
 if(lines){
  function art(tricks,box){var cols={classic:['#6C3CE0','#3B2270'],star:['#2B4C9B','#1B2F66'],gold:['#F6C445','#C99A1E']}[box];
   var h='<svg viewBox="0 0 300 250" role="img" aria-label="Drawing of your '+box+' trick box holding '+tricks.length+' tricks">';
   h+='<rect width="300" height="250" rx="24" fill="#F4EEFF"/>';
   var n=tricks.length;
   for(var i=0;i<n;i++){var x=150+(i-(n-1)/2)*34;var y=118-(i%2)*22;h+='<text x="'+x.toFixed(1)+'" y="'+y+'" text-anchor="middle" font-size="34">'+tricks[i]+'</text>'}
   h+='<path d="M60 120 H240 L228 225 H72Z" fill="'+cols[0]+'" stroke="#231542" stroke-width="4" stroke-linejoin="round"/>';
   h+='<rect x="52" y="104" width="196" height="26" rx="8" fill="'+cols[1]+'" stroke="#231542" stroke-width="4"/>';
   if(box==='star')h+='<text x="150" y="185" text-anchor="middle" font-size="34">⭐</text>';
   if(box==='gold')h+='<rect x="70" y="160" width="160" height="14" fill="#FFF1B8" opacity=".8"/>';
   if(box==='classic')h+='<text x="150" y="190" text-anchor="middle" font-size="32">🐰</text>';
   if(!n)h+='<text x="150" y="90" text-anchor="middle" font-family="sans-serif" font-size="17" font-weight="700" fill="#231542">Pick tricks to fill your box ✨</text>';
   return h+'</svg>'}
  function calc(){var t=[].slice.call(document.querySelectorAll('[name=trick]:checked'));
   document.querySelectorAll('[name=trick]').forEach(function(c){c.disabled=!c.checked&&t.length>=6});
   var box=document.querySelector('[name=box]:checked').value,bp={classic:6,star:9,gold:14}[box];
   var h='',tot=0,emo=[];t.forEach(function(x){tot+=+x.dataset.p;h+='<li><span>'+x.dataset.e+' '+x.dataset.n+'</span><b>€'+x.dataset.p+'</b></li>';emo.push(x.dataset.e)});
   if(t.length){h+='<li><span>'+({classic:'Classic hat box',star:'Starry box',gold:'Golden deluxe box'})[box]+'</span><b>€'+bp+'</b></li>';tot+=bp;
    document.querySelectorAll('[name=extra]:checked').forEach(function(x){tot+=+x.value;h+='<li><span>'+x.dataset.n+'</span><b>+€'+x.value+'</b></li>'});
    if(t.length>=4){var d=tot*0.1;tot-=d;h+='<li><span>4+ tricks bundle (10% off)</span><b>−'+d2euro(d)+'</b></li>'}}
   lines.innerHTML=h||'<li>No tricks picked yet.</li>';document.getElementById('tb-total').textContent=d2euro(tot);
   document.getElementById('tb-note').textContent=t.length?(t.length+' of 6 tricks picked'+(t.length>=4?' · bundle discount applied! ✨':t.length<4?' · pick '+(4-t.length)+' more for 10% off':'')):'';
   document.getElementById('tb-art').innerHTML=art(emo,box)}
  document.querySelectorAll('[name=trick],[name=box],[name=extra]').forEach(function(i){i.addEventListener('change',calc)});calc();
  window.rhCheck=function(){if(!document.querySelectorAll('[name=trick]:checked').length){xtoast('Pick at least one trick first ✨');return false}return true}}
 var shl=document.getElementById('sh-lines');
 if(shl){d2step(document,est);
  function est(){var s=document.querySelector('[name=show]:checked');if(!s)return;var card=document.querySelector('.sh[data-k="'+s.value+'"]');var base=+card.dataset.b,g=d2val('sh-kids'),ex=Math.max(0,g-15)*3;
   shl.innerHTML='<li><span>'+card.dataset.n+' (up to 15 guests)</span><b>€'+base+'</b></li>'+(ex?'<li><span>'+(g-15)+' extra guests × €3</span><b>€'+ex+'</b></li>':'')+'<li><span>Guests</span><b>'+g+'</b></li>';
   document.getElementById('sh-total').textContent=d2euro(base+ex)}
  document.querySelectorAll('[name=show]').forEach(function(i){i.addEventListener('change',est)});est()}
 document.querySelectorAll('.pick').forEach(function(b){b.onclick=function(){var card=b.closest('.sh');var r=document.querySelector('[name=show][value="'+card.dataset.k+'"]');if(r){r.checked=true;r.dispatchEvent(new Event('change'))}document.getElementById('sh-form').scrollIntoView({behavior:'smooth',block:'center'});xtoast('Estimating '+b.dataset.w+' 🎩')}});
})();