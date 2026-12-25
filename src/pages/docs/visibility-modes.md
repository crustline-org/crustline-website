---
layout: ../../layouts/Docs.astro
title: Visibility modes
section: Concepts
description: The real address of your server is never published without your explicit choice.
---

## The three modes

The setup wizard asks which mode to use. When the node is installed without a dialog, the mode is Private. You can change the mode at any time.

<div class="table-scroll">

|  | Public | Private | Protected |
| --- | --- | --- | --- |
| Listed in the catalog | Yes | No | Yes |
| What is announced | Real address and port | Nothing | Relay addresses only |
| How players connect | Directly | By invitation or from a saved server, directly | Through a relay |
| Who knows the real address | Everyone | People who have an invitation | Operators of the relays you chose, your host and the networks on the way |
| Depends on third parties | No | No | On the relays you chose |
| Works behind NAT | Needs an open incoming port | Needs an open incoming port | Yes, the connection is outgoing |

</div>

## Protected mode

Players and hubs see the address of a relay instead of yours. A relay is a small program on another machine, which you or somebody you trust runs. Your server opens an encrypted connection to it, so none of your own ports has to be open.

- **It never falls back.** If no relay can be reached, your server is offline until one is back. Its own address is not shown instead. You can name a second relay for this case.
- **The detour adds delay.** Traffic takes the way over the relay, so choose one near your server.
- **The relay knows your address.** So do its hosting provider and the networks in between.

A first version exists and still has to be built from source. The [relay guide](https://github.com/crustline-org/crustline-core/blob/main/crates/crustline-relay/README.md) explains how to run one, and what it costs in speed.

## Choosing a mode

- Choose **Public** if you want anyone to find the server in the catalog and you accept that its address is known to everyone.
- Choose **Private** if the server is for people you invite. Nothing is announced, and players join with an invitation or from a saved server.
- Choose **Protected** if everyone should find the server but not its address, and you have a relay.

> **Public mode cannot be undone.** You can switch back to Private, but an address that has been announced stays known to anyone who saw it. Before you choose Protected for such a server, get a new address from your hosting provider.
