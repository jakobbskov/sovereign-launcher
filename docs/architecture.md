# Sovereign Launcher architecture

## Purpose

Sovereign Launcher is the shared entry layer for the Sovereign app ecosystem.

It exists to provide:
- a coherent starting point
- app listing and entry behavior
- auth-aware navigation across the portfolio

It does not exist to become a monolithic platform shell.

## Responsibility boundaries

### Sovereign Core Auth

Sovereign Core Auth remains responsible for:
- login
- session creation
- session validation
- logout
- identity authority

### Sovereign Launcher

Sovereign Launcher is responsible for:
- app listing
- portfolio entry behavior
- launcher-level navigation
- displaying app availability state
- showing auth-aware entry actions

### Sovereign apps

Each Sovereign app remains responsible for:
- its own business logic
- its own frontend and backend behavior
- its own protected routes
- its own domain-specific data and decisions

## Phase 1 architecture

Phase 1 should remain intentionally small:

- static frontend
- small JavaScript boot layer
- simple registry-based rendering
- normalized auth-aware state handling
- separate deployment from Core Auth
- separate deployment from app runtimes

## Deployment model

The launcher should be deployed as its own small frontend application.

Suggested structure:

- `auth.innosocia.dk` = auth authority
- `apps.innosocia.dk` = launcher
- `strength.innosocia.dk` = Sovereign Strength
- `plants.innosocia.dk` = Sovereign Planta
- `finance.innosocia.dk` = Sovereign Finance

## Auth model

The launcher should not act as auth authority.

It should consume auth state through a normalized auth contract and render launcher behavior accordingly.

Minimum launcher auth states:
- `loading_auth`
- `authenticated`
- `unauthenticated`
- `auth_unavailable`

## App model

Apps should be rendered from a small registry contract rather than hardcoded directly into the UI.

Minimum metadata per app:
- `id`
- `name`
- `description`
- `url`
- `status`
- `requires_auth`

Suggested status values:
- `active`
- `unavailable`
- `planned`

## Non-goals

This architecture should not:
- embed apps inside the launcher
- create cross-app shared runtime state
- move app logic into the launcher
- expand Core Auth into a navigation monolith
- introduce framework complexity without clear need

## Design principles

The launcher should remain:
- simple
- explicit
- self-hosted
- low-maintenance
- transparent
- operationally separate from auth authority

## Summary

Sovereign Launcher is a separate entry layer.
Sovereign Core Auth remains auth-only.
Sovereign applications remain independent endpoints.

That separation is the point.
