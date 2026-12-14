# Multi-Criteria Scenario Decision Matrix Expected Value Calculator

A small web tool for comparing options under uncertainty, when each option is judged on several factors you weight differently.

## Concepts

- **Decisions**: the options you are choosing between.
- **Worlds**: possible scenarios, each with a probability.
- **Factors** (optional): criteria, each with a weight (cost, risk, effort, etc.).

## Views

1. **1D / 2D**: a matrix of Decisions x Worlds. Each cell is the value of a decision if that world happens. The score of a decision is its probability-weighted sum (expected value).
2. **3D**: add a Factors dimension. Each decision gets a value per world *and* per factor, and factors are combined using their weights.
3. **Aggregated 2D**: collapses the factors back into one clear ranking of decisions.

In short, it combines expected value with weighted multi-criteria analysis (MCDA / MAUT-style) in one simple UI.

## Run locally

```
npm install
npm run dev
```

Everything runs in the browser. No API keys are needed.

Originally prototyped in Google AI Studio.
