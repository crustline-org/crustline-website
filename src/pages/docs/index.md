---
layout: ../../layouts/Docs.astro
title: Introduction
section: Getting started
description: Crustline is an open protocol and a reference implementation that let game servers be found and joined through many independent hubs.
---

## What Crustline is

Crustline connects game servers, multiplayer engines, launchers and independent hubs. A server owner runs a small program called `crustd` next to the game server. It announces the server to hubs, and players find it through any of them.

The goal is a network that keeps working even if the original developers and all of their infrastructure disappear. A few independent server owners are enough to keep the catalog, player sign-in and update delivery running.

## What stays yours

- **Your identity.** The server identity is created on your machine. No account, email address or website is needed.
- **Your players and bans.** Accounts and bans are stored on your machine, under your rules.
- **Your engine and launcher.** Crustline handles discovery and sign-in. Gameplay, synchronisation and mods stay with your engine.

## What it does not do

- It does not hide your address by itself. In Public mode everyone can learn where your server is. To hide it, choose [Protected mode](/docs/visibility-modes/) and a relay.
- It does not stop network floods. A relay takes them in place of your server but can be overwhelmed too. Protection against large attacks still comes from your hosting provider.
- It does not run your game.

## Where to go next

Read [Connect your server](/docs/connect-your-server/) to see what works with your game, [First start](/docs/first-start/) to see what the installer asks, and [Visibility modes](/docs/visibility-modes/) before you decide who can see your server.
