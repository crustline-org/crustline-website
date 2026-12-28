---
layout: ../../layouts/Docs.astro
title: Connect your server
section: Getting started
description: What you install beside your game server, and what works with each game today.
---

## What you install

One program, the Crustline node, runs beside your game server on the same machine. It announces the server to several hubs and signs players in. Your game server, its mods and its own way in stay as they are.

> **This is an early release, 0.1.0.** One person signs it for now, and the installer for Windows has not been tried on many machines. It is meant for owners who want to try Crustline with us. The [installation guide](https://github.com/crustline-org/crustline-core/blob/main/docs/installation.md) has the commands.

When the installer asks you to compare the RepoID, it has to be this one:

```text
e109ad2c1dea4df4142750d69423249c35cca875e29f6d9a7e8d9af9932107e4
```

## What works with your game

<div class="table-scroll">

| Your server | Name and players on the hubs | Players enter with Crustline | Bans from the panel hold in the game |
| --- | --- | --- | --- |
| **open.mp** | Read from the game | With a [component](https://github.com/crustline-org/crustline-core/tree/main/adapters/open-mp) | Yes |
| **FasterMP** | Players from a resource, the name from you | Through the door of the node | Yes, with a [resource](https://github.com/crustline-org/crustline-core/tree/main/adapters/fastermp) |
| **AmericasM** | Players from a resource, the name from you | Through the door of the node | Yes, with a [resource](https://github.com/crustline-org/crustline-core/tree/main/adapters/americasm) |
| **VI:MP** | Read from the game | Through the door of the node | Yes, with a [resource](https://github.com/crustline-org/crustline-core/tree/main/adapters/vi-mp) |
| **ReVIvedMP** | Read from the game | Through the door of the node | Only at the door |
| **SA-MP** | Read from the game, not yet tried with an original server | No | No |
| **Any other game** | The name you give | With the [C library](https://github.com/crustline-org/crustline-core/blob/main/docs/sdk.md) or the [local API](https://github.com/crustline-org/crustline-core/blob/main/docs/local-api.md) | If your game asks the node |

</div>

Each of these has been checked with the official server program of the game and with test players. Most have not been tried with many real players yet, and each guide says exactly what was checked.

## The door

A game server does not have to know Crustline. With one line in the settings of the node, players who sign in with Crustline enter the game through the node, and everybody else enters as before:

```toml
[door]
```

- Open port 7443 for UDP as well as for TCP.
- Nothing changes in the game server. Its own port stays open, and the door is a second way in.
- Players at the door look like programs on the same machine. Turn off anything in your game server that trusts such connections, such as a remote console without a good password.
- A Protected server cannot have a door yet.

## The steps

1. **Install the node** beside the game server. [First start](/docs/first-start/) shows what it asks, and the [installation guide](https://github.com/crustline-org/crustline-core/blob/main/docs/installation.md) has the commands for Linux, Windows and Docker.
2. **Write down the 24 words.** They are your server. With them you can move it to another machine.
3. **Open port 7443**, for TCP and, with a door, for UDP.
4. **Add what your game needs** from the table above. Each guide lists the lines for the settings of the node and of the game server.
5. **Check the result.** `crustline-setup status` shows which hubs list your server, and the panel shows whether they can reach it.

## What players need

Players need a program that speaks Crustline. The [Crustline launcher](https://github.com/crustline-org/crustline-launcher) is an open example that you can put your own name and colours on. On Windows it needs a TPM 2.0 chip, which holds the key of the player.

## What to know before you start

- **A Public node announces the address of your server.** If your game hides the address in its own list, Crustline shows it anyway.
- **A ban is a ban of a key.** A new nickname does not help the player, but a new identity does.
- **The hubs on the internet today belong to one person.** The network proves itself only when others run hubs too. [You can run one](https://github.com/crustline-org/crustline-core/blob/main/docs/installation.md#your-own-hub) beside your server.
