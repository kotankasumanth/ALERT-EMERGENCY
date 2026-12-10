const $ = (id) => document.getElementById(id);
let countdown = null;
let seconds = 5;
let currentCoords = null;

const words = {
  en: {eyebrow:"PERSONAL SAFETY",greeting:"Your safety matters.",subheading:"Stay prepared. Get help when you need it.",emergencyLabel:"EMERGENCY ASSISTANCE",tapText:"TAP FOR HELP",locationTitle:"My Location",locationHint:"Get your current GPS position",getLocation:"Get location",shareLocation:"Share location",contactsTitle:"Emergency Contacts",contactsHint:"Save trusted people on this device",quickTitle:"Quick help",quickHint:"If you are in immediate danger in India, call the official emergency number."},
  te: {eyebrow:"వ్యక్తిగత భద్రత",greeting:"మీ భద్రత ముఖ్యం.",subheading:"సిద్ధంగా ఉండండి. అవసరమైనప్పుడు సహాయం పొందండి.",emergencyLabel:"అత్యవసర సహాయం",tapText:"సహాయం కోసం నొక్కండి",locationTitle:"నా లొకేషన్",locationHint:"మీ ప్రస్తుత GPS స్థానాన్ని పొందండి",getLocation:"లొకేషన్ పొందండి",shareLocation:"లొకేషన్ షేర్ చేయండి",contactsTitle:"అత్యవసర పరిచయాలు",contactsHint:"నమ్మకమైన వ్యక్తులను సేవ్ చేయండి",quickTitle:"త్వరిత సహాయం",quickHint:"భారతదేశంలో తక్షణ ప్రమాదం ఉంటే అధికారిక అత్యవసర నంబర్‌కు కాల్ చేయండి."},
  hi: {eyebrow:"व्यक्तिगत सुरक्षा",greeting:"आपकी सुरक्षा ज़रूरी है।",subheading:"तैयार रहें। ज़रूरत पड़ने पर मदद लें।",emergencyLabel:"आपातकालीन सहायता",tapText:"मदद के लिए दबाएँ",locationTitle:"मेरी लोकेशन",locationHint:"अपनी वर्तमान GPS लोकेशन पाएँ",getLocation:"लोकेशन पाएँ",shareLocation:"लोकेशन साझा करें",contactsTitle:"आपातकालीन संपर्क",contactsHint:"भरोसेमंद लोगों को सेव करें",quickTitle:"त्वरित सहायता",quickHint:"भारत में तत्काल खतरे में हों तो आधिकारिक आपातकालीन नंबर पर कॉल करें।"}
};

function renderContacts(){
  const list = $("contactList");
  const contacts = JSON.parse(localStorage.getItem("ae_contacts") || "[]");
  list.innerHTML = "";
  contacts.forEach((c,i)=>{
    const li=document.createElement("li");
    const span=document.createElement("span"); span.textContent=`${c.name} · ${c.phone}`;
    const btn=document.createElement("button"); btn.textContent="Remove"; btn.addEventListener("click",()=>{contacts.splice(i,1);localStorage.setItem("ae_contacts",JSON.stringify(contacts));renderContacts();});
    li.append(span,btn); list.append(li);
  });
}
$("contactForm").addEventListener("submit",(e)=>{
  e.preventDefault();
  const name=$("contactName").value.trim(), phone=$("contactPhone").value.trim();
  if(!name || !phone) return;
  const contacts=JSON.parse(localStorage.getItem("ae_contacts")||"[]");
  contacts.push({name,phone}); localStorage.setItem("ae_contacts",JSON.stringify(contacts));
  $("contactForm").reset(); renderContacts();
});

$("sos").addEventListener("click",()=>{
  if(countdown) return;
  seconds=5; $("cancel").classList.remove("hidden");
  $("sosStatus").textContent=`Demo countdown: ${seconds} seconds. Cancel if this was accidental.`;
  countdown=setInterval(()=>{
    seconds--;
    if(seconds>0){$("sosStatus").textContent=`Demo countdown: ${seconds} seconds. Cancel if this was accidental.`;}
    else{clearInterval(countdown);countdown=null;$("cancel").classList.add("hidden");$("sosStatus").textContent="Demo finished. No alert or call was sent. Use the Call 112 button only if you need emergency help.";}
  },1000);
});
$("cancel").addEventListener("click",()=>{if(countdown)clearInterval(countdown);countdown=null;$("cancel").classList.add("hidden");$("sosStatus").textContent="Demo cancelled. No alert was sent.";});

$("getLocation").addEventListener("click",()=>{
  if(!navigator.geolocation){$("locationResult").textContent="GPS is not supported by this browser.";return;}
  $("locationResult").textContent="Requesting location permission…";
  navigator.geolocation.getCurrentPosition(pos=>{
    currentCoords={lat:pos.coords.latitude,lon:pos.coords.longitude};
    const url=`https://maps.google.com/?q=${currentCoords.lat},${currentCoords.lon}`;
    $("locationResult").textContent=`Location found: ${currentCoords.lat.toFixed(5)}, ${currentCoords.lon.toFixed(5)}`;
    $("shareLocation").disabled=false;
    $("shareLocation").dataset.url=url;
  },err=>{$("locationResult").textContent=err.code===1?"Location permission denied. Allow location in browser settings.":"Could not get location. Try again outdoors.";},{enableHighAccuracy:true,timeout:15000});
});
$("shareLocation").addEventListener("click",async()=>{
  const url=$("shareLocation").dataset.url;
  if(navigator.share){try{await navigator.share({title:"My location",text:"My current location:",url});}catch(e){}}
  else if(navigator.clipboard){await navigator.clipboard.writeText(url);$("locationResult").textContent="Map link copied. You can paste it into a message.";}
  else window.open(url,"_blank");
});
$("language").addEventListener("change",e=>{
  const w=words[e.target.value]; Object.keys(w).forEach(k=>{if($(k))$(k).textContent=w[k];});
});
renderContacts();
if("serviceWorker" in navigator && location.protocol.startsWith("http")) window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
