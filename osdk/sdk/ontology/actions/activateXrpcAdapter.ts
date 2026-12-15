import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateXrpcAdapter {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    adapterName: {
      displayName: 'AdapterName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    avgLatencyMs: {
      displayName: 'AvgLatencyMs';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    endpointUrl: {
      displayName: 'EndpointUrl';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    requestCount: {
      displayName: 'RequestCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Set an XRPC adapter to active status and record its deployed endpoint URL.
   */
  export interface Params {
    readonly adapterName: ActionParam.PrimitiveType<'string'>;

    readonly avgLatencyMs?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly endpointUrl: ActionParam.PrimitiveType<'string'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly requestCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Set an XRPC adapter to active status and record its deployed endpoint URL.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateXrpcAdapter.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateXrpcAdapter.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Set an XRPC adapter to active status and record its deployed endpoint URL.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} adapterName
 * @param {ActionParam.PrimitiveType<"double">} [avgLatencyMs]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} endpointUrl
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"integer">} requestCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateXrpcAdapter extends ActionDefinition<activateXrpcAdapter.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateXrpcAdapter';
    description: 'Set an XRPC adapter to active status and record its deployed endpoint URL.';
    displayName: 'Activate XRPC Adapter';
    modifiedEntities: {
      XrpcAdapter: {
        created: true;
        modified: false;
      };
    };
    parameters: activateXrpcAdapter.ParamsDefinition;
    rid: 'ri.action.activate-xrpc-adapter';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-xrpc-adapter';

    signatures: activateXrpcAdapter.Signatures;
  };
  apiName: 'activateXrpcAdapter';
  type: 'action';
  unsanitizedApiName: 'activate-xrpc-adapter';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateXrpcAdapter: activateXrpcAdapter = {
  apiName: 'activateXrpcAdapter',
  type: 'action',
  unsanitizedApiName: 'activate-xrpc-adapter',
  osdkMetadata: $osdkMetadata,
};
