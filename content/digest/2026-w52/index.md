+++
title = "Week 52 · 21–27 Dec 2026"
description = "Paper digest for ISO week 2026-W52."
date = 2026-12-21

[extra]
iso_week = "2026-W52"
week_end = 2026-12-27
trend = "Learning new things without breaking old ones is the thread this week: Microsoft anchors off-policy RL to a slowly moving reference policy, and CMU and Berkeley transplant weight updates learned on a simulated \"pretrained\" copy of the model. Prime Intellect opens the weights and much of the stack behind a 284B agentic model co-trained with its harness. On the retrieval side, a Microsoft audit finds that HotpotQA, NQ and PopQA barely reward better retrieval any more."

[[extra.revision]]
title = "HippoRAG: Neurobiologically Inspired Long-Term Memory for Large Language Models"
groups = "The Ohio State University, Stanford"
venue_short = "NeurIPS 2024"
venue = "Advances in Neural Information Processing Systems"
in_zotero = true
why = "Knowledge graph plus Personalized PageRank for single-step multi-hop retrieval: the line of graph-based RAG whose successor, HippoRAG 2, is put to the test in this week's benchmark audit."
figure = { file = "hipporag.png", caption = "Figure 2: Detailed HippoRAG methodology: offline indexing turns passages into open knowledge-graph triples, which online retrieval then searches from the query's concepts.", license = "arXiv non-exclusive" }
links = { pdf = "https://proceedings.neurips.cc/paper_files/paper/2024/file/6ddc001d07ca4f319af96a3024f6dbd1-Paper-Conference.pdf", proceedings = "https://proceedings.neurips.cc/paper_files/paper/2024/hash/6ddc001d07ca4f319af96a3024f6dbd1-Abstract-Conference.html", arxiv = "https://arxiv.org/abs/2405.14831", code = "https://github.com/OSU-NLP-Group/HippoRAG" }

[[extra.revision]]
title = "Editing Models with Task Arithmetic"
groups = "University of Washington, Microsoft Research, Allen Institute for AI"
venue_short = "ICLR 2023"
venue = "International Conference on Learning Representations"
in_zotero = false
why = "Task vectors: the difference between finetuned and original weights can be added, negated and combined. Catalyzed finetuning is the same arithmetic with a better-chosen starting point."
links = { pdf = "https://arxiv.org/pdf/2212.04089", arxiv = "https://arxiv.org/abs/2212.04089", code = "https://github.com/mlfoundations/task_vectors" }

[[extra.revision]]
title = "DeepSeekMath: Pushing the Limits of Mathematical Reasoning in Open Language Models"
groups = "DeepSeek-AI, Tsinghua University, Peking University"
venue_short = "arXiv 2024"
venue = "arXiv preprint"
in_zotero = true
why = "Introduces GRPO, the critic-free PPO variant behind most LLM reasoning RL and the baseline whose off-policy collapse this week's Nesterov Policy Optimization sets out to fix."
figure = { file = "deepseekmath.png", caption = "Figure 2: An iterative pipeline that collects mathematical web pages from Common Crawl.", license = "arXiv non-exclusive" }
links = { pdf = "https://arxiv.org/pdf/2402.03300", arxiv = "https://arxiv.org/abs/2402.03300", code = "https://github.com/deepseek-ai/DeepSeek-Math" }

[[extra.papers]]
title = "Are We Done with Multi-Hop RAG? An Evidence-Ladder Audit of Five QA Benchmarks"
groups = "Microsoft"
venue_short = "ECIR 2027"
venue = "European Conference on Information Retrieval"
in_zotero = false
topic = "retrieval"
why = "Fixes the reader and varies only the evidence, from none to gold: on HotpotQA, NQ and PopQA the strongest pipeline beats dense top-5 by at most 3.5 F1 and HippoRAG 2 is indistinguishable from its own dense retriever, while MuSiQue and 2WikiMultiHopQA still gain 16–19 F1."
use_now = "Evaluate retrieval on MuSiQue-style chains with unnamed hops rather than HotpotQA, NQ or PopQA, and report paired confidence intervals: a 1 F1 gap on 1,000 questions is below what the test can detect."
links = { pdf = "https://arxiv.org/pdf/2612.35738", arxiv = "https://arxiv.org/abs/2612.35738" }

[[extra.papers]]
title = "INTELLECT-4: Technical Report"
groups = "Prime Intellect"
venue_short = "arXiv 2026"
venue = "arXiv preprint"
in_zotero = false
topic = "agentic"
why = "A 284B mixture-of-experts agent model with open weights and a detailed recipe: SFT, then asynchronous RL on about 21,400 verifiable tasks, trained inside its own recursive-language-model harness. It beats DeepSeek-V4-Flash-0731, post-trained from the same base, on 13 of 14 agentic suites."
use_now = "For asynchronous RL, copy the stability recipe: exact score centering plus replaying the sampler's token support and expert routes kept mismatch KL below 0.007 with rollouts up to 64 steps stale."
links = { pdf = "https://arxiv.org/pdf/2612.35428", arxiv = "https://arxiv.org/abs/2612.35428", code = "https://github.com/PrimeIntellect-ai/prime-rl" }

[[extra.papers]]
title = "Nesterov Policy Optimization"
groups = "Microsoft Research"
venue_short = "arXiv 2026"
venue = "arXiv preprint"
in_zotero = false
topic = "rl"
why = "Drops importance ratios and regularises off-policy RL towards a moving anchor (slow parameter average plus lookahead). With stale FP4 rollouts on Qwen3.6-35B-A3B it reaches 85.8% mean agentic success against 63.2% for the best baseline, with general-text perplexity almost unchanged."
use_now = "Track perplexity on general text during RL: it exposes forgetting that the task reward does not show."
figure = { file = "npo.png", caption = "Figure 1: Left: unanchored RL drifts into high-perplexity regions and a frozen anchor limits progress, while NPO follows a moving Nesterov anchor. Right: training trajectories on Countdown.", license = "CC BY 4.0" }
links = { pdf = "https://arxiv.org/pdf/2612.41057", arxiv = "https://arxiv.org/abs/2612.41057", code = "https://github.com/callsys/NPO" }

[[extra.papers]]
title = "Catalyzed Finetuning: Simulating Pretrained Models Improves Continual Learning for Post-Trained Models"
groups = "Carnegie Mellon University, UC Berkeley"
venue_short = "arXiv 2026"
venue = "arXiv preprint"
in_zotero = false
topic = "rl"
why = "Continual learning on top of RL-trained reasoning models: briefly finetune a copy on pretraining data, learn the new task there, and add only that second update back to the original. New-task gains are 1.4–3.8× those of the strongest baseline without harming the post-trained tasks."
use_now = "Before continual finetuning of a post-trained model, try a brief FineWeb-Edu or DCLM warm-up on a copy and merge back only the task update; no pretrained checkpoint is needed."
links = { pdf = "https://arxiv.org/pdf/2612.34081", arxiv = "https://arxiv.org/abs/2612.34081", code = "https://github.com/ChenWu98/catalyzed-finetuning" }

[[extra.papers]]
title = "Plato's Key: The Shared Geometry of Language Models"
groups = "Stanford"
venue_short = "arXiv 2026"
venue = "arXiv preprint"
in_zotero = false
topic = "representation"
why = "A closed-form map (centre, rotate, scale) lets one frozen LLM use another's hidden state: across 12 models it keeps a median 72.5% of within-model transfer accuracy, on par with ridge regression and MLP maps, though so far only for single-hop factual recall."
figure = { file = "platos-key.png", caption = "Figure 7: Percentage of within-model transfer accuracy retained for each donor–recipient pair across all 12 models (median 72.5%).", license = "arXiv non-exclusive" }
links = { pdf = "https://arxiv.org/pdf/2612.33762", arxiv = "https://arxiv.org/abs/2612.33762", code = "https://github.com/HazyResearch/platos-key" }
+++
