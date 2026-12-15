import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace rejectDisbursement {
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
   * Rejects a pending disbursement request with a reason code, recording the decision in the audit trail.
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
     * Rejects a pending disbursement request with a reason code, recording the decision in the audit trail.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: rejectDisbursement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<rejectDisbursement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Rejects a pending disbursement request with a reason code, recording the decision in the audit trail.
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
export interface rejectDisbursement extends ActionDefinition<rejectDisbursement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'rejectDisbursement';
    description: 'Rejects a pending disbursement request with a reason code, recording the decision in the audit trail.';
    displayName: 'Reject Disbursement';
    modifiedEntities: {
      DisbursementRequest: {
        created: true;
        modified: false;
      };
    };
    parameters: rejectDisbursement.ParamsDefinition;
    rid: 'ri.action.reject-disbursement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'reject-disbursement';

    signatures: rejectDisbursement.Signatures;
  };
  apiName: 'rejectDisbursement';
  type: 'action';
  unsanitizedApiName: 'reject-disbursement';
  osdkMetadata: typeof $osdkMetadata;
}

export const rejectDisbursement: rejectDisbursement = {
  apiName: 'rejectDisbursement',
  type: 'action',
  unsanitizedApiName: 'reject-disbursement',
  osdkMetadata: $osdkMetadata,
};
