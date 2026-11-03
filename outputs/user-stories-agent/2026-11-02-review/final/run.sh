#!/bin/bash
cd "C:/Users/TTPL-LNVE16-0430/Desktop/Projects/EcuraHealth" || exit 1
F=outputs/user-stories-agent/2026-11-02-review/final; S=1AKTvbah9IkOgGZ0bMxzzMFxuAkVNVjvbs7snZV3px84; G=automation/scripts/user-stories/gsheet.js
for f in $F/batch-*.json; do b=${f%.json}
 node $G apply $S $f --dry-run > $b.dry.log 2>&1 || { echo "DRY FAIL $f"; tail -8 $b.dry.log; exit 4; }
 sleep 30
 node $G apply $S $f > $b.apply.log 2>&1 || { echo "APPLY FAIL $f"; tail -8 $b.apply.log; exit 5; }
 echo "OK $f"; sleep 95
done
node $G read $S --out $F/after.json | tail -6
echo ALL_DONE
