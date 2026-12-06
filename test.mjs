import {extent,frameOK,compact,restore,packMouse,unpackMouse,cage,supersekt} from './supersekt.mjs';

function tests(){
    let n=0;const ok=(v)=>{if(!v)throw Error("check "+(n+1));n++};const throws=(fn)=>{let hit=false;try{fn()}catch{hit=true}ok(hit)};
    const f={width:8,height:8,rgba:new Uint8ClampedArray(256).fill(125)};
    const eq=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i]);
    ok(compact(f).kind==="indexed");ok(eq(restore(compact(f)).rgba,f.rgba));ok(compact(f).cells.length===64);
    const raw={width:1,height:1,rgba:new Uint8ClampedArray([1,2,3,4])};ok(compact(raw).kind==="raw");ok(eq(restore(compact(raw)).rgba,raw.rgba));
    const many={width:257,height:1,rgba:new Uint8ClampedArray(1028)};for(let i=0;i<257;i++){many.rgba[i*4]=i&255;many.rgba[i*4+1]=i>>>8}ok(compact(many).kind==="raw");ok(eq(restore(compact(many)).rgba,many.rgba));
    const bad=compact(f);bad.cells[0]=255;throws(()=>restore(bad));throws(()=>compact({width:2049,height:1,rgba:new Uint8ClampedArray(8196)}));
    const r=packMouse(7,6,1,1,1);ok(r===0x0001010100060007n);ok(unpackMouse(r).x===7&&unpackMouse(r).y===6);ok(cage(r,8,8,1));ok(cage(null,8,8,1));ok(!cage(r,7,8,1));ok(!cage(r,8,8,2));ok(!cage(packMouse(0,0,2,1,1),8,8,1));ok(!cage(packMouse(0,0,1,2,1),8,8,1));ok(!cage(-1n,8,8,1));ok(!cage(null,8,8,0));throws(()=>packMouse(-1,0,1,1,1));throws(()=>unpackMouse(1n<<64n));
    ok(supersekt(f,()=>true).vibrate===false);ok(eq(supersekt(f,()=>true).nit.rgba,f.rgba));for(const p of [undefined,()=>false,()=>undefined,()=>1,()=>{throw Error("policy")}]){const a=supersekt(f,p);ok(a.vibrate&&a.nit===null)}
    ok(supersekt(f,()=>true,packMouse(8,0,1,1,1)).nit===null);ok(supersekt({},()=>true).nit===null);
    const a=supersekt(f,x=>{x.rgba[0]=0;return true});ok(a.nit.rgba[0]===125&&f.rgba[0]===125);
    let seed=23;for(let k=0;k<128;k++){const q={width:8,height:8,rgba:new Uint8ClampedArray(256)};for(let i=0;i<q.rgba.length;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;q.rgba[i]=seed>>>24}ok(eq(restore(compact(q)).rgba,q.rgba))}
    return n;
}
console.log(tests()+' checks PASS');
