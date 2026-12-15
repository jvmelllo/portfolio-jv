"""Gera src/dados/controle-financeiro.json a partir do app Controle Financeiro, sem banco de dados.

Roda o scripts/gerar_dados_demo.py do próprio app (semente 2026) com um "repositório" falso que só anota
o que seria gravado, e fixa a data em 30/11/2026 para os seis meses saírem completos.

Uso, de dentro desta pasta:  python scripts/gerar-dados-financeiro.py CAMINHO/DO/controle-financeiro
"""
import sys, types, json, datetime as dt
from pathlib import Path
REPO=sys.argv[1] if len(sys.argv) > 1 else '../controle-financeiro'
SAIDA=Path(__file__).resolve().parent.parent / 'src' / 'dados' / 'controle-financeiro.json'
sys.path.insert(0, REPO)
reg={'transacoes':[], 'categorias':{}, 'orcamentos':[], 'metas':[], 'aportes':[]}
falso=types.ModuleType('src.database.repositories')
def criar_conta(*a, **k): return 1
def criar_categoria(nome, tipo): i=len(reg['categorias'])+1; reg['categorias'][i]=(nome,tipo); return i
def inserir_transacao(dia, valor, tipo, cat, conta, desc, forma): reg['transacoes'].append((dia, valor, tipo, reg['categorias'][cat][0]))
def definir_orcamento(cat, mes, limite): reg['orcamentos'].append((reg['categorias'][cat][0], mes, limite))
def criar_meta(*a, **k): reg['metas'].append(a); return len(reg['metas'])
def inserir_aporte(*a): reg['aportes'].append(a)
for f in [criar_conta, criar_categoria, inserir_transacao, definir_orcamento, criar_meta, inserir_aporte]: setattr(falso, f.__name__, f)
pacote=types.ModuleType('src.database'); pacote.repositories=falso
con=types.ModuleType('src.database.connection'); con.get_cursor=None
sys.modules.update({'src.database': pacote, 'src.database.repositories': falso, 'src.database.connection': con})
import importlib.util
spec=importlib.util.spec_from_file_location('gerador', f'{REPO}/scripts/gerar_dados_demo.py')
g=importlib.util.module_from_spec(spec); spec.loader.exec_module(g)
HOJE=dt.date(2026,11,30)
class Data(dt.date):
    @classmethod
    def today(cls): return HOJE
g.date=Data
total=g.gerar()
meses=[f'{a:04d}-{m:02d}' for a,m in g.ultimos_meses(hoje=HOJE)]
saida={'_origem': 'Gerado pelo scripts/gerar_dados_demo.py do repositório jvmelllo/controle-financeiro (semente 2026), com a data fixada em 30/11/2026. Valores em centavos. Dados fictícios.',
 'meses':[]}
for mes in meses:
    t=[x for x in reg['transacoes'] if x[0].strftime('%Y-%m')==mes]
    por={}
    for d,v,tipo,c in t:
        if tipo=='saida': por[c]=por.get(c,0)+v
    saida['meses'].append({'mes':mes,'entradas':sum(v for d,v,tp,c in t if tp=='entrada'),'saidas':sum(por.values()),
        'gastos':[{'categoria':c,'total':v} for c,v in sorted(por.items(), key=lambda x:-x[1])]})
ultimo=meses[-1]
gastos_ult={x['categoria']:x['total'] for x in saida['meses'][-1]['gastos']}
saida['orcamento']={'mes':ultimo,'itens':sorted([{'categoria':c,'limite':l,'gasto':gastos_ult.get(c,0)} for c,m,l in reg['orcamentos'] if m==ultimo], key=lambda i:-i['gasto']/i['limite'])}
json.dump(saida, open(SAIDA,'w',encoding='utf8'), ensure_ascii=False, indent=2)
print(total,'transações')
for m in saida['meses']: print(m['mes'], m['entradas']/100, m['saidas']/100, [(x['categoria'],x['total']/100) for x in m['gastos'][:3]])
for i in saida['orcamento']['itens']: print(i['categoria'], i['gasto']/100, i['limite']/100, round(i['gasto']/i['limite']*100,1))
