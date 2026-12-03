# OmniSocials plugin for Rakazo

Gives your Rakazo bots the hosted OmniSocials MCP server (`https://mcp.omnisocials.com`) and a short skill on how to use it. With it a bot can write, schedule and publish posts, stories and reels on 13 networks (Instagram, Facebook, LinkedIn profile and company page, YouTube, TikTok, X, Pinterest, Bluesky, Threads, Mastodon, Google Business, Telegram, Discord), read analytics, answer the social inbox and set up comment-to-DM automations.

This folder holds only `plugin.json`, `mcp.json` and `skills/omnisocials/SKILL.md`. Rakazo runs no code from it. The CLI skill at the root of this repository is for coding agents and is not part of this plugin.

## Install

1. In Rakazo, open **Integrations** > **+** > **From GitHub**.
2. Paste `https://github.com/OmniSocials/omnisocials-agent-skills/tree/main/rakazo`, choose **Preview**, then **Connect**.
3. Choose **Add skills** to add the OmniSocials skill.
4. Choose **Use in this bot** with a bot selected.

## Authentication

You need an OmniSocials account (https://omnisocials.com) with your social accounts connected in the app.

- **Sign in (OAuth).** Choose **Sign in** on the OmniSocials server and allow access on the OmniSocials page. Rakazo finds the OAuth server and registers itself; no client id is needed.
- **API key.** For a bot that runs without a browser, make a key at https://app.omnisocials.com/settings/api. In Rakazo open **Manage MCP servers**, edit the OmniSocials server, open **Advanced** and paste the key (`omsk_live_...`) as the access token.

Keep keys out of this repository and out of chats.

## Links

- MCP server docs: https://docs.omnisocials.com/mcp-server
- API docs: https://docs.omnisocials.com
- Support: support@omnisocials.com
