#!/bin/bash
cd "$(dirname "$0")" || exit 1
if ! command -v node >/dev/null; then
  echo "ExamRescue needs Node.js. Install it from the page that opens now, then open this file again."
  open https://nodejs.org
  exit 1
fi
if [ ! -d node_modules ]; then
  echo "First start: getting everything ready. This takes a few minutes."
  npm install || exit 1
fi
# Build again after an update: version.txt comes with the files, built.txt remembers what was built.
if ! cmp -s version.txt .next/built.txt; then
  npm install && npm run build || exit 1
  cp version.txt .next/built.txt
fi
echo "Opening http://localhost:3000. Keep this window open while you use the app."
(sleep 4; open http://localhost:3000) &
npm start
