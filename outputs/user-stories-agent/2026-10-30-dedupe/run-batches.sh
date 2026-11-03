#!/bin/bash
cd "C:/Users/TTPL-LNVE16-0430/Desktop/Projects/EcuraHealth" || exit 1
R=outputs/user-stories-agent/2026-10-30-dedupe
S=1AKTvbah9IkOgGZ0bMxzzMFxuAkVNVjvbs7snZV3px84
G=automation/scripts/user-stories/gsheet.js
node $G read $S --out $R/fresh.json > /dev/null || exit 1
cmp $R/fresh.json $R/now.json || { echo "SHEET CHANGED SINCE BASELINE"; exit 3; }
for f in $R/batch-*.json; do
  b=${f%.json}
  node $G apply $S $f --dry-run > $b.dry.log 2>&1 || { echo "DRY FAIL $f"; exit 4; }
  sleep 30
  node $G apply $S $f > $b.apply.log 2>&1 || { echo "APPLY FAIL $f"; exit 5; }
  echo "OK $f $(grep -c ' OK ' $b.apply.log)"
  sleep 95
done
echo ALL_DONE
