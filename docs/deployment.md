# Sovereign Launcher deployment

## Purpose

This document describes the deployment model for Sovereign Launcher.

The launcher should remain a small, independently deployable frontend application with a clean separation from Sovereign Core Auth and the individual Sovereign apps.

## Source of truth

Development repository:

`/home/jakob/github/sovereign-launcher`

The repository is the source of truth.

## Deploy target

Suggested deployed frontend target:

`/var/www/sovereign-launcher/`

Only the contents of the `app/` directory should be deployed to the web root.

That means:

- `app/index.html` -> `/var/www/sovereign-launcher/index.html`
- `app/app.js` -> `/var/www/sovereign-launcher/app.js`
- `app/styles.css` -> `/var/www/sovereign-launcher/styles.css`
- `app/app-registry.json` -> `/var/www/sovereign-launcher/app-registry.json`

## Suggested domain

Suggested domain:

`apps.innosocia.dk`

## Suggested role in the wider stack

- `auth.innosocia.dk` = authentication authority
- `apps.innosocia.dk` = Sovereign Launcher
- `strength.innosocia.dk` = Sovereign Strength
- `plants.innosocia.dk` = Sovereign Planta
- `finance.innosocia.dk` = Sovereign Finance

## Deployment principles

The launcher should remain:

- operationally separate from Core Auth
- operationally separate from app runtimes
- simple to redeploy
- simple to roll back
- understandable without hidden build complexity

## Suggested deployment command

Example deployment pattern:

```bash
rsync -av --delete /home/jakob/github/sovereign-launcher/app/ /var/www/sovereign-launcher/
