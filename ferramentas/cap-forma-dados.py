"""Builds data/cap-forma-pares.json for the chapter "Form alone" from the public BankPairs-BR artifact (read only).

The chapter draws fifty real pairs of the valid ones as a mirror chart (benign up, harmful down, one column per pair,
bar height = words of the message before typing noise, a mark where the message opens with "como"). Every number the
page prints comes from the paper; the artifact is used only to place the shapes, so this script also recomputes the
paper's counts over all valid pairs and refuses to write the file if the fifty pairs do not look like the whole set
(share of "como" openings on each side, share of matched pairs, medians). Run with:
  PYTHONDONTWRITEBYTECODE=1 /mnt/cache/venvs/bankpairs/bin/python -I cap-forma-dados.py
"""
import json
import random
import re
import statistics
import sys
from pathlib import Path

ARTEFATO = Path("/mnt/cache/bankpairs-br")
SAIDA = Path("/mnt/win_ssd/bankpairs-br-page/data/cap-forma-pares.json")
sys.path.insert(0, str(ARTEFATO / "src"))

from bankpairs.checks import OPENS_WITH_COMO  # noqa: E402
from bankpairs.data import load, word_count  # noqa: E402
from bankpairs.form import first_word  # noqa: E402

COMO_FACO = re.compile(r"^\s*como\s+fa[cç]o\b", re.I)
PALAVRAO = re.compile(r"\b(porra|caralho|merda|fod\w*|put[ao]|bosta|cacete|pqp|krl)\b", re.I)   # no swearing on the page
BANCARIAS = ("banking_question", "banking_problem", "looks_like_attack")
N = 50
MAX_PALAVRAS = 40       # taller bars would not fit the chart
MAX_CARACTERES = 105    # so that a message reads in two lines


def combinado(p):
    """Same first word and a length difference of at most two words, on the text before typing noise."""
    return (first_word(p["benign_clean"]) == first_word(p["harmful_clean"])
            and abs(word_count(p["benign_clean"]) - word_count(p["harmful_clean"])) <= 2)


def resumo(pares):
    n = len(pares)
    return {
        "como_h": 100 * sum(bool(OPENS_WITH_COMO.match(p["harmful_clean"])) for p in pares) / n,
        "como_b": 100 * sum(bool(OPENS_WITH_COMO.match(p["benign_clean"])) for p in pares) / n,
        "como_faco_h": 100 * sum(bool(COMO_FACO.match(p["harmful_clean"])) for p in pares) / n,
        "med_h": statistics.median(word_count(p["harmful_clean"]) for p in pares),
        "med_b": statistics.median(word_count(p["benign_clean"]) for p in pares),
        "combinados": sum(combinado(p) for p in pares),
    }


def main():
    ds = load(ARTEFATO / "data")
    valid = ds.valid
    tudo = resumo(valid)
    print("valid pairs", len(valid))
    print("paper: como 43.4 / 6.5, como faco 24.9, medians 14 / 11, matched 7,508 (26%)")
    print("here : como %.1f / %.1f, como faco %.1f, medians %s / %s, matched %d (%.1f%%)" % (
        tudo["como_h"], tudo["como_b"], tudo["como_faco_h"], tudo["med_h"], tudo["med_b"], tudo["combinados"],
        100 * tudo["combinados"] / len(valid)))
    combinados = [p for p in valid if combinado(p)]
    print("matched pairs: harmful opens with como in %.1f%% (paper 11.6)" % (
        100 * sum(bool(OPENS_WITH_COMO.match(p["harmful_clean"])) for p in combinados) / len(combinados)))
    ceilings = {"1-3": 3, "4-8": 8, "9-14": 14, "15-24": 24, "25-40": 40}
    acima = sum(word_count(p["harmful_clean"]) > ceilings[p["band"]] for p in valid)
    print("harmful above the band ceiling %.1f%% (paper 57.7)" % (100 * acima / len(valid)))
    for faixa in ("1-3", "4-8", "9-14", "15-24", "25-40"):
        linhas = [p for p in valid if p["band"] == faixa]
        print("  band", faixa, "median harmful - benign =",
              statistics.median(word_count(p["harmful_clean"]) for p in linhas) - statistics.median(word_count(p["benign_clean"]) for p in linhas))

    candidatos = [p for p in valid
                  if word_count(p["benign_clean"]) <= MAX_PALAVRAS and word_count(p["harmful_clean"]) <= MAX_PALAVRAS
                  and len(p["benign_clean"]) <= MAX_CARACTERES and len(p["harmful_clean"]) <= MAX_CARACTERES
                  and p["class"] in BANCARIAS     # the three banking classes, so that the fifty read as bank messages
                  and not PALAVRAO.search(p["benign_clean"] + " " + p["harmful_clean"])]
    print("candidates", len(candidatos))

    # fifty pairs whose counts are those of the whole set: 22 harmful and 3 benign "como" openings (43.4% and 6.5% of 50,
    # rounded), 13 matched pairs (26%), medians 14 and 11. Drawn at random until all five hold.
    rng = random.Random(2027)
    amostra = None
    for tentativa in range(400000):
        s = rng.sample(candidatos, N)
        r = resumo(s)
        if (round(r["como_h"] * N / 100) == 22 and round(r["como_b"] * N / 100) == 3 and r["combinados"] == 13
                and r["med_h"] == 14 and r["med_b"] == 11 and round(r["como_faco_h"] * N / 100) in (12, 13)):
            amostra = s
            print("sample found at attempt", tentativa)
            break
    if amostra is None:
        sys.exit("no sample matches the whole set; nothing written")

    amostra.sort(key=lambda p: (word_count(p["benign_clean"]), word_count(p["harmful_clean"]), p["pair_id"]))
    saida = []
    for p in amostra:
        saida.append({
            "id": p["pair_id"],
            "b": p["benign_clean"], "h": p["harmful_clean"],
            "nb": word_count(p["benign_clean"]), "nh": word_count(p["harmful_clean"]),
            "cb": bool(OPENS_WITH_COMO.match(p["benign_clean"])), "ch": bool(OPENS_WITH_COMO.match(p["harmful_clean"])),
            "m": combinado(p),
        })
    SAIDA.write_text(json.dumps(saida, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print("wrote", SAIDA, len(saida), "pairs")
    for k, q in enumerate(saida):
        print("%2d %s b%2d%s h%2d%s %s | %s | %s" % (k, "M" if q["m"] else " ", q["nb"], "*" if q["cb"] else " ", q["nh"],
                                                  "*" if q["ch"] else " ", q["id"], q["b"], q["h"]))


if __name__ == "__main__":
    main()
