import * as T from 'three';
export function fitCatherineStaff(root){
 const group=new T.Group();group.name='Catherine ceremonial staff';group.scale.setScalar(.62);
 const shaft=new T.MeshStandardMaterial({color:0x39291f,roughness:.95}),bronze=new T.MeshStandardMaterial({color:0x90704a,metalness:.55,roughness:.45});
 const cylinder=(r1,r2,h,y,mat)=>{const m=new T.Mesh(new T.CylinderGeometry(r1,r2,h,8),mat);m.position.y=y;group.add(m)};
 cylinder(.029,.032,1.48,-.30,shaft);cylinder(.042,.042,.19,0,bronze);cylinder(.043,.045,.12,-1.04,bronze);cylinder(.048,.041,.13,.45,bronze);
 const finial=new T.Mesh(new T.OctahedronGeometry(.105,0),bronze);finial.scale.y=1.5;finial.position.y=.65;group.add(finial);
 const ring=new T.Mesh(new T.TorusGeometry(.10,.016,5,12),bronze);ring.position.y=.65;group.add(ring);
 const bones=[];root.traverse(o=>{if(o.isBone)bones.push(o)});
 const find=(names)=>names.map(n=>root.getObjectByName(n)).find(Boolean);
 const hand=find(['Hand1','Hand-1','RightHand','mixamorigRightHand','hand.R','Wrist1','Wrist-1'])||bones.find(o=>/right.*hand|hand.*right|hand[_.]r$/i.test(o.name));
 const fore=find(['Forearm1','Forearm-1','RightForeArm','mixamorigRightForeArm']);
 const grip=hand||fore;root.add(group);root.traverse(o=>{if(o!==group&&/^(candlestick|candleholder|candle_holder|oldweapon|weapon)$/i.test(o.name))o.visible=false});
 const p=new T.Vector3();
 function update(){root.updateMatrixWorld(true);if(grip){grip.getWorldPosition(p);root.worldToLocal(p);if(!hand)p.y-=.18;group.position.copy(p)}else group.position.set(.38,.92,.12);group.rotation.set(-.14,0,-.24)}
 update();return {group,update,grip:grip?.name||'fallback'};
}
export async function loadCatherine(loader){
 try{return await loader.loadAsync('./nun.glb')}catch{}
 const response=await fetch('./Sisters_Wrath_Build_1_8_Characters.zip');if(!response.ok)throw Error('Character archive unavailable');
 const responseBytes=await response.arrayBuffer();const {unzip}=await import('https://cdn.jsdelivr.net/npm/fflate@0.8.2/esm/browser.js');
 const files=await new Promise((resolve,reject)=>unzip(new Uint8Array(responseBytes),(e,f)=>e?reject(e):resolve(f)));
 const bytes=files['nun.glb'];if(!bytes)throw Error('nun.glb unavailable');return loader.parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'./');
}

export function captureCue(root,clips){
 const idle=clips.find(c=>c.name.toLowerCase()==='idle'),tracks=[],times=[0,.38,.95,1.55];
 if(idle)for(const t of idle.tracks){const c=t.clone(),stride=t.getValueSize(),v=Array.from(t.values.slice(0,stride));let a=v,b=v;const name=t.name.split('.')[0];
 if(stride===4&&/^(Spine|Head|UpperArm-1|Forearm-1)$/.test(name)){const q=new T.Quaternion(...v),axis=new T.Vector3(1,0,0),angle={Spine:.12,Head:-.10,'UpperArm-1':-.20,'Forearm-1':-.25}[name];a=q.clone().multiply(new T.Quaternion().setFromAxisAngle(axis,angle*.45)).toArray();b=q.clone().multiply(new T.Quaternion().setFromAxisAngle(axis,angle)).toArray()}
 c.times=new Float32Array(times);c.values=new Float32Array([...v,...a,...b,...v]);tracks.push(c)}
 return new T.AnimationClip('Encounter Pause',1.55,tracks);
}
export function bedInspection(root){
 const poses=[["Hips","position",[[0,0.92,0],[0,0.65,-0.12],[0,0.39,-0.23],[0,0.24,-0.38],[0,0.74,0],[0,0.83,0],[0,0.97,0]],"0123321004560"],["Hips","quaternion",[[0,0,0,1],[0.21644,0,0,0.9763],[0.5,0,0,0.86603],[0.70711,0,0,0.70711],[0.15643,0,0,0.98769],[0.06976,0,0,0.99756],[-0.08716,0,0,0.99619]],"0123321004560"],["Spine","quaternion",[[0,0,0,1],[0.08716,0,0,0.99619],[0.10453,0,0,0.99452],[-0.06976,0,0,0.99756]],"0110011002030"],["Head","quaternion",[[0,0,0,1],[-0.10453,0,0,0.99452],[-0.34202,0,0,0.93969],[-0.57358,0,0,0.81915],[-0.06976,0,0,0.99756],[0.06976,0,0,0.99756]],"0123321004050"],["UpperArm-1","quaternion",[[0,0,0,1],[-0.37941,0.04995,-0.12059,0.91598],[-0.77455,0.17171,-0.13176,0.59433],[-0.94303,0.25268,-0.05602,0.20906],[-0.32673,0.11812,-0.12308,0.92959],[-0.0691,0.01983,-0.03359,0.99685],[-0.13471,0.04891,-0.09862,0.98475],[-0.16584,0.07229,-0.11083,0.97724]],"0123321045670"],["Forearm-1","quaternion",[[0,0,0,1],[-0.30071,0,0,0.95372],[-0.5,0,0,0.86603],[-0.21644,0,0,0.9763],[-0.17365,0,0,0.98481],[-0.0349,0,0,0.99939],[-0.08716,0,0,0.99619],[-0.10453,0,0,0.99452]],"0123321045670"],["Thigh-1","quaternion",[[0,0,0,1],[-0.25882,0,0,0.96593],[-0.21644,0,0,0.9763],[-0.06976,0,0,0.99756],[-0.13917,0,0,0.99027],[-0.20791,0,0,0.97815],[-0.15643,0,0,0.98769]],"0120021034560"],["Shin-1","quaternion",[[0,0,0,1],[0.46175,0,0,0.88701],[0.30071,0,0,0.95372],[0.10453,0,0,0.99452],[0.19081,0,0,0.98163],[0.29237,0,0,0.9563],[0.22495,0,0,0.97437]],"0120021034560"],["Foot-1","quaternion",[[0,0,0,1],[-0.08716,0,0,0.99619]],"0100001000000"],["UpperArm1","quaternion",[[0,0,0,1],[-0.37941,-0.04995,0.12059,0.91598],[-0.77455,-0.17171,0.13176,0.59433],[-0.94303,-0.25268,0.05602,0.20906],[-0.10179,-0.04191,0.06569,0.99175],[-0.07727,-0.09542,0.09618,0.98776],[0.32342,0.07662,0.64153,0.69136],[0.31587,0.4096,0.75145,0.4096]],"0123321045670"],["Forearm1","quaternion",[[0,0,0,1],[-0.30071,0,0,0.95372],[-0.5,0,0,0.86603],[-0.21644,0,0,0.9763],[-0.06976,0,0,0.99756],[-0.48481,0,0,0.87462]],"0123321044350"],["Thigh1","quaternion",[[0,0,0,1],[-0.25882,0,0,0.96593],[-0.21644,0,0,0.9763],[-0.06976,0,0,0.99756],[-0.13917,0,0,0.99027],[-0.20791,0,0,0.97815],[-0.15643,0,0,0.98769]],"0120021034560"],["Shin1","quaternion",[[0,0,0,1],[0.46175,0,0,0.88701],[0.30071,0,0,0.95372],[0.10453,0,0,0.99452],[0.19081,0,0,0.98163],[0.29237,0,0,0.9563],[0.22495,0,0,0.97437]],"0120021034560"],["Foot1","quaternion",[[0,0,0,1],[-0.08716,0,0,0.99619]],"0100001000000"]],times=[0,.35,.8,1.5,4.5,5.1,5.65,6,10,10.35,10.75,11.25,12],tracks=[];
 for(const [name,kind,values,ids] of poses){const b=root.getObjectByName(name);if(!b)continue;const data=Array.from(ids,i=>values[parseInt(i,16)]).flat();tracks.push(kind==='position'?new T.VectorKeyframeTrack(b.name+'.position',times,data):new T.QuaternionKeyframeTrack(b.name+'.quaternion',times,data))}
 return new T.AnimationClip('BedInspection',12,tracks);
}
