> **Superseded for seven projects (18 December 2026).** Traffic, message review, DAB, GPU scheduling,
> audit logs, knowledge retrieval and usage pricing now run as pages in the
> [demo toolkit](https://bala-demo-toolkit.pbalachandra002.workers.dev), and their engines are covered
> there by tests, five of them byte-for-byte against the original Python. The rows below are kept as the
> record of the checks run on 13 December at those revisions; the `demos.html?project=` links in them
> describe where those demos lived then.

# Deployment checks · 13 December 2026 IST

**Server update** · [14 server endpoints and test results](api/README.md) are available alongside the original local demos.

[Release c71fa62](https://github.com/PBALACHANDRA123/PBALACHANDRA123.github.io/commit/c71fa62c6d2f1be7d02cd019dd9859124168b276) serves 14 interactive demos. These are browser demos. The Python HTTP servers, databases and Cloudflare deployment have separate lifecycles.

I checked the published files against the release bytes for 14 MP4s and seven site assets. All matched. Each short clip uses frames from a local Chromium run, with time compressed. The clips do not measure latency.

All 13 Python samples returned output in the deployed Chromium browser test. Relay returned two accepted tasks at 390 px width. Its optional local FLAN-T5 summary kept the owner but omitted the deadline. The [Chennai map](https://pbalachandra123.github.io/chennai/) uses OSRM, independently of the weighted graph demo.

## GitHub Actions at the checked revisions

| Repository | Workflow run | Browser |
|---|---|---|
| FraudScape-Risk-Engine | [success · 49021394828](https://github.com/PBALACHANDRA123/FraudScape-Risk-Engine/actions/runs/49021394828) | [Run](https://pbalachandra123.github.io/demos.html?project=FraudScape-Risk-Engine) · [Clip](https://pbalachandra123.github.io/clips/FraudScape-Risk-Engine.mp4) |
| Smart-Traffic-Navigation | [success · 49021858985](https://github.com/PBALACHANDRA123/Smart-Traffic-Navigation/actions/runs/49021858985) | [Run](https://pbalachandra123.github.io/demos.html?project=Smart-Traffic-Navigation) · [Clip](https://pbalachandra123.github.io/clips/Smart-Traffic-Navigation.mp4) |
| Distress-Detection-SOS-Engine | [success · 49021864200](https://github.com/PBALACHANDRA123/Distress-Detection-SOS-Engine/actions/runs/49021864200) | [Run](https://pbalachandra123.github.io/demos.html?project=Distress-Detection-SOS-Engine) · [Clip](https://pbalachandra123.github.io/clips/Distress-Detection-SOS-Engine.mp4) |
| Dual-Active-Bridge-EV-Charger | [success · 49021860719](https://github.com/PBALACHANDRA123/Dual-Active-Bridge-EV-Charger/actions/runs/49021860719) | [Run](https://pbalachandra123.github.io/demos.html?project=Dual-Active-Bridge-EV-Charger) · [Clip](https://pbalachandra123.github.io/clips/Dual-Active-Bridge-EV-Charger.mp4) |
| PCDoctor-AI-Diagnostics | [success · 49021862287](https://github.com/PBALACHANDRA123/PCDoctor-AI-Diagnostics/actions/runs/49021862287) | [Run](https://pbalachandra123.github.io/demos.html?project=PCDoctor-AI-Diagnostics) · [Clip](https://pbalachandra123.github.io/clips/PCDoctor-AI-Diagnostics.mp4) |
| LocalMind-Enterprise-RAG | [success · 48473309593](https://github.com/PBALACHANDRA123/LocalMind-Enterprise-RAG/actions/runs/48473309593) | [Run](https://pbalachandra123.github.io/demos.html?project=LocalMind-Enterprise-RAG) · [Clip](https://pbalachandra123.github.io/clips/LocalMind-Enterprise-RAG.mp4) |
| GPUFlow-Intelligent-Scheduler | [success · 48473328591](https://github.com/PBALACHANDRA123/GPUFlow-Intelligent-Scheduler/actions/runs/48473328591) | [Run](https://pbalachandra123.github.io/demos.html?project=GPUFlow-Intelligent-Scheduler) · [Clip](https://pbalachandra123.github.io/clips/GPUFlow-Intelligent-Scheduler.mp4) |
| ChurnGuard-MLOps | [success · 48473336573](https://github.com/PBALACHANDRA123/ChurnGuard-MLOps/actions/runs/48473336573) | [Run](https://pbalachandra123.github.io/demos.html?project=ChurnGuard-MLOps) · [Clip](https://pbalachandra123.github.io/clips/ChurnGuard-MLOps.mp4) |
| DocuExtract-AI | [success · 48473348896](https://github.com/PBALACHANDRA123/DocuExtract-AI/actions/runs/48473348896) | [Run](https://pbalachandra123.github.io/demos.html?project=DocuExtract-AI) · [Clip](https://pbalachandra123.github.io/clips/DocuExtract-AI.mp4) |
| mcp-ai-assistant-audit-logs | [success · 48473358353](https://github.com/PBALACHANDRA123/mcp-ai-assistant-audit-logs/actions/runs/48473358353) | [Run](https://pbalachandra123.github.io/demos.html?project=mcp-ai-assistant-audit-logs) · [Clip](https://pbalachandra123.github.io/clips/mcp-ai-assistant-audit-logs.mp4) |
| multi-agent-langgraph-orchest-rator | [success · 49021865098](https://github.com/PBALACHANDRA123/multi-agent-langgraph-orchest-rator/actions/runs/49021865098) | [Run](https://pbalachandra123.github.io/relay/) · [Clip](https://pbalachandra123.github.io/clips/multi-agent-langgraph-orchest-rator.mp4) |
| ai-data-analyst-text-to-sql | [success · 48473378784](https://github.com/PBALACHANDRA123/ai-data-analyst-text-to-sql/actions/runs/48473378784) | [Run](https://pbalachandra123.github.io/demos.html?project=ai-data-analyst-text-to-sql) · [Clip](https://pbalachandra123.github.io/clips/ai-data-analyst-text-to-sql.mp4) |
| knowledge-graph-rag-neo4j | [success · 48473388804](https://github.com/PBALACHANDRA123/knowledge-graph-rag-neo4j/actions/runs/48473388804) | [Run](https://pbalachandra123.github.io/demos.html?project=knowledge-graph-rag-neo4j) · [Clip](https://pbalachandra123.github.io/clips/knowledge-graph-rag-neo4j.mp4) |
| fullstack-ai-saas-starter | [success · 48473398268](https://github.com/PBALACHANDRA123/fullstack-ai-saas-starter/actions/runs/48473398268) | [Run](https://pbalachandra123.github.io/demos.html?project=fullstack-ai-saas-starter) · [Clip](https://pbalachandra123.github.io/clips/fullstack-ai-saas-starter.mp4) |

## Repeat the checks

Use Python 3.11+ with Playwright and Chromium installed. Run `python check_demos.py` for sample completion and video headers. Set `INCLUDE_MODEL=1` to download and run the model. The check tests workflow completion, not factual accuracy. The Python demos download Pyodide packages on demand.

The local test suites passed 50 Python tests across 13 repositories, 17 Relay Node tests and 8 Relay desktop/mobile browser cases. No original Simulink model or physical PC telemetry was validated. The [FraudScape workload](https://github.com/PBALACHANDRA123/FraudScape-Risk-Engine/blob/main/workload-result.json) measures synthetic in-process scoring.
