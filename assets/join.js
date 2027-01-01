(function(){
  var URL='https://afszacrmvnlukcjclzmo.supabase.co/functions/v1/onetail-volunteer-signup';
  var f=document.getElementById('join-form'); if(!f) return;
  var ar=f.dataset.lang==='ar', st=f.querySelector('.paw-status');
  var M=ar?{roles:'اختر دورًا واحدًا على الأقل.',need:'اكتب اسمك وطريقة للتواصل ومنطقتك ودولتك.',consent:'من فضلك وافق على أن نتواصل معك.',send:'جارٍ الإرسال…',ok:'شكرًا! وصلنا طلبك وسنتواصل معك قريبًا.',err:'لم يصل الطلب. حاول مرة أخرى أو راسلنا على إنستغرام.'}
        :{roles:'Pick at least one role.',need:'Please add your name, a way to reach you, your area and country.',consent:'Please tick the box so we can contact you.',send:'Sending…',ok:'Thank you! We have your sign-up and will be in touch soon.',err:"That didn't go through. Please try again or message us on Instagram."};
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var roles=[].map.call(f.querySelectorAll('input[name=roles]:checked'),function(i){return i.value});
    var d={roles:roles,name:f.name.value.trim(),contact:f.contact.value.trim(),area:(f.area.value==='other'?document.getElementById('j-area-other').value.trim():f.area.value),country:f.country.value.trim(),note:f.note.value.trim(),website:f.website.value,lang:ar?'ar':'en'};
    if(!roles.length){st.textContent=M.roles;return}
    if(!d.name||!d.contact||!d.area||!d.country){st.textContent=M.need;return}
    if(!f.consent.checked){st.textContent=M.consent;return}
    var b=f.querySelector('button[type=submit]'); b.disabled=true; st.textContent=M.send;
    fetch(URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)})
      .then(function(r){if(!r.ok) throw 0; f.reset(); st.textContent=M.ok})
      .catch(function(){st.textContent=M.err; b.disabled=false});
  });
})();
(function(){var a=document.getElementById('j-area'),w=document.getElementById('j-area-other-wrap');if(a&&w)a.addEventListener('change',function(){w.hidden=a.value!=='other';document.getElementById('j-area-other').required=!w.hidden;});})();
