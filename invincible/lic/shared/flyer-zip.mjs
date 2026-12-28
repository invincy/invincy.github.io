// Generate an uncompressed ZIP locally. PNG/JPEG are already compressed.
export function archive(entries){
 const parts=[],index=[];let offset=0,size=0;
 function header(n,fields){
  const a=new Uint8Array(n),v=new DataView(a.buffer);
  for(const [i,x,width=2] of fields)v[width===4?'setUint32':'setUint16'](i,x,true);
  return a;
 }
 for(const {name,data} of entries){
  const key=new TextEncoder().encode(name),len=data.length;
  let crc=-1;
  for(const b of data){crc^=b;for(let i=0;i<8;i++)crc=(crc>>>1)^((crc&1)?0xedb88320:0)}
  const common=[[4,20],[12,33],[14,~crc,4],[18,len,4],[22,len,4],[26,key.length]];
  parts.push(header(30,[[0,0x04034b50,4],...common]),key,data);
  index.push(header(46,[[0,0x02014b50,4],[4,20],...common.map(([i,...a])=>[i+2,...a]),[42,offset,4]]),key);
  offset+=30+key.length+len;size+=46+key.length;
 }
 return new Blob([...parts,...index,header(22,[[0,0x06054b50,4],[8,entries.length],[10,entries.length],[12,size,4],[16,offset,4]])],{type:'application/zip'});
}

