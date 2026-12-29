---
name: bailong-q-voice
description: Open the Bailong Q animated dragon companion, react to a short phrase or manage the user's explicit single-conversation link. Use when a user requests 打开白龙语音版, 白龙陪伴, 打开白龙, 白龙联动 or the Bailong Q panel.
---

# Bailong Q

For “打开白龙语音版” or “打开白龙” call the plugin's `bailong_open` tool with an empty argument object. For a reaction to a specific short phrase, only pass the phrase explicitly supplied for that purpose as `text`. The app returns a short line, topic badges and an expression. If the host only supports text, show the text result.

An already-linked visible side panel follows the selected thread on its own. For normal conversation, including a request to try automatic keyword follow in the existing panel, do not call `bailong_open` again. Reopening it creates another card. Reserve a text-bearing open call for an explicitly requested standalone reaction.

In ChatGPT desktop the user can select **白龙 Q · 语音版** from a conversation's new content tab menu, or from the sidebar when available. If the native entry is unavailable and the user wants a visual panel, open the bundled `../../assets/panel.html` relative to this file in the host's in-app browser if available. The file runs offline without chat access.

## Optional desktop link

Only for an explicit user request to link the current local conversation, explain that the local helper will read recent user messages and final replies from that one thread while the visible companion is active. It replaces any previous selection for this OS user. Run `node "../../server/bind.cjs" --current` with the directory containing this skill as working directory, then ask the user to look for “联动中” in the panel. If it shows “跟随已绑定对话”, tap that control once to opt this panel in. Do not approve following a different conversation. For an explicit unlink request, run the same command with `--off`. Use `--status` to check status. Do not supply a different conversation ID. If the local thread environment is unavailable, leave the companion offline. Never pass chat history as a tool argument, inspect the main window, or call the app-only sync tool from the model.
