import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveDisbursement {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approvedTimestamp: {
      displayName: 'ApprovedTimestamp';
      multiplicity: false;
      nullable: true;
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
    requestedAmountCredits: {
      displayName: 'RequestedAmountCredits';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    requesterId: {
      displayName: 'RequesterId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reviewStatus: {
      displayName: 'ReviewStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submittedTimestamp: {
      displayName: 'SubmittedTimestamp';
      multiplicity: false;
      nullable: true;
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
   * Approves a pending disbursement request after eligibility rule evaluation, triggering credit transfer.
   */
  export interface Params {
    readonly approvedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly requestedAmountCredits: ActionParam.PrimitiveType<'integer'>;

    readonly requesterId: ActionParam.PrimitiveType<'string'>;

    readonly reviewStatus: ActionParam.PrimitiveType<'string'>;

    readonly submittedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Approves a pending disbursement request after eligibility rule evaluation, triggering credit transfer.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveDisbursement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveDisbursement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Approves a pending disbursement request after eligibility rule evaluation, triggering credit transfer.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [approvedTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} requestedAmountCredits
 * @param {ActionParam.PrimitiveType<"string">} requesterId
 * @param {ActionParam.PrimitiveType<"string">} reviewStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [submittedTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveDisbursement extends ActionDefinition<approveDisbursement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveDisbursement';
    description: 'Approves a pending disbursement request after eligibility rule evaluation, triggering credit transfer.';
    displayName: 'Approve Disbursement';
    modifiedEntities: {
      DisbursementRequest: {
        created: true;
        modified: false;
      };
    };
    parameters: approveDisbursement.ParamsDefinition;
    rid: 'ri.action.approve-disbursement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-disbursement';

    signatures: approveDisbursement.Signatures;
  };
  apiName: 'approveDisbursement';
  type: 'action';
  unsanitizedApiName: 'approve-disbursement';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveDisbursement: approveDisbursement = {
  apiName: 'approveDisbursement',
  type: 'action',
  unsanitizedApiName: 'approve-disbursement',
  osdkMetadata: $osdkMetadata,
};
