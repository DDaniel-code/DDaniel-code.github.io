// Everything the windows show. Edit this file to change a project, a role or a link.
window.SITE = {
  "projects": [
    {
      "slug": "carematch",
      "title": "CareMatch",
      "when": "CMU × Databricks Datathon · Nov 2026",
      "progress": false,
      "text": "Finds healthcare facilities in India from 10,088 web-extracted records and quotes the sentence each suggestion rests on. A claim-level text classifier, a positive-unlabeled model and a maximum-coverage optimizer tell NGO planners whom to call first. Built in a team of two.",
      "tags": [
        "Python",
        "scikit-learn",
        "Streamlit",
        "Databricks"
      ],
      "links": [
        {
          "href": "https://github.com/DDaniel-code/carematch",
          "label": "Code"
        },
        {
          "href": "https://github.com/DDaniel-code/carematch/blob/main/CareMatch.ipynb",
          "label": "Notebook"
        },
        {
          "href": "https://drive.google.com/file/d/10Rhk7EOS42YudWVIZFz0DcujLDztApqp/view",
          "label": "Demo video"
        }
      ],
      "img": "assets/carematch-results.webp",
      "w": 1600,
      "h": 1000,
      "alt": "CareMatch results for dialysis in Delhi: three facilities with quoted evidence, next to a map",
      "figure": false,
      "arch": [
        {
          "src": "assets/arch/carematch-overview.svg",
          "w": 1000,
          "h": 672,
          "alt": "CareMatch on one page: a service and a place, PIN codes and facility records go in; rules grade the evidence, rank by distance band and check every quote; planners get a lead model, access gaps and planner pages"
        },
        {
          "src": "assets/arch/carematch.svg",
          "w": 1280,
          "h": 808,
          "alt": "Four lanes: facility records, PIN codes and survey data are loaded into an in-memory index with a location resolver and an evidence grader; a distance-banded ranker and a quality review feed the Find care app, while access gaps, a call plan and a lead model feed the planner pages from committed snapshots"
        }
      ]
    },
    {
      "slug": "outage-forecasting",
      "title": "Multi-Horizon Power Outage Forecasting",
      "when": "INFORMS 2026 Data Challenge · Aug – Sep 2026",
      "progress": false,
      "text": "Developed a multi-horizon power outage forecasting pipeline using ExtraTrees, LightGBM, and CatBoost, with county-disjoint cross-validation to evaluate generalization to unseen counties.",
      "tags": [
        "LightGBM",
        "CatBoost",
        "scikit-learn"
      ],
      "links": [
        {
          "href": "https://github.com/DDaniel-code/2026-data-challenge-forecasting",
          "label": "Code"
        }
      ],
      "img": "assets/forecasting-pipeline.svg",
      "w": 1200,
      "h": 750,
      "alt": "Diagram of the forecasting pipeline: observed history, known-future covariates and temporal descriptors feed leakage-safe features, three tree-based models and a fixed blend that forecasts 1, 6, 24 and 48 hours ahead",
      "figure": true,
      "arch": [
        {
          "src": "assets/arch/forecasting-overview.svg",
          "w": 1000,
          "h": 532,
          "alt": "Multi-horizon forecasting on one page: a validated entity panel, history features and future covariates, three tree models, and a frozen per-horizon blend clipped at zero"
        },
        {
          "src": "assets/arch/forecasting.svg",
          "w": 1280,
          "h": 705,
          "alt": "Four lanes: a validated entity panel becomes history, future-covariate and origin-horizon features; Extra Trees, LightGBM and CatBoost feed a per-horizon blend with frozen weights, a zero clip and forecasts at 1, 6, 24 and 48 hours; entity-disjoint folds are used in development only"
        }
      ]
    },
    {
      "slug": "wifi-decoding",
      "title": "Wi-Fi Signal Decoding",
      "when": "UNC Data Science Practicum · Jan – May 2026",
      "progress": false,
      "text": "Evaluated CNN and masked-autoencoder approaches for decoding 24-bit Wi-Fi headers from low-bandwidth IQ signals. Mentored by Dr. Zhihui Gao. The image is the team’s practicum poster.",
      "tags": [
        "PyTorch",
        "Masked autoencoders",
        "Signal processing"
      ],
      "links": [
        {
          "href": "https://github.com/DDaniel-code/UNC-wifi-signal-decoding",
          "label": "Code"
        },
        {
          "href": "https://github.com/DDaniel-code/UNC-wifi-signal-decoding#posters",
          "label": "Posters"
        },
        {
          "href": "assets/wifi-protocol-classification-report.pdf",
          "label": "Report"
        }
      ],
      "img": "assets/wifi-poster.webp",
      "w": 1400,
      "h": 1050,
      "alt": "Poster: Decoding Wi-Fi Packet Signals Using Deep Learning, with the pipeline, per-bit accuracy and results table",
      "figure": false,
      "arch": [
        {
          "src": "assets/arch/wifi-overview.svg",
          "w": 1000,
          "h": 552,
          "alt": "Wi-Fi signal decoding on one page: I/Q packets are filtered, split and normalized; a per-symbol FFT view and a raw view feed four models; one head predicts the 24 header bits"
        },
        {
          "src": "assets/arch/wifi.svg",
          "w": 1280,
          "h": 691,
          "alt": "Four lanes: I/Q packets are filtered and split, augmented and normalized, then sent either through a per-symbol FFT to a 2D residual CNN and an attention CNN, or as raw I/Q to a 1D residual CNN and an archived masked autoencoder; all end in a 24-bit header head and its metrics"
        }
      ]
    },
    {
      "slug": "idealab",
      "title": "IdeaLab",
      "when": "Research collaboration · Jan – May 2026",
      "progress": false,
      "text": "A synthetic-population idea tester: 30 AI personas across 8 behavioural archetypes react to a product idea, talk to each other, and adopt or reject it over eight rounds. I researched and prototyped persona design and evaluation, with William (@JJ69c).",
      "tags": [
        "LLM agents",
        "FastAPI",
        "React",
        "SQLite"
      ],
      "links": [
        {
          "href": "https://github.com/JJ69c/IdeaLab",
          "label": "Code"
        }
      ],
      "img": "assets/idealab.webp",
      "w": 1200,
      "h": 750,
      "alt": "IdeaLab simulation view: a network of simulated personas reacting to a product idea, with an event feed",
      "figure": false,
      "arch": [
        {
          "src": "assets/arch/idealab.svg",
          "w": 1280,
          "h": 610,
          "alt": "Four lanes: a React app calls FastAPI routes, which start a simulation engine made of a population generator, a round loop and a reporter; the engine calls the Claude API and writes to a SQL database, and its events stream back to the app",
          "note": "Drawn from the public repository."
        }
      ]
    },
    {
      "slug": "dreamer",
      "title": "Dreamer from Pixels",
      "when": "CMU 11-785 · Aug 2026 – present",
      "progress": true,
      "text": "A reproduction of Dreamer V1 from pixel observations on the DeepMind Control Suite, for the CMU 11-785 course project. Trained with the team’s own PyTorch implementation, it reaches the reference implementation’s scores at 1M environment steps on cartpole-swingup (863.5 ± 8.1 against 855.3 ± 11.8) and walker-walk (967.9 ± 9.1 against 955.6 ± 13.2). Forty training runs then test which settings matter: without the value function the agent stalls, and in a run that never starts learning the gradient reaching the actor is five to six orders of magnitude smaller than in a learning run. The runs, analysis and figures in the repository are my own work.",
      "tags": [
        "PyTorch",
        "World models",
        "DeepMind Control Suite",
        "Slurm"
      ],
      "links": [
        {
          "href": "https://github.com/DDaniel-code/dreamer-pixels",
          "label": "Code"
        },
        {
          "href": "https://github.com/DDaniel-code/dreamer-pixels/tree/codex/bootstrap/results/delta_1m",
          "label": "Results"
        }
      ],
      "img": "assets/dreamer-curves.webp",
      "w": 1680,
      "h": 588,
      "alt": "Learning curves for Dreamer V1 on cartpole-swingup from pixels: training and evaluation return over one million environment steps for imagination horizons of 5, 15 and 30 steps, with the reference score of 855 marked",
      "figure": true,
      "arch": [
        {
          "src": "assets/arch/dreamer-overview.svg",
          "w": 1000,
          "h": 526,
          "alt": "Dreamer on one page: episodes from the real environment train a world model; the value network and the actor learn inside imagined latent states, and the actor then acts in the real environment"
        },
        {
          "src": "assets/arch/dreamer-agent.svg",
          "w": 1280,
          "h": 593,
          "alt": "Three lanes: DeepMind Control frames go into an episode replay; an encoder, a recurrent state-space model and a decoder with a reward head form the world model; imagination, a value network and an actor learn behaviour inside it, and the actor acts back in the real environment"
        },
        {
          "src": "assets/arch/dreamer-system.svg",
          "w": 1280,
          "h": 656,
          "alt": "Four lanes: Slurm and AWS jobs launch the training script, which writes checkpoints, episodes and run logs; checkpoint probes and table and figure builders analyse them; results folders and interactive pages are published",
          "note": "The training script itself is the team’s code and lives in a private repository."
        }
      ]
    },
    {
      "slug": "gpu-inference-bench",
      "title": "GPU Inference Benchmark",
      "when": "Personal project · Aug 2026 – present",
      "progress": true,
      "text": "Runs the same 7B–8B instruct models on six NVIDIA GPUs (L4, A10G and L40S on AWS; A40, A100 and H200 on a shared cluster) and times every request, comparing vLLM with a Hugging Face Transformers baseline across concurrency levels and prompt lengths. On the AWS cards vLLM was 1.1 to 3.0 times faster than the baseline, and for 2k and 6k-token prompts under load the 48 GB L40S was 33 to 38 % cheaper per token than either 24 GB card. Serving is measured; fine-tuning comes next.",
      "tags": [
        "vLLM",
        "Transformers",
        "AWS",
        "Slurm"
      ],
      "links": [
        {
          "href": "https://github.com/DDaniel-code/Gpu-inference-bench",
          "label": "Code"
        },
        {
          "href": "https://ddaniel-code.github.io/Gpu-inference-bench/",
          "label": "Interactive explanation"
        }
      ],
      "img": "assets/gpu-token-race.svg",
      "w": 880,
      "h": 362,
      "alt": "Animated bars: output tokens per second of one language model on six GPUs, first with one user at a time (17.6 to 220), then with 64 users at the same time (623 to 7,992)",
      "figure": true,
      "arch": [
        {
          "src": "assets/arch/gpu-bench-overview.svg",
          "w": 1000,
          "h": 578,
          "alt": "The benchmark on one page: a launcher starts the plan runner on a GPU node, the load generator sends the same prompts to a vLLM server and a Transformers baseline, and the records become summaries and an explainer site"
        },
        {
          "src": "assets/arch/gpu-bench.svg",
          "w": 1280,
          "h": 724,
          "alt": "Four lanes: an AWS launcher and Slurm jobs start a plan runner; a load generator and a fault injector drive a vLLM server and a Transformers baseline on the GPU node, next to a supervisor and a GPU sampler; raw records become summaries and an explainer site, and health and metrics feed alert rules",
          "note": "Three of the five faults ran on a real A40; the other two have run only against a stub server."
        }
      ]
    },
    {
      "slug": "retention-agent",
      "title": "Enterprise Retention Agent",
      "when": "AI Agent Project · Nov 2026 – present",
      "progress": true,
      "text": "Working through an end-to-end reference system: ETL and data-quality checks, a churn model, and a multi-agent retention copilot served through FastAPI and Streamlit. The screenshot is the course’s reference app running on my machine; my own extensions come next.",
      "tags": [
        "ETL",
        "Churn modeling",
        "Agents",
        "FastAPI"
      ],
      "links": [
        {
          "href": "https://github.com/DDaniel-code/crm-agent-stack",
          "label": "Code"
        }
      ],
      "img": "assets/retention-agent.webp?v=2",
      "w": 1200,
      "h": 750,
      "alt": "Risk dashboard of a customer-retention reference app, running locally",
      "figure": false,
      "arch": [
        {
          "src": "assets/arch/crm-agent-stack-overview.svg",
          "w": 1000,
          "h": 604,
          "alt": "CRM Agent Stack on one page: facts built offline, the console and API, and the agents of one analysis ending in a reviewed report that a second person approves"
        },
        {
          "src": "assets/arch/crm-agent-stack.svg",
          "w": 1280,
          "h": 691,
          "alt": "Three lanes: an ETL command and a synthetic generator produce raw CSVs; extract, validate, transform and load write a SQLite feature store; a typed repository reads it",
          "note": "The data foundation in detail."
        }
      ]
    }
  ],
  "roles": [
    {
      "title": "AI Infrastructure Intern",
      "org": "Fenghe Intelligence",
      "when": "07/2026 – 08/2026",
      "text": "Researched client requirements and reviewed AI infrastructure proposals, assessing how GPU scheduling, storage, networking, and ROCm-related constraints shaped deployment choices."
    },
    {
      "title": "AI Product Intern",
      "org": "SpeakPal.ai",
      "when": "12/2025 – 06/2026",
      "text": "Developed scenario-based English-training content for an enterprise hospitality client and evaluated commercial LLM and speech services to inform product and model decisions."
    },
    {
      "title": "Supply Chain Data Scientist Intern",
      "org": "Yanfeng Automotive",
      "when": "05/2025 – 08/2025",
      "text": "Built forecasting and inventory analytics connected to ERP data to support daily planning and supplier decisions."
    },
    {
      "title": "Supply Chain Data Analyst Intern",
      "org": "Youhua",
      "when": "09/2024 – 12/2024",
      "text": "Built cost models and dashboards to identify recoverable materials and modeled a potential 8% reduction in supply costs."
    },
    {
      "title": "Equity Research Summer Analyst",
      "org": "Sealand Securities",
      "when": "06/2024 – 08/2024",
      "text": "Built a Python pipeline using web scraping and tree-based modeling to structure multi-year earnings data for the research team, reducing recurring manual research by about 10 hours per week."
    }
  ],
  "education": [
    {
      "name": "Carnegie Mellon University",
      "meta": "",
      "when": "Aug 2026–Dec 2027",
      "progress": false,
      "href": null,
      "text": "Master of Information Systems Management. Recipient of merit-based scholarship."
    },
    {
      "name": "University of North Carolina at Chapel Hill",
      "meta": "",
      "when": "Aug 2023–May 2026",
      "progress": false,
      "href": null,
      "text": "B.S. in Statistics and Data Science, minor in Risk Management. Graduated with Distinction."
    }
  ],
  "volunteer": [
    {
      "name": "Program Admission Ambassador",
      "meta": "Carnegie Mellon University, MISM",
      "when": "Dec 2026 – Present",
      "progress": false,
      "href": null,
      "text": "Student ambassador for admissions to the Master of Information Systems Management program."
    },
    {
      "name": "Volunteer Engineer",
      "meta": "Develop for Good",
      "when": "Summer 2026",
      "progress": false,
      "href": null,
      "text": "Pro bono project for the <a href=\"https://tar-syndrome-awareness.square.site/\">TAR Syndrome Association</a>: contributed to a 16-week nonprofit website redesign and handoff."
    }
  ],
  "more": [
    {
      "slug": "rice-mapping",
      "arch": [{"src": "assets/arch/rice-mapping.svg", "w": 1280, "h": 650, "alt": "Four lanes: an Earth Engine sampler yields paired radar and optical image chips and a point feature table; a split and a paired loader feed a radar stream and an optical stream, joined by a late fusion network that outputs rice or non-rice; classical baselines read the feature table"}],
      "name": "Satellite-Based Rice Mapping",
      "meta": "Team Project",
      "when": "09/2025 – 12/2025",
      "progress": false,
      "href": "https://github.com/DDaniel-code/geospatial-rice-mapping",
      "text": "Co-developed a dual-stream CNN combining radar and optical satellite imagery to classify rice fields for food-security analysis."
    },
    {
      "name": "Crop Diversity &amp; Insurance Risk",
      "meta": "UNC DATA 543",
      "when": "01/2026 – 05/2026",
      "progress": false,
      "href": null,
      "text": "Built a county-year modeling pipeline using USDA data to study crop diversity, insurance loss ratios, and claim volatility."
    },
    {
      "name": "Yuan Link",
      "meta": "Local workflow toolkit",
      "when": "06/2026 – Present",
      "progress": true,
      "href": null,
      "text": "Designing a controlled CRM foundation for a matchmaking charity program: CSV/DOCX data migration, database-backed record management, and AI-assisted information extraction. Early stage, with a FastAPI and Postgres skeleton in place."
    }
  ],
  "trip": {
    "line": "A winter I keep coming back to",
    "title": "Road trip, winter 2023",
    "when": "Dec 21, 2023 – Jan 8, 2024",
    "where": "Colorado, Utah, Nevada, California, Arizona",
    "cover": "6265",
    "hero": "5952",
    "stops": [
      { "name": "Boulder", "when": "Dec 21", "at": [-105.27, 40.01] },
      { "name": "Moab", "when": "Dec 22", "at": [-109.74, 38.47] },
      { "name": "Salt Lake City", "when": "Dec 23–24", "at": [-111.89, 40.76] },
      { "name": "Bonneville Salt Flats", "when": "Dec 25", "at": [-113.9, 40.76] },
      { "name": "San Francisco", "when": "Dec 26–27", "at": [-122.42, 37.77] },
      { "name": "Yosemite", "when": "Dec 28", "at": [-119.59, 37.74] },
      { "name": "Kings Canyon and Sequoia", "when": "Dec 29", "at": [-118.77, 36.57] },
      { "name": "Page", "when": "Dec 31", "at": [-111.46, 36.91] },
      { "name": "Grand Canyon", "when": "Dec 31", "at": [-111.92, 36.0] },
      { "name": "Monument Valley", "when": "Jan 1", "at": [-110.11, 36.98] },
      { "name": "Denver and Boulder", "when": "Jan 4–8", "at": [-104.99, 39.74] }
    ],
    "road": [[-105.27, 40.01], [-105.22, 39.75], [-105.51, 39.74], [-106.07, 39.63], [-106.37, 39.64], [-107.32, 39.55], [-107.78, 39.53], [-108.21, 39.33], [-108.55, 39.07], [-109.82, 38.94], [-109.74, 38.47], [-109.82, 38.94], [-110.16, 38.99], [-110.81, 39.6], [-111.65, 40.11], [-111.89, 40.76], [-113.9, 40.76], [-114.04, 40.74], [-115.76, 40.83], [-117.74, 40.97], [-118.47, 40.18], [-119.25, 39.61], [-119.81, 39.53], [-120.18, 39.33], [-121.49, 38.58], [-122.42, 37.77], [-122.17, 37.43], [-121.43, 37.74], [-120.85, 37.77], [-119.59, 37.74], [-119.65, 37.33], [-119.79, 36.74], [-118.96, 36.74], [-118.77, 36.57], [-118.9, 36.44], [-119.29, 36.33], [-119.02, 35.37], [-118.45, 35.13], [-117.02, 34.9], [-115.14, 36.17], [-113.58, 37.1], [-112.53, 37.05], [-111.46, 36.91], [-111.41, 35.88], [-111.92, 36.0], [-111.41, 35.88], [-111.46, 36.91], [-110.26, 36.73], [-110.11, 36.98], [-109.87, 37.15], [-109.55, 37.28], [-109.48, 37.62], [-109.34, 37.87], [-109.55, 38.57], [-109.82, 38.94], [-108.55, 39.07], [-108.21, 39.33], [-107.78, 39.53], [-107.32, 39.55], [-106.37, 39.64], [-106.07, 39.63], [-105.51, 39.74], [-105.22, 39.75], [-104.99, 39.74], [-105.27, 40.01]],
    "states": [
      { "name": "Colorado", "label": [-106.6, 38.2], "edge": [[-109.05, 41], [-102.05, 41], [-102.05, 37], [-109.05, 37]] },
      { "name": "Utah", "label": [-112.6, 39.1], "edge": [[-114.05, 42], [-111.05, 42], [-111.05, 41], [-109.05, 41], [-109.05, 37], [-114.05, 37]] },
      { "name": "Arizona", "label": [-112.9, 35.2], "edge": [[-114.05, 37], [-109.05, 37], [-109.05, 31.33], [-111.07, 31.33], [-114.81, 32.49], [-114.72, 32.72], [-114.5, 33.0], [-114.52, 33.6], [-114.13, 34.26], [-114.43, 34.6], [-114.63, 35.0], [-114.74, 36.02], [-114.05, 36.15]] },
      { "name": "Nevada", "label": [-116.9, 39.3], "edge": [[-120, 42], [-114.05, 42], [-114.05, 36.15], [-114.74, 36.02], [-114.63, 35.0], [-120, 39]] },
      { "name": "California", "label": [-121.3, 39.9], "edge": [[-124.21, 42], [-120, 42], [-120, 39], [-114.63, 35.0], [-114.43, 34.6], [-114.13, 34.26], [-114.52, 33.6], [-114.5, 33.0], [-114.72, 32.72], [-117.12, 32.53], [-117.25, 32.85], [-117.6, 33.4], [-118.25, 33.72], [-118.5, 34.02], [-119.25, 34.15], [-120.47, 34.45], [-120.65, 35.15], [-120.87, 35.37], [-121.8, 36.25], [-121.95, 36.6], [-122.05, 36.95], [-122.5, 37.5], [-122.52, 37.78], [-123.0, 38.0], [-123.05, 38.3], [-123.7, 38.95], [-124.4, 40.44], [-124.2, 40.8], [-124.2, 41.75]] }
    ],
    "legs": [
      {
        "name": "Boulder",
        "when": "Dec 21–22",
        "photos": [
          { "id": "7396", "w": 1600, "h": 1200, "place": "Davidson Mesa overlook" },
          { "id": "7410", "w": 1600, "h": 1200, "place": "University of Colorado Boulder" },
          { "id": "7412", "w": 1600, "h": 1200, "place": "Flagstaff Mountain" },
          { "id": "5855", "w": 1600, "h": 1200, "place": "Lost Gulch Overlook" },
          { "id": "7435", "w": 1600, "h": 1200, "place": "Lost Gulch Overlook" },
          { "id": "7454", "w": 1600, "h": 1200, "place": "I-70 west at Genesee" },
          { "id": "7456", "w": 1600, "h": 1200, "place": "I-70 west" }
        ]
      },
      {
        "name": "Utah",
        "when": "Dec 22–25",
        "photos": [
          { "id": "7529", "w": 1600, "h": 1200, "place": "Dead Horse Point State Park" },
          { "id": "7685", "w": 1600, "h": 1200, "place": "University of Utah, Salt Lake City" },
          { "id": "7696", "w": 1600, "h": 766, "place": "University of Utah, Salt Lake City" },
          { "id": "5934", "w": 1600, "h": 1200, "place": "Great Salt Lake State Park" },
          { "id": "5952", "w": 1600, "h": 1200, "place": "Great Salt Lake" },
          { "id": "7729", "w": 1600, "h": 1200, "place": "Great Salt Lake" },
          { "id": "7754", "w": 1600, "h": 1200, "place": "Diamond Fork Canyon" },
          { "id": "7783", "w": 1600, "h": 1200, "place": "Bonneville Salt Flats" },
          { "id": "7793", "w": 1600, "h": 1200, "place": "I-80, Nevada" }
        ]
      },
      {
        "name": "California",
        "when": "Dec 26–29",
        "photos": [
          { "id": "7916", "w": 1200, "h": 1600, "place": "San Francisco" },
          { "id": "7930", "w": 1200, "h": 1600, "place": "Twin Peaks, San Francisco" },
          { "id": "8042", "w": 1600, "h": 1200, "place": "Golden Gate Bridge from Battery Spencer" },
          { "id": "7953", "w": 1200, "h": 1600, "place": "Stanford Memorial Church" },
          { "id": "8061", "w": 1200, "h": 1600, "place": "Tunnel View, Yosemite" },
          { "id": "8108", "w": 1600, "h": 1200, "place": "Yosemite Falls" },
          { "id": "6117", "w": 1200, "h": 1600, "place": "Half Dome, Yosemite" },
          { "id": "8118", "w": 1600, "h": 1200, "place": "El Capitan, Yosemite" },
          { "id": "8154", "w": 1600, "h": 1200, "place": "Kings Canyon National Park" },
          { "id": "6141", "w": 1600, "h": 1200, "place": "Generals Highway" },
          { "id": "6160", "w": 1200, "h": 1600, "place": "Giant Forest, Sequoia National Park" },
          { "id": "6172", "w": 1600, "h": 1200, "place": "Giant Forest, Sequoia National Park" },
          { "id": "6189", "w": 1600, "h": 1200, "place": "Sunset near Tehachapi" }
        ]
      },
      {
        "name": "Arizona",
        "when": "Dec 31 – Jan 1",
        "photos": [
          { "id": "6265", "w": 1600, "h": 1200, "place": "Horseshoe Bend" },
          { "id": "6267", "w": 1200, "h": 1600, "place": "Horseshoe Bend" },
          { "id": "8395", "w": 1600, "h": 938, "place": "Desert View, Grand Canyon" },
          { "id": "8408", "w": 1600, "h": 1200, "place": "Lipan Point, Grand Canyon" },
          { "id": "8426", "w": 1600, "h": 1200, "place": "Moran Point, Grand Canyon" },
          { "id": "8439", "w": 1200, "h": 1600, "place": "Wahweap Overlook, Lake Powell, after dark" },
          { "id": "8546", "w": 1600, "h": 1200, "place": "Monument Valley" },
          { "id": "6324", "w": 1200, "h": 1600, "place": "US-163, Monument Valley" },
          { "id": "8562", "w": 1600, "h": 1200, "place": "I-70 near De Beque, Colorado" }
        ]
      },
      {
        "name": "Colorado",
        "when": "Jan 4–8",
        "photos": [
          { "id": "6367", "w": 1200, "h": 1600, "place": "Colorado Convention Center, Denver" },
          { "id": "8595", "w": 1200, "h": 1600, "place": "Colorado State Capitol, Denver" },
          { "id": "8601", "w": 1200, "h": 1600, "place": "Denver Art Museum" },
          { "id": "8623", "w": 1600, "h": 1200, "place": "Rocky Mountain National Park" },
          { "id": "8705", "w": 1600, "h": 1200, "place": "Red Rocks Amphitheatre" },
          { "id": "8733", "w": 1600, "h": 1200, "place": "Loveland Pass" },
          { "id": "8750", "w": 1200, "h": 1600, "place": "Loveland Pass" },
          { "id": "6504", "w": 1600, "h": 1200, "place": "Loveland Pass" },
          { "id": "8768", "w": 1600, "h": 1002, "place": "Davidson Mesa overlook, Jan 8" }
        ]
      }
    ]
  }
};
