# Live engineering APIs

[Open the console](https://balu-relay-langgraph.zestyburr128.chatgpt.site/projects) · [Health](https://balu-relay-langgraph.zestyburr128.chatgpt.site/health) · [Request catalog](https://balu-relay-langgraph.zestyburr128.chatgpt.site/api/projects)

Each console accepts editable JSON and sends it to the same public Worker. Use synthetic inputs only. Project endpoints return results directly without saving request bodies in an application database. They share hosting and per-instance request limits. The separate Relay workflow receipt endpoint has its own persistence behavior.

| Console | POST path |
|---|---|
| [FraudScape Risk Engine](https://balu-relay-langgraph.zestyburr128.chatgpt.site/projects/fraudscape) | `/api/projects/fraudscape/run` |
| [Smart Traffic Navigation](https://balu-relay-langgraph.zestyburr128.chatgpt.site/projects/navigation) | `/api/projects/navigation/run` |
| [Message review](https://balu-relay-langgraph.zestyburr128.chatgpt.site/projects/messages) | `/api/projects/messages/run` |
| [DAB phase shift](https://balu-relay-langgraph.zestyburr128.chatgpt.site/projects/dab) | `/api/projects/dab/run` |
| [PC Doctor](https://balu-relay-langgraph.zestyburr128.chatgpt.site/projects/pcdoctor) | `/api/projects/pcdoctor/run` |
| [LocalMind Enterprise RAG](https://balu-relay-langgraph.zestyburr128.chatgpt.site/projects/localmind) | `/api/projects/localmind/run` |
| [GPUFlow Intelligent Scheduler](https://balu-relay-langgraph.zestyburr128.chatgpt.site/projects/gpuflow) | `/api/projects/gpuflow/run` |
| [ChurnGuard MLOps](https://balu-relay-langgraph.zestyburr128.chatgpt.site/projects/churnguard) | `/api/projects/churnguard/run` |
| [DocuExtract AI](https://balu-relay-langgraph.zestyburr128.chatgpt.site/projects/docuextract) | `/api/projects/docuextract/run` |
| [MCP Assistant Audit Logs](https://balu-relay-langgraph.zestyburr128.chatgpt.site/projects/audit) | `/api/projects/audit/run` |
| [Relay](https://balu-relay-langgraph.zestyburr128.chatgpt.site/projects/relay) | `/api/projects/relay/run` |
| [Data Analyst Text to SQL](https://balu-relay-langgraph.zestyburr128.chatgpt.site/projects/sales) | `/api/projects/sales/run` |
| [Knowledge Graph Retrieval](https://balu-relay-langgraph.zestyburr128.chatgpt.site/projects/knowledge) | `/api/projects/knowledge/run` |
| [AI SaaS Usage Planner](https://balu-relay-langgraph.zestyburr128.chatgpt.site/projects/usage) | `/api/projects/usage/run` |

## Verification

[13 December 2026 IST results](results.json) · [Reference outputs](expected.json) · [Sample inputs](catalog.json)

Run `python api/verify.py` from the repository root. This checks a sample for each of the 14 routes against reference outputs. Passing one sample per route does not establish correctness for arbitrary inputs or production capacity.

The deployment uses a shared JavaScript Worker. Relay executes LangGraph. The 13 other engines are JavaScript adaptations of the Python examples. The SQL demo runs an allowlisted query against sample rows in D1. PC Doctor uses exported Isolation Forest trees trained on synthetic telemetry. The DAB calculator uses an ideal equation. No device diagnosis, physical converter validation or emergency messaging is provided. Relay summaries run separately in the [browser demo](https://pbalachandra123.github.io/relay/).

Use JSON bodies up to 64 KiB. The server returns HTTP 400 for invalid input, 413 for oversized requests, 415 for unsupported content types and 429 when throttled.
