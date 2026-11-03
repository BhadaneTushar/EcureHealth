#!/bin/bash
# Applies approved changes in batches of 10: fresh-read check, then dry run + apply per batch, 95 s apart. Stops on any failure.
cd "C:/Users/TTPL-LNVE16-0430/Desktop/Projects/EcuraHealth" || exit 1
R=outputs/user-stories-agent/2026-10-30-srs
S=1AKTvbah9IkOgGZ0bMxzzMFxuAkVNVjvbs7snZV3px84
G=automation/scripts/user-stories/gsheet.js
node $G read $S --out $R/fresh.json > /dev/null || exit 1
cmp $R/fresh.json $R/baseline.json || { echo "SHEET CHANGED SINCE BASELINE"; exit 3; }
cp $R/changes-no-removals.json $R/changes.json
node -e "
const fs=require('fs');const c=JSON.parse(fs.readFileSync('$R/changes.json')).changes;let n=0;
for(let i=0;i<c.length;i+=10){n++;fs.writeFileSync('$R/batch-'+String(n).padStart(2,'0')+'.json',JSON.stringify({changes:c.slice(i,i+10)},null,1))}
console.log('batches',n,'ops',c.length)"
for f in $R/batch-*.json; do
  b=${f%.json}
  node $G apply $S $f --dry-run > $b.dry.log 2>&1 || { echo "DRY FAIL $f"; exit 4; }
  sleep 30
  node $G apply $S $f > $b.apply.log 2>&1 || { echo "APPLY FAIL $f"; exit 5; }
  echo "OK $f $(grep -c 'OK' $b.apply.log)"
  sleep 95
done
echo ALL_DONE
