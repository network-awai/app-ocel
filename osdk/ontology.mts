import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for network-awai/app-ocel under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objOcelEvent = defineObject({
  apiName: "OcelEvent",
  displayName: "Ocel Event",
  pluralDisplayName: "Ocel Events",
  description: "A single event record flowing through the Ocel pipeline, typed via Kotoba S-form definitions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventName: str(),
    payloadHash: str(),
    schemaVersion: int(),
    emittedAt: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWasmModule = defineObject({
  apiName: "WasmModule",
  displayName: "WASM Module",
  pluralDisplayName: "WASM Modules",
  description: "A compiled WebAssembly artifact produced from Clojure source, used for event processing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    moduleName: str(),
    sourceLanguage: str(),
    buildTimestamp: ts(),
    binarySizeBytes: int(),
    isPublicationReady: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaSchema = defineObject({
  apiName: "KotobaSchema",
  displayName: "Kotoba S-Form Schema",
  pluralDisplayName: "Kotoba S-Form Schemas",
  description: "A Kotoba S-form type definition governing event shape and validation rules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    schemaName: str(),
    fieldCount: int(),
    lastModifiedAt: ts(),
    isStrict: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objXrpcAdapter = defineObject({
  apiName: "XrpcAdapter",
  displayName: "XRPC Adapter",
  pluralDisplayName: "XRPC Adapters",
  description: "A Cloudflare Worker adapter bridging AT Protocol XRPC endpoints to the Ocel event pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    adapterName: str(),
    endpointUrl: str(),
    requestCount: int(),
    avgLatencyMs: dbl(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAiueosPublication = defineObject({
  apiName: "AiueosPublication",
  displayName: "AIUEOS Publication",
  pluralDisplayName: "AIUEOS Publications",
  description: "A publication record in the AIUEOS dApp layer, linking event provenance to on-chain or distributed storage.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    publicationUri: str(),
    provenanceHash: str(),
    publishedAt: ts(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMigrationWave = defineObject({
  apiName: "MigrationWave",
  displayName: "Migration Wave",
  pluralDisplayName: "Migration Waves",
  description: "A versioned migration wave tracking the TypeScript-native migration of the Ocel pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    waveNumber: int(),
    migrationPlan: str(),
    startedAt: ts(),
    completedAt: ts(),
    isComplete: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEventProcessedByModule = defineLink({
  apiName: "eventProcessedByModule",
  one: {
    object: objOcelEvent,
    metadata: {
      apiName: "processedEvents",
      displayName: "processedEvents",
      pluralDisplayName: "processedEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWasmModule,
    metadata: {
      apiName: "processingModule",
      displayName: "processingModule",
      pluralDisplayName: "processingModule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkModuleConformsToSchema = defineLink({
  apiName: "moduleConformsToSchema",
  one: {
    object: objWasmModule,
    metadata: {
      apiName: "conformingModules",
      displayName: "conformingModules",
      pluralDisplayName: "conformingModules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaSchema,
    metadata: {
      apiName: "governingSchema",
      displayName: "governingSchema",
      pluralDisplayName: "governingSchema",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAdapterRoutesEvent = defineLink({
  apiName: "adapterRoutesEvent",
  one: {
    object: objXrpcAdapter,
    metadata: {
      apiName: "routedEvents",
      displayName: "routedEvents",
      pluralDisplayName: "routedEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOcelEvent,
    metadata: {
      apiName: "routingAdapter",
      displayName: "routingAdapter",
      pluralDisplayName: "routingAdapter",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEventPublishedAs = defineLink({
  apiName: "eventPublishedAs",
  one: {
    object: objOcelEvent,
    metadata: {
      apiName: "publications",
      displayName: "publications",
      pluralDisplayName: "publications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAiueosPublication,
    metadata: {
      apiName: "sourceEvent",
      displayName: "sourceEvent",
      pluralDisplayName: "sourceEvent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWaveGovernsMigration = defineLink({
  apiName: "waveGovernsMigration",
  one: {
    object: objMigrationWave,
    metadata: {
      apiName: "migratedModules",
      displayName: "migratedModules",
      pluralDisplayName: "migratedModules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWasmModule,
    metadata: {
      apiName: "governingWave",
      displayName: "governingWave",
      pluralDisplayName: "governingWave",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionVerifyEventPayload = defineCreateObjectAction({
  objectType: objOcelEvent,
  apiName: "verify-event-payload",
  displayName: "Verify Event Payload",
  description: "Cryptographically verify the payload hash of an Ocel event and set isVerified to true.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventName: reqStr(),
    payloadHash: reqStr(),
    schemaVersion: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompileWasmModule = defineCreateObjectAction({
  objectType: objWasmModule,
  apiName: "compile-wasm-module",
  displayName: "Compile WASM Module",
  description: "Trigger recompilation of a WASM module from its Clojure source and update buildTimestamp and binarySizeBytes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    moduleName: reqStr(),
    sourceLanguage: reqStr(),
    buildTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishEventToAiueos = defineCreateObjectAction({
  objectType: objAiueosPublication,
  apiName: "publish-event-to-aiueos",
  displayName: "Publish Event to AIUEOS",
  description: "Create a new AIUEOS publication record linking an Ocel event to the dApp layer with provenance hash.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    publicationUri: reqStr(),
    provenanceHash: reqStr(),
    publishedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateXrpcAdapter = defineCreateObjectAction({
  objectType: objXrpcAdapter,
  apiName: "activate-xrpc-adapter",
  displayName: "Activate XRPC Adapter",
  description: "Set an XRPC adapter to active status and record its deployed endpoint URL.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    adapterName: reqStr(),
    endpointUrl: reqStr(),
    requestCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteMigrationWave = defineCreateObjectAction({
  objectType: objMigrationWave,
  apiName: "complete-migration-wave",
  displayName: "Complete Migration Wave",
  description: "Mark a migration wave as complete, setting completedAt and isComplete to true.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    waveNumber: reqInt(),
    migrationPlan: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
