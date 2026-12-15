export const REPO_FULL_NAME = "network-awai/app-ocel" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-ocel-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.oceleventnetwork" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppOcel" as const;
export const ONTOLOGY_DISPLAY_NAME = "Ocel Event Network" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Ocel event pipeline spanning WASM compilation, Kotoba S-form event schemas, XRPC adapter transport, and AIUEOS dApp publication." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/ocel-event-network-osdk/1" as const;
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
  "KotobaSchema": "entityId",
  "XrpcAdapter": "entityId",
  "AiueosPublication": "entityId",
  "MigrationWave": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "verify-event-payload": {
    "objectType": "OcelEvent",
    "primaryKey": "entityId"
  },
  "compile-wasm-module": {
    "objectType": "WasmModule",
    "primaryKey": "entityId"
  },
  "publish-event-to-aiueos": {
    "objectType": "AiueosPublication",
    "primaryKey": "entityId"
  },
  "activate-xrpc-adapter": {
    "objectType": "XrpcAdapter",
    "primaryKey": "entityId"
  },
  "complete-migration-wave": {
    "objectType": "MigrationWave",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
