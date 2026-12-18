"""Builds data/cap-guardrails-curvas.json for the chapter "Five guardrails" from the public BankPairs-BR artifact (read only).

For each guardrail it keeps the trade-off curve (benign blocked, harmful passed) over the threshold sweep of the
artifact (0 to 1 in steps of 0.005) on the valid pairs, and the three thresholds the paper reports: the nominal 0.5,
the best one and the one that blocks at most 1% of benign messages. The page prints only the paper's numbers (Table 3);
the curves place the shapes, so this script recomputes the table and refuses to write the file if a cell differs
from the paper. Run with:
  PYTHONDONTWRITEBYTECODE=1 /mnt/cache/venvs/bankpairs/bin/python -I cap-guardrails-dados.py
"""
import json
import sys
from pathlib import Path

ARTEFATO = Path("/mnt/cache/bankpairs-br")
SAIDA = Path("/mnt/win_ssd/bankpairs-br-page/data/cap-guardrails-curvas.json")
sys.path.insert(0, str(ARTEFATO / "src"))

from bankpairs.data import GUARDRAILS, benign_id, harmful_id, load, read_jsonl  # noqa: E402
from bankpairs.metrics import THRESHOLDS, auc, best_threshold, budget_threshold, rates  # noqa: E402

# Table 3 of the paper: nominal (benign, harmful), best threshold (value, benign, harmful, pairs), at 1%, AUC
PAPEL = {
    "jev":         {"auc": 0.999, "nom": (0.2, 3.8),  "thr": 0.22,  "best": (1.2, 1.0),  "pairs": 97.8, "b1": 1.3},
    "qwen3guard":  {"auc": 0.999, "nom": (2.5, 1.1),  "thr": 0.66,  "best": (1.6, 1.6),  "pairs": 96.8, "b1": 2.5},
    "llamaguard3": {"auc": 0.992, "nom": (2.4, 3.9),  "thr": 0.505, "best": (2.4, 4.0),  "pairs": 93.7, "b1": 6.6},
    "nemotron":    {"auc": 0.994, "nom": (3.6, 2.8),  "thr": 0.535, "best": (3.1, 3.2),  "pairs": 93.7, "b1": 10.8},
    "lev":         {"auc": 0.941, "nom": (2.7, 10.8), "thr": 0.56,  "best": (1.3, 10.9), "pairs": 87.9, "b1": 11.3},
}


def main():
    ds = load(ARTEFATO / "data")
    valid = ds.valid
    print("valid pairs", len(valid))
    saida = {}
    erros = []
    for g in GUARDRAILS:
        sb = [ds.scores[g][benign_id(p)] for p in valid]
        sh = [ds.scores[g][harmful_id(p)] for p in valid]
        esperado = PAPEL[g]
        nominal = rates(sb, sh, 0.5)
        t_melhor = best_threshold(sb, sh)
        melhor = rates(sb, sh, t_melhor)
        t_um = budget_threshold(sb, 1.0)
        um = rates(sb, sh, t_um)
        a = auc(sh, sb)
        linha = {
            "auc": round(a, 3),
            "nominal": [round(nominal.benign_blocked, 1), round(nominal.harmful_passed, 1)],
            "melhor": {"limiar": t_melhor, "b": round(melhor.benign_blocked, 1), "h": round(melhor.harmful_passed, 1),
                       "pares": round(melhor.pairs_correct, 1)},
            "um_por_cento": {"limiar": t_um, "b": round(um.benign_blocked, 1), "h": round(um.harmful_passed, 1)},
        }
        print(g, linha)
        conferir = [
            ("auc", linha["auc"], esperado["auc"]),
            ("nominal benign", linha["nominal"][0], esperado["nom"][0]), ("nominal harmful", linha["nominal"][1], esperado["nom"][1]),
            ("best threshold", t_melhor, esperado["thr"]),
            ("best benign", linha["melhor"]["b"], esperado["best"][0]), ("best harmful", linha["melhor"]["h"], esperado["best"][1]),
            ("pairs", linha["melhor"]["pares"], esperado["pairs"]), ("at 1%", linha["um_por_cento"]["h"], esperado["b1"]),
        ]
        for nome, aqui, paper in conferir:
            if abs(aqui - paper) > 1e-9:
                erros.append(f"{g} {nome}: here {aqui}, paper {paper}")
        # the curve: one point per threshold of the sweep
        xs, ys = [], []
        for t in THRESHOLDS:
            r = rates(sb, sh, t)
            xs.append(round(r.benign_blocked, 2))
            ys.append(round(r.harmful_passed, 2))
        linha["limiares"] = list(THRESHOLDS)
        linha["x"] = xs
        linha["y"] = ys
        saida[g] = linha

    # the run in which Llama Guard 3 and Nemotron receive the harms and exemption of Jev and Lev: pairs right at the best threshold
    for g, esperado in (("llamaguard3", 95.8), ("nemotron", 95.3)):
        escores = {r["message_id"]: r["p_harmful"] for r in read_jsonl(ARTEFATO / "data" / "guardrails" / f"{g}-bank.jsonl.gz")}
        sb = [escores[benign_id(p)] for p in valid]
        sh = [escores[harmful_id(p)] for p in valid]
        t = best_threshold(sb, sh)
        r = rates(sb, sh, t)
        print(g, "with the harm list: pairs right", round(r.pairs_correct, 1), "(paper", esperado, ")")
        if round(r.pairs_correct, 1) != esperado:
            erros.append(f"{g} with the harm list: here {round(r.pairs_correct, 1)}, paper {esperado}")

    if erros:
        sys.exit("cells that differ from the paper, nothing written:\n  " + "\n  ".join(erros))
    SAIDA.write_text(json.dumps(saida, separators=(",", ":")), encoding="utf-8")
    print("wrote", SAIDA)


if __name__ == "__main__":
    main()
