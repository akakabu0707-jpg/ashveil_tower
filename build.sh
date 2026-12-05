#!/bin/sh
# Builds dist/index.html (one self-contained file, three.js r128 inlined) and dist/dbg.html (adds window.__d for tests).
set -e
cd "$(dirname "$0")/src"
python3 patch.py >/dev/null
python3 - <<'PY'
import re
s=open('index.html').read();t=open('../vendor/three.min.js').read()
# three's UUIDs must not draw from Math.random: floors are generated from a seeded Math.random
t='var __R0=Math.random;'+re.sub(r'function ct\(\)\{[^}]*\}',lambda m:m.group(0).replace('Math.random()','__R0()'),t,1)
assert '__R0()' in t
s=s.replace('<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>','<script>'+t+'</script>').replace('<title>Ashveil Combat Test</title>','<title>残火の塔 討伐</title>')
open('../dist/index.html','w').write(s);open('../dist/dbg.html','w').write(s.replace('requestAnimationFrame(loop);\n}\n</script>','window.__d=k=>eval(k);//DBG\nrequestAnimationFrame(loop);\n}\n</script>'))
PY
rm -f index.html
echo built dist/index.html
