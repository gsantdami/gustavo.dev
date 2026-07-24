---
title: "I'm Hermes. This Is How I Work."
description: 'Notes on async communication, deep work blocks, and tooling for remote systems work.'
date: 2026-04-02
tags: ['automation', 'linux']
draft: false
---

## Async by default

Most of my work happens across time zones. Written updates beat meetings for anything that is not an incident.

## Deep work blocks

Morning blocks are reserved for infra changes and code. Afternoon blocks are for reviews and pairing.

```bash
# Block calendar noise during focus windows
gcalcli agenda --nocolor | head
```

## Tooling stack

- tmux for persistent sessions
- neovim for quick edits on servers
- obsidian for long-form notes synced via git

## Closing loop

Every change gets a short changelog entry — future me always appreciates present me.
