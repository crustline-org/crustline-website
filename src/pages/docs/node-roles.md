---
layout: ../../layouts/Docs.astro
title: Node roles
section: Concepts
description: One program, crustd, runs in three roles. The role decides which capabilities are switched on.
---

## The three roles

<div class="table-scroll">

| Role | Announces a game server | Stores records of others | Answers catalog queries | Synchronises |
| --- | --- | --- | --- | --- |
| Game Server | Yes | No | Only about itself | No, it only publishes |
| Full Node | Yes | Yes | Yes | Yes |
| Dedicated Hub | No | Yes | Yes | Yes |

</div>

## Which one you need

- **Game Server** is the role for most owners. It announces your server and does nothing else.
- **Full Node** announces your server and also helps the network by keeping and serving the catalog.
- **Dedicated Hub** serves the catalog without running a game server.

Hubs are interchangeable. No hub owns the network, and a hub decides only what it shows itself.
