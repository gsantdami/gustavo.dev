---
title: 'DE, WM, X11 and Wayland'
description: 'Notes on display servers, window managers, and why I still run a minimal X11 stack.'
date: 2026-01-10
tags: ['linux', 'desktop']
draft: false
---

## Display servers

X11 has been the Unix desktop standard for decades. Wayland is the intended successor, but the migration is uneven.

## Window managers

I prefer dynamic tiling WMs — they stay out of the way and map cleanly to keyboard-driven workflows.

```bash
# ~/.xinitrc
exec dwm
```

## Why not full DE?

Desktop environments bundle policy with polish. For a systems-focused workflow, a WM plus a few suckless tools is enough.

## Go utility example

A small brightness helper:

```go
package main

import (
    "fmt"
    "os/exec"
)

func main() {
    cmd := exec.Command("xbacklight", "-inc", "10")
    if err := cmd.Run(); err != nil {
        fmt.Println("xbacklight not available")
    }
}
```

## Current setup

- Arch Linux
- dwm + st + dmenu
- NetworkManager for connectivity
- mako for notifications
