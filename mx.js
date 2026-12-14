/* ===== Interactive materiality matrix ===== */
const MXC={s:"#57a0c7",e:"#3c7e5e",g:"#8e71bb"};
const mxe=x=>String(x).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;");
const MXBCI={cost:["Cost savings",'<circle cx="12" cy="12" r="8.5"/><path d="M9 12h6M12 9v6"/>'],
 risk:["Risk reduction",'<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>'],
 eff:["Operational efficiency",'<circle cx="12" cy="12" r="8.5"/><path d="M12 12l3.5-3.5"/><path d="M12 5.8v1.4M5.8 12h1.4M16.8 12h1.4M7.6 7.6l1 1"/><circle cx="12" cy="12" r=".9"/>'],
 loyal:["Customer loyalty",'<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>'],
 comp:["Competitive advantage",'<path d="M4 18l6-6 4 3 6-7"/><path d="M15 8h5v5"/>'],
 talent:["Access to new talent",'<circle cx="10" cy="8" r="3.5"/><path d="M3.5 20a6.5 6.5 0 0 1 13 0M19 8v6M16 11h6"/>'],
 retain:["Employee retention",'<circle cx="9" cy="8" r="3.2"/><path d="M3 20a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.6"/><path d="M15.5 14.2A5 5 0 0 1 21.5 19"/>'],
 rep:["Stronger brand reputation",'<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 17l-5.2 2.7 1-5.9-4.3-4.1 5.9-.8z"/>']};
const MXDOCI='<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 16h5"/>';
const MXDN={"fw34-form":"Employee survey template","esc13-sheet":"Energy, water & waste tracker","psg1-purpose":"Purpose statement","psg2-map":"Stakeholder map","psg3-procedure":"Grievance procedure","psg3-log":"Complaints log","psg4-principles":"Marketing principles","ga1-statement":"No-lobbying statement","ga2-template":"Collective-action template","fw1-contract":"Contract template","fw2-policy":"Compensation policy","jedi1-guide":"Employee discussion guide","jedi1-survey":"Employee survey template","jedi2-commitment":"JEDI commitment statement","jedi2-hiring":"Inclusive hiring guide","jedi2-plan":"JEDI action plan template"};
// Actions: id:[text, B Corp refs, opportunity (1) or required (0), document ids]. One id = one action, shared by every topic that lists it.
const MXA={
 cap:["Write and publish a climate action plan",["CA 2.1"],0,[]],
 smart:["Use SMART targets for performance and impact",["CA 2.1"],0,[]],
 energy:["Track energy use and find the biggest energy users",["ESC 1.2"],0,["esc13-sheet"]],
 heat:["Explore reusing production heat to preheat cleaning water",["CA 2.1","ESC 1.2"],1,[]],
 gas:["Look at alternatives to natural gas",["CA 2.1"],1,[]],
 water:["Track water use and reuse every month",["ESC 1.3"],0,["esc13-sheet"]],
 units:["Record units produced each month, to see use per bottle",["ESC 1.2","ESC 1.3"],0,["esc13-sheet"]],
 cip:["Check cleaning cycles for water and chemical savings",["ESC 1.3"],1,[]],
 waste:["Track waste by type and where it ends up",["ESC 1.1"],0,["esc13-sheet"]],
 impact:["List SNC's main environmental impacts",["ESC 1.7"],0,[]],
 chem:["Keep a chemicals list with safety sheets, and train staff",["FR 3","ESC 4.2"],0,[]],
 purch:["Check the environmental impact of the 3 biggest purchases and use it as a criterion in purchasing decisions",["ESC 5.1"],0,[]],
 pack:["Ask can and glass suppliers for their environmental data",["ESC 5.1"],0,[]],
 light:["Test lighter or reusable packaging",[],1,[]],
 refill:["Explore a deposit or return scheme with retailers",[],1,[]],
 hrrisk:["Check worker risks in the most material procurement decisions (e.g. sugar cane and citrus)",["HR 4.2"],0,[]],
 hrcommit:["Publish a human-rights commitment",["HR 1.1"],0,[]],
 audit:["Ask key suppliers for social audits or certificates",["HR 4.2"],0,[]],
 fair:["Ask suppliers about Fairtrade sugar",["HR 4.2"],1,[]],
 contract:["Give every new employee a written contract",["FW 1"],0,["fw1-contract"]],
 cancel:["Set one clear notice rule for cancelled shifts",["FW 1"],0,[]],
 pay:["Share a short pay policy with all staff",["FW 2"],0,["fw2-policy"]],
 payslip:["Explain payslip deductions (AVS, AI…) in a short legend",["FW 2"],0,[]],
 survey:["Run one anonymous employee survey each year",["FW 4","JEDI 1"],0,["fw34-form"]],
 results:["Share the survey results and agree on one or two improvements",["FW 4"],0,[]],
 feedback:["Ask workers for input before decisions that affect them",["FW 3"],0,[]],
 wellbeing:["Offer simple wellbeing measures, like flexible hours where possible",[],1,[]],
 incidents:["Record accidents and near-misses, and review them every quarter",[],0,[]],
 talk:["Hold a team discussion on fairness and inclusion",["JEDI 1"],0,["jedi1-guide"]],
 jedicommit:["Publish a JEDI commitment",["JEDI 2"],0,["jedi2-commitment"]],
 hiring:["Use inclusive hiring practices",["JEDI 2"],0,["jedi2-hiring"]],
 jediplan:["Write a short inclusion action plan and share it",["JEDI 2"],0,["jedi2-plan"]],
 purpose:["Agree on SNC's purpose, add KPIs and publish it",["PSG 1"],0,["psg1-purpose"]],
 stake:["Choose how to involve each stakeholder group",["PSG 2"],0,["psg2-map"]],
 grievance:["Open the complaints channel to everyone and log each case",["PSG 3"],0,["psg3-procedure","psg3-log"]],
 mkt:["Write short responsible-marketing principles",["PSG 4"],0,["psg4-principles"]],
 claims:["Check that health claims on labels are clear and accurate",["PSG 4"],0,[]],
 sugar:["Track sugar per bottle as a product KPI",["PSG 1"],1,[]],
 tasting:["Hold public tastings so consumers can influence product decisions",["PSG 2"],0,[]],
 progress:["Share SNC's B Corp progress on the website",[],1,[]],
 board:["Review purpose, impact and complaints at board level each year",["PSG 5"],0,[]],
 clause:["Add a stakeholder clause to SNC's articles",["FR 2"],0,[]],
 lobby:["Publish a short no-lobbying statement",["GACA 1"],0,["ga1-statement"]],
 collective:["Turn school visits and talks into a documented collective action",["GACA 2"],0,["ga2-template"]],
 local:["Buy from local suppliers where quality and price allow",[],1,[]]};
// Topics: id, name (\n = line break), s/e/g colour, x/y of the dot (matrix of 1380 x 988), business case, SNC fact, actions.
const MXT=[
 {id:"work",n:"Workplace culture\n& wellbeing",c:"s",x:790,y:262,bc:["retain","talent","eff"],a:["survey","results","feedback"]},
 {id:"cons",n:"Consumer health &\nproduct safety",c:"s",x:976,y:118,bc:["loyal","risk","rep"],a:["grievance","tasting","chem"]},
 {id:"energy",n:"Energy & GHG emissions",c:"e",x:895,y:205,bc:["cost","risk","eff"],a:["cap","smart","energy"]},
 {id:"hs",n:"Health & safety at work",c:"s",x:573,y:140,bc:["risk","retain","eff"],a:["chem","incidents","feedback","survey"]},
 {id:"src",n:"Responsible sourcing\n& human rights",c:"s",x:1014,y:287,bc:["risk","rep","loyal"],a:["hrrisk","hrcommit","audit"]},
 {id:"fair",n:"Fair pay &\nworking conditions",c:"s",x:472,y:357,bc:["retain","talent","risk"],a:["contract","cancel","pay","payslip"]},
 {id:"pack",n:"Packaging & circularity",c:"e",x:1075,y:548,bc:["cost","loyal","risk"],a:["pack","purch"]},
 {id:"stake",n:"Stakeholder\nengagement",c:"g",x:565,y:262,bc:["risk","rep","loyal"],a:["stake","survey","grievance","board"]},
 {id:"prod",n:"Production efficiency\n& waste reduction",c:"e",x:895,y:483,bc:["cost","eff"],a:["waste","energy","units","impact"]},
 {id:"mkt",n:"Responsible marketing\n& transparency",c:"g",x:494,y:592,bc:["loyal","rep","risk"],a:["mkt","claims","purpose"]},
 {id:"water",n:"Water consumption\n& management",c:"e",x:802,y:570,bc:["cost","risk","eff"],a:["water","units"]},
 {id:"eq",n:"Equal opportunities\n& inclusion",c:"s",x:1009,y:660,bc:["talent","retain","rep"],a:["talk","survey","jedicommit","hiring","jediplan"]},
 {id:"eth",n:"Business ethics\n& accountability",c:"g",x:524,y:714,bc:["risk","rep","comp"],a:["clause","board","lobby","purpose"]},
 {id:"com",n:"Community engagement\n& collaboration",c:"s",x:870,y:761,bc:["rep","talent","loyal"],a:["collective","stake"]}];
const MXK={CA:"ca",ESC:"esc",HR:"hr",FW:"fw",PSG:"psg",GACA:"ga",JEDI:"jedi",FR:"fr"};
let MXPICK={};try{MXPICK=JSON.parse(localStorage.getItem("snc-matrix-picks")||"{}")||{}}catch(e){MXPICK={}}
const mxSave=()=>{try{localStorage.setItem("snc-matrix-picks",JSON.stringify(MXPICK))}catch(e){}};
const mxName=t=>t.n.replace("\n"," ");
function mxRender(el,live){
 el.innerHTML=`<svg viewBox="0 0 1380 988" preserveAspectRatio="none" aria-hidden="true">
<rect x="750" y="45" width="410" height="410" fill="#3c7e5e" opacity=".07"/>
<path d="M750 45V866M340 455H1160" stroke="#a3a3a3" stroke-width="2.2" stroke-dasharray="9 7" fill="none"/>
<path d="M340 866V44M329 62L340 42 351 62M340 866H1164M1146 855L1166 866 1146 877" stroke="#111" stroke-width="3.6" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
<g font-family="Inter Tight,sans-serif" font-size="23" fill="#666"><text x="364" y="83">Financially material</text><text x="1139" y="83" text-anchor="end">High on both dimensions</text><text x="1139" y="840" text-anchor="end">Impact material</text></g>
<g font-family="Inter Tight,sans-serif" font-size="23" font-weight="600"><circle cx="1196" cy="700" r="9" fill="#3c7e5e"/><text x="1214" y="708" fill="#3c7e5e">Environmental</text><circle cx="1196" cy="742" r="9" fill="#57a0c7"/><text x="1214" y="750" fill="#57a0c7">Social</text><circle cx="1196" cy="784" r="9" fill="#8e71bb"/><text x="1214" y="792" fill="#8e71bb">Governance</text></g>
<g font-family="Inter Tight,sans-serif" font-size="27" font-weight="600" fill="#111" text-anchor="middle"><text x="750" y="934">Impact on people &amp; the environment</text><text transform="translate(271 455) rotate(-90)">Impact on financial performance</text></g></svg>`+
 MXT.map(t=>{const st=`left:${(t.x/13.8).toFixed(2)}%;top:${(t.y/9.88).toFixed(2)}%;--c:${MXC[t.c]}`,tx=t.n.split("\n").map(mxe).join("<br>");
  return live?`<button class="t" data-t="${t.id}" style="${st}" aria-label="${mxe(mxName(t))}: see possible actions"><i></i><span>${tx}</span><b hidden></b></button>`:`<span class="t" style="${st}"><i></i><span>${tx}</span></span>`}).join("")}
function mxDoc(id){const u=typeof DOC_URL!="undefined"&&DOC_URL[id],n=mxe(MXDN[id]||id),ic=`<svg viewBox="0 0 24 24" aria-hidden="true">${MXDOCI}</svg>`;
 const ov=typeof OV!="undefined"&&OV[id];if(!u&&ov)return `<a href="#" data-ov="${mxe(ov)}">${ic}${n}</a>`;
 return u?`<a href="${mxe(u)}" target="_blank" rel="noopener noreferrer">${ic}${n}</a>`:`<span class="nd" title="Link to add">${ic}${n}</span>`}
function mxRef(r){const k=MXK[r.split(" ")[0]],c=(typeof COL!="undefined"&&COL[k])||{m:"#9a9ca3",d:"#55575e"},id=r.toLowerCase().replace(/[\s.]/g,"");
 return `<button type="button" class="rf" data-r="${id}" style="--m:${c.m};--d:${c.d}" title="Open the ${r} slide">${r}</button>`}
function mxRow(id,meta){const a=MXA[id],on=!!MXPICK[id];
 return `<div class="ac${on?" on":""}"><label><input type="checkbox" data-a="${id}"${on?" checked":""}><span>${mxe(a[0])}</span></label>${meta?"":`<span class="rfs">${a[1].map(mxRef).join("")}${a[2]?'<span class="op">Opportunity</span>':""}</span>`}${meta||""}</div>`}
function mxOpen(id){const t=MXT.find(x=>x.id==id),p=document.getElementById("mxPop"),docs=[...new Set(t.a.flatMap(a=>MXA[a][3]))];
 p.dataset.t=id;p.querySelector(".pp").style.setProperty("--c",MXC[t.c]);
 p.querySelector(".pb").innerHTML=`<h2 id="mxpT">${mxe(mxName(t))}</h2><div class="pg"><section><h3>Possible business case</h3><ul class="bc">${t.bc.map(k=>`<li><svg viewBox="0 0 24 24" aria-hidden="true">${MXBCI[k][1]}</svg>${MXBCI[k][0]}</li>`).join("")}</ul>${t.f?`<p class="fact">${mxe(t.f)}</p>`:""}</section>
<section><h3>What can you do?</h3><div class="acts">${t.a.map(a=>mxRow(a)).join("")}</div></section></div>${docs.length?`<div class="pdocs"><h3>Supporting documents</h3>${docs.map(mxDoc).join("")}</div>`:""}`;
 p.classList.add("on");p.setAttribute("aria-hidden","false");p.querySelector(".px").focus()}
function mxSel(){return Object.keys(MXA).filter(a=>MXPICK[a])}
function mxOpenSel(){const s=document.getElementById("mxSel"),ids=mxSel();
 s.querySelector(".pb").innerHTML=`<h2 id="mxsT">Selected actions</h2>${ids.length?`<p class="hint2">${ids.length} action${ids.length>1?"s":""} to prioritise. Untick one to remove it.</p><div class="sl2">${ids.map(id=>{const a=MXA[id],ts=MXT.filter(t=>t.a.includes(id));
  return mxRow(id,`<div class="meta">${ts.map(t=>`<span class="is" style="--ic:${MXC[t.c]}">${mxe(mxName(t))}</span>`).join("")}${a[1].map(mxRef).join("")}${a[2]?'<span class="op">Opportunity</span>':""}${a[3].map(mxDoc).join("")}</div>`)}).join("")}</div>`:`<p class="empty">No actions selected yet.</p>`}
<div class="selbar">${ids.length?`<button type="button" data-do="copy">Copy list</button><button type="button" data-do="tsv">Copy for Excel</button>`:""}<span class="msg" aria-live="polite"></span>${ids.length?`<button type="button" class="rst" data-do="reset">Reset selections</button>`:""}</div>`;
 s.classList.add("on");s.setAttribute("aria-hidden","false");s.querySelector(".px").focus()}
function mxClose(p){p.classList.remove("on");p.setAttribute("aria-hidden","true");const b=p.id=="mxPop"?document.querySelector(`#mx [data-t="${p.dataset.t}"]`):document.getElementById("mxView");if(b)b.focus({preventScroll:true})}
function mxCount(){MXT.forEach(t=>{const b=document.querySelector(`#mx [data-t="${t.id}"] b`);if(!b)return;const n=t.a.filter(a=>MXPICK[a]).length;b.hidden=!n;b.textContent=n});
 const n=mxSel().length,v=document.getElementById("mxView");if(v)v.textContent="View selected actions"+(n?` (${n})`:"")}
function mxText(tsv){const ids=mxSel(),url=d=>(typeof DOC_URL!="undefined"&&DOC_URL[d])||"";
 if(tsv)return["Action\tB Corp reference\tMaterial issues\tType\tDocuments",...ids.map(id=>{const a=MXA[id];return[a[0],a[1].join(", "),MXT.filter(t=>t.a.includes(id)).map(mxName).join(", "),a[2]?"Opportunity":"Certification",a[3].map(d=>MXDN[d]+(url(d)?" ("+url(d)+")":"")).join(", ")].join("\t")})].join("\n");
 return"SNC selected actions\n\n"+ids.map(id=>{const a=MXA[id];return"☐ "+a[0]+(a[1].length?" ("+a[1].join(", ")+")":"")+(a[2]?" · Opportunity":"")+"\n   Issues: "+MXT.filter(t=>t.a.includes(id)).map(mxName).join(", ")+(a[3].length?"\n   Documents: "+a[3].map(d=>MXDN[d]+(url(d)?" "+url(d):"")).join(", "):"")}).join("\n\n")}
function mxGoReq(id){if(typeof FLAT=="undefined")return;const i=FLAT.findIndex(f=>f.r.id==id);if(i<0)return;show(i);slide.classList.add("on","over");slide.setAttribute("aria-hidden","false");slide.querySelector(".x").focus()}
{
 mxRender(document.getElementById("mxDoor"),false);
 const mx=document.getElementById("mx");mxRender(mx,true);mxCount();
 mx.addEventListener("click",e=>{const b=e.target.closest("[data-t]");if(b)mxOpen(b.dataset.t)});
 document.getElementById("mxView").addEventListener("click",mxOpenSel);
 for(const p of [document.getElementById("mxPop"),document.getElementById("mxSel")]){
  p.addEventListener("click",async e=>{
   if(e.target==p||e.target.closest(".px")){mxClose(p);return}
   const ov=e.target.closest("[data-ov]");if(ov){e.preventDefault();if(typeof openOv=="function")openOv(ov.dataset.ov,ov);return}
   const r=e.target.closest(".rf");if(r){mxGoReq(r.dataset.r);return}
   const d=e.target.closest("[data-do]");if(!d)return;const msg=p.querySelector(".msg");
   if(d.dataset.do=="reset"){d.outerHTML=`<span class="rst-q">Clear all selections? <button type="button" data-do="yes">Yes, clear</button> <button type="button" data-do="no">Cancel</button></span>`;p.querySelector('[data-do="no"]').focus();return}
   if(d.dataset.do=="no"){mxOpenSel();return}
   if(d.dataset.do=="yes"){MXPICK={};mxSave();mxCount();mxOpenSel();return}
   const txt=mxText(d.dataset.do=="tsv");
   try{await navigator.clipboard.writeText(txt);msg.textContent=d.dataset.do=="tsv"?"Copied: paste it into Excel or Google Sheets.":"Copied: paste it into a document or email."}
   catch(x){const old=p.querySelector(".selbar textarea");if(old)old.remove();const ta=document.createElement("textarea");ta.value=txt;ta.setAttribute("aria-label","Selected actions as text");p.querySelector(".selbar").append(ta);ta.select();msg.textContent="Select all and copy this text."}});
  p.addEventListener("change",e=>{const c=e.target.closest("input[data-a]");if(!c)return;const id=c.dataset.a;if(c.checked)MXPICK[id]=1;else delete MXPICK[id];mxSave();
   document.querySelectorAll(`#zoom input[data-a="${id}"]`).forEach(x=>{x.checked=c.checked;x.closest(".ac").classList.toggle("on",c.checked)});mxCount()})}
}
