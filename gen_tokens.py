import json,re
t=json.load(open('/home/claude/ds23/project/tokens.json'))
prims={};light=[];dark=[]
for tok in t['color']['tokens']:
    v=tok['value']
    if 'dark' not in v: prims[tok['name']]=v['light']
def res(x):
    m=re.fullmatch(r'\{(.+)\}',x); return prims[m.group(1)] if m else x
for tok in t['color']['tokens']:
    v=tok['value']
    if 'dark' in v:
        light.append(f"--{tok['name']}:{res(v['light'])}"); dark.append(f"--{tok['name']}:{res(v['dark'])}")
for fam in ['shadow']:
    for tok in t[fam]['tokens']:
        v=tok['value']
        if isinstance(v,dict): light.append(f"--{tok['name']}:{v['light']}"); dark.append(f"--{tok['name']}:{v.get('dark',v['light'])}")
        else: light.append(f"--{tok['name']}:{v}")
common=[f"--{k}:{v}" for k,v in prims.items()]
for fam in ['spacing','radius','duration','easing']:
    for tok in t[fam]['tokens']: common.append(f"--{tok['name']}:{tok['value']}")
L=';'.join(light);D=';'.join(dark)
css=f""":root{{{';'.join(common)}}}
:root,[data-theme=light]{{color-scheme:light;{L}}}
[data-theme=dark]{{color-scheme:dark;{D}}}
@media (prefers-color-scheme:dark){{:root:not([data-theme=light]){{color-scheme:dark;{D}}}}}
"""
open('site/tokens.css','w').write(css); print(len(css), len(light), len(dark))
