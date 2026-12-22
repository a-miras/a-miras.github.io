---
title: Desktop Widgets
order: 1
summary:
  - I was studying for finals and noticed my friends' Macs had widgets all over the desktop. I was a bit envious, so I made my own for Windows. It's free and open source, with 17 widgets so far.
  - I rewrote version 2 in Tauri and Rust, which cut the download from 150 MB to 4 MB.
tech: Rust, Tauri and JavaScript. Built with Claude Code.
links:
  - label: See the code
    url: https://github.com/a-miras/desktop-widgets
  - label: Download it for Windows
    url: https://github.com/a-miras/desktop-widgets/releases/latest
image: ../../assets/desktop-widgets.webp
imageAlt: "Widgets from the app on a desktop: timer, calendar, notes, music, to-do, news, weather, clock and currency."
---

## How it works

The widgets sit on the wallpaper behind your open windows. You can drag them around, turn off the ones you don't want, and have them open when Windows starts. Spotify, weather, Google Calendar, notes and a system monitor are a few of the 17.

## Moving from Electron to Tauri

The first version ran on Electron, which packs a full copy of Chrome into every app. That made it a 150 MB download. Tauri uses the web engine that comes with Windows, so the version 2 installer is about 4 MB.

## Security and updates

Logins and notes are encrypted with Windows DPAPI and stay on your computer. Each widget window has its own limited permissions. Updates are signed and install automatically, and every release is tested on Windows before it goes out.

My LinkedIn post about the app has reached about 79,000 impressions.
