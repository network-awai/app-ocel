<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/app-ocel — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-app-ocel-v1`
- **Display Name**: Ocel Event Pipeline
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `ocelEventPipelineToRepositoryAnchor` -> `gov.RepositoryAnchor`, `ocelEventPipelineToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 5 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `OcelEvent` (PK: `entityId`) — A domain event emitted by the Ocel pipeline, validated and published to Aiueos.
- `WasmModule` (PK: `entityId`) — A compiled WebAssembly module used for event processing or validation.
- `XrpcAdapter` (PK: `entityId`) — An adapter instance that bridges Ocel events to XRPC endpoints.
- `KotobaSchema` (PK: `entityId`) — A Kotoba S-form schema definition governing event structure and validation.
- `AiueosPublication` (PK: `entityId`) — A publication record tracking the delivery of an event to the Aiueos dApp.
- `MigrationWave` (PK: `entityId`) — A tracked migration wave for TypeScript-native migration of Ocel components.
