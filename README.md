# Step Counter – DevOps Project (L00160781)

A small JavaScript step-counter app used to demonstrate DevOps practices for DVOP_IT801 DevOps at ATU Letterkenny.

## Features
- Count steps and set a daily step goal
- Progress towards the goal, distance walked and calories burned
- Goal-reached notification and adjustable stride length and weight
- Daily history and a weekly activity summary

## Getting started
```bash
npm ci                  # install dependencies
npm test                # run the unit test suite
npm run test:coverage   # run tests with a coverage report in coverage/
npm run lint            # run ESLint
npm run docs            # generate JSDoc into docs/api
```
Open `public/index.html` in a browser to use the app.

## Branching strategy (GitFlow)
- `main` only holds released, working code. It is protected and only changes through a release pull request from `dev`.
- `dev` is where finished work is integrated. It is the default branch and is also protected.
- Every task gets its own short-lived branch off `dev`, named `<type>/<issue>-<short-name>`, e.g. `feature/4-set-daily-goal`, `docs/14-readme-branching`, `ci/20-github-actions`.
- Before pushing, the branch is updated with `git pull origin dev` and any conflicts are resolved locally.
- Work is merged into `dev` through a pull request that references its issue (`Closes #4`) and passes CI.
- When a set of features is stable, a release PR merges `dev` into `main` and the release is tagged (e.g. `v0.1.0`).
- Urgent fixes to a release use a `hotfix/<issue>-<name>` branch off `main`, merged back into both `main` and `dev`.

Why GitFlow: it keeps `main` stable and always releasable, while `dev` lets small features be integrated and tested together before release.

## Commit messages
Commits follow semantic commit messages: `type(scope): #issue description`, e.g. `feat(stepcounter): #4 add setGoal method`.

## Project management
Work is planned on the [GitHub project board](https://github.com/users/diarmuidfoy/projects/3) using issues, labels, milestones and iterations (sprints).

## Documentation
- `docs/` – SBOM, generated API docs and evidence screenshots
- [Code of conduct](CODE_OF_CONDUCT.md)
- [Security policy](SECURITY.md)