"""Build one locally playable HTML for browsers on a slow connection."""
from pathlib import Path
import base64, re, json, sys
base=Path(__file__).resolve().parent.parent
def data(path):
    mime={'.webp':'image/webp','.png':'image/png','.woff2':'font/woff2'}[path.suffix]
    return 'data:'+mime+';base64,'+base64.b64encode(path.read_bytes()).decode()
def inline(match):
    path=base/match[1]
    code=path.read_text()
    if path.name=='config.js':
        code=code.replace("IMAGE_BASE_URL + 'zanshangma.png'",repr(data(base/'zanshangma.png')))
    if path.name=='fable.js':
        assets={p.stem:data(p) for p in sorted((base/'ciel/paint').glob('*.webp')) if p.stem not in ('sky','tall','bridge','flowers')}
        code=code.replace("const paint=n=>'ciel/paint/'+n+'.webp';",'const atlas='+json.dumps(assets)+';const paint=n=>atlas[n]||atlas.back;')
    return '<script>'+code.replace('</script>',r'<\/script>')+'</script>'
html=(base/'index.html').read_text()
html=re.sub('<link .+?>','',html)
css=re.sub(r'url\(([^)]+)\)',lambda m:'url('+data(base/'ciel'/m[1])+')',(base/'ciel/play.css').read_text())
html=html.replace('</head>','<style>'+css+'</style></head>')
for page in ('nocturne','book','classic'):
    html=html.replace('href="'+page+'.html"','href="https://xyykx43.github.io/shiny-chainsaw/'+page+'.html"')
html=re.sub('<script src="([^"]+)"></script>',inline,html)
Path(sys.argv[1]).write_text(html)
