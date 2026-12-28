const filters=document.querySelector('.filters');
filters.hidden=false;
filters.onclick=e=>{
 if(e.target.tagName!=='BUTTON')return;
 const value=e.target.textContent;
 for(const button of filters.children)button.setAttribute('aria-pressed',button===e.target);
 for(const card of document.querySelectorAll('article'))card.hidden=value!=='All'&&card.dataset.category!==value;
};
{
// ---------- Skills: [name, skills, still learning] ----------
const LAYERS=[
 ['Machine learning','CatBoost, Scikit-learn, Pandas, NumPy, classification, regression, feature engineering, model evaluation',''],
 ['Computer vision','OpenCV, pose estimation, CNN fundamentals, TensorFlow basics','PyTorch'],
 ['Language models','Pinecone, Gemini, RAG, LangGraph agents, prompt engineering, summarisation',''],
 ['Languages','TypeScript, Python, Java, C, C++, data structures and algorithms',''],
 ['Data and tools','SQL, MySQL, MongoDB, Git, GitHub',''],
 ['Deployment and cloud','Express, Django, REST API design, FastAPI basics, AWS','Docker, CI/CD']];

const $=s=>document.querySelector(s),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
$('#layers').innerHTML=LAYERS.map((l,i)=>`<button type="button" id="layer-${i}" aria-pressed="false"><b>${l[0]}</b><span>${l[1]}</span>${l[2]&&`<span><i>Learning now:</i> ${l[2]}</span>`}</button>`).join('');
let picked=-1,paint=()=>{};
const btns=[...document.querySelectorAll('#layers button')];
btns.forEach((b,i)=>b.onclick=()=>{picked=picked===i?-1:i;btns.forEach((x,j)=>x.setAttribute('aria-pressed',j===picked));paint();
 const links=['freight','spotter','policy','deploywatch','placement','routing'];
 $('#proof').href=picked<0?'#projects':links[picked]+'.html';
 $('#proof').textContent=picked<0?'Explore projects →':'Related case study →';
});
$('#copy').onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText($('.mail').textContent);b.textContent='Copied'}catch{b.textContent='Select the address to copy'}setTimeout(()=>b.textContent='Copy email',2000)};
$('#skills').ontoggle=()=>$('#view').classList.toggle('active',$('#skills').open);
// squat pose from slider: shin, thigh and torso angles in radians
const depth=$('#depth'),pose=()=>{const s=depth.value/100;return{a:.05+.55*s,b:.05+1.45*s,c:.06+.6*s}};
const read=()=>{const p=pose(),k=Math.round(180-(p.a+p.b)*180/Math.PI);$('#read').textContent='Illustrated knee angle '+k+'°';};
depth.addEventListener('input',read);read();

const C={blue:0x0f6b6b,deep:0x04262b,sky:0x3aa79d,pink:0xb4ebe0,white:0xffffff,red:0x2fe0c0};
function start(){
 const T=THREE,mat=c=>new T.MeshLambertMaterial({color:c});
 const mesh=(g,c,x=0,y=0,z=0)=>{const m=new T.Mesh(g,mat(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;return m};
 const slab=(w,h,d,r=.12)=>{const s=new T.Shape(),a=w/2,b=d/2;s.moveTo(-a+r,-b);s.lineTo(a-r,-b);s.quadraticCurveTo(a,-b,a,-b+r);s.lineTo(a,b-r);s.quadraticCurveTo(a,b,a-r,b);s.lineTo(-a+r,b);s.quadraticCurveTo(-a,b,-a,b-r);s.lineTo(-a,-b+r);s.quadraticCurveTo(-a,-b,-a+r,-b);
  const e=.03,g=new T.ExtrudeGeometry(s,{depth:h-2*e,bevelSize:e,bevelThickness:e,bevelSegments:2,curveSegments:6});g.rotateX(-Math.PI/2);g.translate(0,e,0);return g};
 const world=()=>{const s=new T.Scene();s.add(new T.HemisphereLight(0xffffff,0x6fb5b0,.68));const l=new T.DirectionalLight(0xffffff,.52);l.position.set(-3,9,5);l.castShadow=true;l.shadow.mapSize.set(1024,1024);Object.assign(l.shadow.camera,{left:-6,right:6,top:7,bottom:-7});l.shadow.normalBias=.03;s.add(l);return s};
 const ball=new T.SphereGeometry(1,28,20);
 const cam=()=>{const c=new T.OrthographicCamera(-5,5,5,-5,.1,60);c.position.set(11,9.2,11);c.lookAt(0,0,0);return c};
 // rod between two points, reusable
 const up=new T.Vector3(0,1,0),D=new T.Vector3();
 const rod=(r,c)=>{const m=mesh(new T.CylinderGeometry(r,r,1,20),c);m.set=(a,b)=>{D.subVectors(b,a);m.scale.y=D.length();m.position.addVectors(a,b).multiplyScalar(.5);m.quaternion.setFromUnitVectors(up,D.normalize())};return m};

 // ---------- Hero: brain (half sculpted, half neural network) over a processor ----------
 const view=$('#view'),R=new T.WebGLRenderer({antialias:true,alpha:true});
 R.setPixelRatio(Math.min(devicePixelRatio,2));R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
 const cv=R.domElement;cv.setAttribute('role','img');cv.setAttribute('aria-label','3D brain, one half sculpted and one half a glowing neural network, floating above a computer chip');
 view.append(cv);
 const S=world(),K=cam(),all=new T.Group(),brain=new T.Group();S.add(all);all.add(brain);K.position.set(4,6,13);K.lookAt(0,0,0);
 const {sin,exp,hypot}=Math,SC=1.95;
 const fold=(x,y,z)=>{const n=sin(5.2*x+2.2*sin(2.7*y+1.3)+1.2*sin(3.1*z))+sin(5.9*y+2.1*sin(2.9*z+.4)+x)+sin(5.4*z+2.3*sin(3.3*x+2)+1.1*sin(2.6*y));return exp(-((n/.3)**2))};
 // unit direction -> point on one hemisphere (q = -1 or 1 side), and groove depth
 const shape=(d,q,cutIn)=>{let x=d.x>0?d.x*.92:-.3*Math.abs(d.x)**.4,y=d.y<0?d.y*.66:d.y,z=d.z*1.36;x*=1-.1*d.z;y+=.06*d.z*d.z*(d.y>0?-1:0);
  const b=exp(-((d.x-.75)**2+(d.y+.5)**2+(d.z-.35)**2)*5);x+=.08*b;y-=.2*b;const g=cutIn?fold(d.x*1.1+q*2,d.y*1.1,d.z*1.5):0,k=1-.085*g;
  return[[q*(.33+x*k)*SC,y*k*SC,z*k*SC],g]};
 const spots=[[.5,.75,.75],[.35,.35,-1.2],[.85,-.3,.4],[.5,.1,1.3],[.4,.95,-.35],[.95,.35,-.4]];
 const region=(x,y,z)=>{let m=9,b=0;x=Math.abs(x)/SC;y/=SC;z/=SC;spots.forEach((s,i)=>{const e=hypot(x-s[0],y-s[1],z-s[2]);if(e<m){m=e;b=i}});return b};
 // sculpted half
 const G=new T.SphereGeometry(1,220,160),A=G.attributes.position,cols=new Float32Array(A.count*3),info=[],w=new T.Vector3();
 for(let i=0;i<A.count;i++){w.fromBufferAttribute(A,i);w.x*=-1;const[o,g]=shape(w,-1,1);A.setXYZ(i,...o);info.push([region(...o),g])}
 G.setAttribute('color',new T.BufferAttribute(cols,3));G.computeVertexNormals();
 const half=new T.Mesh(G,new T.MeshLambertMaterial({vertexColors:true}));half.castShadow=half.receiveShadow=true;brain.add(half);
 // neural half: dark core so only the near side shows, then nodes and links
 const G2=new T.SphereGeometry(1,64,48),A2=G2.attributes.position;for(let i=0;i<A2.count;i++){w.fromBufferAttribute(A2,i);const[o]=shape(w,1,0);A2.setXYZ(i,(o[0]-.65)*.96+.65,o[1]*.96,o[2]*.96)}
 G2.computeVertexNormals();const core=new T.Mesh(G2,mat(0x0b4a50));core.castShadow=true;brain.add(core);
 const M=520,pt=[...Array(M)].map((_,i)=>{const y=1-2*(i+.5)/M,k=Math.sqrt(1-y*y),a=i*2.39996;return w.set(k*Math.cos(a),y,k*sin(a)),new T.Vector3(...shape(w,1,0)[0])});
 const reg=pt.map(v=>region(v.x,v.y,v.z)),inst=new T.InstancedMesh(new T.SphereGeometry(1,14,10),new T.MeshBasicMaterial(),M),near=pt.map((v,i)=>pt.map((u,j)=>[u.distanceToSquared(v),j]).sort((a,b)=>a[0]-b[0]).slice(1,5).map(e=>e[1]));
 brain.add(inst);
 const seg=[];near.forEach((L,i)=>L.forEach(j=>{if(i<j||!near[j].includes(i))seg.push(pt[i],pt[j])}));
 brain.add(new T.LineSegments(new T.BufferGeometry().setFromPoints(seg),new T.LineBasicMaterial({color:0x4fe3c8,transparent:true,opacity:.6})));
 const mx=new T.Matrix4(),col=new T.Color(),cA=new T.Color(0xf4fbfa),cG=new T.Color(0x5f9a99),cOn=new T.Color(0x35dcc0),cN=new T.Color(0xbff5ea),cHot=new T.Color(0xffffff);
 paint=()=>{info.forEach(([a,g],i)=>{col.copy(a===picked?cOn:cA).lerp(cG,g*.75);cols.set([col.r,col.g,col.b],i*3)});G.attributes.color.needsUpdate=true;
  pt.forEach((v,i)=>{const on=reg[i]===picked,z=on?.105:i%7?.045:.075;mx.makeScale(z,z,z).setPosition(v);inst.setMatrixAt(i,mx);inst.setColorAt(i,on?cHot:cN)});inst.instanceMatrix.needsUpdate=inst.instanceColor.needsUpdate=true};
 paint();
 // processor
 const chip=new T.Group();all.add(chip);chip.position.y=-3.15;
 chip.add(mesh(slab(5.6,.22,5.6,.25),0x0f6b6b),mesh(slab(3.5,.3,3.5,.18),C.deep,0,.2,0),mesh(slab(2.5,.08,2.5,.12),C.sky,0,.5,0));
 for(let k=0;k<9;k++)for(const q of[-1,1]){const o=-1.4+k*.35;chip.add(mesh(new T.BoxGeometry(.7,.05,.1),C.pink,q*2.1,.25,o),mesh(new T.BoxGeometry(.1,.05,.7),C.pink,o,.25,q*2.1))}
 const beams=[...Array(9)].map((_,i)=>{const x=(i%3-1)*.8,z=(Math.floor(i/3)-1)*.8,l=new T.Mesh(new T.CylinderGeometry(.018,.018,1.9,8),new T.MeshBasicMaterial({color:0x4fe3c8})),d=new T.Mesh(new T.SphereGeometry(.07,14,10),new T.MeshBasicMaterial({color:0xffffff}));l.position.set(x,-1.65,z);all.add(l,d);d.userData={x,z,o:i*.37%1};return d});
 const any=a=>a[Math.random()*a.length|0],sig=[...Array(26)].map(()=>{const m=new T.Mesh(new T.SphereGeometry(.075,14,10),new T.MeshBasicMaterial({color:0xffffff})),a=Math.random()*M|0;brain.add(m);return{m,a,b:any(near[a]),t:Math.random()}});
 let yaw=0,drag=null,seen=true,W=0,H=0,last=0;
 cv.tabIndex=0;cv.setAttribute('aria-label','Interactive 3D brain. Rotate with left and right arrow keys.');
 cv.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();yaw+=e.key==='ArrowLeft'?-.2:.2}};
 cv.onpointerdown=e=>{drag={x:e.clientX,y:yaw};cv.setPointerCapture(e.pointerId)};
 cv.onpointermove=e=>{if(drag)yaw=drag.y+(e.clientX-drag.x)*.01};
 cv.onpointerup=cv.onpointercancel=()=>drag=null;
 const size=()=>{W=view.clientWidth;H=view.clientHeight;R.setSize(W,H,false)};
 const ro=new ResizeObserver(size);ro.observe(view);size();
 const io=new IntersectionObserver(e=>{const was=seen;seen=e[0].isIntersecting;if(seen&&!was)requestAnimationFrame(tick)});io.observe(view);
 function tick(ms){
  if(!seen)return;requestAnimationFrame(tick);
  const t=still?0:ms/1000,dt=still?0:Math.min(.05,t-last);last=t;
  all.rotation.y=yaw+.25+sin(t*.3)*.4;brain.position.y=.55+(still?0:sin(t*1.1)*.07);
  sig.forEach(s=>{s.t+=dt*2.2;if(s.t>=1){s.t=0;const o=s.a;s.a=s.b;s.b=any(near[s.a].filter(j=>j!==o))}s.m.position.lerpVectors(pt[s.a],pt[s.b],s.t)});
  beams.forEach(d=>d.position.set(d.userData.x,-2.5+((t*.45+d.userData.o)%1)*1.9,d.userData.z));
  const u=Math.min(H/8.1,W/7.3);K.right=W/2/u;K.left=-K.right;K.top=H/2/u-.45;K.bottom=-H/2/u-.45;K.updateProjectionMatrix();R.render(S,K);
 }
 requestAnimationFrame(tick);

 // ---------- Project models (one shared renderer, drawn on demand) ----------
 const P=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});P.shadowMap.enabled=true;P.shadowMap.type=T.PCFSoftShadowMap;
 const V=(x,y,z)=>new T.Vector3(x,y,z);
 const gym=g=>{g.add(mesh(slab(4.6,.25,2.8,.3),C.pink,0,-2,0));
  const legs=[-1,1].map(q=>({q,shin:rod(.17,C.deep),thigh:rod(.2,C.deep),arm:rod(.12,C.white),knee:mesh(ball,C.red),hip:mesh(ball,C.red),foot:mesh(slab(.75,.16,.3,.1),C.white,.15,-1.75,q*.34),hand:mesh(ball,C.white)}));
  const torso=rod(.36,C.white),chest=mesh(ball,C.white),hips=mesh(ball,C.deep),head=mesh(ball,C.pink);
  legs.forEach(l=>{g.add(l.shin,l.thigh,l.arm,l.knee,l.hip,l.foot,l.hand);l.knee.scale.setScalar(.25);l.hip.scale.setScalar(.24);l.hand.scale.setScalar(.15)});chest.scale.setScalar(.38);hips.scale.setScalar(.38);head.scale.setScalar(.34);g.add(torso,chest,hips,head);
  return()=>{const{a,b,c}=pose(),A=V(0,-1.6,0),k=V(Math.sin(a)*1.15,-1.6+Math.cos(a)*1.15,0),h=V(k.x-Math.sin(b)*1.15,k.y+Math.cos(b)*1.15,0),s=V(h.x+Math.sin(c)*1.15,h.y+Math.cos(c)*1.15,0),z=(p,q)=>V(p.x,p.y,q);
   torso.set(h,s);chest.position.copy(s);hips.position.copy(h);head.position.set(s.x+Math.sin(c)*.72,s.y+Math.cos(c)*.72,0);
   legs.forEach(l=>{const q=l.q*.34;l.shin.set(z(A,q),z(k,q));l.thigh.set(z(k,q),z(h,q*.7));l.knee.position.set(k.x,k.y,q);l.hip.position.set(h.x,h.y,l.q*.36);const e=z(s,l.q*.4),f=V(s.x+1.15,s.y-.12,l.q*.36);l.arm.set(e,f);l.hand.position.copy(f)})}};
 [[gym,5,.75,.4]].forEach(([make,tall,rest,low],i)=>{
  const el=$(`canvas[data-m="${i}"]`),s=world(),k=cam(),g=new T.Group();s.background=new T.Color(C.blue);const update=make(g);s.add(g);let turn=0,to=0,run=false;
  const draw=()=>{const d=Math.min(devicePixelRatio,2),w=Math.round(el.clientWidth*d),h=Math.round(el.clientHeight*d);if(!w)return;if(el.width!==w||el.height!==h){el.width=w;el.height=h}
   if(update)update();P.setSize(w,h,false);g.rotation.y=rest+turn;k.top=tall/2-low;k.bottom=-tall/2-low;k.right=tall*w/h/2;k.left=-k.right;k.updateProjectionMatrix();P.render(s,k);el.getContext('2d').drawImage(P.domElement,0,0)};
  const step=()=>{turn+=(to-turn)*(still?1:.12);draw();if(Math.abs(to-turn)>.002)requestAnimationFrame(step);else run=false};
  const go=x=>{to=x;if(!run){run=true;requestAnimationFrame(step)}};
  el.onpointermove=e=>{const b=el.getBoundingClientRect();go(((e.clientX-b.left)/b.width-.5)*1.4)};el.onpointerleave=()=>go(0);
  if(update)depth.addEventListener('input',draw);
  const po=new ResizeObserver(draw);po.observe(el);
 });
}
function fallback(){
 if(!$('#view canvas')) $('#view').innerHTML='<img src="photo.webp" alt="Dhanush Kumar N">';
 $('#hint').textContent='Select a skill to find a related case study.';
 $('canvas[data-m]').hidden=true;
}
const lib=document.createElement('script');
lib.src='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
lib.onload=()=>{try{start()}catch(error){fallback()}};
lib.onerror=fallback;
document.head.append(lib);
}
