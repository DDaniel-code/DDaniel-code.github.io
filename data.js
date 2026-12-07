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
      "figure": false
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
      "figure": true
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
      "figure": false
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
      "figure": false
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
      "figure": true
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
      "figure": true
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
      "figure": false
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
      "text": "Master of Information Systems Management, Business Intelligence and Data Analytics."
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
  ]
};
