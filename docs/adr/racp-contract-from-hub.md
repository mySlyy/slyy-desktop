# ADR racp-contract-from-hub: RACP schemas come from the Slyy hub contract

- Status: Accepted
- Date: 2026-12-03
- Supersedes: the "typebox in `packages/shared` is the single source of the
  RACP contract" rule (protocol spec §5 and §14 rule 5, rollout R0) for RACP
  only. Frozen decision 28 (typebox as the TS schema library) stays.

## Context

The RACP server moves to Slyyd, a separate repository; its clients are Slyy
Haven (Rust), HavenKit and slyy-mo (Swift) and this app's gateway build (TS).
A TS file in one client repository is the wrong owner for a contract four
languages share. The Slyy hub (`mySlyy/.github`, hub ADR 0006) now authors
RACP v1 as JSON Schema in `contracts/racp/v1/racp.schema.json`, starting from
this repository's typebox definitions unchanged, and generates code for every
language from it (hub plan B1, `scripts/gen_contracts.py`).

## Decision

1. `contracts/racp.v1.schema.json` is a byte-for-byte copy of the hub file;
   `contracts/hub_ref` names the hub commit it came from.
2. `packages/shared/src/racp.generated.ts` is generated from it
   (`--lang typebox`) and never edited. `JSON.stringify` of each generated
   schema equals the hub `$defs` entry.
3. `racp.ts` keeps its public names: every `Racp*Schema` that is a hub
   `$defs` entry is an alias of the generated schema, vocabulary schemas are
   read from the generated ones, and `RACP_SCHEMAS` is the generated `DEFS`.
   The hand-written fixture `packages/shared/fixtures/racp.schema.json` is
   removed; the vendored hub file replaces it.
4. Catalogs that also state what this Host serves stay hand-written
   (`RACP_OPERATIONS`, `RACP_ERROR_CODES`, server requests, notifications)
   and a test checks them entry by entry against the generated hub catalog.
   Hub operations this Host does not serve are listed in that test
   (`completion/*`, Slyyd only).
5. CI clones the public hub at `hub_ref` and runs `gen_contracts.py verify`:
   the vendored file must hash to the hub pin and the generated file must be
   exactly the generator output.
6. A RACP change starts as a hub PR (schema + pin), then this repository
   re-vendors, regenerates and adapts the catalogs.

## Consequences

- No wire change: the 26 shared schemas serialize exactly as before. The hub
  adds six `Completion*` definitions (hub spec 001) that this Host does not
  serve.
- Prose semantics stay in `docs/spec/03-runtime/19-remote-agent-control-protocol.md`
  until Slyyd owns them (hub ADR 0006).
- Editing a generated schema by hand fails CI; editing a catalog without the
  hub fails the unit test.
- First pin: hub `f146052d3c01ce6a3f23ef1bcda771455e41481b`, RACP schema sha256
  `ba7f0e42d90788eb3cd1fd63cb19fff5b7fad7202f051b3e562e42f8e1a2aa52`.
