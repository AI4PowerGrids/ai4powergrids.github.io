---
layout: default
title: New to power systems?
---

# New to power systems?

This workshop exists to bring power systems to the ML community as a first-class methodological challenge. If some of today's talks mention unfamiliar terms, here's a quick primer, written in plain language, for exactly that.

## The basics

- **The grid** – a vast, interconnected system that keeps electricity supply and demand balanced in real time, 24/7. Unlike most software, if the numbers are wrong here, the lights can go out.
- **AC vs. DC power flow** – real grids run on alternating current (AC), where voltage and current oscillate and the physics includes phase angles, making the equations nonconvex and hard to solve exactly. DC power flow is a simplified, linear approximation that's easier to compute but less physically accurate.
- **Transmission vs. distribution** – transmission is the high-voltage backbone moving power over long distances; distribution is the lower-voltage local network that delivers it to homes and businesses. Many emerging challenges (rooftop solar, EVs, batteries) sit in low-voltage (LV) distribution networks, which are harder to model since utilities often lack detailed electrical models of them.

## What operators actually optimize

- **Optimal Power Flow (OPF)** – the core optimization problem in power systems: decide how much power each generator should produce to meet demand at the lowest cost, without violating physical and equipment limits. It's the main target of most "ML for power grids" work you'll see at the workshop.
- **Feasibility** – in most ML domains, a "pretty good" prediction is fine. In power systems, a solution that's 99% feasible can still cause real damage or a blackout. Feasibility means a solution fully respects physical laws and equipment limits, not just scores well on average error.
- **Contingency analysis & SCOPF** – grids must stay stable even if a line or generator suddenly fails. Contingency analysis checks "what happens if X breaks?" ahead of time; security-constrained OPF (SCOPF) finds operating points that remain feasible even under such failures.
- **Unit commitment** – deciding which generators to turn on or off (and when) over a longer time horizon, before deciding exactly how much each should produce.

## Markets and pricing

- **Electricity markets** – in many regions, generators bid to supply power and prices are set by the market, swinging sharply within a single day based on supply and demand. Several talks and papers here focus on forecasting these prices and understanding market behavior, alongside the physical grid operation side.

## Why this is hard for ML

- **Forecasting & uncertainty** – renewable generation and demand are uncertain and constantly shifting, so operators plan against forecasts, not certainties. Several talks here focus on making ML robust to forecast errors and changing conditions, not just accurate on average.
- **Structural shift** – unlike a fixed benchmark dataset, real grids change topology by the hour (lines switched in or out) and generation mix by the year (more solar, fewer coal plants). Models need to generalize across these changes, not just interpolate within one.
- **Foundation models for grids** – borrowing the idea from large language models, researchers are exploring whether one large model can learn transferable "foundations" of grid behavior across different networks and tasks, instead of training one narrow model per use case.

## Quick glossary

| Term | Meaning |
|---|---|
| OPF | Optimal Power Flow |
| AC-OPF / DC-OPF | OPF solved under the full AC equations, or the simplified DC approximation |
| SCOPF | Security-Constrained OPF (stays feasible even if equipment fails) |
| N-1 | The standard rule that the grid must survive any single equipment failure |
| DER | Distributed Energy Resources (rooftop solar, batteries, EVs) |
| LV / MV / HV | Low / Medium / High Voltage |
| GNN | Graph Neural Network, commonly used since grids are naturally graphs |

Curious about a specific talk? Check the [full program](program.md) for abstracts from each speaker.
