# Contributing to the Dashboard

Thank you for contributing. This document describes our Git Flow branching strategy and commit message conventions so the team can review changes consistently.

## Git Flow Branching Strategy

We follow **Git Flow** with the following branches:

- **`main`** – Production-ready code. Only merge from `release/*` or `hotfix/*`.
- **`develop`** – Integration branch for features. Default branch for ongoing work.
- **`feature/*`** – New features (e.g. `feature/auth`, `feature/export-pdf`). Branch from `develop`, merge back into `develop`.
- **`release/*`** – Release preparation (e.g. `release/1.2.0`). Branch from `develop`, merge into both `develop` and `main` when ready.
- **`hotfix/*`** – Urgent production fixes (e.g. `hotfix/login-redirect`). Branch from `main`, merge into both `main` and `develop`.

### Workflow examples

**Starting a new feature:**
```bash
git checkout develop
git pull origin develop
git checkout -b feature/your-feature-name
# ... make changes, commit with clear messages ...
git push origin feature/your-feature-name
# Open PR: feature/your-feature-name → develop
```

**Starting a release:**
```bash
git checkout develop
git pull origin develop
git checkout -b release/1.0.0
# Bump version, update changelog, fix last-minute bugs
# Open PR: release/1.0.0 → main and release/1.0.0 → develop
```

**Hotfix:**
```bash
git checkout main
git pull origin main
git checkout -b hotfix/critical-fix
# ... fix, commit ...
# Open PR: hotfix/critical-fix → main and hotfix/critical-fix → develop
```

## Commit Messages

Commits are reviewed by the team. Use **clear, meaningful messages** in this format:

```
<type>(<scope>): <short description>

[optional body]

[optional footer]
```

### Type

- **feat** – New feature
- **fix** – Bug fix
- **docs** – Documentation only
- **style** – Formatting, no code change (e.g. whitespace)
- **refactor** – Code change that neither fixes a bug nor adds a feature
- **perf** – Performance improvement
- **test** – Adding or updating tests
- **chore** – Build, tooling, or dependency updates

### Scope (optional)

- Area of the app: `auth`, `table`, `chart`, `export`, `docker`, etc.

### Examples

```
feat(auth): add mocked login and route protection
fix(table): correct sort order for numeric columns
docs(readme): add Docker run instructions
refactor(store): use combineReducers for auth slice
chore(deps): add jspdf and xlsx for export
```

### Rules

- Use present tense: “add feature” not “added feature”
- Keep the first line under ~72 characters
- Add a body when the change needs more context or breaking changes

## Code and PRs

- Run `npm run build` before pushing; ensure there are no TypeScript or lint errors.
- Keep PRs focused; prefer several small PRs over one large one.
- Request review from the team and address feedback before merging.
