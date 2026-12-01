const fs=require('fs');
const p='f:/Java_Project/vin_mainCode/SemVis-UI/desktop/src/views/TermSearch/data';
['navigation','layout','form','selection','datetime','button','feedback','display','file','visual','interaction','other'].forEach(f=>{
  const c=fs.readFileSync(p+'/'+f+'.ts','utf8');
  const m=c.match(/^\s*\["\d+/gm);
  console.log(f+': '+(m?m.length:0));
});
