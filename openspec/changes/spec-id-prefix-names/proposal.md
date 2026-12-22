# Proposal

## Why

A citation like `[PRS-004]` shows the hover of one requirement, but nothing says what `PRS` stands for. A reader new to a repository must guess the prefix's family or go and search for it.

## What Changes

1. The hover of a resolved citation, and of a retired one, names the spec the identifier's prefix belongs to, as `PRS · document-parsing`, above the identifier's own line.
2. The spec is read off the index: the topic that declares the most identifiers with that prefix. Nothing is configured. A prefix declared in several topics goes to the one declaring most, ties to the lower topic by UTF-16 code unit. A prefix no heading declares (a retired-only family) shows no name rather than a guess.

## Capabilities

### Modified Capabilities
- `spec-id-references`: the hover carries the prefix's spec.

## Impact

- `@spekjs/core`: `specIdPrefix` and `specIdPrefixTopics` on the browser-safe `@spekjs/core/spec-ids` subpath. Additive, so a minor bump for the core line; recorded here for whoever cuts the release.
- `@spekjs/web`: the hover header in `SpecIdRef.tsx`. Computed client-side from the index every host already receives, so no route, no adapter change, and VS Code gets it with the same build.
- Out of scope: a declared prefix-to-spec mapping in `spec-ids.yaml` (worth adding only if a repository's prefixes do not follow where their identifiers are declared), and the demo and IntelliJ, which have no index.
