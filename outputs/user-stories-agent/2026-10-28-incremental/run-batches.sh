#!/bin/bash
cd "C:/Users/TTPL-LNVE16-0430/Desktop/Projects/EcuraHealth"
R=outputs/user-stories-agent/2026-10-28-incremental
S=https://docs.google.com/spreadsheets/d/1AKTvbah9IkOgGZ0bMxzzMFxuAkVNVjvbs7snZV3px84
for f in $R/batch-*.json; do
  b=$(basename $f .json)
  node automation/scripts/user-stories/gsheet.js apply $S $f --dry-run > $R/$b.dry.log 2>&1 || { echo "$b DRY-RUN FAILED"; exit 1; }
  sleep 30
  node automation/scripts/user-stories/gsheet.js apply $S $f > $R/$b.apply.log 2>&1 || { echo "$b APPLY FAILED"; exit 1; }
  echo "$b OK $(grep -c ' OK' $R/$b.apply.log) ok-lines"
  sleep 60
done
echo ALL DONE
