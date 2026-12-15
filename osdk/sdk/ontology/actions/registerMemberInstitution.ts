import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerMemberInstitution {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cnbvCode: {
      displayName: 'CnbvCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    complianceScore: {
      displayName: 'ComplianceScore';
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
    institutionName: {
      displayName: 'InstitutionName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isSanctioned: {
      displayName: 'IsSanctioned';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    membershipDate: {
      displayName: 'MembershipDate';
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
   * Registers a new banking institution as an AEB member and records its membership date.
   */
  export interface Params {
    readonly cnbvCode: ActionParam.PrimitiveType<'string'>;

    readonly complianceScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly institutionName: ActionParam.PrimitiveType<'string'>;

    readonly isSanctioned?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly membershipDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new banking institution as an AEB member and records its membership date.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerMemberInstitution.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerMemberInstitution.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new banking institution as an AEB member and records its membership date.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} cnbvCode
 * @param {ActionParam.PrimitiveType<"double">} [complianceScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} institutionName
 * @param {ActionParam.PrimitiveType<"boolean">} [isSanctioned]
 * @param {ActionParam.PrimitiveType<"timestamp">} membershipDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerMemberInstitution extends ActionDefinition<registerMemberInstitution.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerMemberInstitution';
    description: 'Registers a new banking institution as an AEB member and records its membership date.';
    displayName: 'Register Member Institution';
    modifiedEntities: {
      MemberInstitution: {
        created: true;
        modified: false;
      };
    };
    parameters: registerMemberInstitution.ParamsDefinition;
    rid: 'ri.action.register-member-institution';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-member-institution';

    signatures: registerMemberInstitution.Signatures;
  };
  apiName: 'registerMemberInstitution';
  type: 'action';
  unsanitizedApiName: 'register-member-institution';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerMemberInstitution: registerMemberInstitution = {
  apiName: 'registerMemberInstitution',
  type: 'action',
  unsanitizedApiName: 'register-member-institution',
  osdkMetadata: $osdkMetadata,
};
