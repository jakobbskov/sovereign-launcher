# Sovereign Launcher

Sovereign Launcher is the minimal shared entry point for the Sovereign app ecosystem.

Its purpose is to give the user one clear place to enter the Sovereign portfolio, see available applications, and move between them with consistent auth-aware behavior.

Sovereign Launcher is intentionally small.
It is not a platform monolith, not a dashboard for everything, and not an extension of Sovereign Core Auth.

## Purpose

Sovereign Launcher exists to:

- present available Sovereign applications
- provide a coherent portfolio starting point
- support auth-aware entry behavior
- keep cross-app navigation simple and predictable
- make the Sovereign ecosystem feel like one system without merging all apps into one codebase

## Scope

Phase 1 scope:

- render a small set of Sovereign app cards
- read app metadata from a simple registry file
- show whether the user is authenticated
- support clear entry into each app
- show unavailable or planned apps explicitly
- provide a clean path to login, logout, or return to launcher

## Non-goals

Sovereign Launcher does not:

- act as authentication authority
- contain app-specific business logic
- embed or run other apps inside itself
- maintain shared cross-app application state
- become a full platform shell by accident
- replace the individual Sovereign application repositories

## Relation to Sovereign Core Auth

Sovereign Core Auth remains the identity and session authority for the Sovereign ecosystem.

Core Auth is responsible for:

- login
- session creation
- session validation
- logout
- identity authority

Sovereign Launcher is responsible for:

- entry behavior
- app listing
- navigation
- portfolio-level presentation

This separation keeps the trust boundary clean and prevents authentication from becoming a dumping ground for unrelated platform concerns.

## Relation to Sovereign apps

The launcher is designed to work with separate Sovereign apps deployed on separate domains or subdomains.

Current or expected applications include:

- Sovereign Strength
- Sovereign Planta
- Sovereign Finance
- Sovereign Mind

Each application remains independently deployable and independently maintainable.

The launcher provides coherence without forcing a monolithic architecture.

## Architecture

The initial architecture is intentionally minimal:

- static frontend
- small JavaScript entry layer
- simple app registry file
- auth-aware boot behavior
- no framework unless later justified

Initial structure:

- `app/index.html`
- `app/app.js`
- `app/styles.css`
- `app/app-registry.json`

Portfolio model:

- `auth.innosocia.dk` = authentication authority
- `apps.innosocia.dk` = shared launcher
- `strength.innosocia.dk` = Sovereign Strength
- `plants.innosocia.dk` = Sovereign Planta
- `finance.innosocia.dk` = Sovereign Finance

## App registry

The launcher should render apps from a simple registry file rather than hardcoding everything directly in frontend logic.

Expected fields include:

- `id`
- `name`
- `description`
- `url`
- `status`
- `requires_auth`

Example statuses:

- `active`
- `unavailable`
- `planned`

This keeps the launcher maintainable and makes app visibility explicit instead of magical.

## Auth behavior

The launcher should support a minimal auth-aware boot flow.

Minimum frontend states:

- `loading_auth`
- `authenticated`
- `unauthenticated`
- `auth_unavailable`

The launcher must not assume that the presence of a cookie alone means the user is authenticated.

Auth truth should come from backend validation or a normalized auth status contract aligned with the wider Sovereign auth model.

## Deployment

Development repository:

`/home/jakob/github/sovereign-launcher`

Deployed frontend target:

`/var/www/sovereign-launcher/`

Suggested domain:

`apps.innosocia.dk`

Suggested deployment model:

- keep the repository as the source of truth
- deploy only the contents of `app/` to the web root
- serve the launcher as a small static site
- keep auth and launcher as separate deployable units

## Status

Sovereign Launcher is planned as the shared entry layer for the Sovereign app ecosystem.

Current priority is to establish:

- repository structure
- launcher scope
- app registry contract
- auth-aware entry behavior
- deployment model

The goal is to make the Sovereign ecosystem coherent without making it bloated.

## Design principles

Sovereign Launcher should follow the same broader values as the rest of the portfolio:

- local-first mindset where relevant
- self-hosted operation
- no tracking
- transparent logic
- practical over theatrical
- low operational complexity
- long-term maintainability

## License

MIT, unless otherwise noted.
