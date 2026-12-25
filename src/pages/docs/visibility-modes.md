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

Protected mode is planned for a later stage. Public and Private are part of the first release.

## Choosing a mode

- Choose **Public** if you want anyone to find the server in the catalog and you accept that its address is known to everyone.
- Choose **Private** if the server is for people you invite. Nothing is announced, and players join with an invitation or from a saved server.

> **Public mode cannot be undone.** You can switch back to Private, but an address that has been announced stays known to anyone who saw it.
