'use strict';
const $=id=>document.getElementById(id);
const version=new URLSearchParams(location.search).get('version')==='A'?'A':'B';
const list=['B6','B6(O)','B8'], prices=[937000,969000,999000];
const features=['Touchscreen','Rear wiper','Fog lamps','Alloy wheels','Leatherette seats'];
const first=[0,1,1,2,2];
let required=version==='B'?0:null, support=false, mismatch=false;
const events=[];
function log(name) {
  const row=[events.length+1,version,name];
  events.push(row);
  const tr=$('events').insertRow();
  row.forEach(x=>{tr.insertCell().textContent=x;});
}
function download(name,text) {
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob(['\uFEFF'+text],{type:name.endsWith('.csv')?'text/csv':'text/plain'}));
  a.download=name;
  a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),2000);
}
for (const v of ['A','B']) {
  const b=$('v'+v.toLowerCase());
  b.setAttribute('aria-pressed',String(v===version));
  b.onclick=()=>{location.href='buyer-guide.html?version='+v+'#compare';};
}
$('interactive').hidden=version==='A';
function updateMatch() {
  [...$('features').children].forEach((b,j)=>b.setAttribute('aria-pressed',String(required===j)));
  if (required===null) { $('match').textContent='Use the table to choose a version.'; return; }
  const n=first[required];
  $('match').textContent=list[n]+' · ₹'+prices[n].toLocaleString('en-IN')+
    ' is the lowest-priced match among these three. '+(n?'It adds ₹'+
    (prices[n]-prices[0]).toLocaleString('en-IN')+' over B6.':'All three include this feature.');
  $('variant').selectedIndex=n;
}
function refresh() {
  $('copybox').hidden=true;
  $('feedback').textContent='';
  const conflict=!support && required!==null && $('variant').selectedIndex<first[required];
  if(conflict!==mismatch && !support) log(conflict?'feature_mismatch':'mismatch_resolved');
  mismatch=conflict;
  $('warning').hidden=!conflict;
  $('preview').disabled=conflict;
  if(conflict) $('mismatch').textContent=$('variant').value+' does not include your selection ('+
    features[required]+'). Choose '+list[first[required]]+' or remove the requirement.';
}
features.forEach((f,j)=>{
 const b=document.createElement('button');
 b.textContent=f;
 b.onclick=()=>{required=j;log('feature_selected');updateMatch();refresh();};
 $('features').appendChild(b);
});
function openForm(isHelp) {
  support=isHelp;
  $('request').hidden=false;
  $('sale').hidden=support;
  $('support').hidden=!support;
  $('heading').textContent=support?'Booking help':'Prepare quote request';
  log(support?'support_opened':'request_opened');
  refresh();
  $('request').scrollIntoView({block:'start'});
}
$('open').onclick=()=>openForm(false);
$('help').onclick=()=>openForm(true);
$('fix').onclick=()=>{updateMatch();log('variant_selected');refresh();};
$('drop').onclick=()=>{required=null;updateMatch();refresh();};
$('variant').onchange=()=>{log('variant_selected');refresh();};
['city','lang','emi','space','window','issue'].forEach(id=>$(id).onchange=refresh);
function draft() {
  const v=$('variant').value, city=$('city').selectedIndex, lang=$('lang').value;
  const place=city?'मुंबई':'ठाणे';
  const need=$('window').selectedIndex, days=need===1?30:60;
  const late=$('issue').selectedIndex===1;
  if(support) return ({
    en:(late?'My promised delivery date has passed. Please explain the delay.':'Please check my vehicle allocation.')+
       ' Please confirm the next written update from the '+$('city').value+' order team. I will share my booking reference through your secure channel.',
    hi:(late?'डिलीवरी की तय तारीख बीत गई है। कृपया देरी का कारण बताएं।':'कृपया बताएं कि मेरी गाड़ी आवंटित हुई है या नहीं।')+
       ' '+place+' की टीम अगली लिखित जानकारी कब देगी? मैं अपना बुकिंग नंबर सुरक्षित माध्यम से साझा करूंगा।',
    mr:(late?'गाडी देण्याची ठरलेली तारीख उलटून गेली आहे. कृपया उशिराचे कारण कळवा.':'कृपया माझ्या नावावर गाडीचे वाटप झाले आहे का ते कळवा.')+
       ' '+place+' येथील टीम पुढील माहिती लेखी कधी देईल? मी बुकिंग क्रमांक सुरक्षित माध्यमातून कळवेन.'
  })[lang];
  const text={
    en:['Please send a dated on-road quote for the Bolero '+v+' diesel in '+$('city').value+'. Show registration, insurance and optional extras separately.',
        'Please confirm the selected equipment on the quoted version',
        'Include the upfront payment, interest rate, term, fees, EMI and total repayment.',
        'Can I check luggage space with all seven seats in use at a test drive?',
        'Please check whether delivery within '+days+' days is possible.'],
    hi:['कृपया '+place+' के लिए बोलेरो '+v+' डीज़ल की तारीख सहित ऑन-रोड कीमत भेजें। रजिस्ट्रेशन, बीमा और वैकल्पिक सामान के खर्च अलग दिखाएं।',
        'कृपया इस वेरिएंट में इस सुविधा की पुष्टि करें',
        'डाउन पेमेंट, ब्याज दर, अवधि, शुल्क, ईएमआई और कुल भुगतान भी बताएं।',
        'क्या टेस्ट ड्राइव के समय सातों सीटों के इस्तेमाल के साथ सामान की जगह देख सकते हैं?',
        'क्या '+days+' दिनों के भीतर डिलीवरी संभव है?'],
    mr:['कृपया '+place+' येथील बोलेरो '+v+' डिझेलची ऑन-रोड किंमत तारखेसह कळवा. नोंदणी, विमा आणि ऐच्छिक वस्तूंचा खर्च वेगळा दाखवा.',
        'कृपया या व्हेरियंटमध्ये ही सुविधा आहे का ते कळवा',
        'डाउन पेमेंट, व्याजदर, कालावधी, शुल्क, मासिक हप्ता आणि एकूण परतफेड कळवा.',
        'टेस्ट ड्राइव्हच्या वेळी सातही आसने वापरताना सामानासाठी किती जागा उरते ते पाहता येईल का?',
        days+' दिवसांत गाडी मिळू शकेल का?']
  }[lang];
  const parts=[text[0]];
  if(required!==null) parts.push(text[1]+' ('+features[required]+').');
  if($('emi').checked) parts.push(text[2]);
  if($('space').checked) parts.push(text[3]);
  if(need) parts.push(text[4]);
  return parts.join('\n');
}
$('preview').onclick=()=>{
  if(mismatch) return;
  $('copybox').hidden=false;
  $('draft').textContent=draft();
  $('draft').lang=$('lang').value;
  log(support?'support_draft_ready':'request_draft_ready');
};
$('copy').onclick=async()=>{
 try{
  await navigator.clipboard.writeText($('draft').textContent);
  $('feedback').textContent='Copied. Nothing was sent.';
  log('message_copied');
 }catch{ $('feedback').textContent='Copy unavailable here. Select the draft or save it as a text file.'; }
};
$('save').onclick=()=>{download('bolero-request.txt',$('draft').textContent);log('draft_saved');};
$('export').onclick=()=>download('guide-session.csv','sequence,version,event\n'+events.map(r=>r.join(',')).join('\n')+'\n');
const inputs=['distance','efficiency','diesel'].map($);
function fuel() {
 const [km,eff,p]=inputs.map(i=>Number(i.value));
 $('fuel').textContent=inputs.every(i=>i.checkValidity())?'Estimated monthly fuel cost · ₹'+
  (km*p/eff).toLocaleString('en-IN',{maximumFractionDigits:0}):'Enter a non-negative distance and positive mileage and price within the input limits.';
}
inputs.forEach(i=>i.oninput=fuel);
log('guide_viewed');
updateMatch();
fuel();
