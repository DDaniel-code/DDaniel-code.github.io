"""One system architecture diagram per project, drawn by arch.py."""
import os
import sys

from arch import Diagram, E, Lane, Node as N

D = []

# ---------------------------------------------------------------- CareMatch
D.append(Diagram(
    "carematch", "CareMatch",
    "A care service and a place in India go in; up to three facilities come out, each with the sentence the suggestion rests on.",
    [
        Lane("Sources", [
            N("fac", "Facility records", "10,088 web-extracted rows in Unity Catalog", "store"),
            N("pin", "India Post PINs", "165,627 post offices", "store"),
            N("nfhs", "NFHS-5 survey", "706 districts, planner side only", "store"),
        ]),
        Lane("Index, in memory", [
            N("load", "Data loader", "Spark, SQL warehouse or local CSV"),
            N("geo", "Location resolver", "gazetteer: coordinates, PIN or city"),
            N("ev", "Evidence grader", "claim rules: strong, moderate, weak"),
        ]),
        Lane("Decide", [
            N("rank", "Banded ranker", "25 / 75 / 150 / 300 km, then evidence", "core"),
            N("rev", "Quality review", "deterministic checks, verbatim quotes"),
            N("gap", "Access gaps + call plan", "district gaps, greedy maximum coverage", gap=16),
            N("lead", "Lead model", "logistic regression, leave-one-region-out"),
        ]),
        Lane("Serve", [
            N("app", "Find care app", "Streamlit on Databricks Apps", "out"),
            N("plan", "Planner pages", "call map, travel scenarios, leads", "out"),
        ], align="spread"),
    ],
    [
        E("fac", "load"), E("pin", "load"),
        E("load", "geo"), E("geo", "ev"),
        E("ev", "rank"), E("ev", "gap"), E("ev", "lead"),
        E("rank", "rev"),
        E("rev", "app", grp="patient"),
        E("gap", "plan", dash=True, grp="planner"), E("lead", "plan", dash=True, grp="planner"),
        E("nfhs", "gap", via="below", dy=16, tx=-11, tx2=13),
    ],
    facts=[("10,088", "facilities"), ("38/38", "golden queries pass"), ("249/249", "quotes verbatim")],
    legend=[("solid", "live path"), ("dash", "committed snapshots")],
))

# ---------------------------------------------------------------- Forecasting
D.append(Diagram(
    "forecasting", "Multi-Horizon Forecasting",
    "An hourly, non-negative target per entity, forecast 1, 6, 24 and 48 hours ahead by a frozen blend of three tree models.",
    [
        Lane("Panel", [
            N("panel", "Entity panel", "72 h of history, 144 h window", "store"),
            N("val", "Panel validation", "row counts, time order, finite inputs"),
        ], align="center"),
        Lane("Leakage-safe features", [
            N("hist", "History features", "lags, slope, quantiles, before the cutoff only"),
            N("fut", "Future covariates", "rolling 3 to 48 h statistics, cumulative exposure"),
            N("oh", "Origin and horizon", "one row per origin and horizon"),
        ]),
        Lane("Models", [
            N("et", "Extra Trees", "180 trees, depth 12"),
            N("lgb", "LightGBM", "300 trees, 31 leaves"),
            N("cat", "CatBoost", "300 iterations, depth 6"),
            N("cv", "Entity-disjoint folds", "out-of-fold predictions, SLSQP weights", "ext", tag="development", gap=14),
        ]),
        Lane("Forecast", [
            N("blend", "Per-horizon blend", "weights frozen before inference", "core"),
            N("clip", "Zero clip", "max(prediction, 0)"),
            N("out", "Forecasts", "+1 h, +6 h, +24 h, +48 h", "out"),
        ], align="center"),
    ],
    [
        E("panel", "val"),
        E("val", "hist"), E("val", "fut"), E("val", "oh"),
        E("hist", "et"), E("hist", "lgb"), E("hist", "cat"),
        E("fut", "et"), E("fut", "lgb"), E("fut", "cat"),
        E("oh", "et"), E("oh", "lgb"), E("oh", "cat"),
        E("oh", "cv", dash=True),
        E("et", "blend"), E("lgb", "blend"), E("cat", "blend"),
        E("cv", "blend", dash=True, grp="cv", dy=16),
        E("blend", "clip"), E("clip", "out"),
    ],
    facts=[("4", "horizons"), ("3", "tree models"), ("0", "evaluation entities seen in training")],
    legend=[("solid", "inference"), ("dash", "development only")],
))

# ---------------------------------------------------------------- Wi-Fi
D.append(Diagram(
    "wifi", "Wi-Fi Signal Decoding",
    "The 24-bit L-SIG header of a Wi-Fi packet, read directly from 5 MHz I/Q samples by a neural network.",
    [
        Lane("Data", [
            N("iq", "I/Q packets", "complex64 captures with header labels", "store"),
            N("split", "Non-HT filter + split", "61,104 train, 10,784 validation, 7,359 test"),
        ], align="center"),
        Lane("Signal processing", [
            N("fft", "Per-symbol FFT", "12 symbols × 64 points, 2 × 12 × 64"),
            N("norm", "Augment + normalize", "random phase in training; zero mean, unit variance"),
            N("raw", "Raw I/Q path", "no FFT, 2 × 768"),
        ], align="center"),
        Lane("Models", [
            N("c2", "2D residual CNN", "6 blocks, 16 channels", "core"),
            N("att", "Attention CNN", "squeeze-and-excitation"),
            N("c1", "1D residual CNN", "time-domain ablation"),
            N("mae", "Masked autoencoder", "48 patches, half masked, Transformer", "ext", tag="archived"),
        ]),
        Lane("Output", [
            N("head", "24-bit header head", "one sigmoid per bit, weighted BCE"),
            N("met", "Metrics", "bit accuracy, exact match", "out"),
        ], align="center"),
    ],
    [
        E("iq", "split"), E("split", "norm"),
        E("norm", "fft"), E("norm", "raw"),
        E("fft", "c2"), E("fft", "att"),
        E("raw", "c1"), E("raw", "mae", dash=True),
        E("c2", "head"), E("att", "head"), E("c1", "head"), E("mae", "head", dash=True),
        E("head", "met"),
    ],
    facts=[("24", "header bits per packet"), ("79,247", "packets across the three splits"), ("5 MHz", "capture bandwidth")],
    legend=[("solid", "maintained experiments"), ("dash", "archived experiment")],
))

# ---------------------------------------------------------------- Rice mapping
D.append(Diagram(
    "rice-mapping", "Geospatial Rice Mapping",
    "Rice or not rice at a point in Thailand, from a radar image and an optical image of the same place.",
    [
        Lane("Data", [
            N("chips", "Paired image chips", "Sentinel-1 radar + Sentinel-2 optical", "store"),
            N("gee", "Earth Engine sampler", "4 regions, 200 random points each"),
            N("tab", "Point feature table", "S1, S2, MODIS, CHIRPS, terrain, soil", "store"),
        ]),
        Lane("Input", [
            N("sp", "Train / validation split", "640 / 160 points"),
            N("ld", "Paired dataset loader", "same augmentation for both images, 224 × 224"),
        ], align="center"),
        Lane("Dual-stream model", [
            N("s1", "Radar stream", "EfficientNet-B0 + channel attention"),
            N("s2", "Optical stream", "EfficientNet-B0 + channel attention"),
        ], align="center"),
        Lane("Fusion and output", [
            N("fu", "Late fusion MLP", "concatenate, 512 units, dropout 0.5", "core"),
            N("out", "Rice / non-rice", "2 classes per point", "out"),
            N("base", "Classical baselines", "XGBoost, random forest, logistic regression", gap=18),
        ]),
    ],
    [
        E("gee", "chips", dash=True), E("gee", "tab"),
        E("chips", "sp"), E("sp", "ld"),
        E("ld", "s1"), E("ld", "s2"),
        E("s1", "fu"), E("s2", "fu"),
        E("fu", "out"),
        E("tab", "base", via="below", dash=True),
    ],
    facts=[("2 ×", "EfficientNet-B0 encoders"), ("800", "sampled points"), ("224 × 224", "input chips")],
    legend=[("solid", "in this repository"), ("dash", "link not in the code")],
))

# ---------------------------------------------------------------- Dreamer: the agent
D.append(Diagram(
    "dreamer-agent", "Dreamer from Pixels",
    "The agent: a world model learned from 64 × 64 images, and a policy trained entirely inside what that model imagines.",
    [
        Lane("Environment", [
            N("env", "DeepMind Control", "64 × 64 RGB frames, action repeat 2"),
            N("rep", "Episode replay", "saved episodes, batches of 50 × 50", "store"),
        ], align="center", width=0.9),
        Lane("World model", [
            N("enc", "Encoder", "CNN, 1024-d embedding"),
            N("rssm", "RSSM", "200 deterministic + 30 stochastic units", "core"),
            N("dec", "Decoder + reward head", "reconstruct the image, predict the reward"),
        ]),
        Lane("Behaviour, learned in imagination", [
            N("imag", "Imagination", "15 latent steps from posterior states, prior only"),
            N("valn", "Value network", "3 × 400 MLP, λ-returns (γ 0.99, λ 0.95)"),
            N("act", "Actor", "tanh-squashed Gaussian over continuous actions", "out"),
        ], width=1.1),
    ],
    [
        E("env", "rep"),
        E("rep", "enc"),
        E("enc", "rssm"), E("rssm", "dec"),
        E("rssm", "imag"),
        E("imag", "valn"), E("valn", "act"),
        E("act", "env", via="below", warm=True, left=True, tx2=0, label="actions + exploration noise 0.3"),
    ],
    facts=[("863.5 ± 8.1", "cartpole-swingup (reference 855.3 ± 11.8)"), ("967.9 ± 9.1", "walker-walk (reference 955.6 ± 13.2)")],
    legend=[("warm", "acts in the real environment")],
))

# ---------------------------------------------------------------- Dreamer: the experiment system
D.append(Diagram(
    "dreamer-system", "Dreamer from Pixels",
    "The experiment system: from a queued job to a published table, with every run kept so it can be probed later.",
    [
        Lane("Launch", [
            N("sl", "Slurm staged jobs", "one A40, stages of 300 / 600 / 1000 episodes"),
            N("aws", "AWS runs", "g5.xlarge (A10G), same script"),
        ], align="center"),
        Lane("Train", [
            N("ck", "Checkpoints + episodes", "kept at every stage", "store"),
            N("tr", "Dreamer training script", "the team's PyTorch code, private repository", "ext"),
            N("lg", "Run logs", "config, returns CSV, evaluation JSON", "store"),
        ]),
        Lane("Analyse", [
            N("pr", "Checkpoint probes", "open-loop, actor gradient, dream vs real"),
            N("bd", "Table + figure builders", "8 scripts, NumPy and Matplotlib", "core"),
        ], align="spread"),
        Lane("Publish", [
            N("rs", "Results folders", "8 experiments: README, CSV, figures", "out"),
            N("pg", "Interactive pages", "imagination gap, dream vs real, write-up", "out"),
        ], align="spread"),
    ],
    [
        E("sl", "tr"), E("aws", "tr"),
        E("tr", "ck", sx=-34), E("ck", "tr", sx=34, dash=True, label="resume", inlane=True, lx=36),
        E("tr", "lg"),
        E("ck", "pr"), E("lg", "bd"),
        E("pr", "bd"),
        E("bd", "rs"), E("bd", "pg"),
    ],
    facts=[("63", "training runs, 12 resumed"), ("74", "checkpoints × 8 real episodes"), ("5 h 38 min", "per 1M-step run on an A40")],
    legend=[("ext", "outside this repository")],
))

# ---------------------------------------------------------------- GPU inference bench
D.append(Diagram(
    "gpu-bench", "GPU Inference Benchmark",
    "The same 7B to 8B language models on six GPUs: every request timed, then the server watched, overloaded and broken on purpose.",
    [
        Lane("Launch", [
            N("aws", "AWS launcher", "self-terminating EC2: L4, A10G, L40S"),
            N("sl", "Slurm jobs", "chained short jobs: A40, A100, H200"),
        ], align="center"),
        Lane("Drive", [
            N("run", "Plan runner", "YAML plan, 3 repeats, resumable stages"),
            N("load", "Load generator", "closed loop 1 to 64 users, open-loop Poisson"),
            N("fault", "Fault injector", "kill, hang, memory held (A40); errors, slow (stub)", gap=14),
        ]),
        Lane("On the GPU node", [
            N("sup", "Supervisor", "probes with real requests, restarts"),
            N("vllm", "vLLM server", "continuous batching, 3 models", "core"),
            N("hf", "Transformers baseline", "generate(), dynamic batching"),
            N("smi", "GPU sampler", "nvidia-smi every 0.5 s"),
        ]),
        Lane("Measure and publish", [
            N("raw", "Raw records", "one JSON line per request", "store"),
            N("sum", "Summaries", "5 CSVs, rechecked independently"),
            N("site", "Explainer site", "6 static pages on GitHub Pages", "out"),
            N("rules", "Alert rules", "12 rules, also as Prometheus", gap=14),
        ]),
    ],
    [
        E("aws", "run"), E("sl", "run"),
        E("run", "load"),
        E("load", "vllm", grp="req"), E("load", "hf", grp="req"),
        E("fault", "vllm", warm=True, grp="fault", dy=16),
        E("sup", "vllm", warm=True),
        E("vllm", "raw", grp="rec"), E("hf", "raw", grp="rec"), E("smi", "raw", grp="rec"),
        E("raw", "sum"), E("sum", "site"),
        E("vllm", "rules", dash=True, grp="watch", sy=16),
    ],
    facts=[("6", "GPUs"), ("324", "benchmark cells"), ("623 → 7,992", "tokens/s at 64 users, L4 → H200")],
    legend=[("solid", "benchmark"), ("dash", "health + metrics"), ("warm", "fault drill")],
))

# ---------------------------------------------------------------- CRM agent stack
D.append(Diagram(
    "crm-agent-stack", "CRM Agent Stack",
    "Reliable data first: a tested, local-first data foundation that later model and agent layers will read from, never overwrite.",
    [
        Lane("Entry and sources", [
            N("cli", "ETL command", "python -m scripts.run_etl"),
            N("gen", "Synthetic generator", "NumPy, seeded; only when raw files are missing"),
            N("csv", "Raw CSVs", "customer history + current", "store"),
        ]),
        Lane("ETL pipeline", [
            N("ex", "Extract", "pandas read_csv"),
            N("va", "Validate", "schema, ranges, uniqueness, nulls ≤ 5%; a failure stops the run", "core"),
            N("tf", "Transform", "4 derived features"),
            N("lo", "Load", "replace table, unique customer index"),
        ]),
        Lane("Store and access", [
            N("db", "SQLite feature store", "2 tables", "store"),
            N("repo", "CustomerRepository", "get, list_ids, segment_benchmark"),
            N("prof", "CustomerProfile", "typed Pydantic record", "out"),
            N("rep", "Run report", "etl_report.json", gap=14),
        ]),
        Lane("Roadmap", [
            N("s2", "Risk model", "stage 2: training, scoring, explanations", "ext", tag="planned"),
            N("s3", "API + rule-based advice", "stage 3: FastAPI, reviewer guardrails", "ext"),
            N("s4", "Agent layer", "stage 4: LLM providers, retrieval, memory", "ext"),
            N("s5", "Evaluation + delivery", "stage 5: golden cases, UI, containers", "ext"),
        ]),
    ],
    [
        E("cli", "gen"), E("gen", "csv"),
        E("csv", "ex"),
        E("ex", "va"), E("va", "tf"), E("tf", "lo"),
        E("lo", "db", grp="db"), E("lo", "rep", grp="rep", sy=14),
        E("db", "repo"), E("repo", "prof"),
        E("prof", "s2", dash=True),
        E("s2", "s3", dash=True), E("s3", "s4", dash=True), E("s4", "s5", dash=True),
    ],
    facts=[("Stage 1 of 5", "is in the repository"), ("4", "derived features"), ("CI", "ruff, pytest, ETL smoke run")],
    legend=[("solid", "built and tested"), ("ext", "planned, not yet published")],
))

# ---------------------------------------------------------------- IdeaLab
D.append(Diagram(
    "idealab", "IdeaLab",
    "A product idea is dropped into a simulated society of AI personas, who react, talk to each other, and adopt or reject it.",
    [
        Lane("Client", [
            N("spa", "React app", "React 18 + Vite, live network graph"),
        ], align="center", width=0.85),
        Lane("API", [
            N("api", "FastAPI routes", "simulations, assets, personas, optional sign-in"),
            N("sse", "Event stream", "server-sent events, replay from the database"),
        ], align="spread"),
        Lane("Simulation engine", [
            N("pop", "Population generator", "30 personas, 8 archetypes, a social graph"),
            N("loop", "Round loop", "awareness, reaction, discussion, influence, spread, adoption", "core"),
            N("repo", "Convergence + reporter", "tracks outcomes, writes the report"),
        ], width=1.1),
        Lane("Models and data", [
            N("llm", "Claude API", "Haiku for reactions, Sonnet for reports", "ext"),
            N("db", "SQL database", "PostgreSQL, SQLite fallback; 4 tables", "store"),
        ], align="spread"),
    ],
    [
        E("spa", "api", sy=-12, dy=0),
        E("api", "pop"),
        E("pop", "loop"), E("loop", "repo"),
        E("loop", "llm", grp="llm", sy=-12), E("repo", "llm", grp="llm", sy=-12),
        E("loop", "db", grp="db", sy=12), E("repo", "db", grp="db", sy=12),
        E("loop", "sse", via="back", dash=True, tx=12, label="events", ly=-12, lseg=2),
        E("sse", "spa", via="back", dash=True, dy=14),
    ],
    facts=[("30", "personas"), ("8", "behavioural archetypes"), ("8", "rounds per run")],
    legend=[("solid", "request path"), ("dash", "live events"), ("ext", "external service")],
))

# Short cards for the GitHub profile page: slug -> (line above the title, one sentence or None for the drawing's own)
CARDS = {
    "carematch": ("CMU × Databricks Datathon · Fall 2026", None),
    "forecasting": ("INFORMS 2026 Data Challenge", None),
    "wifi": ("UNC Data Science Practicum · Spring 2026", None),
    "dreamer-agent": ("CMU 11-785 · Fall 2026", "A reproduction of Dreamer V1: a world model learned from 64 × 64 images, and a policy trained entirely inside what that model imagines."),
    "crm-agent-stack": ("AI agent project", None),
    "gpu-bench": ("Personal project · in progress", None),
}

if __name__ == "__main__":
    # python3 tools/specs.py [slug ...]   writes assets/arch/<slug>.svg
    out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets", "arch")
    os.makedirs(out, exist_ok=True)
    if sys.argv[1:2] == ["--cards"]:
        # python3 tools/specs.py --cards <folder>   writes <folder>/<slug>.svg for the profile page
        from arch import card
        for d in D:
            if d.slug in CARDS:
                d.layout()
                open(os.path.join(sys.argv[2], d.slug + ".svg"), "w").write(card(d, *CARDS[d.slug]) + "\n")
                print("card", d.slug)
        sys.exit()
    want = sys.argv[1:]
    for d in D:
        if want and d.slug not in want:
            continue
        svg = d.svg()
        open(os.path.join(out, d.slug + ".svg"), "w").write(svg + "\n")
        print(d.slug, svg.split('viewBox="')[1].split('"')[0])
