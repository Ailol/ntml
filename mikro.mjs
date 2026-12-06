import {extent,packMouse,supersekt} from './supersekt.mjs';

export function intersekt(source,destination,policy,mouse=null,region=1){
    destination.width=1;
    destination.height=1;
    try{
        if(source===destination||!extent(source.width,source.height))throw Error('source');
        const f=source.getContext('2d').getImageData(0,0,source.width,source.height);
        const result=supersekt(f,policy,mouse,region);
        if(result.vibrate)return result;
        const n=result.nit;
        destination.width=n.width;
        destination.height=n.height;
        destination.getContext('2d').putImageData(new ImageData(n.rgba,n.width,n.height),0,0);
        return result;
    }catch{
        destination.width=1;
        destination.height=1;
        return {vibrate:true,nit:null};
    }
}

const canvas=document.getElementById('nit');
const status=document.getElementById('status');
const stop=document.getElementById('stop');
const source=document.createElement('canvas');
source.width=8;
source.height=8;
const ctx=source.getContext('2d');
for(let y=0;y<8;y++)for(let x=0;x<8;x++){
    ctx.fillStyle=(x===y||x+y===7)?'#c7aa70':'#080b12';
    ctx.fillRect(x,y,1,1);
}
const baseline=ctx.getImageData(0,0,8,8).data;
let active=true;
const policy=f=>active&&f.width===8&&f.height===8&&f.rgba.every((v,i)=>v===baseline[i]);
function project(mouse=null){
    const r=intersekt(source,canvas,policy,mouse,1);
    status.textContent=r.vibrate?'Projection stopped':'Nano · admitted demo';
}
project();
stop.addEventListener('click',()=>{active=false;project()});
canvas.addEventListener('pointerdown',e=>{
    if(!active)return;
    const r=canvas.getBoundingClientRect();
    const scale=Math.min(r.width/canvas.width,r.height/canvas.height);
    const x=Math.floor((e.clientX-r.left-(r.width-canvas.width*scale)/2)/scale);
    const y=Math.floor((e.clientY-r.top-(r.height-canvas.height*scale)/2)/scale);
    if(x<0||y<0||x>=canvas.width||y>=canvas.height||e.button!==0||!e.isTrusted)return;
    project(packMouse(x,y,1,1,1));
});
