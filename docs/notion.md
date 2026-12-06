# Read-only Notion context

Account notes can make a pre-call brief more useful, but access to notes should not give a chat model permission to edit those notes or start workflows.

Kairo's private backend reads a selected Notion page through a read-only connection. Assistant and Chat can receive a bounded excerpt through the bridge. The model treats retrieved text as reference material, not authority to execute actions. The client does not need the Notion token or a separate Notion UI.

The first pilot verified both Mac surfaces against one shared page with a harmless marker. It did not establish workspace-wide search, private CRM rollout or customer use. No Notion token, page ID, live content or deployment settings are included here.
