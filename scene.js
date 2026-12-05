import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.161.0/build/three.module.js';

const host=document.querySelector('#heroScene');
if(host){
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scene=new THREE.Scene();
  const camera=new THREE.PerspectiveCamera(34,1,.1,100);
  camera.position.set(0,0,8.8);
  const renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));
  renderer.setClearColor(0x000000,0);
  host.appendChild(renderer.domElement);

  scene.add(new THREE.AmbientLight(0x9dcfff,1.4));
  const key=new THREE.PointLight(0x6bc7ff,30,18);key.position.set(3,3,4);scene.add(key);
  const rim=new THREE.PointLight(0xd56c79,16,16);rim.position.set(-4,-2,-2);scene.add(rim);

  const coreMat=new THREE.MeshPhysicalMaterial({color:0x174b73,metalness:.72,roughness:.18,clearcoat:1,clearcoatRoughness:.12,emissive:0x071a2b,emissiveIntensity:.7});
  const core=new THREE.Mesh(new THREE.IcosahedronGeometry(1.28,4),coreMat);scene.add(core);
  const wire=new THREE.Mesh(new THREE.IcosahedronGeometry(1.34,2),new THREE.MeshBasicMaterial({color:0x83d8ff,wireframe:true,transparent:true,opacity:.28}));scene.add(wire);
  const knot=new THREE.Mesh(new THREE.TorusKnotGeometry(1.78,.012,240,8,2,3),new THREE.MeshBasicMaterial({color:0x72cfff,transparent:true,opacity:.72}));knot.rotation.set(1.08,.3,.2);scene.add(knot);
  const ringA=new THREE.Mesh(new THREE.TorusGeometry(2.15,.009,8,180),new THREE.MeshBasicMaterial({color:0xd56c79,transparent:true,opacity:.65}));ringA.rotation.set(1.15,.45,.25);scene.add(ringA);
  const ringB=new THREE.Mesh(new THREE.TorusGeometry(2.45,.006,8,180),new THREE.MeshBasicMaterial({color:0x6bc7ff,transparent:true,opacity:.45}));ringB.rotation.set(.35,1.15,-.4);scene.add(ringB);
  const count=850,positions=new Float32Array(count*3);
  for(let i=0;i<count;i++){const radius=2.8+Math.random()*3.2,a=Math.random()*Math.PI*2,b=Math.acos(2*Math.random()-1);positions[i*3]=radius*Math.sin(b)*Math.cos(a);positions[i*3+1]=radius*Math.sin(b)*Math.sin(a);positions[i*3+2]=radius*Math.cos(b);}
  const pointsGeo=new THREE.BufferGeometry();pointsGeo.setAttribute('position',new THREE.BufferAttribute(positions,3));
  const points=new THREE.Points(pointsGeo,new THREE.PointsMaterial({color:0x8acfff,size:.018,transparent:true,opacity:.72}));scene.add(points);
  const group=new THREE.Group();group.add(core,wire,knot,ringA,ringB);scene.add(group);
  let tx=0,ty=0,px=0,py=0;
  host.addEventListener('pointermove',e=>{const r=host.getBoundingClientRect();tx=((e.clientX-r.left)/r.width-.5)*.55;ty=((e.clientY-r.top)/r.height-.5)*.42;});
  host.addEventListener('pointerleave',()=>{tx=0;ty=0;});
  function resize(){const w=host.clientWidth,h=host.clientHeight;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false);}
  const observer=new ResizeObserver(resize);observer.observe(host);resize();
  let raf=0;
  function tick(t){
    raf=requestAnimationFrame(tick);
    const time=t*.00035;
    px+=(tx-px)*.035;py+=(ty-py)*.035;
    if(!reduce){group.rotation.y=time*.55+px;group.rotation.x=Math.sin(time*.7)*.12+py;points.rotation.y=-time*.12;knot.rotation.z+=.0009;ringA.rotation.z+=.00035;ringB.rotation.y-=.00028;core.rotation.y+=.0014;core.rotation.x+=.0006;}
    group.position.y=reduce?0:Math.sin(time*1.3)*.09;
    camera.position.x=px*.8;camera.position.y=-py*.8;camera.lookAt(0,0,0);
    renderer.render(scene,camera);
  }
  tick(0);
  document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(raf);}else{cancelAnimationFrame(raf);tick(0);}});
  window.addEventListener('beforeunload',()=>{observer.disconnect();renderer.dispose();});
}
