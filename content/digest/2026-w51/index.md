+++
title = "Week 51 · 14–20 Dec 2026"
description = "Paper digest for ISO week 2026-W51."
date = 2026-12-14

[extra]
iso_week = "2026-W51"
week_end = 2026-12-20
trend = "Agentic RL is moving its effort into the training loop itself: Berkeley, Meta and Princeton rewrite tasks online so they keep giving signal, and NVIDIA fixes off-policy drift in asynchronous RL with one KL term. In retrieval, Jev-style decision models now rerank better than hosted pointwise rerankers at lower cost, and Meta reports what breaks when LLM-native generative retrieval meets a production feed. JEPA world models get better data, not just better planners."

[[extra.revision]]
title = "Is ChatGPT Good at Search? Investigating Large Language Models as Re-Ranking Agents"
groups = "Shandong University, Baidu, Leiden University"
venue_short = "EMNLP 2023"
venue = "Conference on Empirical Methods in Natural Language Processing"
in_zotero = false
why = "RankGPT: the permutation-generation and sliding-window recipe that most LLM rerankers, including this week's decision-model rerankers, are compared against."
figure = { file = "rankgpt.png", caption = "Figure 3: Re-ranking 8 passages with sliding windows of size 4 and step 2, applied back to front.", license = "arXiv non-exclusive" }
links = { pdf = "https://aclanthology.org/2023.emnlp-main.923.pdf", proceedings = "https://aclanthology.org/2023.emnlp-main.923/", arxiv = "https://arxiv.org/abs/2304.09542", code = "https://github.com/sunnweiwei/RankGPT" }

[[extra.revision]]
title = "DAPO: An Open-Source LLM Reinforcement Learning System at Scale"
groups = "ByteDance Seed, Tsinghua AIR"
venue_short = "NeurIPS 2025"
venue = "Advances in Neural Information Processing Systems"
in_zotero = false
why = "Clip-higher, dynamic sampling and token-level loss: the open GRPO fixes that ArtRL and REINFORCE-K build on when tasks stop giving signal or training destabilises."
links = { pdf = "https://arxiv.org/pdf/2503.14476", arxiv = "https://arxiv.org/abs/2503.14476", code = "https://github.com/BytedTsinghua-SIA/DAPO" }

[[extra.revision]]
title = "DINO-WM: World Models on Pre-trained Visual Features enable Zero-shot Planning"
groups = "New York University, Meta"
venue_short = "ICML 2025"
venue = "International Conference on Machine Learning"
in_zotero = false
why = "Latent world model on frozen DINOv2 patch features with MPC planning: the setup that this week's JEPA world-model papers extend."
figure = { file = "dino-wm.png", caption = "Figure 1: DINO-WM trains a world model on pretrained DINOv2 embeddings and plans towards a goal observation with model predictive control.", license = "CC BY 4.0" }
links = { pdf = "https://arxiv.org/pdf/2411.04983", arxiv = "https://arxiv.org/abs/2411.04983", code = "https://github.com/gaoyuezhou/dino_wm" }

[[extra.papers]]
title = "ArtRL: Adaptively Rewriting Tasks Online for Agentic RL"
groups = "UC Berkeley, Meta Superintelligence Labs, Princeton"
venue_short = "arXiv 2026"
venue = "arXiv preprint"
in_zotero = false
topic = "agentic"
why = "When a task gives no learning signal, a coding agent rewrites its instruction, environment, reference solution and verifier to match the policy; RL alone on 1,235 seed tasks lifts Qwen3.5-9B from 22.2% to 40.2% on Terminal-Bench 2.1."
use_now = "Log zero-variance tasks during agentic RL and have an agent rewrite them (with a verifier written blind to the solution) instead of dropping them."
links = { pdf = "https://arxiv.org/pdf/2612.21970", arxiv = "https://arxiv.org/abs/2612.21970", code = "https://github.com/facebookresearch/ArtRL" }

[[extra.papers]]
title = "REINFORCE-K: Stable Asynchronous RL with KL-Regularized Importance Sampling"
groups = "NVIDIA"
venue_short = "arXiv 2026"
venue = "arXiv preprint"
in_zotero = false
topic = "rl"
why = "Keeps unclipped importance sampling in asynchronous RL and adds a forward-KL penalty to the engine's recorded probabilities, provably bounding importance-weight variance whether the mismatch comes from weight lag or kernels."
use_now = "Add the forward-KL term to the learner loss in async RL instead of masking or clipping mismatched tokens."
links = { pdf = "https://arxiv.org/pdf/2612.27713", arxiv = "https://arxiv.org/abs/2612.27713" }

[[extra.papers]]
title = "Challenges and Solutions: Scaling LLM-Native Generative Retrieval to Large-scale In-Feed Recommendations"
groups = "Meta"
venue_short = "arXiv 2026"
venue = "arXiv preprint"
in_zotero = false
topic = "retrieval"
why = "Production lessons for semantic-ID generative retrieval with an LLM backbone: reasoning at inference collapses beam diversity, logged data biases toward old items, and new items are under-served; each gets a concrete fix such as a recency token."
links = { pdf = "https://arxiv.org/pdf/2612.27628", arxiv = "https://arxiv.org/abs/2612.27628" }

[[extra.papers]]
title = "BlitzRank++ with Decision Models: Effective Reranking at Lower Cost"
groups = "University of Waterloo"
venue_short = "arXiv 2026"
venue = "arXiv preprint"
in_zotero = false
topic = "retrieval"
why = "Jev-style decision models rerank out of the box: paired with the BlitzRank++ scheduler, the cheapest one beats Cohere Rerank 5 Pro and Voyage rerank-3 on TREC DL, BEIR, BRIGHT and Mr. TyDi at roughly half the API cost."
use_now = "If you rerank with an LLM, use graded scoring in shared context rather than yes/no; prompt format and window size alone moved DL nDCG@10 by up to 10.4 points."
figure = { file = "blitzrank.png", caption = "Figure 3: Prompt format and window size on TREC DL: nDCG@10, API cost per 1,000 queries, and gain over BM25 per unit cost.", license = "CC BY 4.0" }
links = { pdf = "https://arxiv.org/pdf/2612.22833", arxiv = "https://arxiv.org/abs/2612.22833" }

[[extra.papers]]
title = "A²-JEPA: From Continuation to Consequences, Learning Action Dynamics in JEPA World Models"
groups = "Tsinghua University, BAAI, Tensorwell"
venue_short = "arXiv 2026"
venue = "arXiv preprint"
in_zotero = false
topic = "world-models"
why = "Expert-trained JEPA world models learn continuation, not consequences; perturbing expert actions during collection plus an inverse-dynamics loss raises Meta-World success on out-of-expert goals from 23.9% to 71.9%."
figure = { file = "a2-jepa.png", caption = "Figure 2: Overview of A²-JEPA: action excitation adds noise to expert commands, and action inference predicts executed actions with an inverse dynamics model.", license = "arXiv non-exclusive" }
links = { pdf = "https://arxiv.org/pdf/2612.28528", arxiv = "https://arxiv.org/abs/2612.28528" }
+++
