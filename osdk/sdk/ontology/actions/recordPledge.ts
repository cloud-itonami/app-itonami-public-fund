import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordPledge {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    amountCredits: {
      displayName: 'AmountCredits';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    isConfirmed: {
      displayName: 'IsConfirmed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    pledgedAt: {
      displayName: 'PledgedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    pledgerId: {
      displayName: 'PledgerId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    pledgeSource: {
      displayName: 'PledgeSource';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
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
   * Creates a new pledge record linking a contributor's credit commitment to an active fund campaign.
   */
  export interface Params {
    readonly amountCredits: ActionParam.PrimitiveType<'double'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isConfirmed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly pledgedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly pledgerId: ActionParam.PrimitiveType<'string'>;

    readonly pledgeSource: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new pledge record linking a contributor's credit commitment to an active fund campaign.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordPledge.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordPledge.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new pledge record linking a contributor's credit commitment to an active fund campaign.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} amountCredits
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isConfirmed]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"timestamp">} [pledgedAt]
 * @param {ActionParam.PrimitiveType<"string">} pledgerId
 * @param {ActionParam.PrimitiveType<"string">} pledgeSource
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordPledge extends ActionDefinition<recordPledge.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordPledge';
    description: "Creates a new pledge record linking a contributor's credit commitment to an active fund campaign.";
    displayName: 'Record Pledge';
    modifiedEntities: {
      PledgeRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordPledge.ParamsDefinition;
    rid: 'ri.action.record-pledge';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-pledge';

    signatures: recordPledge.Signatures;
  };
  apiName: 'recordPledge';
  type: 'action';
  unsanitizedApiName: 'record-pledge';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordPledge: recordPledge = {
  apiName: 'recordPledge',
  type: 'action',
  unsanitizedApiName: 'record-pledge',
  osdkMetadata: $osdkMetadata,
};
