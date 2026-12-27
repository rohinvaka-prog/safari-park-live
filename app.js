{const l=e=>document.getElementById(e),B={get(e){try{return JSON.parse(localStorage.getItem("spg-"+e))}catch{return null}},set(e,t){try{localStorage.setItem("sp\
g-"+e,JSON.stringify(t))}catch{}}},H=(e,t={},...n)=>{const o=Object.assign(document.createElement(e),t);return o.append(...n.filter(a=>a!=null)),o},ve=e=>PLACES.
findIndex(t=>t[0]===e),J=PLACES.map((e,t)=>t).filter(e=>PLACES[e][1]!==WC),je=PLACES.map((e,t)=>t).filter(e=>PLACES[e][1]===WC),S=e=>PLACES[e][1]===WC?"Restroom":
e===GATE?"Main gate":PLACES[e][0],K=new Set(["Lions","Gorillas","Elephants","Cheetahs","Giraffes, rhinos","African birds","Balloon Safari","Africa Tram","Hidden\
 Jungle","Wings of the World","Wild Amphitheater","Savanna Cool Zone","Mawazo Woods play","Kijamii Overlook","African Woods","World Gardens","Bonsai Pavilion","\
Okavango Outpost","Mawazo Kitchen","Lion Camp Snacks"].map(ve)),Fe=e=>e.getFullYear()*1e4+(e.getMonth()+1)*100+e.getDate(),Ge=e=>{const t=Fe(e);return t>=20261128&&
t<=20261129||t>=20261218&&t<=20261223||t>=20261226&&t<=20270103},Qe=SPOTS.map(e=>e.map(t=>spread(t))),X=PLACES.map((e,t)=>PLACES.map((n,o)=>t===o?0:Math.min(...Qe[t].
map(a=>closest(a,o).d)))),F=e=>{const t=e*.328084;return t<990?Math.max(10,t<200?Math.round(t/10)*10:Math.round(t/50)*50)+" ft":(t/5280).toFixed(1)+" mi"},ne=e=>Math.
max(1,Math.round(e/700)),ze=(e,t)=>t.reduce((n,o,a)=>n+(a?X[t[a-1]][o]:e[o]),0),he=(e,t,n)=>{const o=t.filter(w=>w!==n),a=o.length;if(a>11){const w=new Set(o),d=[];
for(;w.size;){const u=d[d.length-1],y=[...w].sort((C,O)=>u===void 0?e[C]-e[O]:X[u][C]-X[u][O])[0];d.push(y),w.delete(y)}return n==null?d:[...d,n]}if(!a)return n==
null?[]:[n];const i=(1<<a)-1,c=new Map,p=new Map,m=(w,d)=>w*16+d;for(let w=0;w<a;w++)c.set(m(1<<w,w),e[o[w]]);for(let w=1;w<=i;w++)for(let d=0;d<a;d++){const u=c.
get(m(w,d));if(u!==void 0)for(let y=0;y<a;y++){if(w>>y&1)continue;const C=m(w|1<<y,y),O=u+X[o[d]][o[y]];O<(c.get(C)??1/0)&&(c.set(C,O),p.set(C,d))}}let g=0,r=1/0;
for(let w=0;w<a;w++){const d=c.get(m(i,w))+(n==null?0:X[o[w]][n]);d<r&&(r=d,g=w)}const k=[];let x=i;for(;;){k.unshift(o[g]);const w=p.get(m(x,g));if(x&=~(1<<g),
!x)break;g=w}return n==null?k:[...k,n]};let G=B.get("me"),N=B.get("visited")??[],z=B.get("mute")??!1,s=null,xt=!1;const R=()=>b&&b.p&&(v==="on"||v==="weak")?b.p:
s?s.legs[s.leg].steps[s.step].p:G?[G.x,G.y]:POINTS[GATE][0],vt=e=>{let t=null,n=900;for(const o of J){const a=gapTo(e,o);a<n&&(n=a,t=o)}return t},Se=()=>{const e=R(),
t=vt(e);return t===null?"On a park path":(gapTo(e,t)<=PLACES[t][7]?"At ":"Near ")+S(t)},oe=e=>{G={x:e[0],y:e[1]},B.set("me",G)},et=(e,t,n)=>{const o=new Date(e.
getTime()+(t/700+n*12)*6e4);return Fe(o)>Fe(e)||o.getHours()>=17},Ye=(e,{keep:t=!1,last:n=null}={})=>{const o=R(),a=spread(snap(...o)),i=PLACES.map((d,u)=>closest(
a,u).d);e=[...new Set(e.map(d=>d==="wc"?je.reduce((u,y)=>i[y]<i[u]?y:u):d))],n!=null&&!e.includes(n)&&e.push(n);const c=new Date,p=d=>{let u=0;return Ge(c)?d.filter(
(y,C)=>(u+=C?X[d[C-1]][y]:i[y],K.has(y)&&et(c,u,C))).length:0};let m=t?e:he(i,e,n);if(!t&&p(m)){const d=he(i,e.filter(O=>K.has(O)&&O!==n),null),u=d[d.length-1],
y=e.filter(O=>!d.includes(O)),C=[...d,...y.length?he(u===void 0?i:X[u],y,n):[]];p(C)<p(m)&&(m=C)}const g=[];let r=a;for(const d of m){const u=routeTo(r,d);g.push(
{id:d,...u}),r=Qe[d][closest(r,d).j]}const k=g.reduce((d,u)=>d+u.total,0),x=ze(i,e)-ze(i,m);let w=0;return g.forEach((d,u)=>{w+=d.total,d.late=Ge(c)&&K.has(d.id)&&
et(c,w,u)}),oe(o),q={},me=0,I=null,s={legs:g,leg:0,step:0,total:k,saved:t?0:x},f.follow="trip",L(),s},Ce=e=>{const t=e.steps[0],n=e.steps[1];return t.title+" fo\
r "+F(n.at-t.at).replace(" ft"," feet").replace(" mi"," miles")+"."},St={Tigers:"tiger tigers",Lions:"lion lions",Gorillas:"gorilla gorillas",Elephants:"elephan\
t elephants",Cheetahs:"cheetah cheetahs cheeta","Giraffes, rhinos":"giraffe giraffes rhino rhinos rhinoceros savanna|kilima point",Kangaroos:"kangaroo kangaroos\
 wallaby wallabies|kangaroo walk",Platypus:"platypus",Condors:"condor condors","Bighorn sheep":"bighorn sheep|bighorn sheep|big horn sheep",Flamingos:"flamingo \
flamingos","Fennec fox":"fennec fox|fennec fox","African birds":"|african birds","Balloon Safari":"balloon|balloon safari|hot air balloon","Africa Tram":"tram|a\
frica tram|african tram",Carousel:"carousel|merry go round","Hidden Jungle":"|hidden jungle","Wings of the World":"aviary|wings of the world","Wild Amphitheater":"\
amphitheater amphitheatre|journey into the wild","Savanna Cool Zone":"|cool zone|splash pad","Mawazo Woods play":"playground|mawazo woods","Kijamii Overlook":"k\
ijamii|watering hole","African Woods":"|african woods","World Gardens":"gardens|world gardens","Bonsai Pavilion":"bonsai","Thorntree Terrace":"thorntree","Momba\
sa Cooker":"mombasa","Okavango Outpost":"okavango","Mawazo Kitchen":"|mawazo kitchen","Barking Deer Pizza":"pizza|barking deer","Congo Kitchen":"congo|congo kit\
chen","Safari Coffee":"coffee|safari coffee","Kibo Cones":"kibo|ice cream|kibo cones","Tucker Truck":"tucker|tucker truck","Macan Market":"macan|macan market","\
Lion Camp Snacks":"|lion camp snacks|lion camp","Guest Services":"|guest services|first aid|lost and found",Exit:"exit entrance|main gate|front gate|parking lot",
"Bridge of Lights":"|bridge of lights","Enchanted Lagoon":"lagoon|enchanted lagoon","Forest of Color":"|forest of color|arbor walk","Lights of Baja":"|lights of\
 baja|condor ridge","Safari Base Camp":"|base camp|safari base camp"},fe=[];for(const[e,t]of Object.entries(St)){const[n,...o]=t.split("|");for(const a of n.split(
" "))a&&fe.push([a,ve(e)]);for(const a of o)fe.push([a,ve(e)])}for(const e of["bathroom","bathrooms","restroom","restrooms","toilet","toilets","wc","washroom","\
potty"])fe.push([e,"wc"]);const Ct={Tigers:["tigger","tiggers","taggers"],Lions:["lyons","the lines","lie ins"],Gorillas:["guerrilla","guerrillas","guerilla","g\
uerillas","grill us","go rillas"],Elephants:["elephant s"],Cheetahs:["cheater","cheaters","cheetos","cheeto","cheat us","cheat is","cheat as","chitas","chita","\
cheetah s","cheats"],"Giraffes, rhinos":["drafts","giraffe s","rhino s","winos"],Kangaroos:["kanga ruse","kangaroo s","can grew"],Platypus:["platypuses","platy \
puss","plata puss"],Condors:["condo","condos","con doors","candor"],"Bighorn sheep":["big corn sheep","big horn","bighorns"],Flamingos:["flamenco","flamencos","\
flaming goes","flamingo s"],"Fennec fox":["phoenix fox","fenix fox","phonic fox","finnick fox","fennel fox","fox","foxes"],"Africa Tram":["africa train","africa\
n train","africa trim","tramp","trams"],"Okavango Outpost":["okay vango","oak of mango","okavango outpost"],"Mombasa Cooker":["mom basa","mombasa cooker"],"Kija\
mii Overlook":["ki jami","key jammy","kijami"],"Kibo Cones":["keybo cones","keto cones"],"Balloon Safari":["blue safari","balloons"],Carousel:["carousels","carr\
ousel","care of sell"],"Bonsai Pavilion":["bonsai trees","banzai"]};for(const[e,t]of Object.entries(Ct))for(const n of t)fe.push([n,ve(e),!0]);const Mt=new Set(
"want wanna would where there their these those then thing think look looking take talk time through going gonna next near nearest close first after before with\
 what when which show here have some more most other minute minutes hours please places place thanks lines line water walk walking".split(" ")),At=(e,t)=>{const n=Array.
from({length:e.length+1},(o,a)=>[a]);for(let o=1;o<=t.length;o++)n[0][o]=o;for(let o=1;o<=e.length;o++)for(let a=1;a<=t.length;a++)n[o][a]=Math.min(n[o-1][a]+1,
n[o][a-1]+1,n[o-1][a-1]+(e[o-1]===t[a-1]?0:1)),o>1&&a>1&&e[o-1]===t[a-2]&&e[o-2]===t[a-1]&&(n[o][a]=Math.min(n[o][a],n[o-2][a-2]+1));return n[e.length][t.length]},
ue=e=>{const t=e.toLowerCase().replace(/['’]/g,"").split(/[^a-z]+/).filter(Boolean),n=[];for(let o=0;o<t.length;){let a=null,i=1;for(let c=Math.min(5,t.length-
o);c>0&&a===null;c--){const p=t.slice(o,o+c).join(" ");if(c===1&&(Mt.has(p)||p.length<2))continue;let m=1;for(const[g,r,k]of fe){if(g.split(" ").length!==c)continue;
const x=k||g.length<5?0:g.length<7?1:g.length<8?2:3;if(Math.abs(g.length-p.length)>x)continue;const w=At(p,g);w<=x&&w/g.length<m&&(m=w/g.length,a=r,i=c)}}a!==null&&
!n.includes(a)&&n.push(a),o+=a===null?1:i}return n},tt=e=>{let t=" "+e.toLowerCase().replace(/[’]/g,"'")+" ",n=null;const o=t.match(/\b(?:i'?m|i am|im|we'?re|we are|i just got|we just got) (?:at|by|near|to|next to|in|with) (?:the )?(.+?)(?=[,.]| and | take | navigate | go | how | i w| we w| to | $)/)??
t.match(/\bfrom (?:the )?(.+?)(?= to |[,.]| $)/);if(o){const m=ue(o[1]).filter(g=>g!=="wc");m.length&&(n=m[0],t=t.replace(o[0]," "))}const a=ue(t),i=t.trim().split(
/\s+/).filter(Boolean).length,c=/\b(recommend|suggest|should|best|plan|hours?|minutes?|mins|tonight|before|avoid|without|skip|not|don'?t|when|why|what|which|open|close|closes|busy|kids?|tired|hungry|idea|ideas|everything|all)\b/.
test(t),p=/\b(navigate|take|bring|go|get|directions?|route|see|visit|show|where|find|walk|to|wanna|want|like)\b/.test(t);return a.length&&!c&&(p||i<=4||n!==null)?
{from:n,stops:a,keep:/\b(then|first)\b/.test(t)}:!a.length&&n!==null&&i<=3?{from:n,stops:[]}:null},Lt={a:1,an:1,one:1,two:2,three:3,four:4,five:5,six:6,half:.5,
couple:2},Tt=e=>{const t=" "+e.toLowerCase().replace(/[’]/g,"'")+" ",n=new Date,o=Ge(n),a=(u=>PLACES.map((y,C)=>closest(u,C).d))(spread(snap(...R()))),i=n.getHours()*
60+n.getMinutes(),c=u=>!(o&&K.has(u)&&i+a[u]/700>=1015),p=ue(t),m=t.match(/\b(?:without|except|not|skip|no|don't want)\b(.*)$/),g=m?ue(m[1]):[],r=p.filter(u=>!g.
includes(u)),k=u=>({say:u,stops:[]});if(/\b(where am i|where are we)\b/.test(t))return k(b||G?Se().replace(/^At/,"You are at").replace(/^Near/,"You are near")+"\
.":"Turn on live tracking and I can tell you.");if(/\b(tonight|event|events|show|shows|lights)\b/.test(t))return k(o?"From 5 to 8 there is the Bridge of Lights,\
 Enchanted Lagoon, Nairobi Lantern Walk, Forest of Color and Lights of Baja. Base Camp has a short light show every half hour from 5."+(i<1020?" See the savanna\
 animals first, as that side closes early.":""):"I only have the Wild Holidays schedule, and today is not one of its days.");if(/\b(closes|closing|open|close(?! (by|to|together)))\b/.
test(t))return k(o?"The park is open until 8 tonight. Your map says the areas outside the holiday border, like the lions, cheetahs, gorillas and elephants, clos\
e at 5.":"I do not have today’s hours. Check the park’s site.");if(/\bhow (far|long)\b/.test(t)&&r.length){const u=r[0]==="wc"?je.reduce((y,C)=>a[C]<a[y]?C:
y):r[0];return k(S(u)+" is "+Oe(a[u])+" away, "+ae(a[u])+" of walking.")}if(/\b(eat|food|hungry|lunch|dinner|snack|restaurant|drink|thirsty)\b/.test(t)){const u=J.
filter(y=>PLACES[y][2]===2&&c(y)).sort((y,C)=>a[y]-a[C]);return{say:"The closest food is "+S(u[0])+". "+S(u[1])+" and "+S(u[2])+" are close too.",stops:[u[0]]}}
const x=t.match(/\b(\d+(?:\.\d+)?|a|an|one|two|three|four|five|six|half|couple)(?: an| of| and a half)? (hour|hr|minute|min)s?\b/),w=x?(Lt[x[1]]??+x[1])*(x[2][0]===
"h"?60:1)+(/and a half/.test(x[0])?30:0):null,d=/\b(everything|every animal|all (of )?(the |them )?animals)\b/.test(t);if(w||d||/\b(next|recommend|suggest|should|best|plan|ideas?|bored|pick|surprise|close by|nearby|around here)\b/.
test(t)){const u=J.filter(M=>PLACES[M][2]===0&&c(M)&&!N.includes(M)&&!g.includes(M)&&!r.includes(M)&&gapTo(R(),M)>PLACES[M][7]),y=r.filter(M=>M!=="wc");if(!u.length&&
!y.length)return k(o&&i>=1015?"The animals on that side are closed for the night. Try the lights: Bridge of Lights, Enchanted Lagoon or Forest of Color.":"You h\
ave seen every animal on my list.");const C=d?11:w?9:Math.max(3,y.length),O=w??1/0;let U=[...y],wt=M=>ze(a,M)/700+M.length*12;const Yt=o&&i<1015?[...u.filter(M=>K.
has(M)),...u.filter(M=>!K.has(M))]:u;for(;U.length<C;){let M=null;for(const xe of Yt){if(U.includes(xe))continue;const kt=he(a,[...U,xe],null),yt=wt(kt),bt=yt+(o&&
!K.has(xe)&&i<1015?6:0);yt<=O&&(!M||bt<M.rank)&&(M={o:kt,rank:bt})}if(!M)break;U=M.o}if(!U.length)return k("That is too short for a walk and a look. The closest\
 animals are "+S(u.sort((M,xe)=>a[M]-a[xe])[0])+".");const $t=Math.round(wt(he(a,U,null))/5)*5;return{say:w||d?"About "+$t+" minutes with time to look.":"These \
are close together"+(o&&i<1015&&U.some(M=>K.has(M))?" and that side closes at 5.":"."),stops:U}}return r.length?{say:"",stops:r}:k("Name an animal or a place, o\
r ask what to see next, how far something is, or where to eat.")},de=null,Me=[],Dt=e=>e==="wc"||Number.isInteger(e)&&J.includes(e),pe=e=>{if(!(z||!e)){if(de)de.
speak(e.slice(0,1900)).catch(()=>{});else if(window.speechSynthesis)try{speechSynthesis.cancel();const t=new SpeechSynthesisUtterance(e);t.lang="en-US",speechSynthesis.
speak(t)}catch{}}},T=e=>{l("said").textContent=e,pe(e)},ae=e=>ne(e)+(ne(e)===1?" minute":" minutes"),$e=e=>{const t=e.map(S);return t.length<2?t.join(""):t.slice(
0,-1).join(", ")+" and "+t[t.length-1]},nt=e=>{const t=e.toLowerCase().replace(/[^a-z' ]/g," ").replace(/^(ok|okay|hey|um|uh|please|now)\s+/g,"").replace(/\s+(please|now)$/,
"").replace(/\s+/g," ").trim();return/^(stop talking|be quiet|quiet|mute|shut up|shush)$/.test(t)?"hush":/^(zoom in|closer)$/.test(t)?"in":/^(zoom out|show (me )?the (whole )?(map|park))$/.
test(t)?"out":s?/^(next|next (turn|step|one|stop)|what'?s next|then what|continue|keep going|done|did it|got it)$/.test(t)?"next":/^(back|go back|previous|last (turn|step))$/.
test(t)?"back":/^(repeat|say (that|it) again|again|what|huh|repeat that|which way|where now|where do i go)$/.test(t)?"repeat":/^(i'?m here|i am here|we'?re here|we are here|here|arrived|i made it|we made it|i'?m there|we'?re there)$/.
test(t)?"here":/^(stop|end|cancel|end (the )?(route|trip|navigation)|stop (the )?(route|trip|navigation|navigating|directions))$/.test(t)?"end":null:null},Ae=()=>{
if(b&&v==="on"){const o=$(),a=o.steps[s.step+1];return I!==null?"You are at "+S(I)+".":(a.title==="Arrive"?"Keep following the blue line":"In "+Oe(ft())+", "+a.
title.toLowerCase()+(a.by||""))+". "+S(o.id)+" is "+ae(ht())+" away."}const e=s.legs[s.leg],t=e.steps[s.step],n=e.steps[s.step+1];return(s.step?t.title+(t.by||"")+
", then go ":t.title+" for ")+F(n.at-t.at).replace(" ft"," feet").replace(" mi"," miles")+". "+S(e.id)+" is "+ae(e.total-t.at)+" away."},Pt=e=>{if(e==="hush"){de?.
stop?.();try{speechSynthesis.cancel()}catch{}}else if(e==="in")l("plus").click();else if(e==="out")f.follow="park",ge();else if(e==="next"){if(b&&v==="on"&&I===
null)return T(Ae());Ke(),s&&(l("said").textContent=Ae())}else if(e==="back")b&&v==="on"||ot(),T(Ae());else if(e==="repeat")T(Ae());else if(e==="here"){if(b&&v===
"on")return Ue();s.step=s.legs[s.leg].steps.length-2,Ke()}else e==="end"&&(l("end").click(),T("Route ended. Where to?"),l("talk").hidden=!1)},De=e=>!!nt(e)||!!tt(
e)&&!/\b(to|the|and|then|from|at|a|an|or|my|with|near)\s*$/i.test(e.trim()),Le=async e=>{const t=e.trim();if(!t||xt)return;const n=nt(t);if(n)return l("ask").value=
"",l("ask").blur(),D(""),Pt(n);if(l("ask").value="",l("ask").blur(),D(""),Me.push("Visitor: "+t),l("you").textContent=t,l("talk").hidden=!1,!z&&!de&&window.speechSynthesis)
try{speechSynthesis.speak(new SpeechSynthesisUtterance(""))}catch{}const o=tt(t);if(o)return He(o.from,o.stops,{keep:o.keep},null);const a=Tt(t);He(null,a.stops,
{},a.say)},He=(e,t,n,o)=>{e!==null&&(s=null,oe(POINTS[e][0]),f.follow="me");const a=R(),i=t.filter(r=>r==="wc"||r===n.last||gapTo(a,r)>PLACES[r][7]);if(t.length&&
!i.length){L();const r="You are already at "+$e(t)+".";return Me.push("Guide: "+r),T(r)}if(!i.length){L();const r=o||(e!==null?"Got it, you are at "+S(e)+". Whe\
re to?":"");return Me.push("Guide: "+r),T(r)}Ye(i,n),s.said=!o,L(),b&&v==="on"&&setTimeout(()=>{f.follow==="trip"&&(f.follow="live",ke())},3500);const c=s.legs.
map(r=>r.id),p="about "+ae(s.total)+" of walking",m=s.legs.filter(r=>r.late).map(r=>r.id);let g=o?o+" ":"";g+=c.length>1?(s.saved<0?"Best order before 5: ":n.keep?
"Your order: ":"Shortest order: ")+$e(c)+", "+p+".":(o?"It is ":S(c[0])+": ")+p+".",m.length&&(g+=" "+$e(m)+" may close at 5 before you get there."),g+=" "+Ce(s.
legs[0]),Me.push("Guide: "+g),T(g)},Ke=()=>{if(b&&v==="on")return I!==null?ct():Ue();const e=s.legs[s.leg];if(s.step<e.steps.length-2){s.step++;const t=e.steps[s.
step],n=e.steps[s.step+1];return f.follow="step",L(),pe(t.title+(t.by||"")+", then go "+F(n.at-t.at).replace(" ft"," feet").replace(" mi"," miles")+".")}if(oe(e.
flag),N.includes(e.id)||(N.push(e.id),B.set("visited",N)),s.leg<s.legs.length-1){s.leg++,s.step=0,f.follow="leg",L();const t=s.legs[s.leg];return T("You are at "+
S(e.id)+". Next is "+S(t.id)+", "+ae(t.total)+" away. "+Ce(t))}s=null,f.follow="me",L(),T("You are at "+S(e.id)+". Ask me what to see next.")},ot=()=>{s.step>0&&
s.step--,f.follow="step",L()},qe={up:"M12 20V4M5 11l7-7 7 7",left:"M9 6 4 11l5 5M4 11h9a6 6 0 0 1 6 6v2",right:"M15 6l5 5-5 5M20 11h-9a6 6 0 0 0-6 6v2",bearleft:"\
M18 18 7 7M7 15V7h8",bearright:"M6 18 17 7M9 7h8v8",flag:"M6 21V4h11l-2 4 2 4H6"},at=e=>e.turn!==void 0?["up",e.turn]:e.icon==="map-pin"?["flag",0]:[e.icon.includes(
"bend")?e.icon.endsWith("left")?"left":"right":e.icon.endsWith("left")?"bearleft":"bearright",0],Te=(e,t=0)=>`<svg viewBox="0 0 24 24" aria-hidden="true" style=\
"transform:rotate(${Math.round(t)}deg)"><path d="${e}"/></svg>`,st=()=>{const e=b&&v==="on";if(document.body.classList.toggle("trip",!!s),l("sign").hidden=!s,l(
"chips").hidden=!!s,l("back").hidden=e,!s)return;const t=$(),n=t.steps[s.step],o=t.steps[s.step+1],a=s.step>=t.steps.length-2;if(I!==null){const i=s.legs[s.leg+
1];l("arrow").innerHTML=Te("M5 12.5l4.500 4.500L19 7.500"),l("do").textContent="You’re here",l("far").textContent=S(t.id),l("rest").textContent="",l("next").textContent=
"Go to "+S(i.id);return}if(e){const[i]=at(o),c=ft(),p=Math.max(0,Math.min(t.total,t.s??0)),m=along(t.pts,We(t),Math.min(t.total,p+150)),g=angle(b.p,m),r=c<400||
a;l("arrow").innerHTML=r?Te(qe[i]):Te(qe.up,Y===null?g:bend(Y,g)),l("do").textContent=a?c<400?"Almost there":Y===null?WINDS[Math.round((g+360)%360/45)%8]:"Follo\
w the blue line":o.title+(o.by||""),l("far").textContent=F(c),l("rest").textContent=S(t.id)+" · "+ne(ht())+" min",l("next").textContent="I’m here"}else{const[
i,c]=at(n);l("arrow").innerHTML=Te(qe[i],c),l("do").textContent=n.title+(n.by||""),l("far").textContent=F(o.at-n.at),l("rest").textContent=S(t.id)+" · "+ne(t.total-
n.at)+" min",l("next").textContent=a?"I’m here":"Next turn",l("back").disabled=s.step===0}},L=()=>{if(st(),_(),l("stops").hidden=!s||s.legs.length<2,s){const e=s.
said&&s.saved>300?" · "+F(s.saved)+" shorter than your order":"";l("sum").textContent=s.legs.length+" stops · "+F(s.total)+" · "+ne(s.total)+" min walk"+e,l(
"list").replaceChildren(...s.legs.map((t,n)=>H("li",{className:n<s.leg||n===s.leg&&I!==null?"done":n===s.leg?"now":""},H("b",{textContent:n+1}),H("span",{textContent:S(
t.id)}),H("i",{textContent:t.late?"may close at 5":ne(t.total)+" min"}))))}queueMicrotask(()=>{ge(),j()})},P=l("map"),h=P.getContext("2d"),f={x:4300,y:5400,k:.05,
follow:"park"};let A=0,W=0,Pe=0;const Et=()=>{const e=document.documentElement.dataset.theme;return e?e==="dark":matchMedia("(prefers-color-scheme: dark)").matches},
Z=e=>[A/2+(e[0]-f.x)*f.k,W/2-(e[1]-f.y)*f.k],it=(e,t)=>[f.x+(e-A/2)/f.k,f.y-(t-W/2)/f.k],_e=()=>({t:76,b:Math.min(W*.62,l("sheet").offsetHeight)+24,l:40,r:64}),
se=(e,t)=>{const n=_e(),o=e.map(x=>x[0]),a=e.map(x=>x[1]),i=Math.min(...o),c=Math.max(...o),p=Math.min(...a),m=Math.max(...a),g=Math.max(80,A-n.l-n.r),r=Math.max(
80,W-n.t-n.b),k=Math.min(g/Math.max(t,c-i),r/Math.max(t,m-p));return{k,x:(i+c)/2+(n.r-n.l)/2/k,y:(p+m)/2-(n.b-n.t)/2/k}},ge=()=>{if(!A||f.follow==="hand"||f.follow===
"live")return;const e=s?.legs[s.leg],t=f.follow==="trip"&&s?se([R(),...s.legs.flatMap(c=>[...c.pts,c.flag])],900):f.follow==="leg"&&e?se([...e.pts,e.flag],900):
f.follow==="step"&&e?se([e.steps[s.step].p,e.steps[s.step+1].p],800):f.follow==="me"?se([R()],2200):se([[900,400],[7600,10600]],100),n={...f},o=performance.now(),
a=matchMedia("(prefers-reduced-motion: reduce)").matches?0:450;cancelAnimationFrame(Pe);const i=c=>{const p=a?Math.min(1,(c-o)/a):1,m=1-(1-p)**3;f.x=n.x+(t.x-n.
x)*m,f.y=n.y+(t.y-n.y)*m,f.k=n.k*(t.k/n.k)**m,j(),p<1&&(Pe=requestAnimationFrame(i))};i(a?o:o+1)},ie=e=>{h.beginPath(),e.forEach((t,n)=>{const[o,a]=Z(t);n?h.lineTo(
o,a):h.moveTo(o,a)})},It=LAKES.map(e=>e.reduce((t,n,o)=>(o%2?t[t.length-1].push(n):t.push([n]),t),[])),j=()=>{if(!A)return;const e=Et(),t=e?{land:"#1d2f24",path:"\
#6b8874",edge:"#17261d",lake:"#2c5d78",ink:"#f2f5f1",paper:"#14181a",blue:"#5a9bff",pale:"#355a92"}:{land:"#cfe3bf",path:"#ffffff",edge:"#b3cca0",lake:"#9fcfea",
ink:"#14201a",paper:"#ffffff",blue:"#1463e0",pale:"#8fb4ee"};h.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0),h.fillStyle=t.land,h.fillRect(0,0,A,W),h.
lineCap=h.lineJoin="round",h.fillStyle=t.lake;for(const r of It)ie(r),h.closePath(),h.fill();const n=Math.min(16,Math.max(2.4,f.k*40));for(const[r,k]of[[t.edge,
2.5],[t.path,0]]){h.strokeStyle=r,h.lineWidth=n+k;for(const x of LINES)ie(x.pts),h.stroke()}const o=l("sheet").getBoundingClientRect().top,a=A>=900,i=[[0,0,A,60],
[A-62,60,A,232],a?[0,o,424,W]:[0,o,A,W]];if(s){const r=s.legs[s.leg],k=[...r.pts,r.flag].map(Z);k.forEach((x,w)=>{if(!w)return;const d=Math.min(80,Math.ceil(hyp(
x[0]-k[w-1][0],x[1]-k[w-1][1])/9));for(let u=0;u<=d;u++){const y=mix(k[w-1],x,d?u/d:0);i.push([y[0]-4,y[1]-4,y[0]+4,y[1]+4])}})}if(s){s.legs.forEach((w,d)=>{d!==
s.leg&&(h.strokeStyle=t.pale,h.globalAlpha=d<s.leg?.45:1,h.lineWidth=Math.max(4,n*.5),ie([...w.pts,w.flag]),h.stroke(),h.globalAlpha=1)});const r=s.legs[s.leg],
k=b&&v==="on"?r.s??0:0,x=k?[along(r.pts,We(r),k),...r.pts.filter((w,d)=>We(r)[d]>k),r.flag]:[...r.pts,r.flag];k&&(h.strokeStyle=t.pale,h.globalAlpha=.5,h.lineWidth=
Math.max(4,n*.5),ie(r.pts),h.stroke(),h.globalAlpha=1),h.strokeStyle=t.paper,h.lineWidth=Math.max(9,n*.75+4),ie(x),h.stroke(),h.strokeStyle=t.blue,h.lineWidth=Math.
max(6,n*.75),ie(x),h.stroke();for(const w of r.steps.slice(1,-1)){const[d,u]=Z(w.p);h.fillStyle="#fff",h.beginPath(),h.arc(d,u,4,0,7),h.fill()}h.font="700 14px \
Figtree, system-ui, sans-serif",h.textAlign="center",h.textBaseline="middle",s.legs.forEach((w,d)=>{const[u,y]=Z(w.flag);h.fillStyle=d<s.leg?"#5d6b62":"#c5221f",
h.beginPath(),h.arc(u,y,14,0,7),h.fill(),h.strokeStyle="#fff",h.lineWidth=2,h.stroke(),h.fillStyle="#fff",h.fillText(d+1,u,y+1),i.push([u-16,y-16,u+16,y+16])})}
const[c,p]=Z(b&&E&&v!=="outside"?E:R());i.push([c-14,p-14,c+14,p+14]),h.font="600 13px Figtree, system-ui, sans-serif",h.textAlign="center",h.textBaseline="midd\
le";const m=new Set(s?.legs.map(r=>r.id)),g=r=>m.has(r)?0:PLACES[r][2]===0?1:PLACES[r][2]===1?2:3;for(const r of[...PLACES.keys()].sort((k,x)=>g(k)-g(x))){if(f.
k<.1&&g(r)>1||f.k<.17&&PLACES[r][2]>2&&g(r)>0)continue;const[k,x]=Z(POINTS[r][0]),w=PLACES[r][1]===WC?"WC":S(r),d=h.measureText(w).width/2+7,u=[[0,m.has(r)?27:0],
[0,-24],[0,24],[d+18,0],[-d-18,0]].map(([y,C])=>[k+y-d,x+C-11,k+y+d,x+C+11]).find(y=>y[2]>0&&y[0]<A&&y[3]>0&&y[1]<W&&!i.some(C=>y[0]<C[2]+3&&y[2]>C[0]-3&&y[1]<C[3]+
3&&y[3]>C[1]-3));u&&(i.push(u),h.fillStyle=t.paper,h.globalAlpha=.92,h.beginPath(),h.roundRect(u[0],u[1],u[2]-u[0],22,7),h.fill(),h.globalAlpha=1,h.fillStyle=t.
ink,h.fillText(w,(u[0]+u[2])/2,u[1]+11.5))}if(b&&E&&v!=="outside"){const r=b.acc*we*f.k;if(r>14&&(h.fillStyle="rgba(20,99,224,.16)",h.beginPath(),h.arc(c,p,Math.
min(r,260),0,7),h.fill()),Y!==null){const k=(Y-90)*Math.PI/180,x=h.createRadialGradient(c,p,8,c,p,46);x.addColorStop(0,"rgba(20,99,224,.75)"),x.addColorStop(1,"\
rgba(20,99,224,0)"),h.fillStyle=x,h.beginPath(),h.moveTo(c,p),h.arc(c,p,46,k-.5,k+.5),h.closePath(),h.fill()}}h.fillStyle="#fff",h.beginPath(),h.arc(c,p,12,0,7),
h.fill(),h.fillStyle="#1463e0",h.beginPath(),h.arc(c,p,8.5,0,7),h.fill()},Wt=()=>{const e=P.getBoundingClientRect();A=e.width,W=e.height,P.width=A*devicePixelRatio,
P.height=W*devicePixelRatio,ge(),j()},Ee=(e,t,n)=>{cancelAnimationFrame(Pe);const[o,a]=it(t,n),i=Math.min(1.2,Math.max(.025,f.k*e));f.k=i,f.x=o-(t-A/2)/i,f.y=a+
(n-W/2)/i,f.follow="hand",j()},Q=new Map;let Ie=0;P.addEventListener("pointerdown",e=>{P.setPointerCapture(e.pointerId),Q.set(e.pointerId,[e.clientX,e.clientY]),
Q.size===1&&(Ie=0),cancelAnimationFrame(Pe),l("spot").hidden=!0}),P.addEventListener("pointermove",e=>{const t=Q.get(e.pointerId);if(!t)return;const n=[e.clientX,
e.clientY],o=[...Q].filter(([i])=>i!==e.pointerId).map(([,i])=>i),a=P.getBoundingClientRect();if(Ie+=Math.hypot(n[0]-t[0],n[1]-t[1]),o.length){const i=o[0],c=Math.
hypot(t[0]-i[0],t[1]-i[1]),p=Math.hypot(n[0]-i[0],n[1]-i[1]);c>5&&Ee(p/c,(n[0]+i[0])/2-a.left,(n[1]+i[1])/2-a.top),f.x-=(n[0]-t[0])/2/f.k,f.y+=(n[1]-t[1])/2/f.k}else
f.x-=(n[0]-t[0])/f.k,f.y+=(n[1]-t[1])/f.k;Ie>6&&(f.follow="hand"),Q.set(e.pointerId,n),j()});const lt=e=>{const t=Q.size===1&&e.type==="pointerup"&&Ie<=6;if(Q.delete(
e.pointerId),t){const n=P.getBoundingClientRect(),o=it(e.clientX-n.left,e.clientY-n.top),a=J.concat(je).reduce((r,k)=>{const x=gapTo(o,k);return x<r[1]?[k,x]:r},
[null,42/f.k])[0],i=snap(...o),c=a!==null?POINTS[a].reduce((r,k)=>hyp(r[0]-o[0],r[1]-o[1])<=hyp(k[0]-o[0],k[1]-o[1])?r:k):i.p,p=l("spot"),[m,g]=Z(c);if(a===null&&
i.h*f.k>60||(l("spotname").textContent=a===null?"This spot on the path":S(a),l("spotgo").hidden=a===null,l("spotme").hidden=!!b&&v==="on",a===null&&l("spotme").
hidden))return;p.hidden=!1,p.style.left=Math.min(A-p.offsetWidth-12,Math.max(12,m-p.offsetWidth/2))+"px",p.style.top=Math.max(70,g-p.offsetHeight-18)+"px",l("sp\
otme").onclick=()=>{p.hidden=!0,s=null,oe(c),f.follow="me",L(),T("Got it. "+Se()+". Where to?")},l("spotgo").onclick=()=>{p.hidden=!0,He(null,[a],{},null)}}};P.
addEventListener("pointerup",lt),P.addEventListener("pointercancel",lt),P.addEventListener("wheel",e=>{e.preventDefault();const t=P.getBoundingClientRect();Ee(Math.
exp(-e.deltaY/400),e.clientX-t.left,e.clientY-t.top)},{passive:!1});let b=null,E=null,Y=null,v="off",le=null,rt=0,me=0,Ve=0,I=null,Ot=null,q={};const we=10,We=e=>e.
run??=e.pts.reduce((t,n,o)=>(t.push(o?t[o-1]+hyp(n[0]-e.pts[o-1][0],n[1]-e.pts[o-1][1]):0),t),[]),Bt=(e,t,n)=>{const o=We(e);let a={h:1/0,s:0,p:e.pts[0]};for(let i=1;i<
e.pts.length;i++){const c=e.pts[i-1],p=e.pts[i][0]-c[0],m=e.pts[i][1]-c[1],g=p*p+m*m,r=g?Math.min(1,Math.max(0,((t[0]-c[0])*p+(t[1]-c[1])*m)/g)):0,k=[c[0]+p*r,c[1]+
m*r],x=o[i-1]+r*Math.sqrt(g),w=hyp(k[0]-t[0],k[1]-t[1]),d=w+(n===void 0?0:Math.min(400,Math.abs(x-n)*.15));d<(a.cost??1/0)&&(a={h:w,s:x,p:k,cost:d})}return a},Oe=e=>F(
e).replace(" ft"," feet").replace(" mi"," miles"),$=()=>s?.legs[s.leg],Nt=({coords:e,timestamp:t})=>{const n=Date.now(),o=Math.max(3,e.accuracy),a=[(e.longitude-
ORIGIN[1])*PER_LON,(e.latitude-ORIGIN[0])*1109e3];if(rt=n,o>100)return v=b?"weak":"rough",_();if(b){const g=Math.max(.2,(n-b.t)/1e3),r=hyp(a[0]-b.raw[0],a[1]-b.
raw[1])/we;if(r/g>9&&r>o+b.acc&&++Ve<3)return;if(Ve>=3&&(b=null),Ve=0,b){const k=b.v+(1.6*g)**2,x=k/(k+o*o);b={raw:[b.raw[0]+(a[0]-b.raw[0])*x,b.raw[1]+(a[1]-b.
raw[1])*x],v:(1-x)*k,acc:o,t:n}}}b??={raw:a,v:o*o,acc:o,t:n};const i=snap(...b.raw),c=i.h<3e3,p=v!=="on"&&v!=="weak";if(v=c?"on":"outside",!c)return b.p=POINTS[GATE][0],
E=null,_(p);b.p=i.h<Math.min(250,Math.max(120,o*we))?i.p:b.raw,p&&f.follow!=="hand"&&(f.follow=s?"trip":"live"),G={x:b.p[0],y:b.p[1]},s&&Rt(o);const m=J.filter(
g=>gapTo(b.raw,g)<=PLACES[g][7])[0];m!==void 0&&!N.includes(m)&&(N.push(m),B.set("visited",N)),_(p),ke()},Rt=e=>{const t=$();if(I!==null){gapTo(b.raw,I)>PLACES[I][7]+
350&&s.leg<s.legs.length-1&&ct(!1);return}const n=Bt(t,b.raw,t.s??0),o=Math.max(180,Math.min(e,30)*we*1.3),a=t.total-n.s;if(gapTo(b.raw,t.id)<=PLACES[t.id][7]+Math.
min(e,12)*we&&a<PLACES[t.id][7]*1.6+200||a<90&&n.h<o)return Ue();if(n.h>o){if(++me>=4){me=0;const r=s.legs.slice(s.leg).map(x=>x.id),k=s.said;Ye(r,{keep:!0}),s.
said=k,f.follow="live",q={},l("said").textContent="You left the route, so here is a new one.",pe("New route. "+Ce($()))}return}me=0,t.s=n.s,n.h<o&&(b.p=n.p);let i=0;
for(;i<t.steps.length-2&&t.steps[i+1].at<=n.s+40;)i++;s.step=i;const c=t.steps[i+1],p=c.at-n.s,m=s.leg+":"+(i+1),g=i+1===t.steps.length-1;p<90&&q[m]!==2?(q[m]=2,
pe(g?S(t.id)+" is right here.":c.title+(c.by||"")+" now.")):p<300&&!q[m]&&(q[m]=1,pe(g?S(t.id)+" is "+Oe(p)+" ahead.":"In "+Oe(p)+", "+c.title.toLowerCase()+(c.
by||"")+"."))},Ue=()=>{const e=$();I=e.id,q={},N.includes(e.id)||(N.push(e.id),B.set("visited",N));const t=s.legs[s.leg+1];if(!t)return s=null,I=null,f.follow="\
live",l("talk").hidden=!1,L(),ce("done"),T("You made it to "+S(e.id)+". Ask me what to see next.");ce("done"),L(),l("talk").hidden=!1,T("You made it to "+S(e.id)+
". When you are ready, "+S(t.id)+" is next, "+ae(t.total)+" away. Just start walking.")},ct=(e=!0)=>{I=null,me=0,q={};const t=s.legs.slice(s.leg+1).map(o=>o.id),
n=s.said;Ye(t,{keep:!0}),s.said=n,f.follow="live",L(),T("Next, "+S($().id)+". "+Ce($()))},ht=()=>{const e=$();return b&&v==="on"?Math.max(0,e.total-(e.s??0)):e.
total-e.steps[s.step].at},ft=()=>{const e=$(),t=e.steps[s.step+1];return b&&v==="on"?Math.max(0,t.at-(e.s??0)):t.at-e.steps[s.step].at},_=e=>{const t={off:"Live\
 tracking is off",asking:"Finding you…",rough:"Precise Location is off",weak:"Weak GPS signal",outside:"Outside the park",on:Se()}[v];l("where").textContent=v===
"off"&&G?Se():t,document.body.dataset.gps=v,l("start").hidden=v!=="off"&&v!=="denied",(v==="on"||e)&&st(),e&&L()};setInterval(()=>{le!==null&&b&&Date.now()-rt>2e4&&
v==="on"&&(v="weak",_())},5e3);const Je=async()=>{try{Ot=await navigator.wakeLock?.request("screen")}catch{}};document.addEventListener("visibilitychange",()=>{
document.visibilityState==="visible"&&le!==null&&(Je(),navigator.geolocation.clearWatch(le),le=null,Xe())});const Xe=()=>{if(!navigator.geolocation)return v="de\
nied",l("why").textContent="This browser has no location. Open the page in Safari.",_();b||(v="asking"),_(),le=navigator.geolocation.watchPosition(Nt,e=>{e.code===
1?(v="denied",le=null,B.set("gps",!1),l("why").textContent="Location is blocked. On iPhone: Settings, Privacy & Security, Location Services, Safari Websites, Wh\
ile Using, and turn on Precise Location. Then reload.",l("where").textContent="Location is blocked",l("start").hidden=!1,document.body.dataset.gps="denied"):(v=
"weak",_())},{enableHighAccuracy:!0,maximumAge:0,timeout:2e4})},jt=async()=>{try{if(window.DeviceOrientationEvent?.requestPermission&&await DeviceOrientationEvent.
requestPermission()!=="granted")return;addEventListener("deviceorientation",e=>{if(typeof e.webkitCompassHeading!="number")return;const t=e.webkitCompassHeading;
Y=Y===null?t:(Y+bend(Y,t)*.25+360)%360,ke()})}catch{}};l("golive").onclick=()=>{jt(),Je(),B.set("gps",!0);try{speechSynthesis.speak(new SpeechSynthesisUtterance(
""))}catch{}Xe()};let Be=0;const ke=()=>{if(Be)return;let e=performance.now();const t=n=>{const o=Math.min(.1,(n-e)/1e3);e=n;const a=b?.p;if(!a||v==="outside")return Be=
0,j();E??=[...a];const i=1-Math.exp(-o*3.2),c=hyp(a[0]-E[0],a[1]-E[1]);c>2500&&(E=[...a]),E=[E[0]+(a[0]-E[0])*i,E[1]+(a[1]-E[1])*i];let p=c>1;if(f.follow==="liv\
e"){const m=se([E],700),g=Math.min(1,i*1.4);f.x+=(m.x-f.x)*g,f.y+=(m.y-f.y)*g,f.k+=(m.k-f.k)*g,(Math.abs(m.x-f.x)+Math.abs(m.y-f.y)>2||Math.abs(m.k/f.k-1)>.004)&&
(p=!0)}j(),Be=p?requestAnimationFrame(t):0};Be=requestAnimationFrame(t)},D=e=>{l("hint").textContent=e,l("hint").hidden=!e};let re=null;const ce=e=>{if(!z)try{re??=
new(window.AudioContext||window.webkitAudioContext),re.resume?.();const t=re.currentTime;for(const[n,o]of{start:[[520,0],[780,.07]],stop:[[780,0],[1040,.06]],none:[
[330,0],[260,.09]],done:[[620,0],[780,.1],[1040,.2]]}[e]){const a=re.createOscillator(),i=re.createGain();a.type="sine",a.frequency.value=n,i.gain.setValueAtTime(
0,t+o),i.gain.linearRampToValueAtTime(.16,t+o+.012),i.gain.exponentialRampToValueAtTime(.001,t+o+.16),a.connect(i).connect(re.destination),a.start(t+o),a.stop(t+
o+.18)}}catch{}},ut=window.SpeechRecognition||window.webkitSpeechRecognition;let Ne=null,ee="",V=0,ye=0,be=!1,dt=!!ut;const Re=e=>{document.body.dataset.mic=e,l(
"mic").setAttribute("aria-label",e==="idle"?"Talk":"Done talking"),l("hear").hidden=e==="idle",e==="opening"&&(l("state").textContent="Opening the mic…",l("wo\
rds").textContent=""),e==="listening"&&(l("state").textContent="Listening. Tap when you’re done.")},pt=l("bars");pt.replaceChildren(...Array.from({length:24},
()=>document.createElement("i")));const gt=()=>{if(document.body.dataset.mic==="idle")return;const e=performance.now()/1e3;ye*=.95,[...pt.children].forEach((t,n)=>{
const o=1-Math.abs(n-11.5)/13;t.style.transform="scaleY("+(.12+o*(.1+ye*.8)*(.55+.45*Math.sin(e*9+n*.9))).toFixed(3)+")"}),requestAnimationFrame(gt)},te=e=>{const t=Ne;
if(Ne=null,clearTimeout(V),Re("idle"),t){t.onresult=t.onend=t.onerror=t.onstart=null;try{t.abort()}catch{}}const n=ee.trim();if(ee="",!!e){if(!n)return ce("none"),
D("I didn’t hear anything. Tap the mic and try again.");ce("stop"),D(""),Le(n)}},Ft=e=>{be=!0,l("ask").focus(),D(e||"Tap the microphone on your keyboard and t\
alk. I send it when you stop.")},Gt=()=>{try{speechSynthesis.cancel()}catch{}if(D(""),!dt)return Ft();ee="",ye=.3,Re("opening"),gt(),ce("start");const e=Ne=new ut;
e.lang="en-US",e.interimResults=!0,e.continuous=!1,e.maxAlternatives=5,e.onstart=()=>{Re("listening"),V=setTimeout(()=>te(!0),8e3)},e.onspeechstart=()=>{ye=1},e.
onresult=t=>{ye=1,Re("listening"),ee=[...t.results].map(a=>{const i=[...a].map(c=>c.transcript);return i.find(De)??i.find(c=>ue(c).length)??i[0]}).join(" ").replace(
/\s+/g," ").trim(),l("words").textContent=ee;const n=/\b(to|the|and|then|from|at|a|an|or|my|with|near)$/i.test(ee),o=t.results[t.results.length-1].isFinal;clearTimeout(
V),V=setTimeout(()=>te(!0),n?3500:De(ee)?o?250:800:o?900:1900)},e.onerror=t=>{if(t.error==="no-speech"||t.error==="aborted")return;const n=/not-allowed|service/.
test(t.error)?"The mic is blocked. In iPhone Settings allow Safari’s microphone and turn on Dictation under General, Keyboard. For now, tap the blue button agai\
n to use the keyboard’s mic.":"The mic stopped ("+t.error+"). Tap to try again.";/not-allowed|service|audio-capture/.test(t.error)&&(dt=!1),te(!1),ce("none"),
D(n)},e.onend=()=>te(!0);try{e.start()}catch{te(!1),D("Tap the mic again.")}};l("mic").addEventListener("click",()=>Ne?te(!0):Gt()),l("stopmic").addEventListener(
"click",()=>te(!1)),l("ask").addEventListener("input",()=>{if(clearTimeout(V),be){const e=l("ask").value.trim(),t=/\b(to|the|and|then|from|at|a|an|or|my|with|near)$/i.
test(e);V=setTimeout(()=>{be=!1,Le(l("ask").value)},t?4e3:De(e)?1100:2400)}}),l("ask").addEventListener("blur",()=>{be=!1,clearTimeout(V)}),l("form").addEventListener(
"submit",e=>{e.preventDefault(),clearTimeout(V),be=!1,Le(l("ask").value)}),l("next").onclick=Ke,l("back").onclick=ot,l("end").onclick=()=>{oe(R()),s=null,I=null,
f.follow=b?"live":"me",l("talk").hidden=!0,L()},l("plus").onclick=()=>Ee(1.6,A/2,(W-_e().b+76)/2),l("minus").onclick=()=>Ee(1/1.6,A/2,(W-_e().b+76)/2),l("center").
onclick=()=>{f.follow=b&&v==="on"?f.follow==="live"?s?"leg":"park":"live":s?f.follow==="leg"?"step":"leg":f.follow==="me"?"park":"me",ge(),ke()};const mt=()=>{l(
"sound").setAttribute("aria-pressed",!z),l("sound").setAttribute("aria-label",z?"Turn the voice on":"Turn the voice off")};l("sound").onclick=()=>{if(z=!z,B.set(
"mute",z),z){de?.stop?.();try{speechSynthesis.cancel()}catch{}}mt()};const zt=["What should I see next?","Plan my next 2 hours","Nearest restroom","Where can we\
 eat close by?","What is on tonight?","Lions, elephants and tigers"];l("chips").replaceChildren(...zt.map(e=>H("button",{type:"button",textContent:e,onclick:()=>Le(
e==="Nearest restroom"?"go to the restroom":e)})));const Ze=l("pick");l("spots").onclick=()=>{if(v==="on")return f.follow="live",ke();if(v==="rough")return D("I\
n iPhone Settings, open Privacy & Security, Location Services, Safari Websites and turn on Precise Location.");const e=spread(snap(...R()));l("all").replaceChildren(
...J.map(t=>[t,closest(e,t).d]).sort((t,n)=>t[1]-n[1]).map(([t,n])=>H("button",{type:"button",onclick:()=>{Ze.close(),s=null,oe(POINTS[t][0]),f.follow="me",L(),
T("Got it, you are at "+S(t)+". Where to?")}},H("span",{textContent:S(t)}),H("i",{textContent:F(n)})))),Ze.showModal()},l("shut").onclick=()=>Ze.close(),new ResizeObserver(
Wt).observe(P),new ResizeObserver(()=>{ge()}).observe(l("sheet")),new MutationObserver(j).observe(document.documentElement,{attributes:!0,attributeFilter:["data\
-theme"]}),matchMedia("(prefers-color-scheme: dark)").addEventListener("change",j),document.fonts?.ready.then(j),mt(),f.follow=G?"me":"park",L(),B.get("gps")&&(Je(),
Xe())}
