"""The short whiteboard drawing of each project that has a demo.

    python3 tools/boards.py            writes assets/arch/<slug>-overview.svg for all
    python3 tools/boards.py crm        only the ones named
"""
import os
import sys

from board import Board

B = []

# ---------------------------------------------------------------- CRM Agent Stack
b = Board("crm-agent-stack", "CRM Agent Stack",
          "From customer records to a reviewed retention plan: facts and a churn model first, agents on top, and a second person approves.",
          h=604, facts=[("10", "console pages"), ("3", "roles"), ("0", "keys or paid APIs needed")],
          foot=(276, 960, 524, 560))
b.region(24, 84, 952, 124, "Facts, built offline", "green")
b.node("etl", 130, 158, "ETL pipeline", "validates, then loads")
b.node("db", 360, 158, "SQLite", "customers + history", "store")
b.node("model", 580, 158, "Churn model", "logistic regression", "model")
b.node("kb", 800, 158, "Playbooks", "3 retention guides", "store")
b.region(24, 224, 212, 356, "Console and API", "blue")
b.node("api", 130, 300, "FastAPI", "sign-in, 3 roles")
b.node("ui", 130, 412, "Web console", "Streamlit", "io", w=150)
b.node("ok", 130, 522, "Approval", "by a second person", "check", w=184)
b.region(260, 224, 716, 250, "One analysis", "orange", right=True)
b.node("sql", 360, 300, "SQL agent", "customer facts")
b.node("ml", 580, 300, "ML agent", "churn risk")
b.node("know", 800, 300, "Knowledge agent", "matching advice")
b.node("rep", 360, 412, "Report", "plan + evidence", "io")
b.node("rev", 580, 412, "Reviewer", "checks the plan", "check", w=156)
b.node("rec", 800, 412, "Recommendation", "rules first, LLM optional", "model")
b.arrow("etl", "db", "loads")
b.arrow("db", "model", "trains")
b.arrow("db", "sql", "read-only", lt=0.29)
b.arrow("model", "ml")
b.arrow("kb", "know")
b.arrow("ui", "api", "request")
b.arrow("api", "sql", "customer ID")
b.arrow("sql", "rec", "facts + risk + advice", s="b", e="t", eo=-34, via=[(360, 356), (766, 356)], lseg=1, lt=0.27)
b.arrow("ml", "rec", s="b", e="t", eo=-34, via=[(580, 356), (766, 356)])
b.arrow("know", "rec")
b.arrow("rec", "rev", "plan")
b.arrow("rev", "rep", "verdict")
b.arrow("rep", "ui", "answer")
b.arrow("ui", "ok", "sent for approval", dash=True)
B.append(b)

# ---------------------------------------------------------------- GPU inference benchmark
b = Board("gpu-bench", "GPU Inference Benchmark",
          "The same model on six GPUs, 1 to 64 people asking at once, every request timed.",
          h=578, facts=[("6", "GPUs"), ("324", "benchmark cells"), ("623 → 7,992", "tokens/s at 64 users, L4 → H200")])
b.region(24, 84, 192, 432, "Where it runs", "blue")
b.node("aws", 120, 215, "AWS launcher", "L4 · A10G · L40S")
b.node("slurm", 120, 385, "Slurm jobs", "A40 · A100 · H200")
b.region(236, 84, 740, 290, "On the GPU node", "orange")
b.node("run", 335, 245, "Plan runner", "one plan per card")
b.node("load", 555, 245, "Load generator", "1 to 64 users at once")
b.node("vllm", 800, 185, "vLLM server", "3 models", "model", w=170)
b.node("hf", 800, 305, "Transformers baseline", "Hugging Face, 1 model", "model")
b.node("smi", 555, 330, "GPU sampler", "nvidia-smi, every 0.5 s")
b.region(236, 392, 740, 124, "Results", "green", right=True)
b.node("raw", 335, 458, "Raw records", "JSONL", "store", w=140)
b.node("sum", 570, 458, "Summaries", "5 CSV tables")
b.node("site", 810, 458, "Explainer site", "7 pages", "io", w=150)
b.arrow("aws", "run", eo=-10, mid=0.5)
b.arrow("slurm", "run", eo=10, mid=0.5)
b.arrow("run", "load", "drives")
b.arrow("run", "vllm", "starts and stops the servers", s="t", e="t", via=[(335, 138), (800, 138)])
b.arrow("load", "vllm", "same prompts", mid=0.45, lseg=1, lt=0.5)
b.arrow("load", "hf", mid=0.45)
b.arrow("smi", "run", "GPU stats", s="l", e="b", eo=24)
b.arrow("run", "raw", "one line per request", s="b", e="t", so=-14, eo=-14, lt=0.77)
b.arrow("raw", "sum", "summarise")
b.arrow("sum", "site", "builds")
B.append(b)

# ---------------------------------------------------------------- CareMatch
b = Board("carematch", "CareMatch",
          "A care service and a place in India go in; up to three facilities come out, each with the sentence the suggestion rests on.",
          h=672, facts=[("38/38", "golden queries pass"), ("249/249", "quotes verbatim")])
b.region(24, 84, 202, 526, "What goes in", "blue")
b.node("ask", 125, 150, "Service + place", "city, PIN or coordinates", "io")
b.node("pin", 125, 240, "India Post PINs", "165,627 post offices", "store")
b.node("fac", 125, 330, "Facility records", "10,088 facilities", "store")
b.node("nfhs", 125, 566, "NFHS-5 survey", "706 districts", "store")
b.region(250, 84, 726, 300, "For a patient: rules only, no LLM", "orange")
b.node("geo", 360, 195, "Location resolver", "where the patient is")
b.node("ev", 360, 330, "Evidence grader", "strong / moderate / weak")
b.node("rank", 590, 195, "Banded ranker", "25 / 75 / 150 / 300 km")
b.node("chk", 800, 195, "8 checks", "quotes verbatim", "check", w=164)
b.node("app", 800, 330, "Find care app", "up to 3 facilities", "io")
b.region(250, 404, 726, 206, "For planners", "green", right=True)
b.node("lead", 440, 478, "Lead model", "logistic regression", "model")
b.node("gap", 440, 560, "Access gaps", "and a call plan")
b.node("plan", 810, 519, "Planner pages", "maps, call list", "io")
b.arrow("ask", "geo", eo=-12, mid=0.45)
b.arrow("pin", "geo", eo=12, mid=0.45)
b.arrow("fac", "ev", "each claim")
b.arrow("geo", "rank", "distance")
b.arrow("ev", "rank", "evidence", s="r", e="b")
b.arrow("rank", "chk")
b.arrow("chk", "app", "passes")
b.arrow("ev", "lead", s="b", e="t", so=60, eo=-20)
b.arrow("ev", "gap", s="b", e="l", so=-50, eo=-8)
b.arrow("nfhs", "gap", "need", s="r", e="l", eo=6, via=[], lt=0.24)
b.arrow("lead", "plan", "whom to phone", eo=-10, lseg=0, lt=0.56)
b.arrow("gap", "plan", "far from care", eo=10, lseg=0)
B.append(b)

if __name__ == "__main__":
    here = os.path.dirname(os.path.abspath(__file__))
    out = os.path.join(here, "..", "assets", "arch")
    for b in B:
        if sys.argv[1:] and not any(a in b.slug for a in sys.argv[1:]):
            continue
        open(os.path.join(out, b.slug + "-overview.svg"), "w").write(b.svg())
        print("board", b.slug, b.w, b.h)
