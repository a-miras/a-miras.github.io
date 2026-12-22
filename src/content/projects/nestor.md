---
title: Nestor
order: 3
summary:
  - A travel journal you talk to. You describe your day out loud, and Nestor turns it into a blog post and pins the places you visited.
  - This is a team project, and it's still in development. I built the backend and directed the design.
tech: TypeScript, Express, Supabase, React Native, Whisper. The screen shown is a design mockup.
image: ../../assets/nestor-record.webp
imageAlt: Nestor's recording screen, with a large microphone button.
imageShape: phone
---

## My role

I wrote the backend in TypeScript with Express and set up the data layer in Supabase. I also directed the app's design and used Claude Code to build out the architecture on both the frontend and the backend.

## From a recording to a post

Nestor sends each recording to OpenAI's Whisper, which transcribes it for the blog post. You choose whether to share the post or keep it private. Geocodio's API tags the cities and countries from your location data so you can pin them.
