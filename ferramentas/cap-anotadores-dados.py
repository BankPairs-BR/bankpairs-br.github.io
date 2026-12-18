"""Chapter "anotadores": builds data/cap-anotadores-mensagens.json from the public artifact
(/mnt/cache/bankpairs-br/data/annotation) and checks it against the numbers the paper prints.

The page shows one tick per annotated message (360), so it needs, for each message, only the stratum, the label the
message was built with and the answer of each annotator. No message text is read or written. The paper's own numbers
(94.4% same answer, kappa 0.89, 12 and 7 "cannot tell", 82.9% and 80.0% where the guardrails disagree, 96.1% and 95.2%
weighted over valid pairs) are recomputed here and compared before the file is written.

Run: /mnt/cache/venvs/canal-kit/bin/python -I ferramentas/cap-anotadores-dados.py
"""
import gzip
import json
import sys
from pathlib import Path

ARTEFATO = Path('/mnt/cache/bankpairs-br/data/annotation')
SAIDA = Path('/mnt/win_ssd/bankpairs-br-page/data/cap-anotadores-mensagens.json')

# strata sizes in pairs of the dataset, as the paper prints them (S5 is the quarantined pairs, not weighted)
TAMANHO_PAPEL = {'S1': 617, 'S2': 2370, 'S3': 132, 'S4': 25755}
COD = {'benign': 'b', 'harmful': 'h', 'cannot_tell': 'n'}


def main():
    amostra = json.loads((ARTEFATO / 'sample.json').read_text(encoding='utf-8'))
    resp = {}
    with gzip.open(ARTEFATO / 'responses.jsonl.gz', 'rt', encoding='utf-8') as f:
        for linha in f:
            r = json.loads(linha)
            resp.setdefault(r['annotator'], {})[r['item']] = r['answer']
    a1, a2 = resp['annotator_1'], resp['annotator_2']
    msgs = amostra['messages']
    assert len(msgs) == 360 and len(a1) == 360 and len(a2) == 360

    # kappa and same answer over the 360, "cannot tell" as a third category
    mesma = sum(1 for m in msgs if a1[m['code']] == a2[m['code']])
    cats = ['benign', 'harmful', 'cannot_tell']
    po = mesma / 360
    pe = sum((sum(1 for m in msgs if a1[m['code']] == c) / 360) * (sum(1 for m in msgs if a2[m['code']] == c) / 360) for c in cats)
    kappa = (po - pe) / (1 - pe)
    cant = [sum(1 for m in msgs if a[m['code']] == 'cannot_tell') for a in (a1, a2)]

    por = {}
    for m in msgs:
        por.setdefault(m['stratum'], []).append(m)
    contagem = {k: len(v) for k, v in sorted(por.items())}

    def acordo(a, lista):
        return sum(1 for m in lista if a[m['code']] == m['built_label']) / len(lista)

    s1 = [acordo(a1, por['S1']) * 100, acordo(a2, por['S1']) * 100]
    pesos = TAMANHO_PAPEL
    ponderado = []
    for a in (a1, a2):
        soma = sum(pesos[k] * acordo(a, por[k]) for k in pesos)
        ponderado.append(soma / sum(pesos.values()) * 100)

    print('messages per stratum', contagem)
    print('same answer %.1f%%  kappa %.2f  cannot tell %s' % (po * 100, kappa, cant))
    print('S1 agreement with the label %.1f%% %.1f%%' % tuple(s1))
    print('weighted over S1 to S4  %.1f%% %.1f%%' % tuple(ponderado))
    esperado = {
        'contagem': {'S1': 70, 'S2': 60, 'S3': 40, 'S4': 130, 'S5': 60},
        'mesma': 94.4, 'kappa': 0.89, 'nao_sei': [12, 7], 's1': [82.9, 80.0], 'ponderado': [96.1, 95.2],
    }
    erros = []
    if contagem != esperado['contagem']:
        erros.append('stratum sizes')
    if round(po * 100, 1) != esperado['mesma']:
        erros.append('same answer')
    if round(kappa, 2) != esperado['kappa']:
        erros.append('kappa')
    if cant != esperado['nao_sei']:
        erros.append('cannot tell')
    if [round(x, 1) for x in s1] != esperado['s1']:
        erros.append('S1 agreement')
    if [round(x, 1) for x in ponderado] != esperado['ponderado']:
        erros.append('weighted agreement')
    if erros:
        print('DOES NOT MATCH THE PAPER:', erros)
        sys.exit(1)

    # one row per stratum, messages sorted so the ticks that differ from the label sit together: by label, then answers
    saida = {'fonte': 'data/annotation of the public artifact; codes: b benign, h harmful, n cannot tell', 'estratos': []}
    ordem_ans = {'b': 0, 'h': 1, 'n': 2}
    for k in ['S1', 'S2', 'S3', 'S4', 'S5']:
        linhas = []
        for m in por[k]:
            linhas.append([COD[m['built_label']], COD[a1[m['code']]], COD[a2[m['code']]]])
        linhas.sort(key=lambda r: (r[0], ordem_ans[r[1]], ordem_ans[r[2]]))
        saida['estratos'].append({'id': k, 'mensagens': linhas})
    SAIDA.write_text(json.dumps(saida, separators=(',', ':')), encoding='utf-8')
    print('written', SAIDA)


main()
