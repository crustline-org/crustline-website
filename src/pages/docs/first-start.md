---
layout: ../../layouts/Docs.astro
title: First start
section: Getting started
description: The setup wizard creates your server identity on your machine. You need no account, email address or website.
---

## What the wizard asks

1. **Create the identity.** The wizard creates the server identity and shows the recovery phrase and the Server ID once. Write the phrase down and confirm it before you continue. You can also save a backup package of the identity, or restore an existing identity from its phrase. Restoring does not need a network connection.
2. **Choose who can see the server.** Pick a [visibility mode](/docs/visibility-modes/). The choice decides whether your address is shared with hubs.
3. **Check the external address.** The wizard detects the address players will use and asks whether it may open the port on your router automatically.
4. **Connect your engine.** Pick one of the installed adapters. It fills in the compatibility details players need.
5. **Set the update policy.** Regular updates are your choice: by themselves with a delay and never while players are online, or only by you. Important updates [install by themselves](#important-updates), and you cannot turn that off.
6. **Get your invitation.** The wizard gives you an invite link and a QR code.

> **Public mode cannot be undone.** Once the address is announced, everyone can learn it. Start in Private if you are unsure.

## Important updates

Two kinds of updates are installed on every server that runs the official program, without asking you:

- **Updates that close a security hole** wait until nobody is playing, but at most a day.
- **Updates that keep servers compatible** wait for the night and until nobody is playing, but at most a week.

They need more signatures from the team than regular updates. An update only pauses new sign-ins for some seconds, and your game server keeps running. If the new version does not work, the previous one returns by itself. If an update cannot be installed, your server keeps running with the version it has.

Servers in Protected mode and in Docker do not update themselves. Look for new versions there yourself.

> **What this means for trust.** Whoever holds enough of the team's signing keys can bring a program to all these servers. No single person has enough of them.

## Check the result

In Public mode, hubs check whether players can reach your server and report the result in plain words.

The local panel shows the same information at any time: whether the server is listed, its mode, the hubs that show it, the accepted sign-in methods, accounts and bans, and the state of updates. The panel is a page that only this computer can open. Remote access is off.
