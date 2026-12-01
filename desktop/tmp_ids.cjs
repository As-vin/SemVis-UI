const fs=require('fs');
const p='f:/Java_Project/vin_mainCode/SemVis-UI/desktop/src/views/TermSearch/data';
const files=['navigation','layout','form','selection','datetime','button','feedback','display','file','visual','interaction','other'];
const ids=[];
files.forEach(f=>{
  const c=fs.readFileSync(p+'/'+f+'.ts','utf8');
  const matches=c.match(/^\s*\[("\d+")/gm);
  if(matches){
    matches.forEach(m=>{
      const id=parseInt(m.match(/\d+/)[0]);
      ids.push(id);
    });
  }
});
ids.sort((a,b)=>a-b);
console.log('Total:',ids.length);
console.log('IDs:',ids.join(','));
const missing=[];
for(let i=1;i<=100;i++){
  if(!ids.includes(i)) missing.push(i);
}
console.log('Missing:',missing.join(',')||'none');
