from pathlib import Path
import re

root=Path(__file__).resolve().parent.parent
source=(root/'first.html').read_text()
logic=(root/'.impeccable/first-source.js').read_text()
logic=logic.replace("const KEY='pousada-demo-v2';","const KEY='pousada-recepcao-v7';")
logic=logic.replace("if(S.authenticated==null)S.authenticated=true;\npersist();render();",'')
ui=(root/'.impeccable/redesign-ui.js').read_text()
css='\n'.join(re.findall(r'<style[^>]*>(.*?)</style>',source,re.S))
css+='\n'+(root/'.impeccable/redesign.css').read_text()
body=source[source.index('<body>'):source.index('</body>')+7]
body=body.replace('13/10/2026 · 10:00 · Fortaleza','13/10/2026 · 10:00').replace('Dados e integrações simulados','Demonstração · dados fictícios')
html='''<!doctype html>
<html lang="pt-BR"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#1E5F91"><title>Magia do Verde · Recepção</title><style>'''+css+'''</style></head>'''+body.replace('</body>','<script>\n'+logic+'\n'+ui+'\nif(S.authenticated==null)S.authenticated=true;\npersist();render();\n</script>\n</body>')+'</html>'
(root/'docs').mkdir(exist_ok=True)
(root/'docs/recepcao.html').write_text(html)
print('docs/recepcao.html:',len(html.encode()),'bytes; local standalone application')
