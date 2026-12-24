"use strict";
const $=s=>document.querySelector(s);
const FORMULAS=[
["Physics","Kinematics","Equations of motion","v=u+at; s=ut+½at²; v²=u²+2as","Constant acceleration only.","Sign convention must stay consistent."],
["Physics","Kinematics","Projectile range","R=u²sin(2θ)/g; H=u²sin²θ/(2g)","Launch and landing at same height, no air resistance.","Maximum range at 45° only under those conditions."],
["Physics","Laws of Motion","Friction limit","fₛ≤μₛN; fₖ=μₖN","Static friction adjusts up to its maximum.","Do not always write f=μN for static friction."],
["Physics","Work Energy Power","Work-energy theorem","W_net=ΔK=½mv²−½mu²","Net work by all forces.","Potential energy is not added separately if gravity work is included."],
["Physics","Rotational Motion","Torque and angular momentum","τ=r×F=Iα; L=r×p=Iω","For fixed-axis rotation with constant I.","Use perpendicular distance for torque magnitude."],
["Physics","Rotational Motion","Moment of inertia","Ring/disc about centre: MR², ½MR²; solid sphere: 2/5MR²","Axes through centre unless stated.","Parallel-axis theorem: I=I_cm+Md²."],
["Physics","Gravitation","Orbital velocity","v₀=√(GM/r); T=2π√(r³/GM)","Circular orbit, r from planet centre.","Altitude is not orbital radius."],
["Physics","Thermodynamics","First law","ΔU=Q−W_by gas","Physics sign convention used here.","Check whether W means work by or on the gas."],
["Physics","Thermodynamics","Adiabatic relations","PV^γ=constant; TV^(γ−1)=constant","Reversible adiabatic ideal-gas process.","γ=Cp/Cv, not Cp−Cv."],
["Physics","Oscillations","SHM","x=A sin(ωt+φ); a=−ω²x; T=2π/ω","Restoring acceleration proportional to displacement.","Velocity is maximum at mean position."],
["Physics","Waves","Wave speed and Doppler","v=fλ; f'=f(v±v_o)/(v∓v_s)","Choose signs by approaching/receding motion.","Source and observer signs are opposite."],
["Physics","Electrostatics","Coulomb and field","F=kq₁q₂/r²; E=kQ/r²; V=kQ/r","Point charges; k=1/(4πε₀).","Field is vector, potential is scalar."],
["Physics","Capacitance","Capacitor energy","C=Q/V; U=½CV²=Q²/(2C)","Parallel plate: C=ε₀A/d.","Series capacitors share charge; parallel share voltage."],
["Physics","Current Electricity","Ohm and power","V=IR; P=VI=I²R=V²/R","For ohmic conductor at constant temperature.","Use equivalent resistance before total current."],
["Physics","Current Electricity","Drift velocity","I=neAv_d","n is free-electron number density.","Electron drift direction is opposite conventional current."],
["Physics","Magnetism","Force on charge/conductor","F=qvB sinθ; F=BIL sinθ","θ between velocity/current and field.","Magnetic force does no work on a charge."],
["Physics","EMI","Faraday law","ε=−dΦ/dt; Φ=BA cosθ","Rate of change of magnetic flux.","Lenz sign gives direction, magnitude uses |dΦ/dt|."],
["Physics","Alternating Current","Reactance and impedance","X_L=ωL; X_C=1/(ωC); Z=√[R²+(X_L−X_C)²]","Series LCR circuit.","Resonance when X_L=X_C."],
["Physics","Optics","Mirror and lens","Mirror: 1/f=1/v+1/u; Lens: 1/f=1/v−1/u","Use the sign convention consistently.","Magnification sign indicates orientation."],
["Physics","Optics","Refraction","n₁sinθ₁=n₂sinθ₂; sinθ_c=n_rarer/n_denser","Critical angle from denser to rarer medium.","Total internal reflection needs angle above critical."],
["Physics","Modern Physics","Photoelectric effect","K_max=hf−φ; eV₀=K_max","φ is work function.","Intensity changes number, frequency changes K_max."],
["Physics","Modern Physics","de Broglie wavelength","λ=h/p=h/(mv)","For matter waves.","For accelerated electron, λ≈12.27/√V Å."],
["Physics","Atoms","Hydrogen energy","E_n=−13.6/n² eV; r_n∝n²","Bohr model for hydrogen-like atoms.","For atomic number Z, energy scales as Z²."],
["Physics","Semiconductors","Logic and diode basics","Forward bias lowers barrier; reverse bias widens depletion region","Ideal diode conducts mainly in forward bias.","Zener diode is used in reverse breakdown."],
["Chemistry","Mole Concept","Moles and concentration","n=m/M; M=n/V(L); molality=n/kg solvent","Molarity depends on temperature; molality does not.","Volume must be solution volume for molarity."],
["Chemistry","Atomic Structure","Quantum numbers","n=1,2,…; l=0…n−1; m=−l…+l; s=±½","Each orbital holds maximum 2 electrons.","Number of orbitals in subshell =2l+1."],
["Chemistry","Chemical Bonding","Bond order","BO=(N_b−N_a)/2","Molecular orbital theory.","Higher bond order generally means shorter, stronger bond."],
["Chemistry","Thermodynamics","Gibbs energy","ΔG=ΔH−TΔS; ΔG°=−RT lnK","Spontaneous at constant T,P when ΔG<0.","Use kelvin for temperature."],
["Chemistry","Solutions","Colligative properties","ΔT_b=K_b m; ΔT_f=K_f m; π=CRT","For dilute solutions; include van't Hoff factor i when needed.","Electrolytes dissociate, so i may exceed 1."],
["Chemistry","Equilibrium","Reaction quotient","Q<K → forward; Q>K → reverse; Q=K → equilibrium","Compare Q with K at same temperature.","Pure solids/liquids are omitted from K expression."],
["Chemistry","Ionic Equilibrium","pH relations","pH=−log[H⁺]; pH+pOH=14 at 25°C","For aqueous solution at 25°C.","14 is temperature-dependent."],
["Chemistry","Electrochemistry","Nernst equation","E=E°−(0.0591/n)logQ at 298 K","For cell reaction quotient Q.","n is electrons transferred in balanced reaction."],
["Chemistry","Electrochemistry","Faraday law","m=(MIt)/(nF)","F=96500 C mol⁻¹ approximately.","n is electrons per ion/formula unit."],
["Chemistry","Kinetics","Rate law and half-life","Rate=k[A]^x[B]^y; first-order t½=0.693/k","Order is experimental, not simply stoichiometric.","Units of k depend on overall order."],
["Chemistry","Kinetics","Arrhenius equation","k=Ae^(−Ea/RT)","Rate constant increases with temperature.","Use R=8.314 J mol⁻¹ K⁻¹ with Ea in joules."],
["Chemistry","Coordination","Effective atomic number","EAN=Z−oxidation state+2×coordination number","Simple EAN counting model.","Ligand denticity affects coordination number."],
["Chemistry","Organic Basics","Degree of unsaturation","DU=C−H/2+N/2+1; halogens count as H","Oxygen does not change DU.","Each ring or π bond adds one DU."],
["Chemistry","Hydrocarbons","Markovnikov addition","H adds to carbon with more hydrogens in electrophilic addition to unsymmetrical alkene","Peroxide HBr gives anti-Markovnikov radical addition.","Peroxide effect is mainly for HBr."],
["Chemistry","Haloalkanes","SN1 vs SN2","SN1: carbocation, racemisation; SN2: backside attack, inversion","SN2 favours methyl/primary; SN1 favours tertiary/benzylic.","Polar aprotic solvent favours SN2."],
["Chemistry","Alcohols Phenols","Acidity order","Phenol is more acidic than ordinary alcohol","Phenoxide is resonance-stabilised.","Electron-withdrawing groups increase phenol acidity."],
["Chemistry","Aldehydes Ketones","Aldol condition","Aldehyde/ketone with α-H + dilute base → β-hydroxy carbonyl","Heating can dehydrate to α,β-unsaturated carbonyl.","No α-H means no ordinary aldol reaction."],
["Chemistry","Carboxylic Acids","Decarboxylation","Sodium salt + soda lime, heat → alkane with one fewer carbon","Classic decarboxylation conditions.","Product has one carbon less than acid."],
["Chemistry","Amines","Basicity in aqueous solution","For many alkyl amines: secondary > primary > tertiary (order can vary by alkyl group)","Solvation and steric effects matter.","Gas-phase basicity order differs."],
["Chemistry","Biomolecules","Peptide bond","−CO−NH− formed by condensation of amino acids","Water is eliminated.","Proteins hydrolyse back to amino acids."],
["Maths","Sets Relations Functions","Set counting","n(A∪B)=n(A)+n(B)−n(A∩B)","Inclusion-exclusion principle.","Subtract intersection to avoid double counting."],
["Maths","Complex Numbers","Modulus and argument","|z|=√(a²+b²); z=r(cosθ+i sinθ)","For z=a+ib.","Check quadrant before using tan⁻¹(b/a)."],
["Maths","Quadratic Equations","Roots and discriminant","x=[−b±√(b²−4ac)]/(2a); D=b²−4ac","Sum=−b/a; product=c/a.","D>0 distinct real, D=0 equal, D<0 non-real."],
["Maths","Matrices","Inverse condition","A⁻¹=adj(A)/|A|, if |A|≠0","Square non-singular matrix.","(AB)⁻¹=B⁻¹A⁻¹."],
["Maths","Permutations Combinations","Selection and arrangement","ⁿPᵣ=n!/(n−r)!; ⁿCᵣ=n!/[r!(n−r)!]","Permutation cares about order; combination does not.","Circular arrangements: (n−1)! for distinct objects."],
["Maths","Binomial Theorem","General term","T_(r+1)=ⁿCᵣ a^(n−r)b^r","For (a+b)ⁿ.","Middle term depends on n even/odd."],
["Maths","Sequences Series","AP and GP sums","AP: S_n=n/2[2a+(n−1)d]; GP: S_n=a(rⁿ−1)/(r−1)","GP formula for r≠1.","Infinite GP converges only when |r|<1."],
["Maths","Limits","Standard limits","lim(x→0) sinx/x=1; lim(x→0)(e^x−1)/x=1; lim(x→0) ln(1+x)/x=1","Angles in radians.","Do not use degree measure in sinx/x limit."],
["Maths","Continuity Differentiability","Continuity condition","lim(x→a⁻)f(x)=lim(x→a⁺)f(x)=f(a)","Differentiability implies continuity.","Continuity does not guarantee differentiability."],
["Maths","Differentiation","Product and quotient rules","(uv)'=u'v+uv'; (u/v)'=(u'v−uv')/v²","Chain rule multiplies by inner derivative.","Quotient numerator order matters."],
["Maths","Application of Derivatives","Tangent and normal","Tangent slope=f'(x₁); normal slope=−1/f'(x₁)","Provided derivative exists and is non-zero for normal formula.","Horizontal tangent when f'(x)=0."],
["Maths","Integral Calculus","Standard integrals","∫1/x dx=ln|x|+C; ∫e^x dx=e^x+C; ∫sec²x dx=tanx+C","Add constant for indefinite integrals.","Absolute value matters for ln|x|."],
["Maths","Definite Integrals","King property","∫₀ᵃ f(x)dx=∫₀ᵃ f(a−x)dx","Useful for symmetric limits.","Also ∫₋ₐᵃ even=2∫₀ᵃ; odd=0."],
["Maths","Differential Equations","Linear DE","dy/dx+Py=Q; IF=e^(∫Pdx)","Solution: y·IF=∫Q·IF dx+C.","P and Q are functions of x."],
["Maths","Coordinate Geometry","Distance and section","Distance=√[(x₂−x₁)²+(y₂−y₁)²]","Section formula weights opposite segment ratio.","Midpoint is average of coordinates."],
["Maths","Straight Lines","Distance from point to line","d=|ax₁+by₁+c|/√(a²+b²)","Line ax+by+c=0.","Perpendicular slopes multiply to −1."],
["Maths","Circles","Circle equation","x²+y²+2gx+2fy+c=0; centre=(−g,−f), r=√(g²+f²−c)","General circle form.","Radius must be real: g²+f²−c>0."],
["Maths","Conic Sections","Parabola basics","y²=4ax; focus=(a,0); directrix x=−a","Vertex at origin, axis x-axis.","Latus rectum length=4a."],
["Maths","3D Geometry","Direction cosines","l²+m²+n²=1","l,m,n are cosines with coordinate axes.","Direction ratios need normalisation."],
["Maths","Vector Algebra","Dot and cross product","a·b=|a||b|cosθ; |a×b|=|a||b|sinθ","Dot gives scalar; cross gives vector.","Perpendicular: dot=0; parallel: cross=0."],
["Maths","Probability","Bayes theorem","P(A|B)=P(B|A)P(A)/P(B)","Update probability using evidence.","Denominator includes all causes of B."],
["Maths","Statistics","Mean and variance","Mean=Σx/n; Var=Σx²/n−mean²","Population variance formula.","Standard deviation=√variance."],
["Maths","Trigonometry","Core identities","sin²θ+cos²θ=1; sin2θ=2sinθcosθ; cos2θ=2cos²θ−1","Use quadrant for signs.","tan2θ=2tanθ/(1−tan²θ)."]
].map((f,i)=>({id:"formula-"+i,subject:f[0],chapter:f[1],title:f[2],formula:f[3],notes:f[4],trap:f[5],custom:false}));
const KEY="jee-formula-pyq-vault-v1";
const today=()=>new Date().toLocaleDateString("en-CA");
const cleanText=(v,max)=>typeof v==="string"?v.slice(0,max):"";
const cleanNum=(v,min,max)=>Number.isFinite(Number(v))?Math.min(max,Math.max(min,Number(v))):min;
function defaultState(){return{version:1,theme:"light",animations:true,progress:{},custom:[],pyq:[],reviews:{},lastReviewDate:"",streak:0}}
function sanitize(input){
 const s=defaultState(); if(!input||typeof input!=="object")return s;
 s.theme=input.theme==="dark"?"dark":"light"; s.animations=input.animations!==false;
 if(input.progress&&typeof input.progress==="object")for(const[k,v]of Object.entries(input.progress).slice(0,1000)){if(v&&typeof v==="object")s.progress[cleanText(k,80)]={status:["known","weak"].includes(v.status)?v.status:"new",reviews:cleanNum(v.reviews,0,10000),last:cleanText(v.last,20)}}
 if(Array.isArray(input.custom))s.custom=input.custom.slice(0,300).map((f,i)=>({id:"custom-"+i+"-"+cleanText(f.id,40),subject:["Physics","Chemistry","Maths"].includes(f.subject)?f.subject:"Physics",chapter:cleanText(f.chapter,60),title:cleanText(f.title,80),formula:cleanText(f.formula,180),notes:cleanText(f.notes,220),trap:"Custom card",custom:true})).filter(f=>f.title&&f.formula);
 if(Array.isArray(input.pyq))s.pyq=input.pyq.slice(0,500).map((p,i)=>({id:"pyq-"+i,subject:["Physics","Chemistry","Maths"].includes(p.subject)?p.subject:"Physics",chapter:cleanText(p.chapter,70),year:cleanNum(p.year,2000,2027),attempted:cleanNum(p.attempted,1,300),correct:0,minutes:cleanNum(p.minutes,1,600),notes:cleanText(p.notes,300),date:cleanText(p.date,20)})).map((p,i)=>({...p,correct:Math.min(p.attempted,cleanNum(input.pyq[i].correct,0,300))}));
 if(input.reviews&&typeof input.reviews==="object")for(const[k,v]of Object.entries(input.reviews).slice(0,730))s.reviews[cleanText(k,20)]=cleanNum(v,0,10000);
 s.lastReviewDate=cleanText(input.lastReviewDate,20);s.streak=cleanNum(input.streak,0,10000);return s;
}
let state;try{state=sanitize(JSON.parse(localStorage.getItem(KEY)||"null"))}catch{state=defaultState()}
let deck=[],deckIndex=0;
const allCards=()=>[...FORMULAS,...state.custom];
const statusOf=id=>state.progress[id]?.status||"new";
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch{}}
function applyTheme(){document.documentElement.dataset.theme=state.theme;$("#themeToggle").textContent=state.theme==="dark"?"Light mode":"Dark mode";document.documentElement.classList.toggle("animations-off",!state.animations);$("#animationToggle").textContent=state.animations?"Animations on":"Animations off";$("#animationToggle").setAttribute("aria-pressed",String(state.animations))}
function dailyCards(){const d=today();let seed=[...d].reduce((a,c)=>a+c.charCodeAt(0),0);const cards=[...allCards()];for(let i=cards.length-1;i>0;i--){seed=(seed*9301+49297)%233280;const j=Math.floor(seed/233280*(i+1));[cards[i],cards[j]]=[cards[j],cards[i]]}return cards.slice(0,10)}
function buildDeck(keepId){
 const subject=$("#deckSubject").value,mode=$("#deckMode").value;
 deck=mode==="daily"?dailyCards():allCards().filter(c=>(subject==="All"||c.subject===subject)&&(mode==="all"||statusOf(c.id)===mode||(mode==="new"&&statusOf(c.id)==="new")));
 if(mode==="daily"&&subject!=="All")deck=deck.filter(c=>c.subject===subject);
 deckIndex=keepId?Math.max(0,deck.findIndex(c=>c.id===keepId)):0;renderCard();
}
function renderCard(){
 const card=deck[deckIndex];$("#flashcard").classList.remove("flipped");
 if(!card){$("#cardSubject").textContent="Vault";$("#cardChapter").textContent="No cards";$("#cardTitle").textContent="Nothing here yet";$("#cardPrompt").textContent="Change filters or add a custom formula.";$("#cardFormula").textContent="—";$("#cardNotes").textContent="";$("#cardTrap").textContent="";$("#deckPosition").textContent="0 / 0";$("#deckProgress").style.width="0%";return}
 $("#cardSubject").textContent=card.subject;$("#cardChapter").textContent=card.chapter;$("#cardTitle").textContent=card.title;$("#cardPrompt").textContent="Recall the formula, conditions and common trap.";$("#cardFormula").textContent=card.formula;$("#cardNotes").textContent=card.notes;$("#cardTrap").textContent="Trap: "+card.trap;$("#cardStatus").textContent=statusOf(card.id);
 $("#deckPosition").textContent=(deckIndex+1)+" / "+deck.length;$("#deckProgress").style.width=((deckIndex+1)/deck.length*100)+"%";
}
function mark(status){
 const card=deck[deckIndex];if(!card)return;
 const old=state.progress[card.id]||{reviews:0};state.progress[card.id]={status,reviews:(old.reviews||0)+1,last:today()};
 const d=today();state.reviews[d]=(state.reviews[d]||0)+1;
 if(state.lastReviewDate!==d){const yesterday=new Date(Date.now()-86400000).toLocaleDateString("en-CA");state.streak=state.lastReviewDate===yesterday?state.streak+1:1;state.lastReviewDate=d}
 save();renderAll(false);
 if(deckIndex<deck.length-1){deckIndex++;renderCard()}else{$("#dailyMessage").textContent="Deck complete. Weak cards are saved for another round.";renderCard()}
}
function renderStats(){
 const cards=allCards(),known=cards.filter(c=>statusOf(c.id)==="known").length,weak=cards.filter(c=>statusOf(c.id)==="weak").length;
 const attempted=state.pyq.reduce((a,p)=>a+p.attempted,0),correct=state.pyq.reduce((a,p)=>a+p.correct,0);
 const mastery=cards.length?Math.round(known/cards.length*100):0;
 $("#masteryPercent").textContent=mastery+"%";document.querySelector(".vault-ring").style.setProperty("--mastery",mastery+"%");
 $("#knownCount").textContent=known;$("#weakCount").textContent=weak;$("#pyqAccuracy").textContent=attempted?Math.round(correct/attempted*100)+"%":"—";
 $("#statTotal").textContent=cards.length;$("#statReviewed").textContent=state.reviews[today()]||0;$("#statStreak").textContent=state.streak;$("#statPyq").textContent=attempted;$("#statCorrect").textContent=correct;$("#statWeak").textContent=weak;
 $("#dailyMessage").textContent="Daily challenge: 10 cards · "+(state.reviews[today()]||0)+" reviewed today.";
}
function renderLibrary(){
 const q=$("#searchInput").value.trim().toLowerCase(),subject=$("#librarySubject").value,status=$("#libraryStatus").value;
 const cards=allCards().filter(c=>(subject==="All"||c.subject===subject)&&(status==="all"||statusOf(c.id)===status)&&(!q||[c.subject,c.chapter,c.title,c.formula,c.notes,c.trap].join(" ").toLowerCase().includes(q)));
 $("#libraryCount").textContent="Showing "+cards.length+" of "+allCards().length+" formula cards.";
 const grid=$("#formulaGrid");grid.replaceChildren();
 cards.forEach((card,i)=>{const node=$("#formulaTemplate").content.firstElementChild.cloneNode(true);node.dataset.subject=card.subject;node.style.animationDelay=Math.min(i,18)*35+"ms";node.querySelector(".subject-badge").textContent=card.subject;const badge=node.querySelector(".status-badge");badge.textContent=statusOf(card.id);badge.classList.add(statusOf(card.id));node.querySelector(".chapter").textContent=card.chapter;node.querySelector("h3").textContent=card.title;node.querySelector(".formula").textContent=card.formula;node.querySelector(".notes").textContent=card.notes;node.querySelector(".trap").textContent="Trap: "+card.trap;node.querySelector(".study-card").addEventListener("click",()=>{$("#deckSubject").value="All";$("#deckMode").value="all";buildDeck(card.id);document.querySelector("#flashcards").scrollIntoView({behavior:"smooth"})});const del=node.querySelector(".delete-card");del.hidden=!card.custom;del.addEventListener("click",()=>{if(confirm("Delete this custom formula?")){state.custom=state.custom.filter(c=>c.id!==card.id);delete state.progress[card.id];save();renderAll()}});grid.append(node)});
 if(!cards.length)grid.innerHTML="<p class='empty'>No formulas match your search.</p>";
}
function renderPyq(){
 const box=$("#subjectAccuracy");box.replaceChildren();
 for(const subject of["Physics","Chemistry","Maths"]){const rows=state.pyq.filter(p=>p.subject===subject),att=rows.reduce((a,p)=>a+p.attempted,0),cor=rows.reduce((a,p)=>a+p.correct,0),pct=att?Math.round(cor/att*100):0;const row=document.createElement("div");row.className="accuracy-row";row.innerHTML="<span></span><div class='progress-track'><span></span></div><strong></strong>";row.children[0].textContent=subject;row.querySelector(".progress-track span").style.width=pct+"%";row.querySelector("strong").textContent=att?pct+"%":"—";box.append(row)}
 const list=$("#pyqList");list.replaceChildren();
 if(!state.pyq.length){list.innerHTML="<p class='empty'>No PYQ sets logged yet. Your first set starts the streak.</p>";return}
 [...state.pyq].reverse().slice(0,8).forEach(p=>{const item=document.createElement("article");item.className="pyq-item";const pct=Math.round(p.correct/p.attempted*100);item.innerHTML="<header><strong></strong><span></span></header><p></p><div class='button-row'><button class='button small' type='button'>Delete</button></div>";item.querySelector("strong").textContent=p.subject+" · "+p.chapter;item.querySelector("header span").textContent=pct+"%";item.querySelector("p").textContent=p.year+" paper · "+p.correct+"/"+p.attempted+" correct · "+p.minutes+" min"+(p.notes?" · "+p.notes:"");item.querySelector("button").addEventListener("click",()=>{state.pyq=state.pyq.filter(x=>x.id!==p.id);save();renderAll(false)});list.append(item)});
}
function renderAll(rebuild=true){applyTheme();renderStats();renderLibrary();renderPyq();if(rebuild)buildDeck(deck[deckIndex]?.id);else renderCard()}
$("#flashcard").addEventListener("click",()=>$("#flashcard").classList.toggle("flipped"));
document.addEventListener("keydown",e=>{if(e.code==="Space"&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){e.preventDefault();$("#flashcard").classList.toggle("flipped")}});
$("#prevCard").addEventListener("click",()=>{if(deck.length){deckIndex=(deckIndex-1+deck.length)%deck.length;renderCard()}});
$("#nextCard").addEventListener("click",()=>{if(deck.length){deckIndex=(deckIndex+1)%deck.length;renderCard()}});
$("#knowCard").addEventListener("click",()=>mark("known"));$("#dontKnow").addEventListener("click",()=>mark("weak"));
$("#deckSubject").addEventListener("change",()=>buildDeck());$("#deckMode").addEventListener("change",()=>buildDeck());
$("#shuffleDeck").addEventListener("click",()=>{deck.sort(()=>Math.random()-.5);deckIndex=0;renderCard()});
for(const id of["searchInput","librarySubject","libraryStatus"])document.querySelector("#"+id).addEventListener("input",renderLibrary);
$("#customForm").addEventListener("submit",e=>{e.preventDefault();state.custom.push({id:"custom-"+Date.now(),subject:$("#customSubject").value,chapter:$("#customChapter").value.trim(),title:$("#customTitle").value.trim(),formula:$("#customFormula").value.trim(),notes:$("#customNotes").value.trim()||"Custom formula",trap:"Review the conditions before applying it.",custom:true});e.target.reset();save();renderAll()});
$("#pyqYear").value=new Date().getFullYear();
$("#pyqForm").addEventListener("submit",e=>{e.preventDefault();const attempted=Number($("#pyqAttempted").value),correct=Number($("#pyqCorrect").value);if(correct>attempted){alert("Correct answers cannot exceed attempted questions.");return}state.pyq.push({id:"pyq-"+Date.now(),subject:$("#pyqSubject").value,chapter:$("#pyqChapter").value.trim(),year:Number($("#pyqYear").value),attempted,correct,minutes:Number($("#pyqMinutes").value),notes:$("#pyqNotes").value.trim(),date:today()});e.target.reset();$("#pyqYear").value=new Date().getFullYear();save();renderAll(false)});
$("#themeToggle").addEventListener("click",()=>{state.theme=state.theme==="dark"?"light":"dark";save();applyTheme()});
$("#animationToggle").addEventListener("click",()=>{state.animations=!state.animations;save();applyTheme()});
$("#exportBackup").addEventListener("click",()=>{const blob=new Blob([JSON.stringify({app:"jee-formula-pyq-vault",exportedAt:new Date().toISOString(),state},null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="jee-formula-pyq-vault-backup.json";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);$("#backupStatus").textContent="Backup exported."});
$("#importBackup").addEventListener("change",async e=>{const file=e.target.files[0];if(!file)return;if(file.size>2*1024*1024){alert("Backup is too large.");return}try{const data=JSON.parse(await file.text());state=sanitize(data.state||data);save();renderAll();$("#backupStatus").textContent="Backup imported successfully."}catch{alert("That backup file is not valid.")}e.target.value=""});
$("#resetVault").addEventListener("click",()=>{if(confirm("Reset all formula progress and PYQ logs on this device?")){state=defaultState();save();renderAll();$("#backupStatus").textContent="Vault reset."}});
const observer="IntersectionObserver"in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("revealed");observer.unobserve(e.target)}}),{threshold:.08}):null;
document.querySelectorAll(".panel,.stat").forEach(el=>{el.classList.add("reveal");if(observer)observer.observe(el);else el.classList.add("revealed")});
renderAll();
if("serviceWorker"in navigator&&location.protocol.startsWith("http"))navigator.serviceWorker.register("service-worker.js").catch(()=>{});
