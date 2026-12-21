# actions-playground

A sandbox for the GitHub write-up: tests on every PR, releases on tag push, and Mermaid diagrams.

## The workflow

```mermaid
flowchart LR
    A[Write code] --> B[Push branch]
    B --> C[Open PR]
    C --> D{Tests pass?}
    D -- yes --> E[Review + merge]
    D -- no --> A
    E --> F[Push tag v1.0.0]
    F --> G[🎁 Release created]
```

## Who talks to whom

```mermaid
sequenceDiagram
    participant Dev
    participant GitHub
    participant Runner
    Dev->>GitHub: git push
    GitHub->>Runner: start workflow
    Runner->>GitHub: ✅ / ❌ status
    GitHub-->>Dev: result on the PR
```

## Branching

```mermaid
gitGraph
    commit
    branch feature
    commit
    commit
    checkout main
    merge feature
    commit tag: "v1.0.0"
```

## Try it

```bash
npm test
```
