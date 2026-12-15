import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace compileWasmModule {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    binarySizeBytes: {
      displayName: 'BinarySizeBytes';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    buildTimestamp: {
      displayName: 'BuildTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isPublicationReady: {
      displayName: 'IsPublicationReady';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    moduleName: {
      displayName: 'ModuleName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceLanguage: {
      displayName: 'SourceLanguage';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Trigger recompilation of a WASM module from its Clojure source and update buildTimestamp and binarySizeBytes.
   */
  export interface Params {
    readonly binarySizeBytes?: ActionParam.PrimitiveType<'integer'> | null;

    readonly buildTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublicationReady?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly moduleName: ActionParam.PrimitiveType<'string'>;

    readonly sourceLanguage: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Trigger recompilation of a WASM module from its Clojure source and update buildTimestamp and binarySizeBytes.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: compileWasmModule.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<compileWasmModule.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Trigger recompilation of a WASM module from its Clojure source and update buildTimestamp and binarySizeBytes.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [binarySizeBytes]
 * @param {ActionParam.PrimitiveType<"timestamp">} buildTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPublicationReady]
 * @param {ActionParam.PrimitiveType<"string">} moduleName
 * @param {ActionParam.PrimitiveType<"string">} sourceLanguage
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface compileWasmModule extends ActionDefinition<compileWasmModule.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'compileWasmModule';
    description: 'Trigger recompilation of a WASM module from its Clojure source and update buildTimestamp and binarySizeBytes.';
    displayName: 'Compile WASM Module';
    modifiedEntities: {
      WasmModule: {
        created: true;
        modified: false;
      };
    };
    parameters: compileWasmModule.ParamsDefinition;
    rid: 'ri.action.compile-wasm-module';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compile-wasm-module';

    signatures: compileWasmModule.Signatures;
  };
  apiName: 'compileWasmModule';
  type: 'action';
  unsanitizedApiName: 'compile-wasm-module';
  osdkMetadata: typeof $osdkMetadata;
}

export const compileWasmModule: compileWasmModule = {
  apiName: 'compileWasmModule',
  type: 'action',
  unsanitizedApiName: 'compile-wasm-module',
  osdkMetadata: $osdkMetadata,
};
