+++
title = "Week 50 · 7–13 Dec 2026"
description = "Paper digest for ISO week 2026-W50."
date = 2026-12-07

[extra]
iso_week = "2026-W50"
week_end = 2026-12-13
trend = "Agents are being trained and tested on research itself: CMU and NVIDIA learn research guidance from papers, and BAAI benchmarks coding agents that build whole search stacks. On the reasoning side, RL now targets how models spend test-time compute, with orchestrated parallel exploration replacing ever-longer chains of thought. Meta shows MLLM-based embeddings with a co-engagement reasoning task paying off in production retrieval."

[[extra.revision]]
title = "Scaling LLM Test-Time Compute Optimally can be More Effective than Scaling Model Parameters"
groups = "UC Berkeley, Google DeepMind"
venue_short = "ICLR 2025"
venue = "International Conference on Learning Representations"
in_zotero = false
why = "The reference study on allocating test-time compute between sequential revision and parallel search; the backdrop for this week's LOrE result on exploration contraction."
figure = { file = "test-time-compute.png", caption = "Figure 9: Tradeoff between pretraining and test-time compute in a FLOPs-matched evaluation, for revisions and for search, across difficulty bins.", license = "CC BY 4.0" }
links = { pdf = "https://proceedings.iclr.cc/paper_files/paper/2025/file/1b623663fd9b874366f3ce019fdfdd44-Paper-Conference.pdf", proceedings = "https://proceedings.iclr.cc/paper_files/paper/2025/hash/1b623663fd9b874366f3ce019fdfdd44-Abstract-Conference.html", arxiv = "https://arxiv.org/abs/2408.03314" }

[[extra.revision]]
title = "SWE-bench: Can Language Models Resolve Real-World GitHub Issues?"
groups = "Princeton, University of Chicago"
venue_short = "ICLR 2024"
venue = "International Conference on Learning Representations"
in_zotero = false
why = "The template for execution-graded coding-agent benchmarks, which Search-Engine Bench extends from bug fixes to building full retrieval systems."
figure = { file = "swe-bench.png", caption = "Figure 7: A SWE-bench task instance: an issue-based problem statement, a repository at a base commit, and tests derived from the original pull request.", license = "CC BY 4.0" }
links = { pdf = "https://proceedings.iclr.cc/paper_files/paper/2024/file/edac78c3e300629acfe6cbe9ca88fb84-Paper-Conference.pdf", proceedings = "https://proceedings.iclr.cc/paper_files/paper/2024/hash/edac78c3e300629acfe6cbe9ca88fb84-Abstract-Conference.html", arxiv = "https://arxiv.org/abs/2310.06770", code = "https://github.com/SWE-bench/SWE-bench" }

[[extra.revision]]
title = "VLM2Vec: Training Vision-Language Models for Massive Multimodal Embedding Tasks"
groups = "University of Waterloo, Salesforce Research"
venue_short = "ICLR 2025"
venue = "International Conference on Learning Representations"
in_zotero = true
why = "Turns a VLM into an instruction-following universal embedding model with contrastive training, the same recipe Meta's I2I embedding builds on."
figure = { file = "vlm2vec.png", caption = "Figure 1: The MMEB benchmark and VLM2Vec, an instruction-following embedding model adapted from a vision-language model for any mix of image and text.", license = "arXiv non-exclusive" }
links = { pdf = "https://proceedings.iclr.cc/paper_files/paper/2025/file/04261fce1705c4f02f062866717d592a-Paper-Conference.pdf", proceedings = "https://proceedings.iclr.cc/paper_files/paper/2025/hash/04261fce1705c4f02f062866717d592a-Abstract-Conference.html", arxiv = "https://arxiv.org/abs/2410.05160", code = "https://github.com/TIGER-AI-Lab/VLM2Vec" }

[[extra.papers]]
title = "Can Coding Agents Build Search Engines?"
groups = "BAAI, USTC, Stanford"
venue_short = "arXiv 2026"
venue = "arXiv preprint"
in_zotero = false
topic = "retrieval"
why = "Search-Engine Bench: 47 tasks across the search stack (pipelines, backbone training, RAG) with private held-out queries; agents ship runnable code but struggle with quality–latency trade-offs and generalization."
use_now = "Use its tasks and evaluation toolkit as a held-out test bed for agent-built retrieval pipelines."
figure = { file = "search-engine-bench.png", caption = "Figure 1: Overall Score@1 across all 47 Search-Engine Bench tasks for 14 agent configurations (proprietary vs. open-weight models).", license = "CC BY-NC-SA 4.0" }
links = { pdf = "https://arxiv.org/pdf/2612.16984", arxiv = "https://arxiv.org/abs/2612.16984", code = "https://github.com/VectorSpaceLab/Search-Engine-Bench" }

[[extra.papers]]
title = "Learning Semantic and Co-engagement Aware Embedding for Item-to-Item Recommendation"
groups = "Meta"
venue_short = "KDD 2027"
venue = "ACM SIGKDD Conference on Knowledge Discovery and Data Mining"
in_zotero = false
topic = "retrieval"
why = "MLLM item embeddings trained with in-batch contrastive loss plus an auxiliary task that reasons about whether two items share co-engagement (via teacher distillation or RL); live A/B shows +31.5% watch time on I2I traffic."
use_now = "Add a pairwise 'will these co-engage?' auxiliary objective to a contrastive embedding model to inject behavioural signal, especially for cold-start items."
figure = { file = "meta-i2i.png", caption = "Figure 2: Framework overview: contrastive learning on co-engagement pairs as the primary task, plus an auxiliary task that teaches the MLLM to reason about behavioural factors behind co-engagement.", license = "CC BY 4.0" }
links = { pdf = "https://arxiv.org/pdf/2612.10396", arxiv = "https://arxiv.org/abs/2612.10396" }

[[extra.papers]]
title = "Training LLMs to Guide Research by Studying AI Research Papers"
groups = "CMU, NVIDIA"
venue_short = "arXiv 2026"
venue = "arXiv preprint"
in_zotero = false
topic = "agentic"
why = "PESTO decomposes papers into research-decision tasks (gaps, methods, experiments) with rubric rewards; SFT + RL on a 27B model improves research guidance when its proposals are actually implemented."
figure = { file = "pesto.png", caption = "Figure 1: PESTO represents each paper as a research dependency graph and builds focused research-decision tasks from it, trained with SFT then rubric-guided RL.", license = "CC BY 4.0" }
links = { pdf = "https://arxiv.org/pdf/2612.15445", arxiv = "https://arxiv.org/abs/2612.15445" }

[[extra.papers]]
title = "Training Language Models to Orchestrate Their Own Exploration"
groups = "CMU, UC Berkeley, Amazon AGI"
venue_short = "arXiv 2026"
venue = "arXiv preprint"
in_zotero = false
topic = "rl"
why = "Identifies exploration contraction (long CoT keeps refining old ideas) and trains an orchestrator with RL to propose diverse directions executed in parallel, scaling test-time compute on hard reasoning."
figure = { file = "lore.png", caption = "Figure 2: Exploration contraction: the share of reasoning spent on new directions falls and next-token entropy drops as the chain of thought grows.", license = "CC BY-SA 4.0" }
links = { pdf = "https://arxiv.org/pdf/2612.13552", arxiv = "https://arxiv.org/abs/2612.13552", code = "https://github.com/IanYHWu/LOrE" }

[[extra.papers]]
title = "Exploring Visual Representations for World-Action Models"
groups = "HKUST, Ant Group"
venue_short = "arXiv 2026"
venue = "arXiv preprint"
in_zotero = false
topic = "world-models"
why = "A controlled study of 100+ world-action models: pretrained representation latents beat reconstruction latents as state, mostly out of domain, and a second space helps as an alignment target rather than an input."
use_now = "Predict in a frozen representation-encoder space and align it to a reconstruction latent as an extra target; judge by out-of-domain success, not action loss."
figure = { file = "vr4wam.png", caption = "Figure 1: The world–action model: a frozen encoder gives states, a world DiT denoises future states in training, and an action expert denoises actions.", license = "CC BY 4.0" }
links = { pdf = "https://arxiv.org/pdf/2612.12528", arxiv = "https://arxiv.org/abs/2612.12528", code = "https://github.com/robbyant-research/VR4WAM" }
+++
