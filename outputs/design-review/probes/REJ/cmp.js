const fs=require('fs');
const lib=fs.readFileSync('doc-text/Ecura_Rejection_Response_Library.txt','utf8').split(/\r?\n/).slice(811,840);
const b=fs.readFileSync('bundle2/1_fqgvp3e5poh.js','utf8');
const re=/\{code:"(\w+)",reason:"([^"]+)",level:"([^"]+)",message:"([^"]+)"\}/g;let m;
while((m=re.exec(b))){const msg=m[4];const i=lib.indexOf(msg);const r=lib.indexOf(m[2]);
 console.log(m[1],'| reason in lib:',r>=0,'| msg exact:',i>=0, i>=0?('paired with reason line: '+lib[i-1]):'');}
