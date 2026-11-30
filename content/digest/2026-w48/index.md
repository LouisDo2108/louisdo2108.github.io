+++
title = "Week 48 · 23–29 Nov 2026"
description = "Paper digest for 2026-W48: visual document embeddings, cheaper reranking for deep search agents, model-driven context management, belief-based RL rewards and unified 4D world latents."
date = 2026-11-23

[extra]
iso_week = "2026-W48"
week_end = 2026-11-29
trend = "Agentic search is maturing from 'add RL' to engineering the loop itself: fast rerankers inside the search trajectory, models deciding when to compact their own context, and process rewards that teach agents when they have enough evidence to answer. On the retrieval side, OCR-free visual document embeddings now ship with both single- and multi-vector heads in one small, permissively licensed model."

[[extra.revision]]
title = "ColBERTv2: Effective and Efficient Retrieval via Lightweight Late Interaction"
groups = "Stanford, Georgia Tech"
venue_short = "NAACL 2022"
venue = "Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies"
in_zotero = true
why = "Residual compression and denoised supervision made multi-vector late interaction practical; the compact multi-vector heads in this week's Granite Vision R2 build on the same idea."
figure = { file = "colbertv2.png", caption = "Figure 1: The late interaction architecture, given a query and a passage.", license = "CC BY 4.0" }
links = { pdf = "https://aclanthology.org/2022.naacl-main.272.pdf", proceedings = "https://aclanthology.org/2022.naacl-main.272/", arxiv = "https://arxiv.org/abs/2112.01488", code = "https://github.com/stanford-futuredata/ColBERT" }

[[extra.revision]]
title = "Search-R1: Training LLMs to Reason and Leverage Search Engines with Reinforcement Learning"
groups = "UIUC, UMass Amherst, Google"
venue_short = "arXiv 2025"
venue = "arXiv preprint"
in_zotero = true
why = "The reference recipe for training search agents with outcome-reward RL; SOARS, CO-GRAFT and RLVB this week all start from, or argue against, its setup."
links = { pdf = "https://arxiv.org/pdf/2503.09516", arxiv = "https://arxiv.org/abs/2503.09516" }

[[extra.revision]]
title = "MemGPT: Towards LLMs as Operating Systems"
groups = "UC Berkeley"
venue_short = "arXiv 2023"
venue = "arXiv preprint"
in_zotero = false
why = "First system to let the LLM page its own context in and out via function calls, the idea NVIDIA's model-driven context management study revisits at scale."
figure = { file = "memgpt.png", caption = "Figure 1: MemGPT writes data to persistent memory after it receives a system alert about limited context space.", license = "CC BY 4.0" }
links = { pdf = "https://arxiv.org/pdf/2310.08560", arxiv = "https://arxiv.org/abs/2310.08560" }

[[extra.papers]]
title = "Granite Embedding Vision R2"
groups = "IBM Research"
venue_short = "arXiv 2026"
venue = "arXiv preprint"
in_zotero = false
topic = "retrieval"
why = "A 748M multilingual visual document retriever that outputs single-vector and compact multi-vector (~600 per page) embeddings in one pass, averaging 0.721 nDCG over eight benchmarks at about 35 pages/s on one H200."
use_now = "Apache 2.0 and query-compatible with existing granite-embedding-311m-multilingual-r2 text indexes: drop it in as an OCR-free page retriever next to a text index, using the single vector for first stage and the multi-vector head to rerank."
figure = { file = "granite-vision-r2.png", caption = "Figure 2: Architecture of GraniteEmb-748m: a NaFlex vision tower and window Q-Former feed the text encoder, whose hidden states drive a single-vector and a 128-d multi-vector head.", license = "CC BY 4.0" }
links = { pdf = "https://arxiv.org/pdf/2611.35217", arxiv = "https://arxiv.org/abs/2611.35217", code = "https://github.com/ibm-granite/granite-embedding-models" }

[[extra.papers]]
title = "SOARS: System One Assisted Reranking for Agentic Search"
groups = "University of Waterloo, Thomson Reuters Labs, University of Guelph"
venue_short = "arXiv 2026"
venue = "arXiv preprint"
in_zotero = false
topic = "retrieval"
why = "Training-free reranking for deep search agents: a fast 'System One' model selects passages and reranks against both the original question and the agent's sub-query in one call."
use_now = "On BrowseComp-Plus it lifts GPT-5.4 Mini from 73.9% to 84.7% while cutting search calls from 23 to 14, so it is a cheap first thing to try in any deep-search pipeline before training a reranker."
figure = { file = "soars.png", caption = "Figure 1: Effect of SOARS on accuracy and search calls of deep search agents across various LLMs on BrowseComp-Plus.", license = "CC BY-NC-ND 4.0" }
links = { pdf = "https://arxiv.org/pdf/2611.32917", arxiv = "https://arxiv.org/abs/2611.32917" }

[[extra.papers]]
title = "Letting Models Manage Their Own Context: Where We Stand"
groups = "NVIDIA"
venue_short = "arXiv 2026"
venue = "arXiv preprint"
in_zotero = false
topic = "agentic"
why = "Compares harness-triggered compaction with model-driven compaction through a context API from 8K to 512K budgets; models using the API well score higher with fewer tokens (GPT 6.1: 21% to 56% at 32K on OfficeQA Pro v2)."
use_now = "Expose compaction as a tool the agent can call instead of only auto-summarising at the window limit, and reuse the KV cache of the unchanged suffix after edits (up to 15% less prefill compute)."
links = { pdf = "https://arxiv.org/pdf/2611.34147", arxiv = "https://arxiv.org/abs/2611.34147" }

[[extra.papers]]
title = "Lazy Agents Answer Against Their Own Beliefs: Reinforcement Learning with Verifiable Beliefs Teaches Them to Act on What They Believe"
groups = "DeCLaRe Lab, Nanyang Technological University"
venue_short = "arXiv 2026"
venue = "arXiv preprint"
in_zotero = false
topic = "agentic"
why = "RLVB rewards an agent for continuing while the simulator's exact posterior still allows several answers and for committing once evidence suffices, with no judge or reward model; +17.1% on average over the base VLM, where GRPO and PPO with outcome rewards fall below it."
figure = { file = "rlvb.png", caption = "Figure 2: Three RL frameworks on the cups task, contrasting how GRPO, PPO with a judge, and RLVB assign credit to individual steps.", license = "CC BY 4.0" }
links = { pdf = "https://arxiv.org/pdf/2611.32884", arxiv = "https://arxiv.org/abs/2611.32884", code = "https://github.com/declare-lab/RLVB" }

[[extra.papers]]
title = "WorldLatent: A Unified 4D Latent Space for World Perception and Generation"
groups = "University of Maryland, Google"
venue_short = "arXiv 2026"
venue = "arXiv preprint"
in_zotero = false
topic = "world-models"
why = "A multimodal VAE fuses RGB, depth and camera rays into one 4D latent, so a single diffusion model does zero-shot 4D perception, 4D generation and editing as complementary denoising tasks."
figure = { file = "worldlatent.png", caption = "Figure 2: WorldLatent training pipeline: modality-specific encoders compress RGB video, depth and camera Plücker rays into a fused 4D latent.", license = "arXiv non-exclusive" }
links = { pdf = "https://arxiv.org/pdf/2611.31209", arxiv = "https://arxiv.org/abs/2611.31209" }
+++
