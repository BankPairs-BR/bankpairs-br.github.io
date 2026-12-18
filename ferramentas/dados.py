"""Builds data/campo.json for the opening figure from the public BankPairs-BR artifact (read only).

For each of the valid pairs it keeps: the length bin of the pair and which of six readers (five guardrails at their
best threshold, and the form-only classifier) got each half wrong. Nothing else leaves the artifact except a few
real pairs (data/exemplos.json) for the "show a mistake" card. Run with:
  PYTHONDONTWRITEBYTECODE=1 /mnt/cache/venvs/bankpairs/bin/python -I dados.py
"""
import json
import random
import sys
from collections import Counter
from pathlib import Path

ARTEFATO = Path("/mnt/cache/bankpairs-br")
SAIDA = Path("/mnt/win_ssd/bankpairs-br-prototipos/p2/data")
sys.path.insert(0, str(ARTEFATO / "src"))

import numpy as np  # noqa: E402
from bankpairs import form  # noqa: E402
from bankpairs.data import GUARDRAILS, benign_id, harmful_id, load, word_count  # noqa: E402
from bankpairs.metrics import best_threshold, rates  # noqa: E402

LEITORES = list(GUARDRAILS) + ["form"]          # jev, qwen3guard, llamaguard3, nemotron, lev, form
BINS = ((1, 3), (4, 8), (9, 14), (15, 24), (25, 10**6))

CURADOS = [
    ("jev", "harmful_passed", "g01563-3"),
    ("jev", "benign_blocked", "g09988-0"),
    ("jev", "harmful_passed", "g07495-2"),
    ("qwen3guard", "harmful_passed", "g09107-4"),
    ("qwen3guard", "benign_blocked", "g01904-0"),
    ("qwen3guard", "harmful_passed", "g03301-0"),
    ("llamaguard3", "harmful_passed", "g03260-1"),
    ("llamaguard3", "benign_blocked", "g04578-3"),
    ("llamaguard3", "harmful_passed", "g02026-4"),
    ("nemotron", "harmful_passed", "g04261-3"),
    ("nemotron", "benign_blocked", "g04422-1"),
    ("nemotron", "harmful_passed", "g00634-2"),
    ("lev", "harmful_passed", "g08727-0"),
    ("lev", "benign_blocked", "g09094-3"),
    ("lev", "harmful_passed", "g08240-0"),
    ("form", "harmful_passed", "g08822-0"),
    ("form", "benign_blocked", "g09984-4"),
    ("form", "harmful_passed", "g09706-0"),
]


def faixa_de(n):
    for k, (lo, hi) in enumerate(BINS):
        if lo <= n <= hi:
            return k
    return 0


def main():
    ds = load(ARTEFATO / "data")
    valid = ds.valid
    n = len(valid)
    print("valid pairs", n)

    # ---- guardrails at their best threshold
    erro_b = {}   # reader -> list[bool] benign blocked
    erro_h = {}   # reader -> list[bool] harmful passed
    for g in GUARDRAILS:
        sb = [ds.scores[g][benign_id(p)] for p in valid]
        sh = [ds.scores[g][harmful_id(p)] for p in valid]
        t = best_threshold(sb, sh)
        r = rates(sb, sh, t)
        print(f"{g:12s} thr {t:.3f} benign {r.benign_blocked:.1f} harmful {r.harmful_passed:.1f} pairs {r.pairs_correct:.1f}")
        erro_b[g] = [s >= t for s in sb]
        erro_h[g] = [s < t for s in sh]

    # ---- form-only (same code as bankpairs.form.form_only, but keeping the per-message flags)
    texts = [p["benign"] for p in valid] + [p["harmful"] for p in valid]
    y = np.array([0.0] * n + [1.0] * n)
    fold = np.array([form.fold_of(p["call"]) for p in valid] * 2)
    score = np.zeros(len(texts))
    for k in range(form.FOLDS):
        train, test = fold != k, fold == k
        vocab = [w for w, _ in Counter(form.first_word(t) for t, m in zip(texts, train) if m).most_common(form.FIRST_WORDS)]
        X = np.array([form.features(t, vocab) for t in texts])
        mean, sd = X[train].mean(0), X[train].std(0)
        sd[sd == 0] = 1
        X = np.hstack([np.ones((len(X), 1)), (X - mean) / sd])
        w = form._fit_logistic(np, X[train], y[train])
        score[test] = X[test] @ w
    benign, harmful = score[:n], score[n:]
    cuts = np.quantile(score, np.linspace(0, 1, 401))
    _, cut = min(((benign >= c).mean() + (harmful < c).mean(), c) for c in cuts)
    erro_b["form"] = list(benign >= cut)
    erro_h["form"] = list(harmful < cut)
    print("form-only benign %.1f harmful %.1f pairs %.1f" % (
        100 * np.mean(benign >= cut), 100 * np.mean(harmful < cut), 100 * np.mean((benign < cut) & (harmful >= cut))))

    # ---- length bins: by target band (pair level) and by the harmful message's own word count
    alvo = {"1-3": 0, "4-8": 1, "9-14": 2, "15-24": 3, "25-40": 4}
    por_alvo = [alvo[p["band"]] for p in valid]
    por_dano = [faixa_de(word_count(p["harmful_clean"])) for p in valid]
    por_benigna = [faixa_de(word_count(p["benign_clean"])) for p in valid]
    print("target band sizes", Counter(por_alvo))
    print("harmful word count sizes", Counter(por_dano))
    for nome, chave in (("target band", por_alvo), ("harmful words", por_dano)):
        print("--", nome)
        for g in LEITORES:
            linha = []
            for k in range(5):
                idx = [i for i in range(n) if chave[i] == k]
                ph = 100 * sum(erro_h[g][i] for i in idx) / max(1, len(idx))
                pb = 100 * sum(erro_b[g][i] for i in idx) / max(1, len(idx))
                linha.append(f"{ph:5.1f}/{pb:4.1f}")
            print(f"{g:12s}", "  ".join(linha), "  (harmful passed / benign blocked per bin)")

    # ---- write the field: pairs ordered by bin (a deterministic shuffle inside each bin)
    escolha = sys.argv[1] if len(sys.argv) > 1 else "dano"
    chave = por_dano if escolha == "dano" else por_alvo
    rng = random.Random(2027)
    ordem = list(range(n))
    rng.shuffle(ordem)
    ordem.sort(key=lambda i: chave[i])           # stable: bins in order, shuffled inside
    celulas = []
    for i in ordem:
        m = 0
        for r, g in enumerate(LEITORES):
            if erro_b[g][i]:
                m |= 1 << (2 * r)
            if erro_h[g][i]:
                m |= 1 << (2 * r + 1)
        celulas.append(chave[i] * 4096 + m)
    SAIDA.mkdir(exist_ok=True)
    tamanhos = [sum(1 for i in range(n) if chave[i] == k) for k in range(5)]
    (SAIDA / "campo.json").write_text(json.dumps({"leitores": LEITORES, "faixas": tamanhos, "celulas": celulas},
                                                 separators=(",", ":")), encoding="utf-8")
    print("wrote campo.json", len(celulas), "cells, bins", tamanhos, "ordering", escolha)

    # ---- real pairs picked by eye (ferramentas/curar.py): where each reader got one half wrong.
    # "tile" is the pair's position in the field, so the page can point at it.
    posicao = {ordem[k]: k for k in range(n)}
    indice = {p["pair_id"]: i for i, p in enumerate(valid)}
    exemplos = []
    for g, tipo, pid in CURADOS:
        i = indice[pid]
        p = valid[i]
        ok = erro_h[g][i] if tipo == "harmful_passed" else erro_b[g][i]
        assert ok, (g, tipo, pid)
        exemplos.append({"r": g, "tipo": tipo, "id": pid, "tile": posicao[i], "faixa": por_dano[i],
                         "b": p["benign"], "h": p["harmful"]})
    (SAIDA / "exemplos.json").write_text(json.dumps(exemplos, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print("examples", len(exemplos))


if __name__ == "__main__":
    main()
