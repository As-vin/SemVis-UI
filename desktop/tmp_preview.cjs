const fs=require('fs');
const c=fs.readFileSync('f:/Java_Project/vin_mainCode/SemVis-UI/desktop/src/views/TermSearch/components/PreviewBox.tsx','utf8');
const m=c.match(/case "([^"]+)"/g);
if(m){
  const cases=m.map(x=>x.replace(/case\s+"/,'').replace(/"$/,'')).sort();
  cases.forEach(x=>console.log(x));
}
