export const REPO_FULL_NAME = "network-awai/app-ocel" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-ocel-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.oceleventpipeline" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppOcel" as const;
export const ONTOLOGY_DISPLAY_NAME = "Ocel Event Pipeline" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Ocel event pipeline covering WASM compilation, XRPC adapter deployment, Kotoba schema governance, and Aiueos publication lifecycle." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "ocelEventPipelineToRepositoryAnchor",
    "fromObject": "OcelEvent",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "ocelEventPipelineToCanonicalParent",
    "fromObject": "OcelEvent",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 5 as const;
export const SDK_PACKAGE_NAME = "@itonami/ocel-event-pipeline-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "OcelEvent": "entityId",
  "WasmModule": "entityId",
  "XrpcAdapter": "entityId",
  "KotobaSchema": "entityId",
  "AiueosPublication": "entityId",
  "MigrationWave": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "compile-wasm-module": {
    "objectType": "WasmModule",
    "primaryKey": "entityId"
  },
  "activate-xrpc-adapter": {
    "objectType": "XrpcAdapter",
    "primaryKey": "entityId"
  },
  "verify-event-payload": {
    "objectType": "OcelEvent",
    "primaryKey": "entityId"
  },
  "publish-event-to-aiueos": {
    "objectType": "AiueosPublication",
    "primaryKey": "entityId"
  },
  "complete-migration-wave": {
    "objectType": "MigrationWave",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
