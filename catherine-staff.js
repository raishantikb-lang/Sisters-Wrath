import * as T from 'three';
export function fitCatherineStaff(root){
 const group=new T.Group();group.name='Catherine ceremonial staff';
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
 function update(){root.updateMatrixWorld(true);if(grip){grip.getWorldPosition(p);root.worldToLocal(p);if(!hand)p.y-=.18;group.position.copy(p)}else group.position.set(.38,.92,.12);group.rotation.set(0,0,0)}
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
 const idle=clips.find(c=>c.name.toLowerCase()==='idle');
 const tracks=[];
 if(idle)for(const t of idle.tracks){const c=t.clone(),stride=t.getValueSize();c.times=new Float32Array([0,1.15]);c.values=new Float32Array([...t.values.slice(0,stride),...t.values.slice(0,stride)]);tracks.push(c)}
 const head=root.getObjectByName('Head');
 if(head){const base=head.quaternion.clone(),look=base.clone().multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),.14));const target=head.name+'.quaternion';for(let i=tracks.length-1;i>=0;i--)if(tracks[i].name===target)tracks.splice(i,1);tracks.push(new T.QuaternionKeyframeTrack(target,[0,.5,1.15],[...base.toArray(),...look.toArray(),...base.toArray()]))}
 return new T.AnimationClip('Capture Cue',1.15,tracks);
}
