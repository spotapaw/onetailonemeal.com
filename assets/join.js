(function(){
  var URL='https://afszacrmvnlukcjclzmo.supabase.co/functions/v1/onetail-volunteer-signup';
  var f=document.getElementById('join-form'); if(!f) return;
  var ar=f.dataset.lang==='ar', st=f.querySelector('.paw-status');
  var M=ar?{head:'ينقصك:',roles:'دور واحد على الأقل',name:'اسمك',contact:'واتساب أو إنستغرام أو بريد إلكتروني (واحد على الأقل)',area:'منطقتك',country:'دولتك',consent:'الموافقة على التواصل',send:'جارٍ الإرسال…',ok:'شكرًا! وصلنا طلبك وسنتواصل معك قريبًا.',err:'لم يصل الطلب. حاول مرة أخرى أو راسلنا على إنستغرام.'}
        :{head:'Please fill in:',roles:'at least one role',name:'your name',contact:'WhatsApp, Instagram or email (at least one)',area:'your area',country:'your country',consent:'the OK-to-contact tick',send:'Sending…',ok:'Thank you! We have your sign-up and will be in touch soon.',err:"That didn't go through. Please try again or message us on Instagram."};
  var st2=document.createElement('style');st2.textContent='.j-bad{border:2px solid #C62828!important;border-radius:12px}.j-err{color:#C62828;font-weight:600}';document.head.appendChild(st2);
  function say(t,bad){st.textContent=t;st.className='paw-status'+(bad?' j-err':'');}
  f.addEventListener('submit',function(e){
    e.preventDefault();
    [].forEach.call(f.querySelectorAll('.j-bad'),function(x){x.classList.remove('j-bad')});
    var other=document.getElementById('j-area-other');
    var roles=[].map.call(f.querySelectorAll('input[name=roles]:checked'),function(i){return i.value});
    var CT=[['WhatsApp','j-wa'],['Instagram','j-ig'],['Email','j-em']].map(function(x){var v=document.getElementById(x[1]).value.trim();return v?x[0]+': '+v:''}).filter(Boolean),RAW=['j-wa','j-ig','j-em'].map(function(i){return document.getElementById(i).value.trim()}).filter(Boolean);
    var d={roles:roles,name:f.name.value.trim(),contact:RAW[0]||'',contacts:CT,area:(f.area.value==='other'?other.value.trim():f.area.value),country:f.country.value.trim(),note:[f.note.value.trim()].concat(CT.length>1?CT:[]).filter(Boolean).join(' | '),website:f.website.value,consent:f.consent.checked,lang:ar?'ar':'en'};
    var miss=[],first=null;
    function bad(ok,key,el){if(!ok){miss.push(M[key]);el.classList.add('j-bad');first=first||el;}}
    bad(roles.length,'roles',f.querySelector('.roles'));
    bad(d.name,'name',f.name); bad(RAW.length,'contact',document.getElementById('j-contacts'));
    bad(d.area,'area',f.area.value==='other'?other:f.area); bad(d.country,'country',f.country);
    bad(f.consent.checked,'consent',f.consent.closest('label')||f.consent);
    if(miss.length){say(M.head+' '+miss.join(ar?'، ':', '),1);first.scrollIntoView({behavior:'smooth',block:'center'});return}
    var b=f.querySelector('button[type=submit]'); b.disabled=true; say(M.send);
    fetch(URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)})
      .then(function(r){if(!r.ok) throw 0; f.reset(); say(M.ok)})
      .catch(function(){say(M.err,1); b.disabled=false});
  });
  f.addEventListener('input',function(e){var l=e.target.closest('.j-bad')||(e.target.classList.contains('j-bad')&&e.target);if(l)l.classList.remove('j-bad');},true);
  f.addEventListener('change',function(e){var l=e.target.closest('.j-bad');if(l)l.classList.remove('j-bad');},true);
})();
(function(){var a=document.getElementById('j-area'),w=document.getElementById('j-area-other-wrap');if(a&&w)a.addEventListener('change',function(){w.hidden=a.value!=='other';document.getElementById('j-area-other').required=!w.hidden;});})();
