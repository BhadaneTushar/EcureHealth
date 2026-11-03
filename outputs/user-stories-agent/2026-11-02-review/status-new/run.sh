#!/bin/bash
cd "C:/Users/TTPL-LNVE16-0430/Desktop/Projects/EcuraHealth" || exit 1
R=outputs/user-stories-agent/2026-11-02-review/status-new; S=1AKTvbah9IkOgGZ0bMxzzMFxuAkVNVjvbs7snZV3px84; G=automation/scripts/user-stories/gsheet.js
for f in $R/batch-*.json; do b=${f%.json}
 node $G apply $S $f --dry-run > $b.dry.log 2>&1 || { echo "DRY FAIL $f"; tail -5 $b.dry.log; exit 4; }
 sleep 30
 node $G apply $S $f > $b.apply.log 2>&1 || { echo "APPLY FAIL $f"; tail -5 $b.apply.log; exit 5; }
 echo "OK $f"; sleep 95
done
node $G read $S --out $R/after.json | tail -6
echo ALL_DONE
