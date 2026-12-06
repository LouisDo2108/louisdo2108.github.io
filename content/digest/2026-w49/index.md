+++
title = "Week 49 · 30 Nov – 6 Dec 2026"
description = "Paper digest for 2026-W49: open multimodal embedders and rerankers, GPU sparse retrieval, simulated environments for deep research RL, stable off-policy sequence-level RL and multimodal reasoning without paired data."
date = 2026-11-30

[extra]
iso_week = "2026-W49"
week_end = 2026-12-06
trend = "Retrieval infrastructure is being rebuilt for agents: open embed-and-rerank families that cut agent token use, BM25 and SPLADE served from a GPU in tens of microseconds, and deep research agents trained against simulated local search instead of live web APIs. On the RL side, the focus has shifted from new objectives to making off-policy, mismatched-sampler training stable enough to scale."

[[extra.revision]]
title = "From Distillation to Hard Negative Sampling: Making Sparse Neural IR Models More Effective"
groups = "Naver Labs Europe, Sorbonne Université"
venue_short = "SIGIR 2022"
venue = "International ACM SIGIR Conference on Research and Development in Information Retrieval"
in_zotero = true
why = "SPLADE++: distillation and hard negatives that made learned sparse retrieval competitive with dense models; FlashRetrieve this week serves exactly these SPLADE-v3-style indexes on a GPU."
figure = { file = "splade-pp.png", caption = "Figure 1: MRR@10 on MS MARCO dev against FLOPS for all training scenarios, averaged over three seeds.", license = "CC BY-NC-SA 4.0" }
links = { pdf = "https://arxiv.org/pdf/2205.04733", arxiv = "https://arxiv.org/abs/2205.04733", code = "https://github.com/naver/splade" }

[[extra.revision]]
title = "Group Sequence Policy Optimization"
groups = "Qwen Team, Alibaba"
venue_short = "arXiv 2025"
venue = "arXiv preprint"
in_zotero = false
why = "GSPO moved importance ratios and clipping from tokens to whole sequences, which stabilised MoE RL without routing replay; this week's SeqSC is built to fix the drift that remains in GSPO-style training."
links = { pdf = "https://arxiv.org/pdf/2507.18071", arxiv = "https://arxiv.org/abs/2507.18071" }

[[extra.revision]]
title = "The Platonic Representation Hypothesis"
groups = "MIT"
venue_short = "ICML 2024"
venue = "International Conference on Machine Learning (PMLR 235)"
in_zotero = true
why = "Argues that representations from different models and modalities converge as models scale; Platonic Reasoning this week turns that idea into a recipe for reasoning about unpaired modalities."
figure = { file = "platonic-rep.png", caption = "Figure 1: Images and text are projections of a common underlying reality; representation learners are conjectured to converge on a shared representation of it.", license = "CC BY 4.0" }
links = { pdf = "https://raw.githubusercontent.com/mlresearch/v235/main/assets/huh24a/huh24a.pdf", proceedings = "https://proceedings.mlr.press/v235/huh24a.html", arxiv = "https://arxiv.org/abs/2405.07987", code = "https://github.com/minyoungg/platonic-rep" }

[[extra.papers]]
title = "Nemotron 3.5 Embed and Rerank: Open State-of-the-Art Models for Multimodal and Multilingual Retrieval"
groups = "NVIDIA"
venue_short = "arXiv 2026"
venue = "arXiv preprint"
in_zotero = false
topic = "retrieval"
why = "Open 8B and 1B embedders and rerankers for multilingual text and document images; the multimodal embedders keep the text embeddings of Nemotron 3 Embed, and the family reports state of the art on RTEB, ViDoRe v3 (single-vector) and ViDoRe v3.1 reranking."
use_now = "Weights allow commercial use and the 3.5 image embedder is compatible with existing Nemotron 3 text indexes, so you can add page-image retrieval plus a reranker without re-indexing text; the paper also reports reranking reduces agent token usage."
figure = { file = "nemotron-35-embed.png", caption = "Figure 2: Model development and training paths: Nemotron 3 Embed is the text foundation, the 1B variant comes from iterative pruning and distillation, and Nemotron 3.5 Embed keeps the frozen language backbones.", license = "CC BY 4.0" }
links = { pdf = "https://arxiv.org/pdf/2612.02850", arxiv = "https://arxiv.org/abs/2612.02850" }

[[extra.papers]]
title = "FlashRetrieve: Ultrafast and High-Throughput Sparse Retrieval using GPU Acceleration"
groups = "University of Glasgow, Bauhaus-Universität Weimar, Seltz, University of Pisa"
venue_short = "arXiv 2026"
venue = "arXiv preprint"
in_zotero = false
topic = "retrieval"
why = "Exact top-k sparse retrieval on the GPU with dynamic block-max pruning and a shared global threshold: BM25 on MS MARCO at 39 μs/query on a consumer GPU (14× the best exact baseline), SPLADE-v3 at 78 μs/query, and nearly 150k queries/s batched."
use_now = "Swap it in for a CPU inverted index when an agent or RL rollout loop issues many BM25/SPLADE queries; it scales past GPU memory by offloading postings to host memory."
links = { pdf = "https://arxiv.org/pdf/2612.04332", arxiv = "https://arxiv.org/abs/2612.04332", code = "https://github.com/seanmacavaney/flash-retr" }

[[extra.papers]]
title = "DR Tulu 2: Scaling Simulated Environments for Deep Research Agents"
groups = "Allen Institute for AI, University of Waterloo, University of Washington, Carnegie Mellon University"
venue_short = "arXiv 2026"
venue = "arXiv preprint"
in_zotero = false
topic = "agentic"
why = "DR-Anything co-designs research tasks, verifiers and a local search corpus from a document collection; local retrieval cuts search wait per rollout 233-fold with no sim-to-real gap, and DR-Tulu2-4B leads open deep research agents on 9 of 10 benchmarks."
use_now = "For RL on search agents, build a local corpus expanded with the pages the agent is likely to query instead of paying for live web search during rollouts."
figure = { file = "dr-tulu-2.png", caption = "Figure 2: Overview of DR-Anything on a real example from building the Science environment, starting from a seed user query and a collection of scientific papers.", license = "CC BY 4.0" }
links = { pdf = "https://arxiv.org/pdf/2612.02821", arxiv = "https://arxiv.org/abs/2612.02821" }

[[extra.papers]]
title = "Sequence-Level Score Centering Stabilizes Off-Policy LLM Reinforcement Learning"
groups = "Apple"
venue_short = "arXiv 2026"
venue = "arXiv preprint"
in_zotero = false
topic = "rl"
why = "Extends score centering to sequence-level RL (Seq-TIS, GSPO, TOPR) to cancel drift from rollout/trainer mismatch; zero collapses on Qwen3 4B–30B under quantized, noisy and stale samplers, +6.6 to +14.6 points over token-level centering, and about half the steps on a 30B MoE without routing replay."
figure = { file = "seqsc.png", caption = "Figure 3: Optional stopping turns sequence bounds into closed-form expected token weights, via stop-and-mask (GSPO) or stop-and-clip (Seq-TIS, TOPR).", license = "arXiv non-exclusive" }
links = { pdf = "https://arxiv.org/pdf/2612.02448", arxiv = "https://arxiv.org/abs/2612.02448" }

[[extra.papers]]
title = "Platonic Reasoning: Open-World Multimodal Reasoning Without Training on Paired Data"
groups = "Brown University"
venue_short = "arXiv 2026"
venue = "arXiv preprint"
in_zotero = false
topic = "multimodal"
why = "Balestriero and LeCun align a text-only 'Platonic JEPA' with a frozen modality encoder through one linear map fitted on a few pairs; with 10 pairs it answers open questions about simulations and captions sleep EEG better than fine-tuned Qwen3.8 and Gemma 4 VLMs."
figure = { file = "platonic-reasoning.png", caption = "Figure 2: Platonic Reasoning against fine-tuning a VLM: the baseline fine-tunes an open VLM on labeled pairs, while Platonic Reasoning decodes the frozen anchor through a Platonic JEPA.", license = "CC BY 4.0" }
links = { pdf = "https://arxiv.org/pdf/2611.41696", arxiv = "https://arxiv.org/abs/2611.41696" }
+++
