import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace imposeSanction {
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
    expiryDate: {
      displayName: 'ExpiryDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    fineAmount: {
      displayName: 'FineAmount';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    imposedDate: {
      displayName: 'ImposedDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isAppealable: {
      displayName: 'IsAppealable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sanctionType: {
      displayName: 'SanctionType';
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
   * Creates a sanction record against a member institution for rule non-compliance.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiryDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly fineAmount?: ActionParam.PrimitiveType<'double'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly imposedDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly isAppealable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sanctionType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a sanction record against a member institution for rule non-compliance.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: imposeSanction.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<imposeSanction.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a sanction record against a member institution for rule non-compliance.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} expiryDate
 * @param {ActionParam.PrimitiveType<"double">} [fineAmount]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} imposedDate
 * @param {ActionParam.PrimitiveType<"boolean">} [isAppealable]
 * @param {ActionParam.PrimitiveType<"string">} sanctionType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface imposeSanction extends ActionDefinition<imposeSanction.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'imposeSanction';
    description: 'Creates a sanction record against a member institution for rule non-compliance.';
    displayName: 'Impose Sanction';
    modifiedEntities: {
      SanctionRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: imposeSanction.ParamsDefinition;
    rid: 'ri.action.impose-sanction';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'impose-sanction';

    signatures: imposeSanction.Signatures;
  };
  apiName: 'imposeSanction';
  type: 'action';
  unsanitizedApiName: 'impose-sanction';
  osdkMetadata: typeof $osdkMetadata;
}

export const imposeSanction: imposeSanction = {
  apiName: 'imposeSanction',
  type: 'action',
  unsanitizedApiName: 'impose-sanction',
  osdkMetadata: $osdkMetadata,
};
