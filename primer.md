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
| power flow (PF) | The problem of determining the steady-state voltages, currents, and power flows throughout an electrical network, given specified operating conditions. |
| optimal power flow (OPF) | An optimization problem that determines how to operate the grid (e.g., how much electricity each generator should produce) to minimize an objective, typically generation cost, while satisfying physical laws and equipment limits. It is called _optimal_ power flow because, rather than simply computing the electrical state of the grid, it seeks the best feasible operating point. |
| AC / DC power flow (AC-PF / DC-PF) | AC-PF models the steady-state physics of an AC electrical network, including voltage magnitudes, phase angles, active power, and reactive power. DC-PF is a simplified, linear approximation of these equations. Despite its name, DC-PF generally models an AC grid, not a physical DC electrical network. |
| AC-OPF / DC-OPF | OPF formulated using the AC power flow equations or their DC approximation, respectively. AC-OPF is generally a nonlinear, nonconvex optimization problem, whereas standard DC-OPF formulations are typically linear or convex quadratic optimization problems. |
| security-constrained optimal power flow (SCOPF) | An extension of OPF that accounts for potential equipment outages. It seeks an operating point from which the grid can continue to operate within acceptable limits following specified failures, potentially with corrective actions. Security here refers to the grid's ability to withstand disturbances, not cybersecurity. |
| contingency | A hypothetical adverse event, such as the unexpected loss of a transmission line, transformer, or generator. It is called a contingency because operators must prepare for the possibility that it occurs, even if it never actually happens. |
| contingency analysis | Evaluating how the grid would respond to a set of hypothetical equipment outages or other disturbances, identifying cases that could result in overloaded equipment, unacceptable voltages, or other operational problems. |
| N-1 or N-k | A reliability criterion requiring the grid to withstand specified single-component outages while satisfying applicable performance requirements. The name comes from considering a system with N components and asking whether it can continue operating acceptably when one (or _k_) is removed, leaving N-1 (or N-k) components. |
| distributed energy resources (DERs) | Energy resources connected to the distribution system or located behind a customer's electricity meter, such as rooftop solar, batteries, controllable loads, or managed EV charging. These resources are called _distributed_ because they are geographically dispersed throughout the grid, in contrast to large, centralized power plants. |
| low / medium / high / extra-high voltage (LV / MV / HV / EHV) | Categories describing the nominal operating voltage of electrical networks. Representative U.S. voltage levels are LV (120, 240, 480 V), MV (4.16, 12.47, 13.8, 34.5 kV), HV (115, 138, 230 kV), and EHV (345, 500, 765 kV). Higher voltages allow electricity to be transported over longer distances with lower resistive losses, while lower voltages are more practical for local distribution and end-user consumption. Exact voltage classifications vary by context, country, and technical standard. |
| locational marginal price (LMP) | The marginal cost of supplying one additional unit of electricity at a particular location in the grid. It is _locational_ because transmission congestion and electrical losses can make electricity more expensive to supply at some locations than others, and _marginal_ because it concerns the cost of an incremental increase in demand rather than the average cost of production. In optimization terms, LMPs are associated with the dual variables of nodal power balance constraints. |
| graph neural network (GNN) | A neural network architecture designed to process graph-structured data, often by exchanging information between neighboring nodes. GNNs are particularly natural for power systems because electrical networks consist of buses connected by branches, and their physical equations depend on these network connections. |

Curious about a specific talk? Check the [full program](program.md) for abstracts from each speaker.
