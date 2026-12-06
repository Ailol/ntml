export function extent(w,h){return Number.isInteger(w)&&Number.isInteger(h)&&w>0&&h>0&&w<=2048&&h<=2048}

export function frameOK(f){return !!f&&extent(f.width,f.height)&&f.rgba instanceof Uint8ClampedArray&&f.rgba.length===f.width*f.height*4}

export function compact(f){
    if(!frameOK(f)) throw Error("extent");
    const palette=[],index=new Map(),cells=new Uint8Array(f.width*f.height);
    for(let i=0;i<cells.length;i++){
        const p=i*4,k=(f.rgba[p]*16777216+f.rgba[p+1]*65536+f.rgba[p+2]*256+f.rgba[p+3])>>>0;
        if(!index.has(k)){
            if(palette.length===256)return {kind:"raw",width:f.width,height:f.height,rgba:f.rgba.slice()};
            index.set(k,palette.length);palette.push(k);
        }
        cells[i]=index.get(k);
    }
    if(palette.length*4+cells.length>=f.rgba.length)return {kind:"raw",width:f.width,height:f.height,rgba:f.rgba.slice()};
    return {kind:"indexed",width:f.width,height:f.height,palette:Uint32Array.from(palette),cells};
}

export function restore(w){
    if(!w||!extent(w.width,w.height))throw Error("weight");
    if(w.kind==="raw"){if(!frameOK(w))throw Error("raw");return {width:w.width,height:w.height,rgba:w.rgba.slice()}}
    if(w.kind!=="indexed"||!(w.palette instanceof Uint32Array)||!w.palette.length||w.palette.length>256||!(w.cells instanceof Uint8Array)||w.cells.length!==w.width*w.height)throw Error("indexed");
    const rgba=new Uint8ClampedArray(w.cells.length*4);
    for(let i=0;i<w.cells.length;i++){
        if(w.cells[i]>=w.palette.length)throw Error("index");
        const v=w.palette[w.cells[i]],p=i*4;
        rgba[p]=v>>>24;rgba[p+1]=(v>>>16)&255;rgba[p+2]=(v>>>8)&255;rgba[p+3]=v&255;
    }
    return {width:w.width,height:w.height,rgba};
}

export function packMouse(x,y,event,state,region){
    const v=[x,y,event,state,region],max=[65535,65535,255,255,65535];
    if(v.some((n,i)=>!Number.isInteger(n)||n<0||n>max[i]))throw Error("register");
    return BigInt(x)|(BigInt(y)<<16n)|(BigInt(event)<<32n)|(BigInt(state)<<40n)|(BigInt(region)<<48n);
}

export function unpackMouse(r){
    if(typeof r!=="bigint"||r<0n||r>0xffffffffffffffffn)throw Error("register");
    return {x:Number(r&65535n),y:Number((r>>16n)&65535n),event:Number((r>>32n)&255n),state:Number((r>>40n)&255n),region:Number(r>>48n)};
}

export function cage(r,w,h,region){
    if(!extent(w,h)||!Number.isInteger(region)||region<1||region>65535)return false;
    if(r===null)return true;
    try{const m=unpackMouse(r);return m.x<w&&m.y<h&&m.event===1&&m.state===1&&m.region===region}catch{return false}
}

export function supersekt(f,policy,mouse=null,region=1){
    try{
        if(!frameOK(f)||!cage(mouse,f.width,f.height,region)||typeof policy!=="function")return {vibrate:true,nit:null};
        const weight=compact(f),snapshot=restore(weight);
        if(policy({width:snapshot.width,height:snapshot.height,rgba:snapshot.rgba.slice(),mouse,region})!==true)return {vibrate:true,nit:null};
        return {vibrate:false,nit:snapshot};
    }catch{return {vibrate:true,nit:null}}
}
