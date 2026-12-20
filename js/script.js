// À MODIFIER : coordonnées réelles du cabinet
var CONFIG = {
  phone: "+213 549 53 18 48",
  whatsapp: "213549531848",
  address: "Lotissement Gigot, Birkhadem, Alger, Algérie",
  lat: 36.7237351,
  lng: 3.0480537,
  // Fiche Google Maps du cabinet (ouvre le vrai établissement, pas un simple point)
  mapUrl: "https://www.google.com/maps/place/Cabinet+dentaire+Docteur+Rimouche+Merouane/@36.7237394,3.0454788,17z/data=!4m6!3m5!1s0x128fad4e0e08b7b7:0xecd8d55108d127b2!8m2!3d36.7237351!4d3.0480537!16s%2Fg%2F11qnvlp35m"
};
document.getElementById("y").textContent = new Date().getFullYear();
// Heure d’Alger + statut ouvert/fermé (horaires à adapter)
var HOURS = {6:[9,22],0:[9,22],1:[9,22],2:[9,22],3:[9,22],4:[12,18]}; // 0 = dimanche, 4 = jeudi, 5 = vendredi (fermé)
function tick(){
  var now = new Date();
  var parts = new Intl.DateTimeFormat("fr-FR",{timeZone:"Africa/Algiers",hour:"2-digit",minute:"2-digit",hour12:false}).format(now);
  var wd = new Intl.DateTimeFormat("en-US",{timeZone:"Africa/Algiers",weekday:"short"}).format(now);
  var day = {Sun:0,Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6}[wd];
  var h = parseInt(parts.slice(0,2),10) + parseInt(parts.slice(3,5),10)/60;
  var r = HOURS[day];
  var open = r && h >= r[0] && h < r[1];
  document.getElementById("time").textContent = parts;
  document.getElementById("dot").className = "dot " + (open ? "open" : "closed");
  document.getElementById("state").textContent = open ? tr("Ouvert") : tr("Fermé");
}
tick(); setInterval(tick, 30000);
document.querySelectorAll("[data-phone]").forEach(function(e){e.textContent = CONFIG.phone});
document.querySelectorAll("[data-addr]").forEach(function(e){e.textContent = CONFIG.address});
document.querySelectorAll("[data-call]").forEach(function(e){e.href = "tel:" + CONFIG.phone.replace(/\s/g,"")});
document.querySelectorAll("[data-wa]").forEach(function(e){e.href = "https://wa.me/" + CONFIG.whatsapp});
document.querySelectorAll("[data-map]").forEach(function(e){e.href = CONFIG.mapUrl});
document.getElementById("send").addEventListener("click", function(){
  var n = document.getElementById("nom").value.trim();
  var m = document.getElementById("motif").value.trim();
  var txt = "Bonjour, je souhaite prendre rendez-vous." + (n ? " Nom : " + n + "." : "") + (m ? " Motif : " + m + "." : "");
  window.open("https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(txt), "_blank");
});


// ===== Langues : français / English / العربية =====
var DICT = {
"Accueil":["Home","الرئيسية"],"Nos soins":["Our care","علاجاتنا"],"Horaires":["Hours","أوقات العمل"],"Plan":["Map","الموقع"],"Contact":["Contact","اتصل بنا"],
"Prendre RDV":["Book now","احجز موعدًا"],"Prendre rendez-vous":["Book an appointment","احجز موعدًا"],
"Des soins dentaires attentifs, dans un cadre rassurant.":["Attentive dental care in a reassuring setting.","رعاية أسنان دقيقة في جوّ مريح."],
"Cabinet dentaire du Docteur Rimouche Merouane à Birkhadem, Alger. Prévention, soins et esthétique pour toute la famille.":["Dental practice of Dr Rimouche Merouane in Birkhadem, Algiers. Prevention, care and aesthetics for the whole family.","عيادة الدكتور ريموش مروان لطب الأسنان ببئر خادم، الجزائر العاصمة. وقاية وعلاج وتجميل لكل العائلة."],
"Nos soins":["Our care","علاجاتنا"],
"Une prise en charge complète, expliquée étape par étape.":["Complete care, explained step by step.","رعاية شاملة مع شرح كل خطوة."],
"Consultation et détartrage":["Check-up and scaling","الفحص وتنظيف الأسنان"],
"Bilan complet, conseils d’hygiène et nettoyage en profondeur.":["Full check-up, hygiene advice and deep cleaning.","فحص كامل ونصائح للنظافة وتنظيف عميق."],
"Soins conservateurs":["Restorative care","العلاج التحفظي"],
"Traitement des caries, dévitalisation et restauration de la dent.":["Cavity treatment, root canals and tooth restoration.","علاج التسوس وعلاج العصب وترميم السن."],
"Esthétique":["Aesthetics","التجميل"],
"Blanchiment et soins pour retrouver un sourire naturel.":["Whitening and care to bring back a natural smile.","تبييض وعلاجات لابتسامة طبيعية."],
"Prothèses":["Prosthetics","التركيبات"],
"Couronnes, bridges et prothèses adaptés à chaque patient.":["Crowns, bridges and prostheses tailored to each patient.","تيجان وجسور وتركيبات مناسبة لكل مريض."],
"Pédodontie":["Paediatric dentistry","طب أسنان الأطفال"],
"Soins doux pour les enfants, dans un esprit rassurant.":["Gentle care for children in a reassuring atmosphere.","علاج لطيف للأطفال في جوّ مطمئن."],
"Urgences":["Emergencies","الحالات المستعجلة"],
"Douleur, dent cassée ou abcès : contactez le cabinet rapidement.":["Pain, broken tooth or abscess: contact the practice quickly.","ألم أو سن مكسور أو خراج: اتصلوا بالعيادة بسرعة."],
"Nous vous accueillons du samedi au mercredi, et le jeudi après-midi.":["We welcome you from Saturday to Wednesday, and on Thursday afternoon.","نستقبلكم من السبت إلى الأربعاء، وبعد ظهر الخميس."],
"Samedi – Mercredi":["Saturday – Wednesday","السبت – الأربعاء"],"Jeudi":["Thursday","الخميس"],"Vendredi":["Friday","الجمعة"],"Samedi":["Saturday","السبت"],"Fermé":["Closed","مغلق"],"Sur rendez-vous":["By appointment","بموعد"],"Ouvert":["Open","مفتوح"],
"Pourquoi nous choisir":["Why choose us","لماذا نحن"],
"Un accueil chaleureux, des explications claires avant chaque soin et le respect strict des règles d’hygiène et de stérilisation.":["A warm welcome, clear explanations before each treatment and strict hygiene and sterilisation standards.","استقبال دافئ وشرح واضح قبل كل علاج والتزام صارم بقواعد النظافة والتعقيم."],
"Nous contacter":["Contact us","اتصل بنا"],
"Prenez rendez-vous par téléphone ou sur WhatsApp.":["Book by phone or on WhatsApp.","احجزوا موعدًا عبر الهاتف أو واتساب."],
"Voir sur Google Maps":["View on Google Maps","عرض على خرائط جوجل"],
"Demande de rendez-vous":["Appointment request","طلب موعد"],
"Votre message s’ouvre dans WhatsApp, prêt à envoyer.":["Your message opens in WhatsApp, ready to send.","تُفتح رسالتكم في واتساب جاهزة للإرسال."],
"Envoyer sur WhatsApp":["Send on WhatsApp","إرسال عبر واتساب"],
"Où nous trouver":["Find us","أين نحن"],
"Cabinet dentaire Dr Rimouche Merouane, Alger.":["Dental practice of Dr Rimouche Merouane, Algiers.","عيادة الدكتور ريموش مروان لطب الأسنان، الجزائر العاصمة."],
"Soins dentaires":["Dental care","علاج الأسنان"],"Caries, dévitalisation et restauration de la dent.":["Cavities, root canals and tooth restoration.","علاج التسوس وعلاج العصب وترميم السن."],
"Nettoyage en profondeur pour des gencives saines.":["Deep cleaning for healthy gums.","تنظيف عميق للحفاظ على لثة سليمة."],
"Blanchiment":["Whitening","تبييض الأسنان"],"Un sourire plus éclatant, sans abîmer l’émail.":["A brighter smile without damaging the enamel.","ابتسامة أكثر إشراقًا دون الإضرار بالمينا."],
"Esthétique dentaire":["Cosmetic dentistry","تجميل الأسنان"],"Retrouvez un sourire harmonieux et naturel.":["Get a harmonious, natural-looking smile.","استعيدوا ابتسامة متناسقة وطبيعية."],
"Chirurgies dentaires":["Dental surgery","جراحة الأسنان"],"Interventions chirurgicales réalisées avec soin.":["Surgical procedures carried out with care.","تدخلات جراحية تُجرى بعناية."],
"ODF (orthodontie)":["Orthodontics (ODF)","تقويم الأسنان (ODF)"],"Aligner les dents pour un sourire droit et une bonne mastication.":["Aligning teeth for a straight smile and a good bite.","تصفيف الأسنان لابتسامة مستقيمة ومضغ سليم."],
"Implants dentaires":["Dental implants","زراعة الأسنان"],"Remplacer une ou plusieurs dents de façon durable et naturelle.":["Replace one or several teeth in a lasting, natural way.","تعويض سن أو عدة أسنان بشكل دائم وطبيعي."],
"Prothèses fixes et amovibles":["Fixed and removable prostheses","التركيبات الثابتة والمتحركة"],"Couronnes en zircone, bridges et prothèses amovibles sur mesure.":["Zirconia crowns, bridges and removable prostheses made to measure.","تيجان زيركون وجسور وتركيبات متحركة حسب الحاجة."],
"Le cabinet":["The practice","العيادة"],
"Cabinet dentaire du Docteur Rimouche Merouane, à Birkhadem (Alger).":["Dental practice of Dr Rimouche Merouane, in Birkhadem (Algiers).","عيادة الدكتور ريموش مروان لطب الأسنان، في بئر خادم (الجزائر العاصمة)."],
"Soins dentaires, esthétique, chirurgie, implants, orthodontie et prothèses, expliqués étape par étape.":["Dental care, aesthetics, surgery, implants, orthodontics and prostheses, explained step by step.","علاج الأسنان والتجميل والجراحة والزراعة والتقويم والتركيبات، مع شرح كل خطوة."],
"Résultats : couronnes en zircone":["Results: zirconia crowns","نتائج: تيجان الزيركون"],
"Résultats variables selon les patients.":["Results vary from patient to patient.","تختلف النتائج من مريض إلى آخر."],
"Remplissez ce formulaire : le cabinet vous confirme l’heure.":["Fill in this form: the practice will confirm your time.","املؤوا هذا النموذج وسيؤكد لكم المكتب الموعد."],
"Nom et prénom":["Full name","الاسم واللقب"],
"Téléphone":["Phone","الهاتف"],
"Type de soin":["Type of care","نوع العلاج"],
"Consultation":["Consultation","فحص"],
"Douleur / urgence":["Pain / emergency","ألم / استعجال"],
"Autre":["Other","أخرى"],
"Date souhaitée":["Preferred date","التاريخ المفضل"],
"Moment de la journée":["Time of day","وقت اليوم"],
"Peu importe":["Any time","لا يهم"],
"Matin":["Morning","صباحًا"],
"Après-midi":["Afternoon","بعد الظهر"],
"C’est ma première visite":["This is my first visit","هذه زيارتي الأولى"],
"Précisions (facultatif)":["Details (optional)","تفاصيل (اختياري)"],
"Ex. douleur en bas à droite depuis 3 jours":["E.g. pain at the bottom right for 3 days","مثال: ألم في الجهة السفلية اليمنى منذ 3 أيام"],
"Envoyer la demande":["Send request","إرسال الطلب"],
"Vos informations servent uniquement à gérer votre rendez-vous.":["Your information is only used to manage your appointment.","تُستعمل معلوماتكم فقط لتسيير موعدكم."],
"Demande enregistrée ! Le cabinet vous contactera pour confirmer l’heure.":["Request saved! The practice will contact you to confirm the time.","تم تسجيل الطلب! سيتصل بكم المكتب لتأكيد الموعد."],
"Impossible d’enregistrer la demande pour le moment. Envoyez-la par WhatsApp.":["Could not save your request right now. Please send it by WhatsApp.","تعذّر تسجيل الطلب حاليًا. أرسلوه عبر واتساب."],
"Vérifiez votre nom et votre téléphone.":["Please check your name and phone number.","تحققوا من الاسم ورقم الهاتف."],
"Confirmer aussi par WhatsApp":["Also confirm on WhatsApp","أكّدوا أيضًا عبر واتساب"],
"Envoyer par WhatsApp":["Send on WhatsApp","إرسال عبر واتساب"],
"Appeler":["Call","اتصل"]
};
var PH = {"Votre nom":["Your name","اسمكم"],"Motif (douleur, détartrage…)":["Reason (pain, scaling…)","السبب (ألم، تنظيف…)"]};
var LANG = "fr";
function tr(s){var e = (typeof DICT!=="undefined" && DICT) ? DICT[s] : null; return (LANG==="en"&&e) ? e[0] : (LANG==="ar"&&e) ? e[1] : s;}
function applyLang(l){
  LANG = l;
  document.documentElement.lang = l;
  document.documentElement.dir = l==="ar" ? "rtl" : "ltr";
  document.querySelectorAll("nav a,.hero h1,.hero p,.hero .btn,.btn-pill,h2,.sub,.card h3,.card p,.scard h3,.scard p,#cabinet p,#cabinet .btn,.callbar span,td,#send,.contact .btn").forEach(function(el){
    if(!el.dataset.fr) el.dataset.fr = el.textContent.trim();
    el.textContent = tr(el.dataset.fr);
  });
  [["nom"],["motif"]].forEach(function(p){
    var el = document.getElementById(p[0]);
    if(!el.dataset.fr) el.dataset.fr = el.placeholder;
    var e = PH[el.dataset.fr]; el.placeholder = (l==="en"&&e)?e[0]:(l==="ar"&&e)?e[1]:el.dataset.fr;
  });
  tick();
}
var sel = document.getElementById("lang");
sel.addEventListener("change", function(){
  applyLang(sel.value);
  try{ localStorage.setItem("lang", sel.value); }catch(e){}
});
try{ var saved = localStorage.getItem("lang"); if(saved){ sel.value = saved; applyLang(saved); } }catch(e){}

// ===== Menu de langue personnalisé =====
var langBtn = document.getElementById("langBtn"), langMenu = document.getElementById("langMenu");
var NAMES = {fr:"Français", en:"English", ar:"العربية"};
function markLang(v){
  document.getElementById("langLabel").textContent = NAMES[v];
  langMenu.querySelectorAll("li").forEach(function(li){ li.setAttribute("aria-selected", li.dataset.v===v ? "true" : "false"); });
}
function closeMenu(){ langMenu.hidden = true; langBtn.setAttribute("aria-expanded","false"); }
langBtn.addEventListener("click", function(e){
  e.stopPropagation();
  var open = langMenu.hidden;
  langMenu.hidden = !open;
  langBtn.setAttribute("aria-expanded", open ? "true" : "false");
});
langMenu.addEventListener("click", function(e){
  var li = e.target.closest("li"); if(!li) return;
  sel.value = li.dataset.v;
  sel.dispatchEvent(new Event("change"));
  markLang(li.dataset.v);
  closeMenu();
});
document.addEventListener("click", closeMenu);
document.addEventListener("keydown", function(e){ if(e.key==="Escape") closeMenu(); });
markLang(sel.value);

// ===== Porte de la salle de soin : s'ouvre en haut de page, se ferme quand on descend =====
(function(){
  var s = document.getElementById("doorScene"); if (!s) return;
  var hero = s.closest(".hero");
  var cur = 0, target = 0, hover = false, raf = null;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function goal(){
    if (hover) return 1;
    var p = Math.min(Math.max(window.scrollY / (hero.offsetHeight * 0.55), 0), 1);
    return 1 - p;
  }
  function paint(){ hero.style.setProperty("--o", cur.toFixed(4)); }
  function step(){
    var d = target - cur;
    if (Math.abs(d) < 0.001) { cur = target; paint(); raf = null; return; }
    cur += d * 0.07; paint(); raf = requestAnimationFrame(step);
  }
  function update(){
    target = goal();
    if (reduce) { cur = target; paint(); } else if (!raf) { raf = requestAnimationFrame(step); }
  }
  hero.addEventListener("mouseenter", function(){ hover = true; update(); });
  hero.addEventListener("mouseleave", function(){ hover = false; update(); });
  window.addEventListener("scroll", update, {passive: true});
  window.addEventListener("resize", update);
  paint();
  setTimeout(update, 700); // à l'arrivée sur le site, la porte s'ouvre toute seule
})();

// ===== Carrousel des soins =====
(function(){
  var row = document.getElementById("soinsRow"); if (!row) return;
  function go(dir){
    var card = row.querySelector(".scard");
    var rtl = document.documentElement.dir === "rtl";
    row.scrollBy({left: dir * (card.offsetWidth + 16) * (rtl ? -1 : 1), behavior: "smooth"});
  }
  document.querySelector(".cbtn.prev").addEventListener("click", function(){ go(-1); });
  document.querySelector(".cbtn.next").addEventListener("click", function(){ go(1); });
  row.querySelectorAll(".go").forEach(function(a){
    a.addEventListener("click", function(){
      var m = document.getElementById("motif");
      if (m && !m.value) m.value = a.dataset.service;
    });
  });
})();
