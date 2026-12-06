# Kairo | Sales workflow automation

Kairo is a personal fork of [n8n](https://github.com/n8n-io/n8n), adapted by Alfred Ling for sales workflows. The idea is simple: start a routine report, get back to prospecting and follow-ups, and pick up the result later without running it again.

This is the **public portfolio edition**, not the full application source or an installer. It documents the real implementation and ships a runnable, offline example with synthetic data. It contains no copied n8n runtime, Enterprise features, credentials, private deployment history or live workspace data.

| Feature | What it does | What was tested |
| --- | --- | --- |
| [Kairo Bridge](docs/bridge.md) | Hands approved workflow jobs from macOS to a Windows worker and returns the result later. | A synthetic report ran after the submitting client disconnected; a fresh Mac client retrieved and verified the artifact. A retry did not run the job twice. |
| [Notion context](docs/notion.md) | Gives Assistant and Chat access to selected context without embedding a Notion UI. | Both surfaces returned a harmless marker from a single shared Notion page in a read-only pilot. |
| [Sales report demo](examples/pipeline-report.mjs) | Produces a short follow-up brief and pipeline totals from mock deals. | Run it offline with Node.js; no credentials or external calls. |

```sh
node examples/pipeline-report.mjs
node --test examples/pipeline-report.test.mjs
```

Account briefs and recurring pipeline summaries are intended uses, not claims of customer deployment. Kairo is an independent project and is not endorsed by n8n or Notion. This repository does not redistribute upstream code or grant rights to it; see [n8n's licensing notices](https://github.com/n8n-io/n8n/blob/master/LICENSE.md) for the upstream software.
