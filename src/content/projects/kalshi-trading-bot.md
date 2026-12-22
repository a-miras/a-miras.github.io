---
title: Kalshi trading bot
order: 2
summary:
  - A trading bot for Kalshi, a prediction market where people trade on real events. I'm starting with weather. The bot will only trade when it expects to make more than the fees cost. It's still in progress and doesn't place trades yet.
tech: Python, FastAPI, PostgreSQL, Next.js
links:
  - label: See the code
    url: https://github.com/a-miras/kalshi-trader
parts:
  - { name: Live market prices, done: true }
  - { name: Weather data, done: true }
  - { name: Strategy and fees, done: true }
  - { name: Risk limits, done: true }
  - { name: Forecasting model, done: false }
  - { name: Placing orders, done: false }
---

## The strategy

A Kalshi price works like a probability. If a contract on tomorrow's high temperature costs 40 cents, the market thinks there's about a 40% chance it happens. The bot will compare that price with its own estimate from public weather forecasts, and trade only if the gap is bigger than the fees.

Every trade will also have to pass a separate set of risk limits, and a kill switch will stop all trading if something goes wrong.

## Progress

I've written the code for live prices, weather data, the strategy and the risk limits. I'm working on the forecasting model next, then order placement. I plan to test it with paper trading before using real money, so there are no results yet.
