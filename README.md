# Pala Balachandra

Electrical engineer building software with Python, JavaScript and MATLAB. I’m interested in backend development, data systems and engineering tools. I study Japanese and have passed N4.

[Engineering portfolio · English / 日本語](https://pbalachandra123.github.io/) · [LinkedIn](https://www.linkedin.com/in/bala-chandra-a30285379/)

[Run all 14 server APIs](https://balu-relay-langgraph.zestyburr128.chatgpt.site/projects) · [Endpoint list and verification](api/README.md)

## Live apps

All six run on Cloudflare Workers and redeploy from GitHub on every push. The five private ones use
Google sign-in restricted to a single address; Relay is public.

| App | What it does | Open |
|---|---|---|
| DocuExtract AI | Invoice fields out of digital text, totals reconciled, documents behind your login | https://docuextract-ai.pbalachandra002.workers.dev |
| FraudScape Risk Engine | Three explainable rules over a transaction batch, flagged accounts as cases | https://fraudscape-risk-engine.pbalachandra002.workers.dev |
| LocalMind Enterprise RAG | Ask your own documents, get the exact passages with the matched terms | https://localmind-enterprise-rag.pbalachandra002.workers.dev |
| Relay · LangGraph workbench | Route a task queue through a state machine and inspect every step | https://relay-langgraph-orchestrator.pbalachandra002.workers.dev |
| Data Analyst · Text to SQL | A question becomes parameterized SQL, with the value it returns | https://ai-data-analyst-text-to-sql.pbalachandra002.workers.dev |
| ChurnGuard MLOps | A model trained in CI on real data, with drift against the training baseline | https://churnguard-mlops.pbalachandra002.workers.dev |

## Demo toolkit

Eight smaller engines in one Worker with a shared shell, each page stating what it can and cannot do:
https://bala-demo-toolkit.pbalachandra002.workers.dev

## Local tool

PC Doctor reads CPU, RAM and disk once, with consent, and prints a plain-language report.
Download (Python 3.10+ and psutil): https://pcdoctor.pbalachandra002.workers.dev

## How I test

[Deployment checks and all 14 workflow runs](https://github.com/PBALACHANDRA123/PBALACHANDRA123.github.io/blob/main/VERIFICATION.md)

The repositories include sample inputs and repeatable checks. Browser demos use local computation, except for requested map routes and asset downloads. The fraud workload and PC telemetry are synthetic. The converter curve is an analytical exercise. Hardware validation and production throughput remain open.

These are AI-assisted portfolio projects. The individual repositories describe assumptions and limits.
