# 00 — Project overview

## Purpose

Family road-trip planner for a closed-loop summer 2026 drive: TP.HCM → Phan Rang → Đà Lạt → TP.HCM. Vietnamese-first, mobile-first, no auth in v1.

## Layers

```
pages → features → services → shared
```

## Source of truth

- Copy / scheduling rules: `phan-rang-da-lat-trip-plan.md`
- Domain terms: `CONTEXT.md`
- Locked stack: `DECISIONS.md`, `docs/adr/0001-tech-stack.md`
- Legacy interactive HTML (reference until fully ported): `index.html`

## Not in this version

Login, database, live weather API, multi-trip support.
