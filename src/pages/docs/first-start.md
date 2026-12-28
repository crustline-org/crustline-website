---
layout: ../../layouts/Docs.astro
title: First start
section: Getting started
description: The installer creates your server identity on your machine. You need no account, email address or website.
---

## What the installer asks

1. **Create the identity.** The installer creates the server identity and shows the recovery phrase and the Server ID once. Write the phrase down before you continue. To move an existing server to this machine, enter its phrase instead.
2. **Choose who can see the server.** Pick a [visibility mode](/docs/visibility-modes/). Public lists the server with its address. Protected lists it with the address of a relay.
3. **Give the address players use.** The installer does not find your public address or open ports on a home router yet. Enter the address and open port 7443 yourself.
4. **Name your game.** For SA-MP and open.mp, the node reads the name and the number of players from the running game server. For other games, you enter them. [Connect your server](/docs/connect-your-server/) shows what each game needs.
5. **Set the update policy.** Regular updates are your choice: by themselves with a delay and never while players are online, or only by you. Important updates [install by themselves](#important-updates), and you cannot turn that off.

At the end, the installer tells you which hubs list your server.

> **Public mode cannot be undone.** Once the address is announced, everyone can learn it.

> **Invitations do not exist yet.** A Private server is not listed anywhere, and players cannot join it for now.

## Important updates

Two kinds of updates are installed on every server that runs the official program, without asking you:

- **Updates that close a security hole** wait until nobody is playing, but at most a day.
- **Updates that keep servers compatible** wait for the night and until nobody is playing, but at most a week.

They need more signatures from the team than regular updates. An update only pauses new sign-ins for some seconds, and your game server keeps running. If the new version does not work, the previous one returns by itself. If an update cannot be installed, your server keeps running with the version it has.

Servers in Protected mode and in Docker do not update themselves. Look for new versions there yourself.

> **What this means for trust.** Whoever holds enough of the team's signing keys can bring a program to all these servers. No single person has enough of them.

## Check the result

In Public mode, each hub that lists your server tries to connect to its sign-in port from outside, and the panel reports the result in plain words. The port of the game itself is not checked.

The local panel shows the same information at any time: whether the server is listed, its mode, the hubs that show it, the accepted sign-in methods, accounts and bans, and the state of updates. The panel is a page that only this computer can open. Remote access is off.
