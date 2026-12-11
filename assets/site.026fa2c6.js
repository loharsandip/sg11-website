
(function(){
  var doc=document, $=function(s,r){return (r||doc).querySelector(s)}, $$=function(s,r){return Array.prototype.slice.call((r||doc).querySelectorAll(s))};
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine=window.matchMedia('(pointer:fine)').matches;
  doc.documentElement.classList.add('js');

  /* routing: real URLs on sg11.in (history API), hash fallback anywhere else (previews, local files) */
  var pages=['home','design','meditation','passions','case'];
  var paths={home:'/',design:'/design/',meditation:'/mindfulness/',passions:'/passion/'};
  var projects=[];try{projects=JSON.parse($('#projects-data').textContent)}catch(e){}
  function proj(slug){for(var i=0;i<projects.length;i++)if(projects[i].slug===slug)return projects[i];return null}
  function isCase(p){return p.indexOf('case:')===0}
  function pathOf(p){return isCase(p)?'/design/'+p.slice(5)+'/':paths[p]}
  function hashOf(p){return isCase(p)?'design/'+p.slice(5):p}
  function esc(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
  var ARW='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 12h18M14 5l7 7-7 7"/></svg>';
  function href(p){return pathMode?pathOf(p):'#'+hashOf(p)}
  var meta={
    home:{t:'Sandip Gadilohar | Product Designer, Alternative Healing Therapist, Artist',d:'Product designer by profession, seeker by nature. I practise alternative healing, teach yoga and meditation, and mix live sound.'},
    design:{t:'UX Design Portfolio | Sandip Gadilohar, Senior Product Designer',d:'Senior Product Designer with 9+ years across healthcare, enterprise SaaS, fintech, aviation, supply chain and defence. Case studies, career journey and design leadership by Sandip Gadilohar.'},
    meditation:{t:'Meditation, Yoga & Healing Sessions | Sandip Gadilohar',d:'Art of Living faculty Sandip Gadilohar teaches meditation and yoga, facilitates the Happiness Program and Sahaj Samadhi, and offers one-to-one alternative healing sessions.'},
    passions:{t:'Passions: Music, Sport & Photography | Sandip Gadilohar',d:"Photography, guitar, live sound, cricket, pickleball and the gym: what fills Sandip Gadilohar's time beyond design and teaching."}
  };
  var pathMode=/^(www\.)?sg11\.in$|^localhost$|^127\.0\.0\.1$/.test(location.hostname);
  var colors={home:'var(--bg)',design:'#b794ff',meditation:'#ffb04a',passions:'#c6f26b'};
  var cur='home', busy=false;
  function setMeta(p){
    doc.title=meta[p].t;
    var d=$('meta[name="description"]'); if(d)d.setAttribute('content',meta[p].d);
    var c=$('link[rel="canonical"]'); if(c)c.setAttribute('href','https://sg11.in'+pathOf(p));
  }
  function caseMeta(pr){return {t:pr.title+' case study | Sandip Gadilohar',d:pr.summary}}
  function tileHTML(pr,badge){
    var th=(pr.thumb||[]).map(function(f,k){return '<span class="pt-dev pt-d'+(k+1)+'"><img src="'+(pathMode?'/':'')+'assets/'+esc(pr.dir||'sarathi')+'/'+esc(f)+'" alt="" loading="lazy" decoding="async"></span>'}).join('');
    return '<a class="ptile rv" href="'+href('case:'+pr.slug)+'" data-go="case:'+esc(pr.slug)+'"><span class="pt-img'+(pr.wide?' pt-wide':'')+'" style="--h:'+esc(pr.hue)+'">'+th+(pr.tile?'<span class="pt-stat"><b>'+esc(pr.tile[0])+'</b><i>'+esc(pr.tile[1])+'</i></span>':'')+(badge?'<span class="pt-bd"><b>'+badge[0]+'</b>'+badge[1]+'</span>':'')+'<span class="pt-ar">'+ARW+'</span></span><span class="pt-t">'+esc(pr.title)+'</span><span class="pt-k">'+esc(badge?badge[2]:pr.kind)+'</span></a>';
  }
  function renderList(){
    var el=$('#projects'); if(!el)return;
    el.className='ptiles';
    el.innerHTML=projects.filter(function(pr){return pr.custom!=='ecg'}).map(function(pr){return tileHTML(pr)}).join('');
    var hub=$('#ecg-hub'); if(!hub)return;
    var order=[['ecg-board-meeting','The flow','Product flow · four roles'],['ecg-dashboard','The home screen','Dashboard · notifications'],['ecg-design-system','The system','Design system · components'],['ecg-design-review','The process','Design review · 30 weeks']];
    hub.innerHTML='<div class="ecg-hub rv"><div class="eh-top"><div class="eh-l"><span class="eh-ey"><i></i>EY · Digi Secretarial Compliance Tool</span><h4>One regulated platform, <em>four angles</em></h4><p>EY’s compliance platform for company secretaries: four roles, one legal process, from first notice to final filing.</p></div></div><div class="ptiles eh-grid">'+order.map(function(o,i){var pr=proj(o[0]);return pr?tileHTML(pr,[('0'+(i+1)),o[1],o[2]]):''}).join('')+'</div></div>';
  }
  function renderCase(slug){
    var pr=proj(slug),i=projects.indexOf(pr),nx=projects[(i+1)%projects.length],td=pr.todo?' todo':'';
    var CR=pr.custom==='sarathi'?SR:pr.custom==='onescore'?OS:pr.custom==='athena'?AT:pr.custom==='cars24'?CA:pr.custom==='defence'?DI:pr.custom==='scpo'?SP:pr.custom==='ecg'?ECG:null;if(CR){var hh=CR.html(pr);if(projects.length>1)hh+='<div class="cnext"><a class="proj-head" href="'+href('case:'+nx.slug)+'" data-go="case:'+esc(nx.slug)+'"><span class="n">Next</span><span class="t">'+esc(nx.title)+'</span><span class="d">'+esc(nx.kind)+'</span><span class="ar">'+ARW+'</span></a></div>';$('#case-root').innerHTML=hh;CR.mount();return}
    var h='<a class="back" href="'+href('design')+'" data-go="design">'+ARW+'All projects</a>';
    h+='<h1 class="xl" style="font-size:clamp(3rem,8vw,7rem);margin-top:28px">'+esc(pr.title)+'</h1>';
    h+='<p class="lede" style="margin-top:24px;max-width:56ch">'+esc(pr.summary)+'</p>';
    h+='<div class="cmeta"><div><small>Role</small><span class="'+td+'">'+esc(pr.role)+'</span></div><div><small>Team</small><span class="'+td+'">'+esc(pr.team)+'</span></div><div><small>Timeline</small><span class="'+td+'">'+esc(pr.timeline)+'</span></div><div><small>Tools</small><span class="'+td+'">'+esc(pr.tools)+'</span></div></div>';
    h+='<div class="chero ph h-'+['b','i','p','t','s'][i%5]+'" style="--h:'+esc(pr.hue)+'" data-label="Hero image · replace"></div>';
    pr.sections.forEach(function(sc){
      var shots='';if(sc.shots){shots='<div class="shots">';for(var k=0;k<sc.shots;k++)shots+='<div class="ph h-'+['i','b','t','s','p'][(i+k)%5]+'" style="--h:'+esc((+pr.hue+40*k)%360)+'" data-label="Screen · replace"></div>';shots+='</div>'}
      h+='<div class="cs"><h3>'+sc.h+'</h3><div class="cs-body">'+sc.p.map(function(t){return '<p class="'+(pr.todo?'todo':'')+'">'+esc(t)+'</p>'}).join('')+shots+'</div></div>';
    });
    if(projects.length>1)h+='<div class="cnext"><a class="proj-head" href="'+href('case:'+nx.slug)+'" data-go="case:'+esc(nx.slug)+'"><span class="n">Next</span><span class="t">'+esc(nx.title)+'</span><span class="d">'+esc(nx.kind)+'</span><span class="ar">'+ARW+'</span></a></div>';
    $('#case-root').innerHTML=h;
  }
  /* ===== Sarathi case study (rich page) ===== */
  function ph3(cls,src,alt){var L='';for(var i=0;i<12;i++){L+='<i class="mk-l" style="--i:'+i+';--l:'+(12*Math.sin(Math.PI*i/11)).toFixed(1)+'"></i>'}return '<div class="mk '+cls+'"><div class="mk3">'+L+'<div class="mk-f"><img src="'+src+'" alt="'+alt+'" decoding="async"><i class="mk-gl"></i></div></div></div>'}
    var SR={
    A:function(p){return (pathMode?'/':'')+'assets/sarathi/'+p},
    dev:function(f,alt,cls){return '<div class="dev '+(cls||'')+'"><img src="'+SR.A(f)+'" alt="'+alt+'" loading="lazy" decoding="async" width="430" height="932"></div>'},
    obs:null,
    people:{
      patient:{tab:'Patient',init:'R',name:'Rajesh Patel',sub:'45 · Small business owner · Semi-urban',facts:[['Visits','Consultation and follow-up, 2–3 times a month'],['Lives','Semi-urban area, 15 km from the city centre'],['Digital comfort','Limited']],goals:['Faster consultation','Clear navigation','Minimal waiting'],pains:['Long queues','No clarity on next steps','Repeating the same information','Physical fatigue'],
        jm:'Patient journey',insight:'The experience is uncertain and physically demanding.',st:[['Entry','Confusion','Where to go? No signage.',.35],['Registration','Delay','Crowded desk, manual forms.',.55],['OPD assignment','Unclear','Why this OPD? No transparency.',.45],['Waiting','Frustration','Long queues, no time estimate.',.85],['Consultation','Rushed','Time-pressed, repetitive history.',.6],['Post-consult','Confusion','Next steps and follow-up unclear.',.5]]},
      admin:{tab:'Admin staff',init:'P',name:'Priya Sharma',sub:'32 · Registration desk operator',facts:[['Volume','100–150 patients a day'],['Shift','8 AM – 4 PM, Outpatient Registration'],['Role','Key stakeholder at the first touchpoint']],goals:['Fast processing','Accurate data entry','Manage the crowd efficiently'],pains:['Manual workload','Peak-hour pressure','No decision support'],
        jm:'Admin journey',insight:'The system depends on the operator and cannot scale.',st:[['Patient interaction','Overload','Simultaneous queries, crowding.',.7],['Data entry','Slow','Paper forms, handwriting issues.',.6],['OPD assignment','Uncertain','Judgement-based, inconsistent.',.5],['Crowd handling','Stressed','Conflicts, queue management.',.85],['Record keeping','Frustrated','Tracking and retrieval gaps.',.65]]},
      doctor:{tab:'Doctor',init:'D',name:'OPD doctor',sub:'Internal medicine · 8 years experience',facts:[['Load','40–50 patients a day'],['Consultation','10–15 minutes per patient'],['Schedule','9 AM – 5 PM, Monday to Saturday']],goals:['Fast, accurate diagnosis','Access to patient history','An efficient consultation'],pains:['No prior patient data','Repetitive questioning'],
        jm:'Doctor journey',insight:'The clinical workflow has no data continuity.',st:[['Patient entry','Unprepared','No prior records available.',.55],['History capture','Delayed','Time spent re-asking the basics.',.7],['Diagnosis','Uncertain','Limited decision support.',.6],['Prescription','Frustrated','Handwritten, legibility and storage issues.',.8],['Follow-up','Incomplete','No continuity across visits.',.65]]}
    },
    persona:function(k){
      var p=SR.people[k],n=p.st.length,pts=p.st.map(function(s,i){return [(i+.5)/n*100,8+ (1-s[3])*0+ s[3]*0]});
      /* friction curve: higher friction sits higher on the chart */
      var xy=p.st.map(function(s,i){return [(i+.5)/n*100,90-s[3]*76]});
      var d='M'+xy.map(function(a){return a[0].toFixed(2)+' '+a[1].toFixed(2)}).join(' L');
      var cd='M'+xy[0][0]+' '+xy[0][1];
      for(var i=1;i<xy.length;i++){var a=xy[i-1],b=xy[i],mx=(a[0]+b[0])/2;cd+=' C'+mx+' '+a[1]+' '+mx+' '+b[1]+' '+b[0]+' '+b[1]}
      var dots=xy.map(function(a){return '<span class="sr-dot" style="left:'+a[0]+'%;top:'+a[1]+'%"></span>'}).join('');
      var stg=p.st.map(function(s,i){return '<div class="sr-stg"><small>STAGE 0'+(i+1)+'</small><b>'+s[0]+'</b><i>'+s[1]+'</i><p>'+s[2]+'</p></div>'}).join('');
      return '<div class="sr-persona"><div class="sr-id"><h4>'+p.name+'</h4><div class="sub">'+p.sub+'</div><dl>'+p.facts.map(function(f){return '<div><dt>'+f[0]+'</dt><dd>'+f[1]+'</dd></div>'}).join('')+'</dl></div>'+
        '<div class="sr-gp"><div class="gp-box"><h5>Goals</h5><ul>'+p.goals.map(function(g){return '<li>'+g+'</li>'}).join('')+'</ul></div><div class="gp-box pain"><h5>Pain points</h5><ul>'+p.pains.map(function(g){return '<li>'+g+'</li>'}).join('')+'</ul></div></div></div>'+
        '<div class="sr-jm"><div class="sr-jm-h"><h4>'+p.jm+'</h4><span>Friction across the journey</span></div>'+
        '<div class="sr-curve"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="srg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="currentColor" stop-opacity=".25"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs><path class="fl" style="color:var(--accent)" d="'+cd+' L'+xy[n-1][0]+' 100 L'+xy[0][0]+' 100Z"/><path class="ln" pathLength="1" d="'+cd+'"/></svg>'+dots+'</div>'+
        '<div class="sr-stages" style="grid-template-columns:repeat('+n+',1fr)">'+stg+'</div>'+
        '<div class="sr-insight"><small>Key insight</small>'+p.insight+'</div></div>';
    },
    html:function(pr){
      var A=SR.A,D=SR.dev,h='';
      h+='<a class="back" href="'+href('design')+'" data-go="design">'+ARW+'All projects</a>';
      h+='<div class="sr-hero"><span class="sr-eyebrow">Case study · Health · Voice-first</span>';
      h+='<h1 class="xl" style="font-size:clamp(3rem,8vw,7rem);margin-top:22px">Sarathi</h1>';
      h+='<p class="lede" style="margin-top:24px;max-width:58ch">A voice-first hospital app that gives patients, doctors and admin staff one shared record, in English and Marathi. I took it from the first hospital visit to deployment.</p></div>';
      h+='<div class="sr-stage" id="sr-stage"><span class="tag">Patient · Doctor · Admin</span><div class="mk-scene">'+ph3('d1',A('signin.webp'),'Sarathi onboarding with mobile number or Aadhaar')+ph3('d3',A('profile.webp'),'Sarathi patient profile screen')+ph3('d2',A('book-voice.webp'),'Sarathi book by voice screen')+'</div></div>';
      h+='<div class="cmeta"><div><small>Role</small><span>Product designer, end to end</span></div><div><small>Scope</small><span>Research to deployment</span></div><div><small>Setting</small><span>District hospital, Pune</span></div><div><small>Languages</small><span>English · Marathi</span></div></div>';

      /* 01 problem */
      h+='<section class="sr-sec"><div class="sr-k rv"><b>01</b>The problem</div><h2 class="sr-h rv">A district hospital running on <em>paper, queues</em> and memory</h2>';
      h+='<p class="sr-p rv">I started on the ground at the district hospital in Pune: watching how patients arrive, how the registration desk copes, and what a doctor knows when the next person walks in. Six problems kept coming back.</p>';
      h+='<div class="sr-nums rv"><div><div class="sr-num" data-to="25" data-suf="+">0</div><small>patients interviewed</small></div><div><div class="sr-num" data-to="8">0</div><small>admin staff</small></div><div><div class="sr-num" data-to="12">0</div><small>doctors</small></div><div><div class="sr-num" data-to="3">0</div><small>people we designed for, one per role</small></div></div>';
      var obs=[['Crowds of patients','Long queues and crowding leave visitors physically tired before they reach a doctor.'],['Limited guidance','Few signs and no clear next step. Patients often do not know where to go for the outpatient clinic (OPD) or a follow-up.'],['Disconnected departments','Each department keeps its own records, so patients tell their story again and again.'],['Everything on paper','Case papers get lost, the same details are written twice, and mistakes slip in.'],['Fixed clinic hours','Fixed hours squeeze everyone into the same busy window, so each patient gets less time with the doctor.'],['Everything relies on staff','Every step waits on a person, so the hospital moves slowly and cannot grow easily.']];
      h+='<div class="sr-grid">'+obs.map(function(o,i){return '<div class="sr-card rv"><span class="ix">0'+(i+1)+'</span><h4>'+o[0]+'</h4><p>'+o[1]+'</p></div>'}).join('')+'</div></section>';

      /* 02 process */
      h+='<section class="sr-sec"><div class="sr-k rv"><b>02</b>The process</div><h2 class="sr-h rv">Five stages, <em>one thread</em></h2>';
      var st=[['Discover','Time at the hospital during peak hours, watching how things really work, and talking with patients, staff and doctors.'],['Define','Three people to design for, three journey maps and five core challenges.'],['Design','Six opportunities, one structure with a layer for each role, then six rounds of screens.'],['Deliver','Complete flows for patients, doctors and admin staff, in English and Marathi, handed over to the developers.'],['Deploy','Taken live for the hospital pilot.']];
      h+='<div class="sr-steps">'+st.map(function(s,i){return '<div class="sr-step rv" style="transition-delay:'+(i*.12)+'s"><small>0'+(i+1)+'</small><h4>'+s[0]+'</h4><p>'+s[1]+'</p></div>'}).join('')+'</div></section>';

      /* 03 field */
      h+='<section class="sr-sec"><div class="sr-k rv"><b>03</b>Field research</div><h2 class="sr-h rv">Start where the <em>queue</em> starts</h2>';
      h+='<p class="sr-p rv">Interviews told me what people felt. Standing in the entrance, the corridors and at the desk showed me why. These are my own photographs from the visit.</p>';
      var fg=[['field-queue-1','f1','The queue at the hospital entrance','Patients queueing at the hospital entrance'],['field-corridor','f2','A corridor outside the OPD rooms','Corridor of OPD rooms with patients waiting'],['field-signage-ground-right','f3','Department list, ground floor right','Department signage, ground floor right'],['field-noticeboard','f4','A notice board of printed lists','Notice board with printed lists']];
      h+='<div class="sr-mosaic">'+fg.map(function(f){return '<figure class="sr-fig '+f[1]+' rv"><img src="'+A(f[0]+'.webp')+'" alt="'+f[3]+'" loading="lazy" decoding="async"><figcaption>'+f[2]+'</figcaption></figure>'}).join('')+'</div>';
      h+='</section>';

      /* 04 people */
      h+='<section class="sr-sec"><div class="sr-k rv"><b>04</b>The people</div><h2 class="sr-h rv">Three roles, <em>three journeys</em></h2>';
      h+='<p class="sr-p rv">The hospital is a chain of handoffs. I mapped each role separately, then laid them side by side to find where the chain breaks.</p>';
      h+='<div class="sr-tabs rv" role="tablist" id="sr-ptabs">'+Object.keys(SR.people).map(function(k,i){return '<button role="tab" aria-selected="'+(i==0)+'" data-sr-p="'+k+'">'+SR.people[k].tab+'</button>'}).join('')+'</div>';
      h+='<div id="sr-pbody">'+SR.persona('patient')+'</div>';
      h+='<div class="sr-grid" style="grid-template-columns:1fr;margin-top:56px"><div class="sr-card rv" style="background:rgba(183,148,255,.1);border-color:var(--accent)"><span class="ix">THE BRIEF</span><h4>Digitise the whole journey</h4><p>Six problems made the case for one connected digital system, not another form.</p></div></div></section>';

      /* 05 solution */
      h+='<section class="sr-sec"><div class="sr-k rv"><b>05</b>The solution</div><h2 class="sr-h rv">Three layers on <em>one shared record</em></h2>';
      h+='<p class="sr-p rv">Six opportunity areas came out of the research. I grouped them into three layers, one for each role.</p>';
      var ly=[['Layer 1','Patient',['Easy registration','Live queue visibility','Guided navigation']],['Layer 2','Admin',['Digital case paper','Automatic clinic assignment']],['Layer 3','Doctor',['Patient details in one clear format','Quicker access to the patient’s history']]];
      h+='<div class="sr-arch">'+ly.map(function(l){return '<div class="sr-layer rv"><span class="ix">'+l[0]+'</span><h4>'+l[1]+'</h4><ul>'+l[2].map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul></div>'}).join('')+'</div><div class="sr-bus rv">Sarathi · one record across every role</div></section>';

      /* 06 design */
      h+='<section class="sr-sec"><div class="sr-k rv"><b>06</b>The design</div><h2 class="sr-h rv">Speak, tap, <em>or both</em></h2>';
      h+='<p class="sr-p rv">The patient flow in the order a person meets it. Every screen is built for someone with limited digital skills holding a phone in a crowded corridor.</p>';
      var pf=[['splash','Splash','Start','Language is the first choice on the very first screen.'],['signin','Sign in','Two ways in','Create a profile with a mobile number or a government ID (Aadhaar).'],['home','Home','Two big actions','Book an appointment or view my appointments. Nothing else competes.'],['book-voice','Book by voice','Tap and speak','Voice first, with manual booking one tap away.'],['appointments','My appointments','Upcoming and past','One list per patient, with a clear message when there is nothing yet.'],['profile','Profile','Details, members, documents','Family members and documents live with the patient.']];
      h+='<div class="sr-rail" tabindex="0" aria-label="Patient flow screens">'+pf.map(function(s,i){return '<figure>'+D(s[0]+'.webp','Sarathi '+s[1]+' screen')+'<figcaption><b>0'+(i+1)+' · '+s[1]+'</b>'+s[3]+'</figcaption></figure>'}).join('')+'</div>';
      h+='<div style="height:56px"></div>';
      h+='<div class="sr-duo rv"><figure>'+D('doctor-home.webp','Sarathi doctor home screen')+'<figcaption><b>Doctor</b>View and manage patient appointments with voice commands, with details at hand.</figcaption></figure><figure>'+D('admin-home.webp','Sarathi admin home screen')+'<figcaption><b>Admin</b>Book appointments on a patient’s behalf, manage queues, record details quickly.</figcaption></figure><div class="tx"><div class="sr-k"><b>Roles</b></div><h3 class="sr-h" style="font-size:clamp(1.6rem,3vw,2.4rem)">The home screen follows the <em>role</em></h3><p>Same visual language, different first actions. The doctor starts from appointments; the admin starts from managing and booking on a patient\u2019s behalf.</p></div></div>';
      var dc=[['Voice first, never voice only','Tap to speak is the main path. Manual booking is one tap below it, so nobody is stranded when speaking is not an option.'],['Large type, soft surfaces','Big touch targets, generous spacing and one idea per screen, for tired people on small phones.']];
      h+='<div class="sr-dec">'+dc.map(function(o,i){return '<div class="sr-card rv"><span class="ix">DECISION 0'+(i+1)+'</span><h4>'+o[0]+'</h4><p>'+o[1]+'</p></div>'}).join('')+'</div></section>';

      /* 07 impact */
      h+='<section class="sr-sec"><div class="sr-k rv"><b>07</b>Expected impact</div><h2 class="sr-h rv">What we set out <em>to move</em></h2>';
      var im=[['40','%','Reduced waiting time','Shorter queues'],['30','%','More patients per doctor','Doctors’ time'],['85','%','Patient satisfaction','Patient experience'],['60','%','Less manual work','Admin workload'],['25','%','Efficiency gain','Measurable improvements']];
      h+='<div class="sr-imp">'+im.map(function(o){return '<div class="sr-card rv"><div class="big"><span class="sr-num" data-to="'+o[0]+'" data-suf="'+o[1]+'" style="font-size:inherit">0</span></div><h4 style="margin-top:12px">'+o[2]+'</h4><p>'+o[3]+'</p></div>'}).join('')+'</div>';
      h+='<p class="sr-note rv">These are the targets defined in the research phase, not measured results. Pilot numbers will replace them as they come in.</p></section>';

      return h;
    },
    mount:function(){
      var root=$('#case-root');
      var rvs=$$('#case-root .rv');
      if(!('IntersectionObserver' in window)||reduce){rvs.forEach(function(e){e.classList.add('in')});SR.count(root,true)}
      else{
        var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){io2.unobserve(e.target);e.target.classList.add('in');var n=e.target.querySelectorAll?e.target.querySelectorAll('.sr-num'):[];if(e.target.classList.contains('sr-num'))SR.countOne(e.target);n.forEach(SR.countOne)}})},{threshold:.15});
        rvs.forEach(function(e){io2.observe(e)});
        $$('#case-root .sr-curve').forEach(function(e){io2.observe(e)});
        setTimeout(function(){rvs.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight)e.classList.add('in')})},900);
      }
      var st=$('#sr-stage');
      if(st&&fine&&!reduce){st.addEventListener('mousemove',function(e){var r=st.getBoundingClientRect();st.style.setProperty('--mx',((e.clientX-r.left)/r.width-.5).toFixed(3));st.style.setProperty('--my',((e.clientY-r.top)/r.height-.5).toFixed(3))});st.addEventListener('mouseleave',function(){st.style.setProperty('--mx',0);st.style.setProperty('--my',0)})}
    },
    countOne:function(el){if(el.dataset.done)return;el.dataset.done=1;var to=+el.dataset.to,suf=el.dataset.suf||'',t0=performance.now();(function f(t){var k=Math.min(1,(t-t0)/1300),v=Math.round(to*(1-Math.pow(1-k,3)));el.textContent=v+suf;if(k<1)requestAnimationFrame(f)})(t0)},
    count:function(root,now){$$('#case-root .sr-num').forEach(function(el){el.textContent=el.dataset.to+(el.dataset.suf||'')})}
  };
  /* ===== OneScore case study (rich page) ===== */
  var OS={
    A:function(p){return (pathMode?'/':'')+'assets/onescore/'+p},
    scr:{
      home:{tab:'Home',pins:[
        [21,36,'A gauge before a number','Where the needle sits in the range reads faster than any digit. The colour band does the first read.'],
        [86,29,'A verdict in words','Excellent, Poor. Colour is the second signal, never the only one.'],
        [84,40,'One door per bureau','View summary lives inside each card, so there is no toggle to set wrong.'],
        [58,74,'Insights, not a chart','An on-time streak and credit age replace a three-month graph that rarely had anything to say.'],
        [32,91.5,'Three places, not one scroll','Home, Offers, Blogs. Only the active tab is in full colour.']]},
      score:{tab:'Score detail',pins:[
        [10.5,8.5,'A clear way back','One level deep, one tap to return. People never wonder where they are.'],
        [88,19,'The same gauge, bigger','The Home card opens into the full picture, so nothing has to be learned twice.'],
        [88,40,'Score, scale, freshness','The number, the range it sits in and the date it was last updated, in that order.'],
        [50,54,'Factors as verdicts','Payments 5/7, Limits 68%, Age 1Y 9M: each has a value, a word and a tint.']]},
      offers:{tab:'Offers',pins:[
        [5,22,'Relevance is the promise','The headline says the offers depend on your scores. That is the reason to be here.'],
        [50,52,'One confident offer','A single, clear decision beats a shelf of weak ones. OneCard leads.'],
        [50,83,'Two kinds of readiness','Apply now for people who are ready. Explore for people who are not yet.'],
        [50,91.5,'Opt in, never ambushed','The commercial content has its own tab. Nobody meets it before their score.']]}
    },
    before:[[49.7,44.3,1],[68,53,3],[27,13.8,4]],
    flaws:[
      ['01','A toggle that rewrites the screen','The Experian and CIBIL switch sits between the history graph and the summary, but it changes the data on both sides of itself.','It is hard to tell which bureau a number belongs to. People misread, then stop trusting.','A product built on trust cannot afford confusion about the one thing it measures.','Each bureau gets its own card. No hidden mode.'],
      ['02','An “Improve score” button that goes nowhere','The call to action promises help, then leads nowhere.','The promise breaks at the moment the person is most motivated to act.','The best engagement moment in the app is wasted, with no lesson and no offer behind it.','Insights on Home, plus real Offers and Blogs tabs to land on.'],
      ['03','Bell icons that are not notifications','Each report breakup carries a bell, which suggests there is a notification inside it.','People tap for alerts that do not exist. Small false signals add up to distrust.','Noise on a screen about money lowers confidence.','The bells go. Status is a word, not a symbol.'],
      ['04','Verdicts that are hard to read','Excellent, Fair and Poor are set in colours too faint against their background.','The one word that matters most is the hardest to read, especially for low vision or in sunlight.','Every person who cannot read the verdict is a person the app has failed.','A larger verdict in plain words, with colour as the second signal, not the only one.']
    ],
    gauge:function(score,vd,cls,label,note){
      var t=(score-300)/600,a=150+t*240,seg=[['#e5483b',0],['#f5a02a',.25],['#f7d33b',.5],['#3ec24b',.75]];
      function p(d,r){var x=d*Math.PI/180;return (100+r*Math.cos(x)).toFixed(2)+' '+(100+r*Math.sin(x)).toFixed(2)}
      var arcs=seg.map(function(s){var a0=150+s[1]*240+1.2,a1=150+(s[1]+.25)*240-1.2;return '<path d="M'+p(a0,76)+' A76 76 0 0 1 '+p(a1,76)+'" fill="none" stroke="'+s[0]+'" stroke-width="20"/>'}).join('');
      return '<div class="os-g"><svg viewBox="0 0 200 156" role="img" aria-label="'+label+' score '+score+' out of 900">'+arcs+'<g class="rot" style="--a:'+a.toFixed(1)+'deg"><path d="M-8 -4 L70 0 L-8 4 Z" transform="translate(100 100)" fill="currentColor"/></g><circle cx="100" cy="100" r="9" fill="currentColor"/></svg><div class="sc">'+score+'<small> /900</small></div><span class="vd '+cls+'">'+vd+'</span><p><b>'+label+'.</b> '+note+'</p></div>';
    },
    html:function(pr){
      var A=OS.A,h='';
      function sec(n,k,t,p){return '<section class="sr-sec"><div class="sr-k rv"><b>'+n+'</b>'+k+'</div><h2 class="sr-h rv">'+t+'</h2>'+(p?'<p class="sr-p rv">'+p+'</p>':'')}
      function im(f,alt,w,hh){return '<img src="'+A(f)+'" alt="'+alt+'" loading="lazy" decoding="async"'+(w?' width="'+w+'" height="'+hh+'"':'')+'>'}
      h+='<a class="back" href="'+href('design')+'" data-go="design">'+ARW+'All projects</a>';
      h+='<div class="sr-hero"><span class="sr-eyebrow">Case study · Fintech · Concept redesign</span>';
      h+='<h1 class="xl" style="font-size:clamp(3rem,8vw,7rem);margin-top:22px">OneScore</h1>';
      h+='<p class="lede" style="margin-top:24px;max-width:58ch">A free credit score app with a quiet business problem. I redesigned its home screen so one glance answers “where do I stand?”, and the rest of the app earns the right to answer “what do I do next?”</p></div>';
      h+='<div class="sr-stage os-stage" id="sr-stage"><span class="tag">Home · Score detail · Offers</span><div class="mk-scene">'+ph3('d1',A('offers.webp'),'OneScore Offers screen with a OneCard offer')+ph3('d3',A('score.webp'),'OneScore Experian score detail screen')+ph3('d2',A('home.webp'),'OneScore Home screen with Experian and CIBIL gauges')+'</div></div>';
      h+='<div class="cmeta"><div><small>Role</small><span>Product designer, end to end</span></div><div><small>Scope</small><span>Audit, information structure, wireframes, UI</span></div><div><small>Focus</small><span>Home screen, navigation, hierarchy</span></div><div><small>Tools</small><span>Adobe XD · 2021</span></div></div>';

      /* 01 brief */
      h+=sec('01','The brief','A one-line brief with <em>three goals</em>','');
      h+='<blockquote class="os-quote rv">Reimagine the home screen from an information architecture as well as a visual design perspective. Improve information hierarchy, navigation and provide a delightful experience.<small>The brief</small></blockquote>';
      var g3=[['Hierarchy','The most important thing, the score, should be unmissable. Everything else should know its place.'],['Navigation','A person should always know where they are, where else they can go, and how to get back.'],['Delight','Checking a credit score is a slightly anxious moment. The screen should leave people calmer and more capable than before.']];
      h+='<div class="sr-grid">'+g3.map(function(o,i){return '<div class="sr-card rv"><span class="ix">GOAL 0'+(i+1)+'</span><h4>'+o[0]+'</h4><p>'+o[1]+'</p></div>'}).join('')+'</div>';
      h+='</section>';

      /* 02 business */
      h+=sec('02','The business behind the screen','A free app that has to <em>earn its keep</em>','OneScore is free, ad-free and spam-free. It is built by FPL Technologies, the company behind the OneCard credit card. That context changes what a good home screen is.');
      h+='<p class="sr-p rv">A free credit score is not charity, and it is not the product. It is the reason a person installs the app, comes back every month and starts to trust it. Trust is what makes a later offer feel like help instead of a sales pitch.</p>';
      h+='<div class="os-two rv"><div class="os-job"><h4>The person’s job</h4><ol><li>Know where I stand</li><li>Understand why</li><li>Improve it</li></ol></div><div class="os-mid"><i></i><b>One home screen</b><i></i></div><div class="os-job biz"><h4>The business’s job</h4><ol><li>Earn trust</li><li>Bring people back</li><li>Offer something relevant</li></ol></div></div>';
      h+='<div class="os-tension rv"><small>The tension</small>The moment you sell hardest is the moment you lose the trust that made the sale possible.</div>';
      h+='</section>';

      /* 04 audit */
      h+=sec('03','The audit','Where the existing app <em>lets people down</em>','I listed what the app does, then used it the way a first-time visitor would. It shows an Experian and a CIBIL score, plots each bureau’s history, breaks each score into a summary and publishes educational blogs. Four problems stood out. For each one I asked two questions: what does it cost the person, and what does it cost the business?');
      h+='<div class="os-audit"><div class="os-before rv"><div class="os-bf" id="os-bf">'+im('before.webp','The existing OneScore home screen before the redesign',366,984)+OS.before.map(function(b){return '<button class="os-pin" style="left:'+b[0]+'%;top:'+b[1]+'%" data-os-f="'+b[2]+'" aria-label="Flaw '+b[2]+'">'+b[2]+'</button>'}).join('')+'</div><div class="os-cap">Before · the existing app</div></div>';
      h+='<div class="os-flaws">'+OS.flaws.map(function(f){return '<div class="os-flaw rv" data-os-fl="'+(+f[0])+'"><span class="ix">FLAW '+f[0]+'</span><h4>'+f[1]+'</h4><p>'+f[2]+'</p><div class="os-cost"><div><small>Cost to the person</small><span>'+f[3]+'</span></div><div><small>Cost to the business</small><span>'+f[4]+'</span></div><div><small>My response</small><span>'+f[5]+'</span></div></div></div>'}).join('')+'</div></div>';
      h+='</section>';

      /* 05 market */
      h+=sec('04','Market research','What the category <em>already teaches</em>','I looked at three apps that give people the same thing: a credit score and a reason to trust it.');
      h+='<div class="os-trio"><div class="os-app rv"><div class="os-shot pair">'+im('pb-home.webp','Paisabazaar credit score screen')+im('pb-offers.webp','Paisabazaar personalised offers screen')+'</div><div class="tx"><h4>Paisabazaar</h4><p>Tabs for four bureaus, a speedometer gauge as the hero and credit factors beneath it. Personalised offers sit beside the score and in a tab of their own.</p><div class="les"><b>What it teaches</b>A gauge shows range, not just a number. Offers deserve a place of their own.</div></div></div>';
      h+='<div class="os-app rv"><div class="os-shot">'+im('cred.webp','Cred credit score screen')+'</div><div class="tx"><h4>Cred</h4><p>A quiet dark screen with one card per bureau: a ring, a one-word verdict and a single View report button.</p><div class="les"><b>What it teaches</b>Keep bureaus separate, and give each card one clear action.</div></div></div>';
      h+='<div class="os-app rv"><div class="os-shot">'+im('rupyz.webp','Rupyz credit score screen')+'</div><div class="tx"><h4>Rupyz</h4><p>Risk rank, score insights, loans, facility mix, missed repayments and ownership mix, all on one long scroll.</p><div class="les"><b>What it teaches</b>Depth is valuable, but it belongs one level below the home screen.</div></div></div></div>';
      h+='<div class="os-took"><div class="rv"><h5>What I took</h5><ul><li>Colour to express the range of a score</li><li>Detailed bureau reports on a separate screen</li><li>Personalised offers to engage people</li></ul></div><div class="left rv"><h5>What I left</h5><ul><li>Rupyz’s density on the home screen</li><li>A single bureau as the hero. OneScore’s promise is both, side by side.</li></ul></div></div></section>';

      /* 06 IA */
      h+=sec('05','Data mapping','Organise by what people <em>want to do</em>','Before drawing anything I mapped how a person moves through the app. They sign up with a contact number, email and PAN, which the system validates. Then there are four destinations, and the old home screen was trying to be all of them at once.');
      h+='<div class="os-flow rv"><div class="os-n">OneScore sign up</div><div class="os-v"></div><div class="os-n dec"><b>System validates</b>Contact number, email and PAN</div><div class="os-v"></div><div class="os-row"><div><div class="os-n box">Dashboard</div><div class="kids"><div class="os-v"></div><div class="os-n pill">Experian score</div><div class="os-v"></div><div class="os-n pill">CIBIL score</div></div></div><div><div class="os-n box">Offers</div></div><div><div class="os-n box">Profile</div></div><div><div class="os-n box">Blogs</div></div></div></div>';
      h+='<div class="os-ia"><div class="bef rv"><h4>Before · one long scroll</h4><div class="os-stack"><span>Two bureau score tiles</span><span>Score history graph</span><span>Experian / CIBIL toggle</span><span>Credit report summary</span><span>Blogs carousel</span><span>Share with friends</span></div></div>';
      h+='<div class="aft rv"><h4>After · three places, by intent</h4><div class="os-tabs3"><div><small>Know</small><b>Home</b><ul><li>Two bureau cards</li><li>Insights for you</li><li>Score detail, one tap down</li></ul></div><div><small>Act</small><b>Offers</b><ul><li>Score-aware offers</li><li>OneCard, apply or explore</li></ul></div><div><small>Learn</small><b>Blogs</b><ul><li>How to build and protect a score</li></ul></div></div><div class="os-av">Profile moves behind the avatar in the top corner</div></div></div></section>';

      /* 07 wireframes */
      h+=sec('06','Wireframes','Pen and paper <em>before pixels</em>','Four sketches: Home, a bureau detail, Offers and Blogs. Paper is quick and forgiving, so I used it to settle structure before touching colour.');
      h+='<figure class="os-paper rv">'+im('sketch.webp','Four hand-drawn wireframes: Home, Experian score detail, Offers and Blogs',1561,730)+'</figure>';
      h+='</section>';

      /* 08 visual design */
      h+=sec('07','Visual design','A calmer screen, <em>a clearer verdict</em>','Light surfaces, one confident indigo, and a gauge that shows where you sit in the range before you read a digit. Pick a screen and tap the pins.');
      h+='<div class="os-view rv"><div class="os-phone"><div class="dev"><div class="os-scr" id="os-scr"><img class="on" data-os-i="home" src="'+A('home.webp')+'" alt="OneScore Home screen"><img data-os-i="score" src="'+A('score.webp')+'" alt="OneScore Experian score detail screen" loading="lazy"><img data-os-i="offers" src="'+A('offers.webp')+'" alt="OneScore Offers screen" loading="lazy"><span id="os-pins"></span></div></div></div>';
      h+='<div class="os-side"><div class="sr-tabs" role="tablist" id="os-tabs" style="margin-top:0">'+Object.keys(OS.scr).map(function(k,i){return '<button role="tab" aria-selected="'+(i==0)+'" data-os-s="'+k+'">'+OS.scr[k].tab+'</button>'}).join('')+'</div><div class="os-pl" id="os-pl"></div></div></div>';
      h+='<h3 class="sr-h rv" style="font-size:clamp(1.6rem,3vw,2.4rem);margin-top:72px;max-width:26ch">Position tells the story <em>before the number</em></h3>';
      h+='<div class="os-gauges rv">'+OS.gauge(850,'Excellent','ok','Experian','The needle sits deep in green. The verdict is clear from across the room.')+OS.gauge(670,'Poor','bad','CIBIL','Same person, a very different reading. The needle shows how far there is to go.')+'</div>';
      var dc=[['Two bureaus, two cards','The toggle is gone. Each bureau has a name, a gauge, a verdict and its own View summary button.','A number always belongs to a visible source.','Misread scores cost trust, and trust is the product.','Home is longer than a single-score hero, and two numbers can disagree. See the end of this page.'],
        ['A gauge, not only a number','A needle in a coloured arc shows position in the range, with the number and a word backing it up.','People read where they stand in half a second.','The first glance at the app delivers its main promise.','Gauges are less precise than digits and take space, so colour can never be the only carrier.'],
        ['Offers are a place','A dedicated tab with a score-aware headline and a single OneCard hero, with Apply now and Explore.','Nobody meets a sales message before their score.','Leads come from people who chose to look, which is higher intent.','Fewer impressions than a banner on Home. The metric to watch is quality, not volume.'],
        ['Words and colour, together','Fair, Good and Poor appear as text on tinted cards, and the bell icons are removed.','The verdict stays legible without relying on colour alone.','A wider audience for a free app that depends on reach.','Whether the tinted cards are easy enough to read still needs a proper check.']];
      h+='<div class="os-dec">'+dc.map(function(o,i){return '<div class="sr-card rv"><span class="ix">DECISION 0'+(i+1)+'</span><h4>'+o[0]+'</h4><p>'+o[1]+'</p><dl><div><dt>For the person</dt><dd>'+o[2]+'</dd></div><div><dt>For the business</dt><dd>'+o[3]+'</dd></div><div><dt class="t">The trade-off</dt><dd>'+o[4]+'</dd></div></dl></div>'}).join('')+'</div></section>';

      /* 10 revisit */
      h+=sec('08','Looking back','Where I would <em>push next</em>','');
      var rv2=[['Two bureaus, two verdicts','The mock shows Experian at 850, Excellent, beside CIBIL at 670, Poor. Bureaus use their own models and receive lender data at different times, so gaps like this are normal, but nothing on Home explains it. Next: a one-line “why do my scores differ?” note.'],['Bring the trend back, smaller','Progress is the most motivating thing a score app can show. A sparkline on the detail screen, filling one point a month, restores it without cluttering Home.'],['Audit contrast and states','Check how easy the tinted factor cards are to read, then design what people see when there is no data yet, while it loads and when something goes wrong, plus the first-time consent for sharing their PAN.'],['Offers for people who will not qualify','A premium card is the wrong thing to show someone with a low score. For them the Offers tab should become a “build your score” path, which keeps the promise and protects the lead quality.']];
      h+='<div class="sr-dec">'+rv2.map(function(o,i){return '<div class="sr-card rv"><span class="ix">NEXT 0'+(i+1)+'</span><h4>'+o[0]+'</h4><p>'+o[1]+'</p></div>'}).join('')+'</div></section>';

      return h;
    },
    pins:function(k){
      var s=OS.scr[k],box=$('#os-pins'),pl=$('#os-pl');if(!box||!pl)return;
      box.innerHTML=s.pins.map(function(p,i){return '<button class="os-pin" style="left:'+p[0]+'%;top:'+p[1]+'%" data-os-pn="'+i+'" aria-label="'+p[2]+'">'+(i+1)+'</button>'}).join('');
      pl.innerHTML=s.pins.map(function(p,i){return '<button data-os-pn="'+i+'"><b>'+(i+1)+'</b><span>'+p[2]+'</span><em>'+p[3]+'</em></button>'}).join('');
      OS.pick(0);
    },
    pick:function(n){$$('#os-pl button').forEach(function(b,i){b.classList.toggle('on',i===n)});$$('#os-pins .os-pin').forEach(function(b,i){b.classList.toggle('on',i===n)})},
    show:function(k){
      $$('#os-tabs button').forEach(function(b){b.setAttribute('aria-selected',b.dataset.osS===k)});
      $$('#os-scr img').forEach(function(i){i.classList.toggle('on',i.dataset.osI===k)});
      OS.pins(k);
    },
    mount:function(){SR.mount();OS.pins('home')}
  };
  /* ===== Athena case study (enterprise) ===== */
  var CA={
    A:function(p){return (pathMode?'/':'')+'assets/cars24/'+p},
    fig:function(f,alt,b,t,w,h,cls){return '<figure class="at-fig '+(cls||'')+' rv"><span class="im"><img src="'+CA.A(f)+'" alt="'+alt+'" loading="lazy" decoding="async" width="'+w+'" height="'+h+'"></span><figcaption><b>'+b+'</b>'+t+'</figcaption></figure>'},
    cards:function(a,pre){return '<div class="sr-grid">'+a.map(function(o,i){return '<div class="sr-card rv"><span class="ix">'+(pre||'0')+(i+1)+'</span><h4>'+o[0]+'</h4><p>'+o[1]+'</p></div>'}).join('')+'</div>'},
    sec:function(n,k,hd,lead){return '<section class="sr-sec"><div class="sr-k rv"><b>'+n+'</b>'+k+'</div><h2 class="sr-h rv">'+hd+'</h2>'+(lead?'<p class="sr-p rv">'+lead+'</p>':'')},
    html:function(pr){
      var A=CA.A,h='';
      h+='<a class="back" href="'+href('design')+'" data-go="design">'+ARW+'All projects</a>';
      h+='<div class="sr-hero"><span class="sr-eyebrow">Case study · Marketplace · UX assessment</span>';
      h+='<h1 class="xl" style="font-size:clamp(3rem,8vw,7rem);margin-top:22px">Cars24</h1>';
      h+='<p class="lede" style="margin-top:24px;max-width:58ch">A heuristic review of India’s used car marketplace. I looked for what works, named what gets in the way, and sketched two features to fix it. Then I went back to see what the live site does today.</p></div>';
      h+='<div class="sr-stage at-stage" id="sr-stage"><span class="tag">Strengths · Weaknesses · Concepts</span><div class="at-scene"><div class="at-c at-c1"><img src="'+A('wf-chat.webp')+'" alt="Hand-drawn wireframe of a Cars24 landing page with a chatbot" decoding="async"></div><div class="at-c at-c3"><img src="'+A('wf-compare.webp')+'" alt="Hand-drawn wireframe of a car comparison table" decoding="async"></div><div class="at-c at-c2"><img src="'+A('wf-list.webp')+'" alt="Hand-drawn wireframe of a listing page with save and compare options" decoding="async"></div></div></div>';
      h+='<div class="cmeta"><div><small>Role</small><span>UX reviewer and designer</span></div><div><small>Subject</small><span>Cars24 web app, buy and sell</span></div><div><small>Method</small><span>Heuristic assessment, 2021</span></div><div><small>Revisited</small><span>December 2026</span></div></div>';

      h+=CA.sec('01','Why this app','A product I had <em>used for real</em>','I chose Cars24 for five reasons. The last one is the one that mattered.');
      h+=CA.cards([['Popular','One of the best-known apps in India for buying and selling a second-hand car.'],['Web and mobile','It runs as a web application and as a mobile app, so I could judge both.'],['Easy to learn','A new user can find their way without being taught.'],['Personal','I used it myself when I was looking for a second-hand car for my father.'],['Neatly made','The design and aesthetics are kept tidy across the product.']])+'</section>';

      h+=CA.sec('02','Who it serves','Buyers and sellers, <em>mostly working adults</em>','Two groups use the app: people buying a used car and people selling one. Most of them are salaried employees, businessmen and car dealers. I wrote down five things the product has to get right for them.');
      h+=CA.cards([['Be authentic','The data it shows has to be true.'],['Be fair','It should give good deals to both buyers and sellers.'],['Be easy','Quick and efficient to use.'],['Be learnable','A smooth learning curve for new users.'],['Close the loop','Flows run end to end and acknowledge what the user did.']])+'</section>';

      h+=CA.sec('03','The product in 2021','Where I <em>started</em>','The 2021 landing page asks a seller for their car’s make straight away, then walks through three steps: online evaluation, car inspection and sale at the best price. I judged it against the usability heuristics: visibility of system status, match with the real world, consistency, flexibility and efficiency, and the load it puts on a user’s memory.');
      h+='<div class="ca-split"><p class="sr-p rv" style="margin:0">Buying and selling start from the same home page, but the page leads with the seller. A buyer is offered a single line, “Looking to buy a pre-owned car? View all cars”, under the brand grid. The page serves its purpose, and that is where my first two weaknesses came from.</p>'+CA.fig('site-2021.webp','Cars24 landing page in 2021 with the sell your car brand grid, three steps and branch locator','The landing page, 2021','Sell flow first, buy flow as a link.',668,1034)+'</div></section>';

      h+=CA.sec('04','What works','Four <em>strengths</em>');
      h+=CA.cards([['Meets user needs','It covers the goals for buying and selling, shows a wide range of cars and explains the hassle-free process of owning and selling one.'],['Minimal and tidy','A clean look and feel. Fonts, typefaces and infographics keep a clear visual hierarchy.'],['Visible system status','Selling runs as a wizard, and booking shows the process in stages, so the user knows the whole path.'],['Flexible and efficient','Novices get the flow quickly, the language is simple, and it works on mobile, laptop and desktop.']])+'</section>';

      h+=CA.sec('05','What gets in the way','Four <em>weaknesses</em>');
      h+=CA.cards([['Cognitive load','When searching for used cars there is a search bar in the header and another in the page body. It is unclear which to use.'],['Hierarchy','The page feels a little unorganised and the order of information is slightly off. It serves its purpose but does not engage.'],['Match with the real world','The sell flow asks for a phone number midway, for lead capture, which gets in the way of booking an appointment. In real life the order is the other way round.'],['Consistency','The buy wizard is horizontal and the sell wizard is vertical. The experience that starts on the landing page stumbles on the move into the wizard.']])+'</section>';

      h+=CA.sec('06','What I proposed','Four fixes, <em>two sketched</em>','Four suggestions came out of the review: better listing controls, a customer assistant, consistency across flows, and a way to compare cars. I took the last two to paper.');
      h+=CA.cards([['Better listing controls','On the buy page the filters sit at the top, so changing one means scrolling back up. Give users more control and freedom.'],['A customer assistant','Instead of asking a seller for data straight away, a chatbot can ask, learn the user’s purpose and send them to the right channel. It also collects leads that are genuinely interested.'],['One consistent system','Align process flows, wizards and hierarchy across the app.'],['Car comparison','Shortlist cars and see features, pros and cons side by side, so choosing is easier.']])+'<div class="ca-two"><div>'+CA.fig('wf-list.webp','Wireframe of a listing page with Save for later and Add to compare on every card','Listing, with compare','Every card gets Save for later and Add to compare. The filters stay with the search bar.',1400,951,'ca-wf')+'</div><div>'+CA.fig('wf-compare.webp','Wireframe of a compare page with three cars and a parameters table','The comparison','Up to three cars side by side, each removable and editable, with parameters and ratings below. N.A. is shown where data is missing.',1400,976,'ca-wf')+'</div></div>';
      h+='<p class="sr-p rv" style="margin-top:34px">At the time, customer executives told users about available cars over the phone by looking things up in the system. A comparison page puts that conversation on screen and lets more leads convert without an executive on the call.</p>';
      h+='<div class="ca-two" style="grid-template-columns:1.1fr .9fr"><div>'+CA.fig('wf-chat.webp','Wireframe of a landing page with a Cars24 chatbot offering Buy used car or Sell my car','The chatbot','It opens with “What are you looking for?” and two buttons, Buy used car and Sell my car. An infographic sits beside it.',1400,968,'ca-wf')+'</div><div class="os-quote rv" style="margin-top:0;font-size:clamp(1.1rem,1.9vw,1.5rem)">The landing page had no conversation between user and system. A chatbot starts one, and works out what the visitor wants before asking for anything.<small>The thinking</small></div></div></section>';

      h+=CA.sec('07','The site today','Checking the <em>2021 findings</em> against cars24.com','I opened the live home page and a city listing page in December 2026. This is what I saw there, not a new assessment.');
      var now=[['Search','One search, not two','The home page now has a single Search field. On the listing page, search sits inside the filters as “Search a brand or model”. The duplicate I flagged is gone.'],['Filters','They stay in view','The listing page keeps a filter column beside the cars: budget, make and model, fuel, transmission and owners. Changing one no longer means going back to the top.'],['Navigation','One bar for the whole business','Buy used car, Sell car, Loans, Challan, Car check and Insurance, plus new cars and bikes. A site that started with two tasks now covers ownership.'],['Services','Beyond buying and selling','Car valuation, scrapping and exchange, used car loans, vehicle history, RTO and odometer checks, FASTag, warranty and assured buyback sit under the same menu.'],['Comparison and chat','Not found','I did not find a compare control or a chat assistant on the home or listing pages. The word compare appears only in descriptive text. Both ideas still look open.'],['Not checked','The sell flow and the app','I did not walk through the sell wizard or the mobile app, so I cannot say whether the horizontal and vertical wizards were reconciled.']];
      h+='<div class="ca-now">'+now.map(function(n){return '<div class="rv"><div><small>'+n[0]+'</small><b>'+n[1]+'</b></div><p>'+n[2]+'</p></div>'}).join('')+'</div>';
      h+='<p class="sr-note rv">The 2021 assessment is from my Behance case study. The notes in this section come from the public site in December 2026 and were not user tested.</p></section>';

      h+=CA.sec('08','Looking back','What I would <em>do differently</em>');
      h+=CA.cards([['Add real users','This was a heuristic review. Watching a handful of sellers book a car would show which weaknesses actually cost people their appointment.'],['Rank the findings','Four weaknesses sit side by side. Scoring them by severity and effort would say which to fix first.'],['Test the sell flow first','Asking for a phone number midway is a business choice. I would test where drop-off is worst and what a later ask costs in leads.']])+'</section>';
      return h;
    },
    mount:function(){SR.mount()}
  };
  var DI={
    A:function(p){return (pathMode?'/':'')+'assets/defence/'+p},
    fig:function(f,alt,b,t,h){return '<figure class="at-fig rv"><span class="im"><img src="'+DI.A(f)+'" alt="'+alt+'" loading="lazy" decoding="async" width="1440" height="'+(h||935)+'"></span><figcaption><b>'+b+'</b>'+t+'</figcaption></figure>'},
    html:function(pr){
      var A=DI.A,h='';
      h+='<a class="back" href="'+href('design')+'" data-go="design">'+ARW+'All projects</a>';
      h+='<div class="sr-hero"><span class="sr-eyebrow">Case study · Enterprise · Intelligence analysis</span>';
      h+='<h1 class="xl" style="font-size:clamp(2.6rem,7vw,6rem);margin-top:22px">Defence Intelligence</h1>';
      h+='<p class="lede" style="margin-top:24px;max-width:58ch">Bhairava is an intelligence workspace for Assam Rifles. A commander asks a question and sees the evidence, the connections and what needs action first.</p></div>';
      h+='<div class="sr-stage at-stage" id="sr-stage"><span class="tag">Ask · Connect · Prioritise</span><div class="at-scene"><div class="at-c at-c1"><img src="'+A('area.webp')+'" alt="Area view with triage board" decoding="async"></div><div class="at-c at-c3"><img src="'+A('person.webp')+'" alt="Person profile" decoding="async"></div><div class="at-c at-c2"><img src="'+A('answer.webp')+'" alt="Answer with table, knowledge graph, SWOT and insights" decoding="async"></div></div></div>';
      h+='<div class="cmeta"><div><small>Role</small><span>Product designer, UX and UI</span></div><div><small>Client</small><span>Assam Rifles</span></div><div><small>Platform</small><span>Desktop, dark interface</span></div></div>';

      h+=CA.sec('01','The problem','Many sources, <em>one picture</em> to build by hand','Information reaches a commander as news, social posts, field reports and lists, each in its own place. The questions that matter are simple: what is happening in my area, how is it connected, and what needs action first.');
      h+=CA.cards([['Scattered inputs','Information lives in different places and formats.'],['Hidden connections','Who links to whom is hard to see in lists.'],['No order of urgency','Everything arrives at the same weight.']])+'</section>';

      h+=CA.sec('02','The workspace','Ask, check, <em>then act</em>','Four screens carry the work. Tap the tabs to move through them, and the numbers to see why each part is there.');
      h+=AT.viewer('bh')+'</section>';

      h+=CA.sec('03','Before the first question','Sign in, <em>then choose a place</em>','Two short steps come first. Signing in carries the unit’s emblem. Confirming a location sets the scope for everything that follows.');
      h+='<div class="at-duo">'+DI.fig('login.webp','Sign in screen with the Assam Rifles emblem','Sign in','Username, password and the unit’s emblem. Nothing else.')+DI.fig('gate.webp','Location prompt asking the user to enter a location to proceed','Confirm a location','The area is set once, so every list and briefing speaks about one place.')+'</div></section>';

      h+=CA.sec('04','Decisions','What shaped <em>the design</em>');
      h+=CA.cards([['Scope by place','Every list, map and briefing describes one confirmed area.'],['Urgency by colour','Green for information, orange for warnings, red for threats, with red lifted to the top.'],['Show the working','Answers come with a table, a graph, a strengths-and-risks (SWOT) view and written insights, so an analyst can check the reasoning.'],['Assistant beside the work','A persistent chat panel keeps follow-up questions on the same page.']])+'</section>';

      h+=CA.sec('05','Looking back','What I would <em>push next</em>');
      h+=CA.cards([['Explain every flag','Risk bars and threat cards need a visible “why”, and a place for a person to confirm or reject.'],['Calm the density','Fewer words per card would help a tired reader.'],['Scale the network view','Grouping and filtering would keep a large network readable.']])+'</section>';
      return h;
    },
    mount:function(){SR.mount();$$('#case-root .at-v').forEach(function(v){AT.show(v,0)})}
  };
  var AT={
    A:function(p){return (pathMode?'/':'')+'assets/'+(p.charAt(0)==='~'?p.slice(1):'athena/'+p)},
    D:{
      home:[
        {t:'Urgency Meter',f:'home-urgency.webp',h:1074,alt:'Athena home screen with KPI impact, the Urgency Meter bubble chart, Needs Action cards, decisions and fill rate',cap:'Week view, clustered · compare to last day, week or year',pins:[
          [62,10,'The system speaks first','“5 decisions automatically, 4 actions pending approvals.” One sentence tells the planner what was handled and what is hers.'],
          [50,16.4,'Key numbers with a verdict','On-time delivery, revenue, margin, how much capacity is in use and stockouts, each with its change against the chosen period and a red, amber or green base.'],
          [19,41,'Exceptions as bubbles','Left to right is when it bites. Height is revenue at stake. Size is customers hit. Colour is urgency.'],
          [21,30,'A horizon she controls','A slider sets how far ahead to look, up to 60 days. Grouping merges nearby bubbles so a crowded week stays readable.'],
          [14,79,'Needs action, then monitoring','Each card names the exception, the cause in amber and one button. Action items say Go ahead. Monitoring items say Follow up.'],
          [89,37,'The system’s track record','Manual and automated decisions by month, with a gauge below it showing how much demand is met.']]},
        {t:'Cluster hover',f:'home-hover.webp',h:1074,alt:'Athena Urgency Meter with a hover tooltip over a cluster of exceptions',cap:'Hover a cluster to see who is behind it',notes:[
          ['Who is in the bubble','The tooltip names the customers and the country: Walmart, K-Mart, Carrefour and Kaufland, all in Germany.'],
          ['The list answers back','The matching exception in Needs Action is outlined and the others dim, so the chart and the list read as one thing.'],
          ['One click to act','Go ahead opens the exception. There is no separate screen to find it on.']]},
        {t:'Single exceptions',f:'home-scatter.webp',h:1074,alt:'Athena Urgency Meter with clustering switched off, one dot per exception',cap:'Cluster off · one dot per exception',notes:[
          ['Dots instead of bubbles','With Cluster off every exception is a dot, labelled by customer and place when she points at it.'],
          ['The same axes, the same colours','Switching view never changes what position or colour means, so nothing has to be relearned.'],
          ['Where to look first','High and to the left is costly and soon. Red and high is where the day starts.']]},
        {t:'Last year',f:'home-year.webp',h:1074,alt:'Athena home screen compared to last year with panels collapsed',cap:'Compare to last year · panels folded',notes:[
          ['One switch re-bases everything','Last Day, Last Week and Last Year change every KPI and its arrow together.'],
          ['Panels fold away','Urgency Meter and Analytics collapse to a single header with a plus, so the page keeps whatever she wants in view.'],
          ['Work stays in reach','Needs action and needs monitoring remain on screen while the comparison changes above them.']]}
      ],
      flow:[
        {t:'Understand',f:'detail-before.webp',h:1024,alt:'Athena exception detail before simulation showing the business problem, impacted products and customers, and levers',cap:'Exception detail · before simulation',pins:[
          [71.5,19.2,'The problem in a sentence','Stock-out predicted for four products in Germany, with quantities, cause and $100,000 of revenue at risk, in two lines.'],
          [27,43,'Optimal against simulated','Two rings, freight cost and opportunity cost, compare the system’s best answer with whatever she tries.'],
          [51,51,'Which products','Stock impact per product, optimal beside simulated, so a fix that helps one and hurts another shows here.'],
          [42,83,'Which customers','Walmart, Carrefour, Kaufland and K-Mart, each with revenue impact and margin. She sees who is waiting, not just what is short.'],
          [83,42,'The levers','Each lever is a slider with the system’s suggested value marked by an amber triangle. Cost updates as she drags.'],
          [33,94,'Two honest exits','Dismiss and Let’s do this sit side by side. Neither is hidden and neither is the default.']]},
        {t:'Explain',f:'causes.webp',h:1024,alt:'Athena history analytics showing root causes of delays and the shipment timeline',cap:'History analytics · why it happened',pins:[
          [18,27,'Two questions, two tabs','What were the root causes? and How did we solve this in the past? Explanation first, then precedent.'],
          [31,41,'Causes as shares','Source delay 20%, transport delay 30%, transport breakdown 30%, weather 10%, political issues 10%, each with its average delay in days.'],
          [35,74,'History in one chart','Occurrences as red bars over sales and production lines, switchable between days, weeks, months and year.'],
          [83,59,'Where the delay entered','A timeline from the Warsaw factory through Berlin to Hamburg DC marks each delay in amber, with the reason one level down.']]},
        {t:'Recommend',f:'rec-full.webp',h:1074,alt:'Athena recommended resolution with a chain of three steps and a full-authority execute button',cap:'Recommended resolution · full authority',pins:[
          [54,25,'The problem in plain words','“Stock out in Central US DC predicted for process cheese ahead of Quarter End.” The cause and the money follow in the next line.'],
          [26,37,'Four numbers, no more','Revenue impact $270,000, stock impact 1,000, stock outs 40 and cost to serve $28,000.'],
          [54,62,'A solution made of steps','Swap 600 units to an alternate line, outsource 200 to a local subcontractor, short 200 units of sales. Each step carries its cost.'],
          [33,79,'Authority, stated','“You have full authority over the decisions.” She does not have to wonder whether she may act.'],
          [30,88,'The prize in green','This will secure $216,000 in lost revenue. The benefit is the biggest number on the screen, set against $28,000 to serve.'],
          [62,88.5,'Execute or dismiss','Execute now carries it out. Dismiss asks why.']]},
        {t:'Align',f:'rec-collab.webp',h:1074,alt:'Athena recommended resolution needing approval, with a collaborators panel',cap:'Recommended resolution · needs approval',pins:[
          [12.5,41,'The same four numbers','Revenue impact $612,834, stock impact 2,000, stock outs 50 and cost to serve $41,000. The shape never changes between cases.'],
          [30,65,'A chain she can read aloud','Substitute 800 units with a premium model, transfer 800 units from Sweden DC, expedite a purchase of 400 units.'],
          [35,80,'Approvers named in the sentence','David Werner, Account Manager in Munich. Lota Lindgren, DC Manager in Stockholm. Emily Nash from Procurement. Role and place tell her what each is agreeing to.'],
          [87,24,'Approvals, live','Each approver has a yes and a no. A tick appears as the answer comes in.'],
          [87,59,'Four channels, one panel','Call, video, chat or email from the same panel, with the thread kept beside the numbers it is about.'],
          [87,91,'Decide and act in one place','Execute Now sits under the conversation, so the agreement and the action share a screen.']]},
        {t:'Try it',f:'detail-after.webp',h:1024,alt:'Athena exception detail after a simulation with lever sliders and updated costs',cap:'Exception detail · after simulation',pins:[
          [83,42,'Drag a lever','Each lever shows its own live cost: 1,500 units from France costs $18,000 and 300 units from Sweden costs $3,000.'],
          [27,43,'The rings answer back','Optimal and simulated freight cost are both $25,000, and opportunity cost $5,000, so the plan costs nothing extra against the optimum.'],
          [51,51,'Products side by side','Optimal and simulated stock overlap almost exactly, so she can see the plan covers all four products.'],
          [90.6,94,'Simulate Now','Nothing leaves the screen until she chooses. Add more brings in another lever.']]},
        {t:'Go deeper',f:'sim-3.webp',h:1317,alt:'Athena simulation workspace with KPI comparison, editable plan grid and demand and capacity charts',cap:'Simulation workspace',pins:[
          [11.8,24.3,'Impacted KPIs, side by side','Revenue impact, stockouts, stock lows, on-time performance and margin as stacked marks for the base, system, alternate and subcontract plans.'],
          [50,34.8,'One tab per way to solve it','Optimal Solution, Substitute Stock, Transfer Stock. Each starts with the plan in a sentence and its price.'],
          [34,39.5,'The plan in a sentence','“Transfer 1200 units from Sweden DC and expedite purchase for 800 units. This will cost $75,000.”'],
          [60,59.5,'Changes, not just values','Edited cells show the old value struck through beside the new one in a green outline, across eight days.'],
          [26,76,'Two worries, two charts','Demand satisfaction asks whether customers are served. Capacity against load asks whether the network can carry it.'],
          [90.3,80,'Zoom the horizon','A vertical slider from 0 to 60 days changes the window of both charts, so near and far read from one view.'],
          [44.4,94.7,'The same exits','Let’s do this and Dismiss repeat from the detail page. The decision does not change shape.']]},
        {t:'Execute',f:'rec-confirm.webp',h:1074,alt:'Athena confirmation dialog listing the orders the system will raise',cap:'Confirmation · what the system will do',notes:[
          ['Say what will happen','“Production Order BOM will be modified to use Substitute Board Control.” Plain sentences, not system codes.'],
          ['One line per order','Stock transfer, expedited purchase and production change each get a line, so she can match the plan to what was raised.'],
          ['Over the work, not instead of it','The dialog sits over the dimmed page, so she can still see what she just did and to what.']]},
        {t:'Dismiss',f:'rec-dismiss.webp',h:1074,alt:'Athena dismiss dialog asking for a reason with a Show me another option button',cap:'Dismiss · a reason, then another option',notes:[
          ['Three reasons and a free line','Cost of resolution is too high, resolution cannot be executed, the impact is not significant, and Tell me more.'],
          ['A refusal, not an error','The dialog has a red top edge and a red cross, so it reads as a decision to say no rather than something that broke.'],
          ['Show me another option','The primary button asks for the next-best plan, so a refusal never ends the conversation.']]}
      ]
    },
    viewer:function(id){
      var it=AT.D[id];
      var tabs=it.map(function(x,i){return '<button role="tab" aria-selected="'+(i==0)+'" data-at-t="'+i+'">'+x.t+'</button>'}).join('');
      var imgs=it.map(function(x,i){return '<img'+(i==0?' class="on"':' loading="lazy"')+' data-at-i="'+i+'" src="'+AT.A(x.f)+'" alt="'+x.alt+'" width="1440" height="'+x.h+'">'}).join('');
      return '<div class="at-v rv" data-at-id="'+id+'"><div class="sr-tabs at-tabs" role="tablist">'+tabs+'</div><div class="at-win"><div class="at-scr" style="aspect-ratio:1440/'+it[0].h+'">'+imgs+'<span class="at-pins"></span></div></div><p class="at-hint"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M1 8h14M4 5 1 8l3 3M12 5l3 3-3 3"/></svg>Swipe the screen to explore</p><p class="at-cap"></p><div class="at-pl"></div></div>';
    },
    show:function(v,i){
      var it=AT.D[v.dataset.atId][i],pins=it.pins||[],has=pins.length>0;
      $$('.at-tabs button',v).forEach(function(b,k){b.setAttribute('aria-selected',k===i)});
      $$('.at-scr img',v).forEach(function(m,k){m.classList.toggle('on',k===i)});
      $('.at-scr',v).style.aspectRatio='1440/'+it.h;
      $('.at-pins',v).innerHTML=pins.map(function(p,k){return '<button class="os-pin" style="left:'+p[0]+'%;top:'+p[1]+'%" data-at-p="'+k+'" aria-label="'+p[2]+'">'+(k+1)+'</button>'}).join('');
      var list=has?pins:it.notes;
      $('.at-pl',v).innerHTML=list.map(function(p,k){
        var t=has?p[2]:p[0],d=has?p[3]:p[1];
        return (has?'<button class="at-it" data-at-p="'+k+'"><b>'+(k+1)+'</b>':'<div class="at-it"><b class="d"></b>')+'<span>'+t+'</span><em>'+d+'</em>'+(has?'</button>':'</div>');
      }).join('');
      $('.at-cap',v).textContent=it.cap;
      if(has)AT.pick(v,0);
    },
    pick:function(v,k){
      $$('.at-it',v).forEach(function(b,i){b.classList.toggle('on',i===k)});
      $$('.at-pins .os-pin',v).forEach(function(b,i){b.classList.toggle('on',i===k)});
      var w=$('.at-win',v),pn=$$('.at-pins .os-pin',v)[k];
      if(w&&pn&&w.scrollWidth>w.clientWidth+4){var pr=pn.getBoundingClientRect(),wr=w.getBoundingClientRect();w.scrollTo({left:Math.max(0,w.scrollLeft+(pr.left+pr.width/2)-(wr.left+wr.width/2)),behavior:reduce?'auto':'smooth'})}
    },
    fig:function(f,alt,b,t,h){return '<figure class="at-fig rv"><span class="im"><img src="'+AT.A(f)+'" alt="'+alt+'" loading="lazy" decoding="async" width="1440" height="'+(h||1074)+'"></span><figcaption><b>'+b+'</b>'+t+'</figcaption></figure>'},
    html:function(pr){
      var A=AT.A,h='';
      function sec(n,k,t,p){return '<section class="sr-sec"><div class="sr-k rv"><b>'+n+'</b>'+k+'</div><h2 class="sr-h rv">'+t+'</h2>'+(p?'<p class="sr-p rv">'+p+'</p>':'')}
      h+='<a class="back" href="'+href('design')+'" data-go="design">'+ARW+'All projects</a>';
      h+='<div class="sr-hero"><span class="sr-eyebrow">Case study · Enterprise · Supply chain</span>';
      h+='<h1 class="xl" style="font-size:clamp(3rem,8vw,7rem);margin-top:22px">Athena</h1>';
      h+='<p class="lede" style="margin-top:24px;max-width:60ch">A control tower for supply chain planners. It finds a disruption before it lands, puts a price on it, lets the planner try a fix and carries the fix out. I designed the path from alert to decision.</p></div>';
      h+='<div class="sr-stage at-stage" id="sr-stage"><span class="tag">Exceptions · Decisions · Execution</span><div class="at-scene"><div class="at-c at-c1"><img src="'+A('sim-3.webp')+'" alt="Athena simulation workspace" decoding="async"></div><div class="at-c at-c3"><img src="'+A('rec-collab.webp')+'" alt="Athena recommended resolution with collaborators" decoding="async"></div><div class="at-c at-c2"><img src="'+A('home-urgency.webp')+'" alt="Athena home screen with the Urgency Meter" decoding="async"></div></div></div>';
      h+='<div class="cmeta"><div><small>Role</small><span>Product designer, UX and UI</span></div><div><small>Platform</small><span>Enterprise web application</span></div><div><small>Users</small><span>Planners and their approvers</span></div><div><small>Focus</small><span>From exception to decision</span></div></div>';

      /* 01 problem */
      h+=sec('01','The problem','Disruptions are easy to see. <em>Decisions</em> are hard.','Supply chains break all the time. A container misses its slot, a line goes down, a large customer doubles an order. The planner in the middle has to answer three questions quickly: what does this cost, what can I do about it, and who has to agree. In most tools those answers live in different places, so the work is gathering, not deciding. Athena starts at the other end, with the decision.');
      h+='<blockquote class="os-quote rv">Turn every supply chain exception into a decision a planner can make, defend and carry out from one screen.<small>The brief</small></blockquote>';
      var pb=[['Alerts without prices','A list of exceptions does not say which one matters. Revenue at risk and customers affected do. Without them, order defaults to whoever shouted last.'],['Fixes without trade-offs','A single suggested fix hides the alternatives. A planner has to see cost, time and who is affected before she can defend a choice.'],['Approvals out of band','Agreement happens in email and calls, away from the numbers it is about. The decision loses its context on the way to a yes.']];
      h+='<div class="sr-grid">'+pb.map(function(o,i){return '<div class="sr-card rv"><span class="ix">0'+(i+1)+'</span><h4>'+o[0]+'</h4><p>'+o[1]+'</p></div>'}).join('')+'</div></section>';

      /* 02 people */
      h+=sec('02','The people','One planner, <em>and the people she needs</em>','The product is built around Paula, a supply chain planner who owns exceptions across plants, distribution centres and customers. She rarely decides alone. The people she needs a yes from appear in the product by name, role and place.');
      h+='<div class="sr-persona rv"><div class="sr-id"><h4>Paula</h4><div class="sub">Supply chain planner</div><dl><div><dt>Owns</dt><dd>Exceptions across plants, distribution centres and customers</dd></div><div><dt>Works with</dt><dd>Account managers, DC managers, procurement</dd></div><div><dt>Starts the day asking</dt><dd>What do I deal with first?</dd></div></dl></div>';
      h+='<div class="sr-gp"><div class="gp-box"><h5>She needs to</h5><ul><li>See what is about to go wrong, in order of consequence</li><li>Know the cost of each fix before she picks one</li><li>Try an option without committing to it</li><li>Get the right people to agree without chasing them</li><li>Let routine calls run themselves, and be able to check them</li></ul></div><div class="gp-box pain"><h5>What gets in the way</h5><ul><li>Many signals, no ranking</li><li>Costs that appear after the decision</li><li>Approvers who sit in other cities and time zones</li><li>No trail for decisions made by the system</li><li>Repeating the same refusal to a tool that never learns</li></ul></div></div></div>';
      var pp=[['David Werner','Account Manager, Munich','Agrees to trade-offs that touch a customer, such as a premium substitute.'],['Lota Lindgren','Distribution centre manager, Stockholm','Agrees to stock leaving her distribution centre.'],['Emily Nash','Procurement','Agrees to expedited purchases and the cost that comes with them.']];
      h+='<div class="sr-grid" style="margin-top:14px">'+pp.map(function(o){return '<div class="sr-card rv"><span class="ix">APPROVER</span><h4>'+o[0]+'</h4><p style="color:var(--ink);font-size:.86rem;margin-top:4px">'+o[1]+'</p><p>'+o[2]+'</p></div>'}).join('')+'</div></section>';

      /* 03 principles */
      h+=sec('03','Principles','Six rules the <em>product follows</em>','');
      var pr6=[['Decisions before dashboards','The home screen opens with a sentence: how many decisions were made for her and how many need her.'],['Every number carries money','Revenue at risk and cost to serve sit beside every exception, so order follows consequence.'],['Show the alternatives','A recommendation is a chain of steps with prices, not a black box, and she can simulate before she commits.'],['Authority decides the buttons','With authority she can execute. Without it, the same screen turns into a request for approval.'],['Collaborate where the numbers are','Approvers, chat, voice, video and email live beside the plan, not in another tool.'],['Learn from a no','A dismissal asks why, offers another option at once and gives the next recommendation something to learn from.']];
      h+='<div class="sr-grid">'+pr6.map(function(o,i){return '<div class="sr-card rv"><span class="ix">0'+(i+1)+'</span><h4>'+o[0]+'</h4><p>'+o[1]+'</p></div>'}).join('')+'</div></section>';

      /* 04 control tower */
      h+=sec('04','The control tower','Open with <em>what needs her</em>','The home screen answers one question: what should I do first? A sentence reports the system’s own work. A strip of key numbers sets the scene. The Urgency Meter ranks every open exception by when it bites and what it costs, and below it the work is split into needs action and needs monitoring. Tap the numbered dots to see why each part is there.');
      h+=AT.viewer('home');
      h+='<h3 class="sr-h rv" style="font-size:clamp(1.6rem,3vw,2.4rem);margin-top:72px;max-width:26ch">The Urgency Meter, <em>read in one glance</em></h3>';
      var um=[['Across','When it bites','Dates run left to right across the next week, within a horizon she can stretch to 60 days.'],['Up','How much is at stake','Height is revenue impact. A dropdown lets her swap the measure.'],['Size','Who is hit','Bubble size is the number of customers impacted, also switchable.'],['Colour','How urgent','Red, amber and green carry urgency. The label and the position carry it too, so colour is never alone.']];
      h+='<div class="sr-grid" style="grid-template-columns:repeat(4,1fr)">'+um.map(function(o,i){return '<div class="sr-card rv"><span class="ix">'+o[0].toUpperCase()+'</span><h4>'+o[1]+'</h4><p>'+o[2]+'</p></div>'}).join('')+'</div></section>';

      /* 05 two ways in */
      h+=sec('05','Two ways in','I tested <em>two homes</em>','I put two layouts side by side before choosing. One leads with cards and a chart. The other leads with a ranked table. They suit different habits, and the choice shaped everything below the home screen.');
      h+='<div class="at-duo" style="grid-template-columns:1fr">'+AT.fig('choose.webp','Two home screen options shown side by side','A and B on one board','Choosing a workflow: a card and chart view on the left, a ranked table on the right.',1024)+'</div>';
      var ab=[['A · Cards and the Urgency Meter','The chart shows the shape of the week, cards say what to do, and one button per card opens the exception.','A planner who wants to be told where to look.','It uses more space and shows fewer exceptions at once.'],['B · A ranked table','Exception, resolution, urgency, revenue impact, stock impact, customers impacted and cost in one row, with assign, reject and approve at the end.','A planner who already knows her queue and wants to clear it fast.','It asks her to read before it tells her what matters.']];
      h+='<div class="os-dec">'+ab.map(function(o){return '<div class="sr-card rv"><span class="ix">OPTION</span><h4>'+o[0]+'</h4><p>'+o[1]+'</p><dl><div><dt>Suits</dt><dd>'+o[2]+'</dd></div><div><dt class="t">The trade-off</dt><dd>'+o[3]+'</dd></div></dl></div>'}).join('')+'</div>';
      h+='<div class="at-duo">'+AT.fig('alt-table.webp','Athena alternate home with a scatter chart above a ranked exception table','Option B at full strength','A bubble chart above a ranked table. Every row has the resolution, the price and three buttons.',1024)+AT.fig('alt-prevalidate.webp','Athena table view with a collaborators panel','A check before approval, with colleagues beside the row','Approvers are one click away from the row they are approving.',1024)+'</div>';
      h+='<div class="sr-insight rv"><small>The call</small>Cards became the primary landing page, because explaining what matters is the job of the first screen. The table stayed as the alternate view for people who want to work through a queue quickly.</div></section>';

      /* 06 exception to execution */
      h+=sec('06','Exception to execution','Every exception opens into <em>one page</em>','Whatever the cause, an exception opens into the same page. The business problem sits on top in plain words with four numbers. The solution sits below it as a chain of steps. From there the planner moves along one path: understand, explain, recommend, align, try, go deeper, execute, or refuse with a reason. Step through it below.');
      h+=AT.viewer('flow')+'</section>';

      /* 07 authority */
      h+=sec('07','Authority','Same page, <em>two kinds of authority</em>','When Paula has the authority, the page says so and offers Execute now. When she does not, the same layout turns into a request. The sentence names the people who must agree, their faces and yes or no boxes appear beside it, and the action waits for their answers. One layout, two states, nothing to switch.');
      h+='<div class="at-duo">'+AT.fig('rec-full.webp','Athena recommended resolution with full authority','Full authority','“You have full authority over the decisions.” Execute now is the main action.')+AT.fig('rec-collab.webp','Athena recommended resolution that needs approval','Needs approval','Approvers are named in the sentence and appear in a collaborators panel with a thread.')+'</div></section>';

      /* 08 simulation */
      h+=sec('08','Simulation','Try it <em>before you commit it</em>','The recommendation is a starting point. Simulation lets Paula move the levers and watch cost, stock and customers change before anything reaches the live ordering system. The workspace follows the problem: a production problem offers alternate production and subcontracting, a stock problem offers substitution and transfer.');
      h+='<div class="at-duo">'+AT.fig('sim-2.webp','Athena simulation workspace for a production problem','A production problem','Optimal Solution, Alternate Production, Subcontract Production.',1315)+AT.fig('sim-3.webp','Athena simulation workspace for a stock problem','A stock problem','Optimal Solution, Substitute Stock, Transfer Stock.',1317)+'</div>';
      var sm=[['Show the change','Edited cells keep the old value, struck through, beside the new one in a green outline. She can see her own edit and undo it.','She trusts what she changed.','A denser grid than a plain table.'],['Two charts, two worries','Whether demand is met, and capacity against load, answer the two questions that sink a plan: are customers served and can the network carry it.','She sees a bad plan before it is sent.','Two more charts on an already full page.'],['Compare plans with marks','The affected key numbers stack base, system, alternate production and subcontract production as small bars, so plans compare at a glance.','Four plans read as one picture.','Small marks need good contrast. See the end of this page.'],['A time slider on the charts','A vertical slider from 0 to 60 days changes the window of both charts.','Near-term pain and long-term load come from one view.','One more control to explain.']];
      h+='<div class="os-dec">'+sm.map(function(o,i){return '<div class="sr-card rv"><span class="ix">DECISION 0'+(i+1)+'</span><h4>'+o[0]+'</h4><p>'+o[1]+'</p><dl><div><dt>For the planner</dt><dd>'+o[2]+'</dd></div><div><dt class="t">The trade-off</dt><dd>'+o[3]+'</dd></div></dl></div>'}).join('')+'</div></section>';

      /* 09 dismissals */
      h+=sec('09','Learning from no','A dismissal is <em>a signal</em>','Refusing a recommendation is information, so the product asks for it. Three short reasons and a free line cover most cases: the cost is too high, it cannot be executed, or the impact is not significant. A button right beside them, Show me another option, keeps her moving. A refusal with a reason can steer the next recommendation. A refusal without one is a dead end for both sides.');
      h+='<div class="at-duo" style="grid-template-columns:1fr">'+AT.fig('rec-dismiss.webp','Athena dismiss dialog over the recommendation','Dismiss, with a reason','The dialog opens over the dimmed recommendation. Primary: Show me another option.')+'</div></section>';

      /* 10 automation */
      h+=sec('10','Automation','Earn trust, then <em>take the work away</em>','Athena makes some decisions on its own, and the home screen says how many in its first sentence. A Decisions chart compares manual and automated calls by month, and an Automated Decisions list opens each one. An automated resolution ends the same way a manual one does: what the problem was, what the system did, and what it secured.');
      h+='<div class="at-duo">'+AT.fig('auto-list.webp','Athena list of automated decisions','Automated Decisions','Each decision has a one-line summary and a View Details button.')+AT.fig('auto-detail.webp','Athena automated resolution for a customer order change','An automated resolution','“Good job Paula! We secured $14,123 of revenue automatically.”')+'</div>';
      h+='<div class="sr-insight rv"><small>The idea</small>Automation is only as welcome as it is legible. Every automated decision keeps its problem, its action and its result on a page the planner can open, so trust can be earned one decision at a time.</div></section>';

      /* 11 visual system */
      h+=sec('11','Visual system','A control-room <em>palette</em>','Planners watch this screen for hours, so it is dark and quiet. Colour is reserved for meaning: red is a problem, amber is attention, green is secured, and blue is only ever an action. The biggest type in any block is the money.');
      var sw=[['#32444b','Page','Background'],['#1f3138','Panel','Header and panels'],['#364e57','Card','Cards and inputs'],['#007ab4','Action','Buttons and links'],['#e23c3d','Risk','Problems and refusals'],['#dea508','Caution','Costs and attention'],['#059d51','Secured','Revenue won back']];
      h+='<div class="at-sw rv">'+sw.map(function(s){return '<div><i style="background:'+s[0]+'"></i><span><b>'+s[1]+'</b>'+s[0]+' · '+s[2]+'</span></div>'}).join('')+'</div></section>';

      /* 12 measure */
      h+=sec('12','Measuring it','How I would <em>prove it</em>','');
      var mt=[['Speed',['Time from alert to decision','Share of exceptions resolved in the first session']],['Quality',['Revenue secured per decision','How often a simulated plan is executed unchanged']],['Trust',['Share of decisions made automatically','Automated decisions reopened by a planner']],['Collaboration',['Approval turnaround time','Requests agreed without leaving the page']],['Learning',['Dismissals by reason','How often Show me another option ends in an execute']]];
      h+='<div class="os-metrics">'+mt.map(function(m,i){return '<div class="sr-card rv"><span class="ix">0'+(i+1)+' · '+m[0].toUpperCase()+'</span><ul>'+m[1].map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul></div>'}).join('')+'<div class="sr-card guard rv" style="grid-column:auto"><span class="ix">GUARDRAIL</span><ul><li>Cost to serve per decision must not rise as speed does. A faster wrong answer is the failure this product exists to prevent.</li></ul></div></div>';
      h+='<p class="sr-note rv">These are the measures I would hold the product to. Numbers belong to a pilot, so none are claimed here.</p></section>';

      /* 13 looking back */
      h+=sec('13','Looking back','Where I would <em>push next</em>','');
      var rv2=[['Raise the contrast of small text','Axis labels, table headers and the labels on the KPI marks are small and soft on the dark panels. Next: raise all of it to the accessibility contrast standard (WCAG AA) and set a minimum size for anything a planner must read.'],['Tame the lever rail','Sliders are powerful, but a long stack scrolls once there are many levers. Next: group levers by type and pin the running total so the cost is always in view.'],['Approvals away from a desk','Approvers are often travelling. Next: a light approve-or-not view that opens from a notification and shows the same four numbers.'],['An audit view for the system’s calls','Automated decisions show what was done. Next: what triggered each one, what alternatives it weighed and how to undo it.']];
      h+='<div class="sr-dec">'+rv2.map(function(o,i){return '<div class="sr-card rv"><span class="ix">NEXT 0'+(i+1)+'</span><h4>'+o[0]+'</h4><p>'+o[1]+'</p></div>'}).join('')+'</div></section>';
      return h;
    },
    mount:function(){SR.mount();$$('#case-root .at-v').forEach(function(v){AT.show(v,0)})}
  };
    AT.D.bh=[
    {t:'Ask',f:'~defence/ask.webp',h:935,alt:'Home screen with a single question field and sample queries',cap:'One field, three ways to ask',pins:[
      [52,45,'One field','Type, attach a file or dictate. The same box handles all three.'],
      [52,29,'Start from a question','The screen asks “What do you want to find out today?” and nothing else competes with it.'],
      [48,56,'Sample queries','Real questions an analyst would ask, so a new user learns what the system can do.'],
      [1.5,18,'Slim side rail','Search, saved work and settings stay out of the way until needed.']]},
    {t:'Answer',f:'~defence/answer.webp',h:935,alt:'Answer with results table, knowledge graph, SWOT analysis, similar nodes and insights',cap:'The answer shows its working',pins:[
      [51,11,'The question stays on top','The query is the page title, so she always knows what she is reading.'],
      [30,24.6,'Ranked results','A table ranks the most connected people, with a link out to each one.'],
      [82,55,'Knowledge graph','The same result as a network. Connections that are hard to see in a list show up here.'],
      [11,52.6,'SWOT view','Strengths, weaknesses, opportunities and threats for the selected entity.'],
      [26,89,'Written insights','A plain-language reading of the data, so the numbers come with meaning.']]},
    {t:'Person',f:'~defence/person.webp',h:935,alt:'Person profile with basic info, last known location map, recent activity and AI summary',cap:'One person, everything known',pins:[
      [14,25,'Basic info','Name, aliases, status, risk score and affiliation in one block.'],
      [54,32,'Face and identity','A photo anchors the record so an analyst can tell people apart.'],
      [76,40,'Last known location','A map with a pop-up for the source and time of the last sighting.'],
      [18,65,'Recent activity','What this person did lately, and who they were connected to.'],
      [18,86,'AI-powered summary','A short written summary that an analyst can check against the data above.']]},
    {t:'Area',f:'~defence/area.webp',h:935,alt:'Area view for Tinsukia with people, organisations and events and a triage board',cap:'An area, triaged by colour',pins:[
      [8,9,'Scoped to a place','The user confirms a place first, so everything below describes one area.'],
      [30,24.6,'People, organisations, events','Tabs split what is in the area, with a risk bar under each name.'],
      [14,61.5,'Information','Green for background that is good to know.'],
      [31,80,'Warnings','Orange for patterns that need watching.'],
      [40,67.7,'Actionable intel','Red cards with the highest threats, so the urgent item is first.'],
      [81.6,34,'Assistant beside the work','A chat panel stays on screen, so follow-up questions never leave the page.']]}];

  AT.D.dash=[{t:'Dashboard',f:'~scpo/dash.webp',h:1176,alt:'Planning dashboard',cap:'The first screen · what is waiting today',pins:[
    [20.8,12.2,'Starts with a number','“You have 16 critical exceptions.” She knows how urgent the day is before reading anything else.'],
    [41,23.1,'Four key numbers','Each shows its change, with a red, amber or green bar.'],
    [62.8,36.6,'Work to do','Orders and exceptions, split by state, each with a count.'],
    [63.2,56.8,'Worst first','Critical exceptions are ranked by severity. One tap opens the item.']]}];
AT.D.order=[
  {t:'Order',f:'~scpo/order.webp',h:1401,alt:'Order details',cap:'One screen to judge an order',pins:[
    [79.9,8.4,'Act here','Approve or recalculate, then move to the next order with the arrows.'],
    [41.7,25,'Totals first','What is needed, the minimum for the network and the final quantity, in seven units, before and after rounding.'],
    [76.4,28.5,'Rules beside totals','The rules that shaped the numbers sit on the same screen.'],
    [22.9,61.5,'Problems as filters','Each tile is a count and a reason. Select one and the list shows only those items.'],
    [49,74.7,'Edit in the row','Change the quantity in place, with a trend icon for evidence.']]},
  {t:'Trend in a row',f:'~scpo/order-spark.webp',h:1401,alt:'Order details with trend hover',cap:'Hover the trend icon to see stock over time',notes:[['Evidence at the point of edit','She checks a number and changes it without leaving the order.']]}];
AT.D.sku=[
  {t:'SKU',f:'~scpo/sku.webp',h:1134,alt:'SKU details',cap:'Why the system suggested this quantity',pins:[
    [25.7,38.5,'The number, in parts','The suggested quantity is broken into its parts: when to reorder, how high to refill, and the rest.'],
    [53.5,42.8,'Stock over time','A graph of stock running down over time, with demand and supply beneath it.'],
    [92.2,41.6,'Problems in words','What is wrong with this SKU, listed plainly.'],
    [82.3,12,'Override','Change SOQ (suggested order quantity) opens a small dialog.']]},
  {t:'Change SOQ',f:'~scpo/sku-soq.webp',h:843,alt:'Change SOQ dialog',cap:'Override beside the system’s number',notes:[['Her number next to the system’s','Only the override is editable. The system’s figure stays visible beside it.']]}];

  /* ===== EY compliance platform case studies (board-meeting lifecycle, design system, dashboard) ===== */
  var SPEC={
buttons:'<div class="row"><span class="sp-b p">Primary</span><span class="sp-b s">Secondary</span><span class="sp-b g">Ghost</span><span class="sp-b t">Text</span><span class="sp-b f">+</span></div><div class="row"><span class="sp-b p d">Disabled</span><span class="sp-b s d">Disabled</span></div>',
chips:'<div class="row"><span class="sp-c t-bl"><i></i>Scheduled</span><span class="sp-c t-ye"><i></i>In progress</span><span class="sp-c t-gr"><i></i>Completed</span><span class="sp-c t-rd"><i></i>Overdue</span></div><div class="row"><span class="sp-c t-pu">Purple</span><span class="sp-c t-te">Teal</span><span class="sp-c">Outlined</span></div>',
badges:'<div class="row"><span class="sp-c t-gr">Success</span><span class="sp-c t-bl">Info</span><span class="sp-c t-ye">Warning</span><span class="sp-c t-rd">Error</span></div><div class="row"><span class="sp-c t-rd" style="padding:2px 8px">3</span><span class="sp-c t-bl" style="padding:2px 8px">12</span></div>',
inputs:'<div class="sp-i"><small>Label</small><div>Default</div></div><div class="sp-i f"><small>Focused</small><div>Typing</div></div><div class="sp-i e"><small>Error</small><div>Invalid</div><small>Support text</small></div>',
selection:'<div class="row"><span><i class="sp-ck on"></i>Checked</span><span><i class="sp-ck"></i>Unchecked</span><span><i class="sp-ck er"></i>Error</span></div><div class="row"><span><i class="sp-ck rd on"></i>Selected</span><span><i class="sp-ck rd"></i>Option</span></div><div class="row"><i class="sp-tg on"></i><i class="sp-tg"></i></div>',
tabs:'<div class="sp-tabs"><span class="on">Compliance</span><span>Meetings</span><span>Tasks</span></div><div class="sp-bc"><span>Home</span>&rsaquo;<span>Meetings</span>&rsaquo;<b>Notice</b></div>',
avatars:'<div class="row"><span class="sp-av">VM</span><span class="sp-av">AR<u></u></span><span class="sp-av sk"></span><span class="sp-av" style="margin-left:-12px">+4</span></div>',
messages:'<div class="sp-msg t-gr">&#10003; Notice sent to all directors</div><div class="sp-msg t-ye">&#9888; Notice period is under seven days</div><div class="sp-msg t-rd">&#10005; Quorum not met</div>',
tooltip:'<div class="sp-tip">Sorted ascending</div><div class="sp-b g" style="margin-top:8px">Hover target</div>',
modal:'<div class="sp-md"><div><b>Finalise notice</b></div><div style="color:var(--mute)">This will lock the agenda.</div><div class="ft"><span class="sp-b g">Cancel</span><span class="sp-b p">Finalise</span></div></div>',
stepper:'<div class="sp-stp"><span class="dn">&#10003;</span><em class="dn"></em><span class="dn">&#10003;</span><em class="dn"></em><span class="cu">3</span><em></em><span>4</span><em></em><span>5</span></div><small style="color:var(--mute)">Details &middot; Members &middot; Agenda &middot; Review &middot; Circulate</small>',
pagination:'<div class="sp-pg"><span>&lsaquo;</span><span class="on">1</span><span>2</span><span>3</span><span>&hellip;</span><span>9</span><span>&rsaquo;</span></div>'
};
var ECG={
    D:{"ecg-board-meeting": {"eyebrow": "Case study · Enterprise · Governance and compliance", "h1": "One board meeting, four people, one clear next step", "lede": "Holding a board meeting is a legal process that four people share. I redesigned it so each person sees what is theirs to do next, and the system remembers the rules.", "meta": [["Role", "Principal UX Designer, Partex.AI"], ["Client", "EY"], ["Platform", "Desktop web, role-based"], ["Tools", "Figma"]], "nums": [["4", "people share one legal process"], ["4,700+", "desktop artboards across two working files"], ["40+", "dated design checkpoints"], ["8", "stages in a circular resolution"]], "blocks": [["sec", "01", "The problem", "A tool that made people <em>guess the stage</em>", "A board meeting has rules. Every director must get notice in time, the agenda must be right, enough directors must attend, votes must be recorded, and the minutes must be reviewed, signed and filed. The old tool covered these steps but never helped anyone through them."], ["cards", [["You had to hover to learn the stage", "Progress was four small icons. The only way to find out where you were was to hover."], ["Placeholder text showed", "Venue and agenda rows displayed words like “undefined” and “null”."], ["Warnings everywhere", "Repeated banners about an unregistered editor domain sat above the content."], ["After the meeting, work was scattered", "Voting, drafting the minutes, signed minutes and tracking lived on separate, sparse screens."], ["Everyone saw the same screen", "Each person had to work out for themselves which part was theirs."]]], ["sec", "02", "Who is in the room", "Four people, <em>one process</em>", "The work moves from a Maker to a Checker, then a Company Secretary, then the Directors. Each hands the meeting to the next, so the design question was how to keep every hand-off visible."], ["cards", [["Maker", "Drafts the meeting: who is invited, what is on the agenda, and the notice."], ["Checker", "Reviews the draft, then fixes it, sends it back with comments, or passes it on."], ["Company Secretary", "Finalises the paperwork, sends it out, runs the meeting and closes the minutes."], ["Director", "Receives the notice, confirms attendance, votes, and comments on the minutes."]]], ["sec", "03", "Learning the rules", "Rules first, <em>screens second</em>", "Much of this law is fixed by statute. Before drawing anything I had to learn the rules properly, and find where the old tool pushed people into workarounds."], ["cards", [["An audit of the old tool", "I went through 31 screenshots and 14 annotated step sets, and mapped them into one lifecycle, from set-up to tracking the minutes."], ["Requirement matrices", "Business analysts had written their own, such as a nine-case matrix for a director’s resignation and a field-by-field map of a registered-office form."], ["Walkthroughs with experts", "Regular calls with people who knew the rules, with trackers beside the designs so every requirement had a status. Open questions became labelled scenarios."], ["Rules turned into flows", "Consent for shorter notice, a minimum number of directors present (quorum) and what a cancelled or adjourned meeting does next became part of the flow."]]], ["sec", "04", "Principles", "Four ideas <em>I kept returning to</em>"], ["cards", [["One next action per role", "Each person lands on what is theirs to do."], ["The system carries the rules", "Notice periods, quorum and mandatory votes are built into the flow, so nobody has to remember them."], ["Every hand-off leaves a trail", "Review, send-back and approval are visible to the next person."], ["Stages, not pages", "Design the stages of a meeting (draft, in review, sent back, circulated, convened, adjourned), not a set of separate pages."]]], ["sec", "05", "The lifecycle", "Who acts, <em>and when</em>", "One skeleton runs from set-up to signed minutes. I reused it for circular resolutions (a way for directors to decide in writing, without meeting, in eight stages) and for annual and extraordinary general meetings, so learning one teaches all."], ["lane"], ["figs", [["notice.webp", "Review step of the extraordinary general meeting flow, showing the notice preview beside the selected agenda and related documents", "The notice, at review", "The stepper names every stage, so you always know where you are. Agenda and documents sit on the left, the notice on the right.", 1276], ["review.webp", "Review history trail showing who sent the meeting to whom, with date, status and a view comments link", "The review trail", "Every hand-off is a row: who sent it, to whom, when, and in what state, with the comments one click away.", 1276]]], ["sec", "06", "How the work moved", "Small slices, <em>reviewed in the open</em>"], ["cards", [["Dated slices", "A rough first pass, a dated version in March, then versions for circular resolutions and general meetings. Over 40 dated checkpoints between February and September 2025."], ["Regular walkthroughs", "Stakeholders went through the flows with trackers beside them."], ["Annotated flows", "Every step carries a caption saying what it does, so reviewers could judge the logic without a live demo."], ["Written review notes", "One note listed missing fields, label typos and breadcrumb consistency, and the rule that the tracker appears only after approval."], ["Labelled scenarios", "An open question was drawn as two clear options, not argued in words."], ["Labelled sample data", "Every flow says its figures are for demonstration, so reviews stay on the flow."]]], ["p", "The full story of how these reviews ran is in the <em>design-review</em> case study."], ["sec", "07", "Decisions", "What shaped <em>the design</em>"], ["cards", [["A flow per role", "Each role gets its own flow on one shared skeleton, so people see only the actions they own."], ["Sign offline, upload the result", "Final minutes are signed outside the tool and uploaded, which keeps the product out of the business of legal signatures."], ["Consent for short notice", "When notice is under seven days, each director’s consent is captured with an upload."], ["Transactions feed the agenda", "An approved transaction, such as appointing a director, adds its own item to the agenda."], ["Tracker after approval", "The compliance tracker appears only once the response is approved."], ["One stepper, named stages", "Stage names replace icon-only dots, so the current step is readable at a glance."]]], ["sec", "08", "The solution", "Each role, <em>its own path</em>"], ["cards", [["Maker", "Creates the meeting, chooses the directors and invitees (marking the chairperson, quorum and voting rights), builds the agenda from standard or custom items, and generates the notice."], ["Checker", "Opens the review trail, edits or sends back with comments, and forwards to the Company Secretary. The trail shows who did what, and when."], ["Company Secretary", "Finalises the notice, picks how to send it, handles shorter notice, starts the meeting once attendance is in, and records the outcome. After voting, finalises the minutes and uploads the signed copy."], ["Director", "Receives the notice, confirms attendance, gives consent where notice is short, votes, and comments on draft minutes before signing."]]], ["p", "Around the meeting, an approved transaction adds its own agenda item, and an approved decision unlocks the compliance tracker."], ["figs", [["circulate.webp", "Circulate step with an acknowledgement table for directors showing notice delivered, attendance confirmation and upload buttons for shorter-notice consent", "Circulate, with consent", "For each director: was the notice delivered, and will they attend? Where notice is short, the screen asks for their consent, and for an absentee a letter of absence and a waiver too.", 1197], ["proceedings.webp", "Proceedings step with meeting status, conclusion, chairperson, type of meeting and attendance table", "Proceedings", "Was the meeting held, rescheduled or cancelled; concluded or adjourned; in person or by video; and who attended. All in one place.", 1481]]], ["figs", [["minutes.webp", "Minutes of meeting step with a preview of the minutes and Send for Review and Finalise MOM buttons", "Minutes", "Same layout as the notice: agenda and documents on the left, the document on the right. Minutes go for review before they are finalised.", 1276], ["status.webp", "Board meeting status classifications dialog listing eight statuses with plain-language descriptions over the meeting list", "A status key", "Eight meeting states, from Scheduled to Cancelled, each defined in one sentence.", 1354]]], ["sec", "09", "Delivered", "What <em>came out</em>"], ["cards", [["The full lifecycle", "Board meetings designed end to end for four roles."], ["The same skeleton, extended", "Circular resolutions and general-meeting flows."], ["Connected transactions", "Appointments and cessations that feed the meeting agenda."], ["A shared component system", "Built on the client’s partial design system. See the design-system case study."]]], ["sec", "10", "Looking back", "What I would <em>push next</em>"], ["cards", [["Test with real Makers and Checkers", "The strongest next evidence is watching people use the flow with real notices."], ["Finish the director transactions", "Appointing a managing director or a nominee director, and the cessation flows, were still in progress."], ["Join up with the dashboard", "The dashboard prompts start these flows. See the dashboard case study."]]]]}, "ecg-design-system": {"eyebrow": "Case study · Enterprise · Design system", "h1": "Building a design system on top of a partial one", "lede": "I built the component library for a dense, four-role product on top of a partial design system from the client, with Material 3 as a guide. It kept thousands of screens consistent.", "meta": [["Role", "Principal UX Designer, Partex.AI"], ["Client", "EY"], ["Starting point", "A partial client design system"], ["Reference", "Material Design 3"], ["Tools", "Figma variables and variants"]], "nums": [["1,452", "named values (colours, sizes, type) in the first file"], ["72", "families of those values"], ["~9,300", "component definitions, with variants"], ["5", "layers, from raw values to components"]], "blocks": [["sec", "01", "The problem", "Dense screens, <em>four roles</em>, thousands of frames", "The product is made of long forms, sortable tables, steppers, editors, review trails, date pickers and status chips, repeated across dozens of flows. Without a system, three things go wrong."], ["cards", [["Drift", "The same control looks slightly different in two flows, and trust in the whole product drops."], ["Cost of change", "Changing a brand colour or a table header would mean editing thousands of frames by hand."], ["Slow hand-off", "Engineers end up guessing which of five similar buttons is the real one."]]], ["sec", "02", "Starting point", "Not from scratch, <em>not a rebrand</em>", "The client already had a partial design system. It was a starting point, not a finished library, so my job was to build on it, not replace it."], ["cards", [["What came from the client", "A partial design system: the starting point for the product’s look and brand."], ["What I built on top", "The component library: each component with its states, the product-specific pieces, and the patterns the flows needed."], ["What it meant", "Extend the client’s foundations instead of competing with them, and carry on in the same structure where the base stopped."]]], ["sec", "03", "The reference", "Why <em>Material 3</em>", "Material 3 is Google’s design system. I wanted a structure engineers already know, so I borrowed one idea: name every colour, size and shape by its job, and let each component point at those names instead of raw values. Change a value once and everything that uses it follows."], ["table", ["Idea from Material 3", "In this system", "From the file"], [["Values in layers: raw, then named, then per component", "Raw values, then named roles, then per-component settings", "<code>color/base-neutral/600</code>, <code>text-colors/default/primary</code>, <code>button/primary/text-color</code>"], ["Colour by role, not by value", "Roles by purpose and by state, so hover or disabled is a name, not a new colour", "<code>text-colors/{default, hover, focus, active, disabled, read-only, selected}/{primary, secondary, tertiary}</code>"], ["A scale of corner shapes", "Six corner-radius steps used by every component", "<code>border-radius/xs, sm, md, lg, xl, circle</code>"], ["Type as named values", "13 sizes, 11 line heights and 3 weights", "<code>font-size/10</code> to <code>font-size/46</code>, <code>font-weight/light, regular, bold</code>"], ["Material Symbols for icons", "A 24 px icon set, with one arrow carried over from Material Symbols", "An arrow named by its axes: fill 0, weight 200, grade −25, optical size 40"]]], ["p", "Material describes this as three tiers of design tokens (m3.material.io). Here there are five."], ["sec", "04", "Where it departs", "What a <em>dense, branded</em> product needed", "Material is built for general apps. This product has long tables, a client brand, a partial client system and four roles, so a few things differ on purpose."], ["cards", [["A brand layer", "The client’s identity sits in its own layer, so product decisions and brand decisions live in different places."], ["A mapping layer", "Colour roles map onto a neutral ramp, with high and low contrast values, so neutrals can change in one place. The product has one theme and no dark mode."], ["A finer grey ramp", "Greys step in small increments, because tables, borders and backgrounds all draw from grey."], ["A tighter type scale", "Sizes step by two from 10 to 28, then jump. In a table, small steps matter more than a big headline."], ["State is part of the name", "Hover, focus, active, disabled and read-only are named, so a component never invents its own."], ["Product parts, marked", "Pieces that exist only for this product carry a rocket in their name, and building blocks start with an underscore."]]], ["sec", "05", "Approach", "Foundations first, <em>then components</em>"], ["steps", [["01", "Audit the starting point", "See what the client’s system already covered, then list the controls that appear everywhere: buttons, inputs, tables, chips, date pickers, navigation, uploaders, the editor, comments and steppers."], ["02", "Extend the foundations", "Add colour, type, spacing, radius and border width where the base was thin, before any component."], ["03", "Name, don’t hard-code", "Every component reads its colours and sizes from named values."], ["04", "Build states once", "Default, hover, focused and disabled for every interactive part, so flows never invent their own."], ["05", "Use it early", "The meeting and transaction flows were built from the components as they matured, which exposed gaps while they were cheap to fix."]]], ["sec", "06", "The layers", "Five layers, <em>one direction</em>", "A change at one layer flows to everything above it. The names below are real variable names from the Figma file."], ["layers", [["Primitives", "Raw values: a grey ramp from 0 to 1000, colour ramps, font sizes, line heights and spacing.", "color/base-neutral/600"], ["Foundations", "Named roles: text, icon, background and border colours by state, plus corner radius, border width, font family and weight.", "text-colors/default/primary"], ["Mode", "Maps those roles onto the neutral ramp, with high and low contrast values. The product uses one theme.", "theme-neutral/900"], ["Brand", "The client’s identity: brand primary colour, logo radii and static neutrals.", "brand-color/primary"], ["Components", "Per-component settings. The button set alone holds about 200 values; chips, avatars, dropdowns, date pickers, navigation, inputs, badges, steppers, toggles, tables, uploaders and the editor follow.", "button/primary/text-color"]]], ["sec", "07", "Components and states", "Variants, <em>not redraws</em>", "A flow picks a state from a set of variants instead of redrawing the control. The component canvas holds around 40 families, from buttons to tables, a date picker, a rich-text editor, a file uploader, a pie chart, toasts, modals and empty states."], ["cards", [["Table headers", "Every combination of sort (none, ascending, descending), filter icon, help icon and state. This serves the dense list screens in every flow."], ["Icon with tooltip and menus", "Type, state and four placements, so overlays never clip at the edge of the screen."], ["Nested list levels", "Level 1 and Level 2 layouts for nested review items."], ["Domain pieces", "A progress step icon, a featured icon, a dropdown list header, a pie chart and a payments logo set, kept with the other components."], ["Page patterns", "Modal, filters, search, date picker, horizontal tabs and the account menu."]]], ["matrix"], ["p", "Beyond the table header, these are other families the flows draw on. The specimens are redrawn for this page from the variant names in the Figma file, in EY’s brand yellow and charcoal grey. They are not exports of the original components."], ["gallery", [["buttons", "Button", "Primary, secondary, ghost, text and a floating action button, each with default, hover, focus and disabled variables. Around 200 variables in the button set."], ["chips", "Chip", "Outlined, selected and alert chips, with blue, teal, purple, maroon, success, warning and error tones. The status key on the board-meeting page is built from these."], ["badges", "Badge", "Status, notification and info badges, with success, warning and error tones."], ["inputs", "Input field", "Default, hover, focus, error, disabled and read-only, with label and support text."], ["selection", "Checkbox, radio, toggle", "Checked, hover, focus, error, disabled and, for the toggle, read-only. Checkbox groups and radio groups reuse the same parts."], ["tabs", "Tabs and breadcrumb", "A horizontal tab control with button states, and breadcrumb items with a dropdown for long paths."], ["avatars", "Avatar", "Photo, initials and placeholder, with status, label group, group and skeleton variants."], ["messages", "Toast and inline message", "Info, success, warning and error, as a floating toast or as an inline message inside a form."], ["tooltip", "Tooltip and icon with tooltip", "A tooltip with placements, and a helper that pairs an icon with its tooltip."], ["modal", "Modal", "Header, body and footer pieces, with Simple, Warning and Email examples."], ["stepper", "Progress stepper", "Step icons and connecting lines for done, current and upcoming. The same pattern names the stages of the meeting and circular-resolution flows."], ["pagination", "Pagination", "Page numbers with a page-size select, built to sit under the table."]]], ["sec", "08", "The system in use", "The same parts, <em>across screens</em>", "These are product screens, not component sheets. Every control on them comes from the library."], ["figs", [["status.webp", "Board meeting status key listing eight status chips in different colours with plain-language descriptions", "One chip family, eight meanings", "Each status has its own tone, from blue Scheduled to yellow In Progress to green Completed, drawn from one chip component.", 1354], ["proceedings.webp", "Proceedings form with radio groups, a toggle, time inputs, tabs and an attendance table with select fields", "A form, from parts", "Radio groups, a toggle, time inputs, tabs, a table and select fields on one screen, none of them redrawn.", 1481]]], ["figs", [["dmeetings.webp", "Meetings tab with a statistics strip, a table with status chips and a calendar", "Table, chips and calendar", "A statistics strip, a table with status chips, pagination and a calendar, all variants of the same library.", 1232], ["circulate.webp", "Circulate step with tabs, radio groups, alert chips and a table of directors", "Tabs, radios and alert chips", "Alert-toned chips mark the consent each director still owes, beside radio groups and a tab set.", 1197]]], ["sec", "09", "Brand and theme", "One theme, <em>one brand layer</em>", "There is no dark mode in this product, so the system is built for a single theme. The mode layer is a mapping, not a second look. A separate brand layer holds the client’s identity: if the brand colour changes, one value changes and every button, chip and active state follows."], ["sec", "10", "Decisions", "What shaped <em>the system</em>"], ["cards", [["Material’s layers, adapted", "Three layers became five, with brand and mode as layers of their own, which also fit the client’s base. The cost is one more step to explain to engineers."], ["Settings per component", "Each component has its own values pointing at the foundations, so one can change without touching others. The cost is many values to maintain."], ["Build on the client’s base", "Extending the partial system kept the client’s brand intact and avoided a parallel library. Where the base stopped, the component library carried on in the same structure."], ["A full set of states", "Interactive components are built with every state up front. More work early, far fewer one-off fixes later."], ["Domain components, marked", "Product-specific pieces sit beside the generic ones, which needs care to avoid duplicates."]]], ["sec", "11", "Paying off in delivery", "What the system <em>made possible</em>"], ["cards", [["Speed across flows", "About 4,700 artboards and over 40 dated checkpoints were assembled from components, not drawn from scratch."], ["Cheap global changes", "Colour, radius and type changes flow from the named values."], ["Clearer hand-off", "Engineers get named components with their states and value names, which maps to how a coded library is organised."], ["Consistency across roles", "Maker, Checker, Company Secretary and Director flows share the same parts, so the product feels like one thing."]]], ["sec", "12", "Looking back", "What I would <em>push next</em>"], ["cards", [["Document it for others", "A usage guide per component, so a client team could own the system."], ["Prune and merge", "Some variant sets are large. A review would show which ones flows really use."], ["Measure the savings", "How long a rebrand or a new flow takes would turn these benefits into numbers."]]]]}, "ecg-dashboard": {"eyebrow": "Case study · Enterprise · Dashboard and notifications", "h1": "A home screen that tells each person what to do next", "lede": "One home screen, drawn several ways, until the client could point at the one that matched how a company secretary really works.", "meta": [["Role", "Principal UX Designer, Partex.AI"], ["Client", "EY"], ["Timeline", "May to September 2025"], ["Tools", "Figma"]], "nums": [["5", "months of iteration, May to September 2025"], ["13", "numbered states in the later iteration"], ["3", "overdue situations"], ["4", "kinds of notification"]], "blocks": [["sec", "01", "The problem", "A home screen is <em>a set of questions</em>", "A company secretary’s day runs on dates: a meeting to hold this quarter, a form to file by a deadline, a task a colleague just handed over. A dashboard for this work has one job: show what needs attention and let the person start it. What the client wanted was not written down anywhere, so I did not wait for a spec."], ["sec", "02", "Method", "Draw it, show it, <em>learn from the reaction</em>", "I iterated the dashboard as a series of options shown to stakeholders. Each was a real screen with sample data, so the conversation was about the product, not an idea."], ["cards", [["Options, not opinions", "The same information in different shapes, so the client could point at what felt right and say why."], ["Numbered states", "Each iteration is a numbered sequence, so a comment points at exactly one screen."], ["One list, three shapes", "The same compliances appear as a count, as dots on a year, and as cards on a board."], ["Labelled sample data", "Figures are marked as sample data, so reviews stay on the layout and the behaviour."]]], ["sec", "03", "First iteration", "Everything about the company, <em>and a way to reach people</em>", "The first pass put the whole company on one page, and added a way to reach people without waiting for them to log in."], ["cards", [["Scorecards", "Shareholders, directors, key managerial personnel (the senior officers the law names) and auditors, with the company status along the bottom."], ["Capital", "Financial capital as a donut chart, with a selector for capital structure and equity and preference figures underneath."], ["Compliance at a glance", "Total compliances split into annual, periodic and event-based, with upcoming, completed and overdue counts."], ["Regulator dates", "A tile for RBI compliances showing the next due dates."], ["A notification panel", "A bell with an unread count opens a panel with tabs for All, Reminders, Escalations and Alerts. Every message ends in Take Action."], ["An all-notifications page", "The same messages as a table, each with a Take Action link."]]], ["figs", [["dnotify.webp", "Dashboard home with scorecards, a financial capital donut, compliance counts and the notification panel open over the page", "Home, with notifications", "The panel opens over the page and every message ends in Take Action.", 1089], ["dallnotes.webp", "All notifications page listing task, reminder and alert messages with type, date and a take action link", "All notifications", "Every message in one table, with unread dots and a way to act on each.", 1203]]], ["sec", "04", "The open questions", "What that first pass <em>left open</em>"], ["cards", [["Everything had equal weight", "Capital charts, scorecards and overdue filings competed for attention, so the urgent item was not the loudest."], ["No sense of who does what", "The page showed the company’s state, not who had to act or who had asked."], ["Overdue had no next step", "A count said something was late, not which meeting or filing to open or how to start."], ["Uneven categories", "Items such as CSR (corporate social responsibility) need their own actions, which a statistics tile could not hold."]]], ["sec", "05", "Later iterations", "From information <em>to action</em>", "The next set of screens is organised around what has to be done: 13 numbered states showing how the dashboard changes as tasks arrive and deadlines pass."], ["cards", [["A statistics strip", "Total, completed, upcoming and overdue in one row, with date filters, a type filter and an Overdue toggle."], ["A year as a timeline", "Each compliance is a dot on the month it falls due: green done, blue upcoming, red overdue. Hover for the due date, the status and, if it is late, by how many days."], ["A board", "The same compliances as cards in To Do, In Progress and Completed columns."], ["Take Action on every item", "A due or overdue item carries the action that starts it, such as Convene the Board Meeting."], ["Three overdue situations", "Overdue is drawn as three distinct cases, not one red state, so the next step fits."], ["One screen for CSR", "Budget approval, deposits, utility certificates and the expenditure return in one place."]]], ["figs", [["dtimeline.webp", "Compliance statistics strip above a year timeline of compliances shown as green, blue and red dots with a tooltip for an overdue item", "The year as a timeline", "Dots by due month, coloured by status, with the overdue item explaining itself on hover.", 1837], ["dboard.webp", "Compliance statistics strip above a board of To Do, In Progress and Completed compliance cards", "The same list as a board", "To Do, In Progress and Completed, with each card carrying its due date and status.", 1397]]], ["law", "Von Restorff Effect", "Among similar items, the one that stands out is the one people remember.", "Why red. On a year of green and blue dots, the overdue one is the only red, so the eye lands there first. It isn’t colour alone: hovering names it as overdue and says how many days late.", "https://lawsofux.com/von-restorff-effect/"], ["p", "Meetings got their own tab, so the board and committee calendar sits beside the table of meetings instead of competing with compliance."], ["figs", [["dmeetings.webp", "Meetings tab with meeting statistics, a table of meetings with status chips and a meeting calendar", "Meetings, with a calendar", "Meeting counts by type, a table with status chips, and a month calendar with a dot for each meeting type.", 1232], ["ddrawer.webp", "Meeting details drawer with an agenda list, view details and compliances links and an attendees tab", "A meeting, opened", "A drawer with the agenda, a link to each item’s details and compliances, and an attendees tab.", 1232]]], ["sec", "06", "Notifications", "Each message <em>is the way to act</em>", "A dashboard only helps if the right item reaches the right person at the right time. The panel filters by unread, reminders, escalations and alerts, shows a count, and says how long ago each message arrived. Four kinds of message, each with its own pattern."], ["table", ["Type", "When it appears", "What it says"], [["Task assigned", "A colleague hands someone a task", "“A colleague has assigned you a task to schedule a Board Meeting”"], ["Reminder", "A meeting is due but not started", "“Reminder: the Board Meeting due on its date has not been started”"], ["Alert", "A meeting is scheduled but stalled", "“A scheduled Board Meeting has not progressed”"], ["Priority alert", "The date is close or has passed", "“Priority alert: a Board Meeting scheduled on its date must be completed immediately”"]]], ["sec", "07", "Decisions", "What shaped <em>the final direction</em>"], ["cards", [["Actions first", "Overdue and due items lead the page. Statistics follow as context."], ["Several shapes for one list", "A timeline for the year, a board for work in flight, a table and a calendar for meetings. Each answers a different question about the same data."], ["Distinct overdue cases", "Three situations, each with its own next step."], ["A typed notification panel", "Four kinds of message, an unread filter and a click-through into the right flow."], ["Capital as context", "Capital figures were the first thing to move out of the way of actions."], ["Tasks inside the tool", "Assigning a task creates a notification, so a request no longer travels by email."], ["Copy and logic together", "Messages carry meeting numbers and dates, so the wording and the rules were agreed together."]]], ["law", "Hick’s Law", "The more choices there are, the longer a decision takes.", "Why actions first. Instead of asking a secretary to scan every chart, the page leads with what is due or overdue, and each item carries one clear next step: Take Action.", "https://lawsofux.com/hicks-law/"], ["sec", "08", "Looking back", "What I would <em>push next</em>"], ["cards", [["Test with company secretaries", "Watch which item they reach for first when the page opens."], ["Let people tune the page", "Some of the first iteration’s panels could return as optional ones."], ["Tune the noise", "Reminders, alerts and escalations need rules, so they stay useful."]]]]}, "ecg-design-review": {"eyebrow": "Case study · Process · Design review", "h1": "How I ran 30 weeks of design review", "lede": "A regulated, four-role product has no single moment of sign-off. So I reviewed in small, dated slices, week after week, until each flow held. This is the loop, and the evidence it left behind.", "meta": [["Role", "Principal UX Designer, Partex.AI"], ["Client", "EY"], ["Window", "14 Feb to 11 Sep 2025"], ["Subject", "The process, not a screen"], ["Tools", "Figma, with trackers beside the designs"]], "nums": [["30", "weeks, from 14 Feb to 11 Sep 2025"], ["43", "dated labels left on the Figma pages"], ["14", "pages carrying a tick or an hourglass"], ["~29", "call screenshots beside trackers"]], "blocks": [["sec", "01", "The calendar", "30 weeks, <em>one bar a week</em>", "Bar height is the number of dated labels I left on the Figma pages that week. A blank week means no label, not necessarily no work."], ["weeks", [["10 Feb", 1, "Client Corner"], ["17 Feb", 2, "Client Corner, Voting"], ["24 Feb", 1, "Client Corner"], ["3 Mar", 3, "Client Corner, RO Change"], ["10 Mar", 4, "Board Meeting, Compliance Tracker, RO Change"], ["17 Mar", 1, "Compliance Tracker"], ["24 Mar", 1, "RO Change"], ["31 Mar", 0, ""], ["7 Apr", 1, "RO Change"], ["14 Apr", 0, ""], ["21 Apr", 0, ""], ["28 Apr", 0, ""], ["5 May", 4, "CEO/CFO, Company Secretary, EGM"], ["12 May", 1, "EGM"], ["19 May", 3, "Dashboard V1, EGM"], ["26 May", 0, ""], ["2 Jun", 0, ""], ["9 Jun", 0, ""], ["16 Jun", 0, ""], ["23 Jun", 0, ""], ["30 Jun", 0, ""], ["7 Jul", 5, "Nominee Director"], ["14 Jul", 2, "Dashboard V1"], ["21 Jul", 1, "Dashboard V1"], ["28 Jul", 3, "Dashboard V1, Dashboard V2"], ["4 Aug", 1, "Dashboard V2"], ["11 Aug", 2, "AGM, Dashboard V2"], ["18 Aug", 3, "AGM, Dashboard V2"], ["25 Aug", 1, "Dashboard V2"], ["1 Sep", 1, "Board Report"], ["8 Sep", 2, "Board Report, Dashboard V2"]], [[0, "Feb"], [3, "Mar"], [8, "Apr"], [12, "May"], [16, "Jun"], [21, "Jul"], [25, "Aug"], [29, "Sep"]]], ["cards", [["Bursts, not a drip", "Several flows dated at once, in the weeks of 10 March, 5 May and 7 July."], ["One flow, five dates", "Registered-office change: five dated slices, 4 March to 7 April."], ["Honest gaps", "Nothing dated from 8 April to 4 May, or 26 May to 6 July. The files don’t say what filled them."]]], ["sec", "02", "The loop", "Five moves, <em>on repeat</em>", "The flows changed. The loop didn’t."], ["loop", [["Draw a slice", "One flow or one role. Small enough for a single call."], ["Date and caption", "A day on the page. A caption on every step."], ["Walk it through", "With the experts, beside the tracker they already use."], ["Write it down", "Feedback by page, so every point has a home."], ["Revise or label", "Fix what’s clear. Draw what’s open as scenarios."]], "Back to the start, with a new date"], ["law", "Miller’s Law", "People hold roughly seven items, plus or minus two, in working memory.", "Why slices. Reviewing a whole product at once overloads that memory, so each slice was one flow or role, small enough to judge in one sitting. The same chunking runs through the page names, step captions and scenarios.", "https://lawsofux.com/millers-law/"], ["sec", "03", "What I left on the page", "Six things a reviewer <em>could point at</em>", "No memory required. Find the label."], ["art", [["Dated slices", "RO Change_4 March", "Five dated slices of one flow. Open any and see where it stood that day."], ["Step captions", "Appointment of CFO | Maker | …", "Flow, role, and one plain sentence on what the step does and why."], ["Scenario labels", "Scenario 1, 2, 3, 4", "Three for Pre-AGM, four for cessation of a director, three for overdue on the dashboard."], ["Version frames", "Version 4 · 5 · 6", "Numbered frames on the first dashboard, so a comment could name its target."], ["The rough pass", "Rough", "Board Meeting and RO Change keep a Rough section beside the dated versions."], ["Status in the name", "✅ · ⏳", "A tick or an hourglass on each page name. The page list becomes a board."]]], ["sec", "04", "Feedback, sorted", "Every comment <em>has a home</em>", "Where a comment went depended on what kind it was."], ["table", ["Kind", "Seen in the files", "Went to"], [["Missing or misnamed fields", "A written note on the CEO and CFO flows: fields missing on one page, a label to match another", "The next dated slice"], ["Copy slips", "The same note: the CFO flow still saying CEO", "The next dated slice"], ["Open behaviour", "A dated note on the managing-director query, 19 June", "Labelled scenarios, so a call could point at one"], ["Layout and structure", "Numbered dashboard versions, then a second dashboard", "A new version, never an in-place edit"], ["Who sees what, when", "The tracker appears only once the response is approved", "The step caption"]]], ["p", "This is how I sorted feedback. The files don’t record how long each item took to close."], ["sec", "05", "The board", "The page list <em>was the board</em>", "Ten pages ticked, four with an hourglass. The state of the project, readable at a glance."], ["pills", [["Through review ✅", ["Client Corner", "Registered-office change", "Board meeting", "Circular resolution", "Appointment of additional director", "Pre-AGM meeting", "Extraordinary general meeting", "Annual general meeting", "CEO and CFO", "Company Secretary"]], ["In progress ⏳", ["Managing and whole-time director", "Nominee director", "Cessation of director", "Cessation of key managerial personnel"]]]], ["law", "Zeigarnik Effect", "People remember unfinished tasks better than finished ones.", "Why the markers. The hourglass kept four open flows in view, and the ticks showed progress made. Two classic uses of the effect: make what’s incomplete obvious, and show how far you’ve come.", "https://lawsofux.com/zeigarnik-effect/"], ["sec", "06", "Ground rules", "Seven rules <em>I kept</em>"], ["steps", [["01", "Date every slice", "A day beats a memory."], ["02", "One flow per page", "The name says what and where it stands."], ["03", "Keep the rough pass", "The first thinking is evidence."], ["04", "Caption every step", "Who acts, what happens, why."], ["05", "Label demo data", "Reviews stay on the flow."], ["06", "Feedback by page", "A place for every point."], ["07", "Draw open questions", "Two scenarios beat a paragraph."]]], ["sec", "07", "What the files can’t show", "And what I’d <em>add next time</em>", "They record what changed and when, not who argued for it."], ["cards", [["A decision log", "One line per decision: date, options, who chose. Beside the dated slice."], ["A change log on the cover", "What changed since the last review, so nobody compares frames by eye."], ["Tracker rows linked to frames", "Each comment pointing at the frame it’s about, and the frame that fixed it."]]]]}},
    LANE:[['Role','Set-up','Agenda','Notice','Delivery','Meeting','Vote','Minutes'],['Maker','Venue, directors, invitees','Build agenda','Generate notice','','','','Draft'],['Checker','','Review','Review trail, send back','','','','Review'],['Company Secretary','','','Finalise, circulate','Track delivery','Start, record outcome','Record result','Finalise, upload signed copy'],['Director','','','','Confirm attendance, consent if short','Attend','Vote','Comment, sign']],
    block:function(b){
      var t=b[0];
      if(t==='sec')return CA.sec(b[1],b[2],b[3],b[4]);
      if(t==='cards')return CA.cards(b[1]);
      if(t==='p')return '<p class="sr-p rv">'+b[1]+'</p>';
      if(t==='steps')return '<div class="sr-steps">'+b[1].map(function(s,i){return '<div class="sr-step rv" style="transition-delay:'+(i*.12)+'s"><small>'+s[0]+'</small><h4>'+s[1]+'</h4><p>'+s[2]+'</p></div>'}).join('')+'</div>';
      if(t==='layers')return '<div class="ecg-layers rv">'+b[1].map(function(l,i){return '<div class="ecg-layer"><small>0'+(i+1)+'</small><b>'+l[0]+'</b><span>'+l[1]+' <code>'+l[2]+'</code></span></div>'}).join('')+'</div>';
      if(t==='table')return '<div class="ecg-tbl rv"><table><thead><tr>'+b[1].map(function(c){return '<th>'+c+'</th>'}).join('')+'</tr></thead><tbody>'+b[2].map(function(r){return '<tr>'+r.map(function(c){return '<td>'+c+'</td>'}).join('')+'</tr>'}).join('')+'</tbody></table></div>';
      if(t==='figs')return '<div class="at-duo">'+b[1].map(function(f){return ECG.fig(f)}).join('')+'</div>';
      if(t==='lane'){var L=ECG.LANE,h='<div class="ecg-scroll rv" role="region" aria-label="Who acts at each stage" tabindex="0"><div class="ecg-lane">';L.forEach(function(r,ri){r.forEach(function(c,ci){h+='<div class="'+(ri===0?'h':ci===0?'r':c?'a':'')+'">'+c+'</div>'})});return h+'</div></div>'}
      if(t==='weeks'){var mx=Math.max.apply(null,b[1].map(function(w){return w[1]}));return '<div class="ecg-wkwrap rv"><div class="ecg-wr" aria-live="polite">Hover, focus or tap a bar to see the week.</div><div class="ecg-scroll" role="group" aria-label="Dated labels per week, 10 February to 8 September 2025"><div class="ecg-wk">'+b[1].map(function(w){return '<i class="'+(w[1]?'':'z')+'" tabindex="0" data-w="'+w[0]+'" data-n="'+w[1]+'" data-f="'+(w[2]||'')+'" style="height:'+Math.round(w[1]/mx*100)+'%"></i>'}).join('')+'</div><div class="ecg-wm">'+b[2].map(function(m){return '<span style="grid-column:'+(m[0]+1)+'">'+m[1]+'</span>'}).join('')+'</div><div class="ecg-wcap">Weeks start on Monday. Hover, focus or tap a bar for the week and the flows dated in it.</div></div></div>'}
      if(t==='loop')return '<div class="ecg-loop">'+b[1].map(function(l,i){return '<div class="ecg-lp rv" style="transition-delay:'+(i*.08)+'s"><small>'+(i+1)+'</small><h4>'+l[0]+'</h4><p>'+l[1]+'</p></div>'}).join('')+'</div><div class="ecg-back rv">'+b[2]+'</div>';
      if(t==='law')return '<aside class="ecg-law rv"><small>UX law</small><b>'+b[1]+'</b><span>'+b[2]+'</span><p>'+b[3]+'</p><a href="'+b[4]+'" target="_blank" rel="noopener">lawsofux.com</a></aside>';
      if(t==='art')return '<div class="ecg-art">'+b[1].map(function(a){return '<div class="ecg-af rv"><code>'+a[1]+'</code><div><b>'+a[0]+'</b><p>'+a[2]+'</p></div></div>'}).join('')+'</div>';
      if(t==='pills')return '<div class="ecg-pl rv">'+b[1].map(function(g,i){return '<div class="'+(i?'':'dn')+'"><h4>'+g[0]+'</h4><div class="row">'+g[1].map(function(x){return '<span>'+x+'</span>'}).join('')+'</div></div>'}).join('')+'</div>';
      if(t==='gallery')return '<div class="ecg-gal">'+b[1].map(function(g){return '<figure class="ecg-sp rv" style="margin:0"><div class="st" role="img" aria-label="'+g[1]+' specimen">'+SPEC[g[0]]+'</div><figcaption class="cp"><b>'+g[1]+'</b><span>'+g[2]+'</span></figcaption></figure>'}).join('')+'</div><p class="sr-p rv" style="font-size:.85rem">Specimens are redrawn for this page from the variant names in the Figma file. They are not exports of the original components. They use EY’s brand yellow (#FFE600) and charcoal grey (#2E2E38) to illustrate the client’s identity.</p>';
      if(t==='matrix'){var cols=['Default','Hover','Focused','Disabled'],rows=[['No sort','&#8693;'],['Ascending','&#9650;'],['Descending','&#9660;']],h='<div class="ecg-scroll rv" role="img" aria-label="Table header variants: three sort states by four interaction states"><div class="ecg-mx"><span></span>'+cols.map(function(c){return '<span class="h">'+c+'</span>'}).join('');rows.forEach(function(r){h+='<span class="h">'+r[0]+'</span>';cols.forEach(function(c,i){h+='<div class="c '+['','hv','fc','ds'][i]+'">Name <span>'+r[1]+'</span></div>'})});return h+'</div></div><p class="sr-p rv" style="font-size:.85rem">The table-header variant matrix, redrawn: three sort states across four interaction states.</p>'}
      return '';
    },
    html:function(pr){
      var d=ECG.D[pr.slug],h='';
      h+='<a class="back" href="'+href('design')+'" data-go="design">'+ARW+'All projects</a>';
      h+='<div class="sr-hero"><span class="sr-eyebrow">'+d.eyebrow+'</span>';
      h+='<h1 class="xl" style="font-size:clamp(2.6rem,7vw,6rem);margin-top:22px">'+d.h1+'</h1>';
      h+='<p class="lede" style="margin-top:24px;max-width:58ch">'+d.lede+'</p></div>';
      h+='<div class="cmeta">'+d.meta.map(function(m){return '<div><small>'+m[0]+'</small><span>'+m[1]+'</span></div>'}).join('')+'</div>';
      h+='<div class="sr-nums rv">'+d.nums.map(function(n){return '<div><div class="ecg-n">'+n[0]+'</div><small>'+n[1]+'</small></div>'}).join('')+'</div>';
      var open=false;
      d.blocks.forEach(function(b){if(b[0]==='sec'){if(open)h+='</section>';open=true}h+=ECG.block(b)});
      if(open)h+='</section>';
      var sib=[['ecg-board-meeting','One board meeting, four people, one clear next step'],['ecg-design-system','Building a design system on top of a partial one'],['ecg-dashboard','A home screen that tells each person what to do next'],['ecg-design-review','How I ran 30 weeks of design review']].filter(function(x){return x[0]!==pr.slug});
      h+='<section class="sr-sec"><div class="sr-k rv"><b>More</b>From the same platform</div><div class="sr-pills rv">'+sib.map(function(x){return '<a class="sr-pill" href="'+href('case:'+x[0])+'" data-go="case:'+x[0]+'">'+x[1]+'</a>'}).join('')+'</div></section>';
      return h;
    },
    A:function(p){return (pathMode?'/':'')+'assets/ecg/'+p},
    fig:function(f){return '<figure class="at-fig rv"><span class="im"><img src="'+ECG.A(f[0])+'" alt="'+f[1]+'" loading="lazy" decoding="async" width="1600" height="'+f[4]+'"></span><figcaption><b>'+f[2]+'</b>'+f[3]+'</figcaption></figure>'},
    mount:function(){SR.mount()}
  };
  var SP={
    A:function(p){return (pathMode?'/':'')+'assets/scpo/'+p},
    fig:function(f,alt,b,t,h){return '<figure class="at-fig rv"><span class="im"><img src="'+SP.A(f)+'" alt="'+alt+'" loading="lazy" decoding="async" width="1440" height="'+h+'"></span><figcaption><b>'+b+'</b>'+t+'</figcaption></figure>'},
    html:function(pr){
      var A=SP.A,h='';
      h+='<a class="back" href="'+href('design')+'" data-go="design">'+ARW+'All projects</a>';
      h+='<div class="sr-hero"><span class="sr-eyebrow">Case study · Enterprise · Supply chain planning</span>';
      h+='<h1 class="xl" style="font-size:clamp(2.6rem,7vw,6rem);margin-top:22px">Order Optimization</h1>';
      h+='<p class="lede" style="margin-top:24px;max-width:60ch">A workspace where a planner reviews and approves replenishment (restock) orders. I designed it end to end, from the morning dashboard to a single product line (SKU).</p></div>';
      h+='<div class="sr-stage at-stage" id="sr-stage"><span class="tag">Dashboard · Orders · SKUs</span><div class="at-scene"><div class="at-c at-c1"><img src="'+A('sku.webp')+'" alt="SKU details" decoding="async"></div><div class="at-c at-c3"><img src="'+A('dash.webp')+'" alt="Dashboard" decoding="async"></div><div class="at-c at-c2"><img src="'+A('order.webp')+'" alt="Order details" decoding="async"></div></div></div>';
      h+='<div class="cmeta"><div><small>Role</small><span>Product designer, end to end</span></div><div><small>Platform</small><span>Enterprise web</span></div><div><small>Users</small><span>Supply chain planners</span></div></div>';

      h+=CA.sec('01','The problem','Thousands of orders. <em>A few</em> need her.','The system suggests replenishment orders. The planner decides whether to trust them. She has to check the totals, see the rules behind them, find the few items that look wrong, fix a quantity and approve. In most tools that means jumping between screens.');
      h+='<blockquote class="os-quote rv">Let a planner review, adjust and approve an order with confidence.<small>The aim</small></blockquote>';
      h+=CA.cards([['Too many rows','Thousands of orders, each with many SKUs. The design must say where to look.'],['Rules out of sight','Totals depend on rules. If they live elsewhere, nobody can explain a number.'],['Edits ripple','One quantity changes totals and loads. She needs to recalculate and see the effect.']])+'</section>';

      h+=CA.sec('02','The dashboard','Start with <em>what is waiting</em>');
      h+=AT.viewer('dash')+'</section>';

      h+=CA.sec('03','The order','One screen to <em>judge an order</em>','Summary, totals, rules and SKUs sit together, so she can decide without leaving the page.');
      h+=AT.viewer('order')+'</section>';

      h+=CA.sec('04','The SKU','Ask the number <em>why</em>','Open any item to see how its suggested quantity was built, and change it if she disagrees.');
      h+=AT.viewer('sku')+'</section>';

      h+=CA.sec('05','Around the order','Recalculate, <em>then approve</em>','Two small dialogs let her test a change before she commits it.');
      h+='<div class="at-duo">'+SP.fig('recalc.webp','Recalculate order dialog','Recalculate','She chooses whether to keep her own adjustments, so a refresh never undoes her work.',843)+SP.fig('load.webp','Load summary dialog','Load summary','Each truck load with its status and how full it is.',843)+'</div></section>';

      h+=CA.sec('06','Looking back','What I would <em>improve</em>');
      h+=CA.cards([['Replace the filler','Critical exceptions on the dashboard still use placeholder text. Each row should name the order, the cause and the cost.'],['Shorter tile labels','Ten filter tiles with cut-off labels rely on hover. Clearer labels would remove the guesswork.'],['Bigger table text','Small, light text is tiring over a full day of reading.']])+'</section>';
      return h;
    },
    mount:function(){SR.mount();$$('#case-root .at-v').forEach(function(v){AT.show(v,0)})}
  };
/*SP-END*/

  (function(){
    var rt=document.getElementById('case-root');if(!rt)return;
    rt.addEventListener('click',function(e){
      var t=e.target.closest&&e.target.closest('[data-at-t]');
      if(t){AT.show(t.closest('.at-v'),+t.dataset.atT);return}
      var p=e.target.closest&&e.target.closest('[data-at-p]');
      if(p){AT.pick(p.closest('.at-v'),+p.dataset.atP)}
    });
  })();
  (function(){
    var rt=document.getElementById('case-root');if(!rt)return;
    rt.addEventListener('click',function(e){
      var t=e.target.closest&&e.target.closest('[data-os-s]');
      if(t){OS.show(t.dataset.osS);return}
      var p=e.target.closest&&e.target.closest('[data-os-pn]');
      if(p){OS.pick(+p.dataset.osPn);return}
      var f=e.target.closest&&e.target.closest('[data-os-f]');
      if(f){var n=f.dataset.osF;$$('#case-root .os-pin[data-os-f]').forEach(function(x){x.classList.toggle('on',x===f)});$$('#case-root .os-flaw').forEach(function(x){var on=x.dataset.osFl===n;x.classList.toggle('on',on);if(on)x.scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'})})}
    });
  })();
  (function(){
    var rt=document.getElementById('case-root');if(!rt)return;
    rt.addEventListener('click',function(e){
      var b=e.target.closest&&e.target.closest('[data-sr-p]');
      if(b){$$('#sr-ptabs button').forEach(function(x){x.setAttribute('aria-selected',x===b)});var body=$('#sr-pbody');body.innerHTML=SR.persona(b.dataset.srP);var c=body.querySelector('.sr-curve');requestAnimationFrame(function(){requestAnimationFrame(function(){c&&c.classList.add('in')})});return}
    });
  })();
  function render(p){
    var sec=isCase(p)?'case':p, nav=isCase(p)?'design':p;
    if(isCase(p)){var pr=proj(p.slice(5));meta[p]=caseMeta(pr);renderCase(p.slice(5))}
    try{if(typeof menuOpen==='function')menuOpen(false);document.documentElement.style.overflow=''}catch(err){}
    pages.forEach(function(n){$('#p-'+n).hidden=(n!==sec)});
    doc.body.dataset.page=nav;
    $$('.nav a[data-go],.menu a[data-go]').forEach(function(a){a.classList.toggle('active',a.dataset.go===nav)});
    setMeta(p);
    cur=p;
  }
  function target(){
    var h=location.hash.slice(1);
    if(pathMode){
      var q=location.pathname.replace(/index\.html$/,''); if(q.slice(-1)!=='/')q+='/';
      for(var k in paths){if(paths[k]===q&&k!=='home')return k}
      var cm=q.match(/^\/design\/([^\/]+)\/$/); if(cm&&proj(cm[1]))return 'case:'+cm[1];
      if(q==='/'&&pages.indexOf(h)>-1)return h; /* old #design-style links */
      return 'home';
    }
    var hm=h.match(/^design\/(.+)$/); if(hm&&proj(hm[1]))return 'case:'+hm[1];
    return (pages.indexOf(h)>-1&&h!=='case')?h:'home';
  }
  (function(){var cu=$('#curtain');$$('.nav .logo').forEach(function(im){var n=im.cloneNode(false);n.className='cl '+(im.classList.contains('logo-b')?'cl-b':'cl-c');n.alt='';n.setAttribute('aria-hidden','true');cu.appendChild(n)})})();
  function sync(){
    var p=target(); if(p===cur||busy)return;
    /* project pages open instantly: the curtain is only for Home and the three verticals */
    if(reduce||isCase(p)||(isCase(cur)&&p==='design')){render(p);window.scrollTo(0,0);return}
    var c=$('#curtain'); busy=true; clearTimeout(wd); wd=setTimeout(unstick,2600);
    c.style.setProperty('--c',isCase(p)?colors.design:colors[p]); c.dataset.label=isCase(p)?proj(p.slice(5)).title:p==='home'?'':p==='passions'?'Passion':p==='meditation'?'Mindfulness':p==='design'?'Design':p.charAt(0).toUpperCase()+p.slice(1);
    var hm=p==='home'?' home':'';
    c.className='in'+hm;
    setTimeout(function(){
      try{render(p);window.scrollTo(0,0)}catch(err){}
      c.className='out'+hm;
      setTimeout(function(){clearTimeout(wd);c.className='';busy=false;if(target()!==cur)sync()},620);
    },620);
  }
  /* if a transition ever stalls (page frozen by the OS, a throttled timer, a bfcache restore) release it */
  var wd=0;
  function unstick(){
    if(!busy&&!$('#curtain').className)return;
    busy=false;$('#curtain').className='';
    try{var t=target();if(t!==cur)render(t)}catch(err){}
  }
  window.addEventListener('pageshow',unstick);
  document.addEventListener('visibilitychange',function(){if(!document.hidden)setTimeout(unstick,700)});
  doc.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[data-go]');
    if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    e.preventDefault();
    var p=a.dataset.go; if(p===cur&&!busy){window.scrollTo({top:0,behavior:reduce?'auto':'smooth'});return}
    if(pathMode){try{history.pushState(null,'',pathOf(p))}catch(err){} sync()}
    else{location.hash=hashOf(p)}
  });
  window.addEventListener(pathMode?'popstate':'hashchange',sync);
  renderList();
  render(target());
  if(pathMode&&cur!=='home'&&location.pathname!==pathOf(cur)){try{history.replaceState(null,'',pathOf(cur))}catch(err){}}

  /* reveal on scroll, with a failsafe */
  var root=doc.documentElement;root.classList.add('boot');setTimeout(function(){root.classList.remove('boot')},5600);
  var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var t=e.target;io.unobserve(t);requestAnimationFrame(function(){requestAnimationFrame(function(){t.classList.add('in')})})}})},{threshold:.08}):null;
  var homeEls=$$('#p-home .rv,#p-home .door');
  requestAnimationFrame(function(){requestAnimationFrame(function(){homeEls.forEach(function(el){el.classList.add('in')})})});
  $$('.rv,.door').forEach(function(el){if(homeEls.indexOf(el)>-1)return;io?io.observe(el):el.classList.add('in')});
  setTimeout(function(){$$('.rv,.door').forEach(function(el){var r=el.getBoundingClientRect();if(r.top<window.innerHeight)el.classList.add('in')})},900);
  setTimeout(function(){$$('.rv,.door').forEach(function(el){var r=el.getBoundingClientRect();if(r.top<window.innerHeight&&r.bottom>0)el.classList.add('in')})},4000);

  /* contact buttons scroll to footer */
  $$('[data-contact]').forEach(function(b){b.addEventListener('click',function(){$('#contact').scrollIntoView({behavior:reduce?'auto':'smooth'})})});

  /* cursor + hover preview */
  if(fine&&!reduce){
    var cu=$('#cur'), pk=$('#peek'), mx=innerWidth/2,my=innerHeight/2,cx=mx,cy=my,px=mx,py=my;
    window.addEventListener('mousemove',function(e){mx=e.clientX;my=e.clientY;cu.style.opacity=1});
    doc.addEventListener('mouseleave',function(){cu.style.opacity=0});
    (function loop(){
      cx+=(mx-cx)*.2;cy+=(my-cy)*.2;px+=(mx-px)*.12;py+=(my-py)*.12;
      cu.style.transform='translate('+cx+'px,'+cy+'px)';
      pk.style.left=(px+28)+'px';pk.style.top=(py-80)+'px';
      requestAnimationFrame(loop);
    })();
    doc.addEventListener('mouseover',function(e){
      var t=e.target.closest('a,button,[data-hover]');
      cu.classList.toggle('big',!!(t&&t.closest('.door')));
      var pj=e.target.closest('[data-peek]');
      if(pj){pk.style.setProperty('--h',pj.dataset.peek);pk.classList.add('on')}else{pk.classList.remove('on')}
    });
  }


  /* touch feedback */
  if(!reduce){
    var pr=null, TS='.door,.tile,.card,.proj-head', pt=0;
    function clearPress(){clearTimeout(pt);pr=null;$$('.pressed').forEach(function(x){x.classList.remove('pressed')})}
    doc.addEventListener('pointerdown',function(e){
      if(e.pointerType==='mouse')return;
      clearPress();
      if(!e.isPrimary)return;
      var el=e.target.closest&&e.target.closest(TS); if(!el)return;
      pr={el:el,x:e.clientX,y:e.clientY,ok:true}; el.classList.add('pressed');
      pt=setTimeout(clearPress,1800); /* a held press never stays stuck */
    },{passive:true});
    function endPress(e,tap){
      if(!pr)return; var el=pr.el, d=pr; pr=null; clearTimeout(pt);
      if(tap&&d.ok&&el.matches('.door,.tile,.card')){
        var r=el.getBoundingClientRect(), x=e.clientX-r.left, y=e.clientY-r.top;
        var size=2*Math.sqrt(Math.max(x,r.width-x)*Math.max(x,r.width-x)+Math.max(y,r.height-y)*Math.max(y,r.height-y));
        var rp=doc.createElement('span'); rp.className='tap-ripple'; rp.style.cssText='left:'+x+'px;top:'+y+'px;width:'+size+'px;height:'+size+'px';
        el.appendChild(rp); setTimeout(function(){rp.remove()},850);
      }
      setTimeout(function(){el.classList.remove('pressed')},tap?160:0);
    }
    doc.addEventListener('pointermove',function(e){if(pr&&Math.hypot(e.clientX-pr.x,e.clientY-pr.y)>10){pr.ok=false;clearPress()}},{passive:true});
    doc.addEventListener('pointerup',function(e){endPress(e,true)},{passive:true});
    doc.addEventListener('pointercancel',function(e){endPress(e,false)},{passive:true});
    doc.addEventListener('touchcancel',clearPress,{passive:true});
    window.addEventListener('blur',clearPress);window.addEventListener('pagehide',clearPress);
    doc.addEventListener('visibilitychange',function(){if(document.hidden)clearPress()});
  }
  /* long-press on touch: no OS context menu, link preview or drag session (they swallow the touch stream) */
  (function(){
    var coarse=window.matchMedia('(pointer:coarse)').matches||('ontouchstart' in window);
    if(!coarse)return;
    var SEL='.door,.tile,.ptile,.card,.proj-head,.nav,.menu,.jr-h,.cg-t,a[data-go],.at-win,.os-pin,.stage,.sr-stage';
    doc.addEventListener('contextmenu',function(e){var t=e.target;if(t&&t.closest&&t.closest(SEL)&&!(t.closest('input,textarea')))e.preventDefault()});
    doc.addEventListener('dragstart',function(e){e.preventDefault()});
  })();

  /* mobile menu */
  var mn=$('#menu'), mb=$('#menu-btn'), mc=$('#menu-close');
  function menuOpen(o){
    mn.classList.toggle('open',o);mn.setAttribute('aria-hidden',o?'false':'true');mb.setAttribute('aria-expanded',o?'true':'false');
    doc.body.style.overflow=o?'hidden':'';
    if(o){mc.focus()}else if(doc.activeElement&&mn.contains(doc.activeElement)){mb.focus()}
  }
  mb.addEventListener('click',function(){menuOpen(true)});
  mc.addEventListener('click',function(){menuOpen(false)});
  mn.addEventListener('click',function(e){if(e.target.closest('a[data-go]'))menuOpen(false)});
  doc.addEventListener('keydown',function(e){if(e.key==='Escape'&&mn.classList.contains('open'))menuOpen(false)});
  window.matchMedia('(min-width:821px)').addEventListener&&window.matchMedia('(min-width:821px)').addEventListener('change',function(e){if(e.matches)menuOpen(false)});

  /* theme switch */
  var root=doc.documentElement, tb=$('#theme');
  function setTheme(t,save){
    root.setAttribute('data-theme',t);
    tb.setAttribute('aria-label',t==='dark'?'Switch to light mode':'Switch to dark mode');
    var mt=doc.querySelector('meta[name="theme-color"]'); if(mt)mt.setAttribute('content',t==='light'?'#f4f2ee':'#0b0c14');
    if(save){try{localStorage.setItem('theme',t)}catch(e){}}
  }
  setTheme(root.getAttribute('data-theme')==='light'?'light':'dark',false);
  /* follow the device setting until the visitor picks a mode themselves */
  try{var mq=window.matchMedia('(prefers-color-scheme: light)'),hasPick=function(){try{var v=localStorage.getItem('theme');return v==='light'||v==='dark'}catch(e){return false}};
    var onSys=function(e){if(!hasPick())setTheme(e.matches?'light':'dark',false)};
    mq.addEventListener?mq.addEventListener('change',onSys):mq.addListener&&mq.addListener(onSys)}catch(e){}
  tb.addEventListener('click',function(){setTheme(root.getAttribute('data-theme')==='light'?'dark':'light',true)});
  (function(){var last;function show(i){var w=i.closest('.ecg-wkwrap');if(!w)return;var r=w.querySelector('.ecg-wr');if(last)last.classList.remove('on');i.classList.add('on');last=i;var n=+i.dataset.n,f=i.dataset.f;r.innerHTML='<b>Week of '+i.dataset.w+'</b> \u00b7 '+(n?n+(n==1?' flow dated':' flows dated')+(f?' ('+f+')':''):'nothing dated')}
   ['mouseover','focusin','click'].forEach(function(t){document.addEventListener(t,function(e){var i=e.target.closest&&e.target.closest('.ecg-wk i');if(i)show(i)})})})();
})();
