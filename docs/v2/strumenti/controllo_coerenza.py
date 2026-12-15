"""Controllo di coerenza di docs/v2, eseguito dal thread 0 «Orchestratore».

Uso, dalla radice del repository Doc_EltHub_v2:

    python docs/v2/strumenti/controllo_coerenza.py

Non modifica nessun file. Segnala:
  1. regole R-… citate ma non definite in SPECIFICA.md, o definite due volte;
  2. regole definite fuori ordine numerico nella stessa famiglia (es. R-AUD-5 prima di R-AUD-4);
  3. verbali ancora «da riportare»;
  4. righe di SPECIFICA.md §17 non assegnate a nessun thread, o a più di uno, in INDICE_THREAD.md §4;
  5. date di «Stato:» dei file principali e cruscotto più vecchio di un verbale.

Codice di uscita 0 se non ci sono errori, 1 altrimenti (gli avvisi non contano).
"""

from __future__ import annotations

import re
import sys
from datetime import date
from pathlib import Path

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")  # console di Windows

DOCS = Path(__file__).resolve().parent.parent
RULE = r"R-[A-Z]+-\d+[a-z]?"
DATE = r"(\d{2})/(\d{2})/(\d{4})"

errori: list[str] = []
avvisi: list[str] = []


def leggi(nome: str) -> str:
    return (DOCS / nome).read_text(encoding="utf-8")


def sezione(testo: str, titolo_regex: str) -> str:
    """Testo dalla riga di titolo indicata fino al titolo successivo dello stesso livello."""
    m = re.search(rf"^(#+) {titolo_regex}.*$", testo, re.M)
    if not m:
        return ""
    livello = len(m.group(1))
    resto = testo[m.end():]
    fine = re.search(rf"^#{{1,{livello}}} ", resto, re.M)
    return resto[: fine.start()] if fine else resto


def chiave(regola: str) -> tuple[str, int, str]:
    m = re.fullmatch(r"(R-[A-Z]+)-(\d+)([a-z]?)", regola)
    return m.group(1), int(m.group(2)), m.group(3)


def data(testo: str) -> date | None:
    m = re.search(rf"^Stato:\D*{DATE}", testo, re.M)
    return date(int(m.group(3)), int(m.group(2)), int(m.group(1))) if m else None


# 1–2. Regole definite e citate -------------------------------------------------
spec = leggi("SPECIFICA.md")
definizioni = re.findall(rf"^\s*[-*]\s+\*\*({RULE})\b", spec, re.M)
definite = set(definizioni)
for r in sorted({r for r in definizioni if definizioni.count(r) > 1}):
    errori.append(f"{r} è definita più di una volta in SPECIFICA.md")

ultima: dict[str, tuple[int, str]] = {}
for r in definizioni:
    fam, num, suf = chiave(r)
    if fam in ultima and (num, suf) < ultima[fam]:
        avvisi.append(f"{r} è definita dopo {fam}-{ultima[fam][0]}{ultima[fam][1]}: ordine da sistemare")
    ultima[fam] = max(ultima.get(fam, (num, suf)), (num, suf))

file_attivi = [p for p in DOCS.glob("*.md") if p.name not in {"STORICO_DECISIONI.md", "PROMPT_SESSIONE_2.md"}]
file_attivi += [p for p in (DOCS / "verbali").glob("*.md") if p.name != "README.md"]
for p in sorted(file_attivi):
    citate = set(re.findall(RULE, p.read_text(encoding="utf-8")))
    for r in sorted(citate - definite):
        errori.append(f"{p.relative_to(DOCS)} cita {r}, che non è definita in SPECIFICA.md")

# 3. Verbali da riportare --------------------------------------------------------
verbali = sorted(p for p in (DOCS / "verbali").glob("*.md") if p.name != "README.md")
da_riportare = []
for p in verbali:
    stato = re.search(r"^Stato:\s*(.*)$", p.read_text(encoding="utf-8"), re.M)
    if not stato:
        avvisi.append(f"verbali/{p.name} non ha la riga «Stato:»")
    elif stato.group(1).strip().lower().startswith("da riportare"):
        da_riportare.append(p.name)

# 4. Righe di §17 e thread ------------------------------------------------------
righe17 = []
for riga in sezione(spec, r"17\.").splitlines():
    celle = [c.strip() for c in riga.strip().strip("|").split("|")]
    if riga.startswith("|") and len(celle) > 1 and celle[0] not in {"Rif.", ""} and not set(celle[0]) <= set("-: "):
        righe17.append(celle[0])

indice = leggi("INDICE_THREAD.md")
assegnate: dict[str, list[str]] = {}
for riga in sezione(indice, r"4\.").splitlines():
    m = re.match(r"\|\s*(\d+)\s*\|", riga)
    if not m:
        continue
    ultima_cella = riga.strip().strip("|").split("|")[-1]
    for voce in re.findall(r"`([^`]+)`", ultima_cella):
        assegnate.setdefault(voce, []).append(m.group(1))

for voce in righe17:
    thread = assegnate.get(voce, [])
    if not thread:
        errori.append(f"§17 «{voce}» non è assegnata a nessun thread in INDICE_THREAD.md §4")
    elif len(thread) > 1:
        errori.append(f"§17 «{voce}» è assegnata a più thread: {', '.join(thread)}")
for voce in sorted(set(assegnate) - set(righe17)):
    errori.append(f"INDICE_THREAD.md §4 assegna «{voce}», che non è una riga di SPECIFICA.md §17")

# 5. Date ------------------------------------------------------------------------
date_stato = {nome: data(leggi(nome)) for nome in ("SPECIFICA.md", "CRUSCOTTO.md")}
for nome, d in date_stato.items():
    if d is None:
        avvisi.append(f"{nome} non ha una riga «Stato: GG/MM/AAAA»")
ultimo_verbale = None
for p in verbali:
    m = re.match(r"(\d{4})-(\d{2})-(\d{2})_", p.name)
    if m:
        d = date(int(m.group(1)), int(m.group(2)), int(m.group(3)))
        ultimo_verbale = max(ultimo_verbale or d, d)
cruscotto = date_stato.get("CRUSCOTTO.md")
if cruscotto and ultimo_verbale and ultimo_verbale > cruscotto:
    avvisi.append(f"CRUSCOTTO.md è fermo al {cruscotto:%d/%m/%Y}, ma c'è un verbale del {ultimo_verbale:%d/%m/%Y}")

# Rapporto -----------------------------------------------------------------------
print("Controllo di coerenza di docs/v2")
print(f"  regole definite: {len(definite)}; righe aperte in §17: {len(righe17)}; verbali: {len(verbali)}")
for nome, d in date_stato.items():
    print(f"  {nome}: stato al {d:%d/%m/%Y}" if d else f"  {nome}: stato senza data")
print()
print("Verbali da riportare:", ", ".join(da_riportare) if da_riportare else "nessuno")
print()
for titolo, elenco in (("ERRORI", errori), ("AVVISI", avvisi)):
    print(f"{titolo}: {len(elenco)}")
    for voce in elenco:
        print(f"  - {voce}")
sys.exit(1 if errori else 0)
