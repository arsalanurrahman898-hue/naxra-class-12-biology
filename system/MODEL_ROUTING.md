# Model Routing for Chapter Production

Verified against official OpenAI guidance on 2026-08-26:

- GPT-5.6 Sol is the flagship tier for complex reasoning and long-horizon coding.
- GPT-5.6 Terra is the balanced capability/cost tier.
- GPT-5.6 Luna is the fastest and most affordable tier.

Official references:

- https://openai.com/index/gpt-5-6/
- https://developers.openai.com/api/docs/guides/latest-model

## Recommended routing

| Work | Model | Reasoning |
| --- | --- | --- |
| Full chapter build, UI integration, notes assembly, L1 drafting | GPT-5.6 Terra | xhigh |
| NCERT coverage design, L2/L3 authoring, source conflicts, architecture | GPT-5.6 Sol | high or xhigh |
| Final biological/content/code release audit | GPT-5.6 Sol | max when available; otherwise xhigh |
| File scaffolding, renaming, mechanical asset inventory, deterministic smoke checks | GPT-5.6 Luna | medium or high |

If only one model can be used for a complete chapter, use **GPT-5.6 Sol at xhigh**. If controlling cost, use **Terra at xhigh for production and Sol at xhigh/max only for final audit**. Luna must not independently sign off NCERT completeness, L2/L3 difficulty, PYQ provenance, or biological accuracy.

Anti-Gravity is treated as another chapter builder, not the design authority. It must consume the same shared system and pass the same local validator.

