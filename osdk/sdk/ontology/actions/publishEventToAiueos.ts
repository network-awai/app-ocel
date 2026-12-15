import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishEventToAiueos {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isImmutable: {
      displayName: 'IsImmutable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    provenanceHash: {
      displayName: 'ProvenanceHash';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publicationUri: {
      displayName: 'PublicationUri';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publishedAt: {
      displayName: 'PublishedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Create a new AIUEOS publication record linking an Ocel event to the dApp layer with provenance hash.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isImmutable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly provenanceHash: ActionParam.PrimitiveType<'string'>;

    readonly publicationUri: ActionParam.PrimitiveType<'string'>;

    readonly publishedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new AIUEOS publication record linking an Ocel event to the dApp layer with provenance hash.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishEventToAiueos.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishEventToAiueos.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new AIUEOS publication record linking an Ocel event to the dApp layer with provenance hash.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isImmutable]
 * @param {ActionParam.PrimitiveType<"string">} provenanceHash
 * @param {ActionParam.PrimitiveType<"string">} publicationUri
 * @param {ActionParam.PrimitiveType<"timestamp">} publishedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishEventToAiueos extends ActionDefinition<publishEventToAiueos.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishEventToAiueos';
    description: 'Create a new AIUEOS publication record linking an Ocel event to the dApp layer with provenance hash.';
    displayName: 'Publish Event to AIUEOS';
    modifiedEntities: {
      AiueosPublication: {
        created: true;
        modified: false;
      };
    };
    parameters: publishEventToAiueos.ParamsDefinition;
    rid: 'ri.action.publish-event-to-aiueos';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-event-to-aiueos';

    signatures: publishEventToAiueos.Signatures;
  };
  apiName: 'publishEventToAiueos';
  type: 'action';
  unsanitizedApiName: 'publish-event-to-aiueos';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishEventToAiueos: publishEventToAiueos = {
  apiName: 'publishEventToAiueos',
  type: 'action',
  unsanitizedApiName: 'publish-event-to-aiueos',
  osdkMetadata: $osdkMetadata,
};
