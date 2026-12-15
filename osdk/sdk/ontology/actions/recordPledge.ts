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
    pledgeAmountCredits: {
      displayName: 'PledgeAmountCredits';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    pledgeTimestamp: {
      displayName: 'PledgeTimestamp';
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
   * Creates a new pledge record linked to a campaign, validating against the credits ledger balance.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isConfirmed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly pledgeAmountCredits: ActionParam.PrimitiveType<'integer'>;

    readonly pledgerId: ActionParam.PrimitiveType<'string'>;

    readonly pledgeSource: ActionParam.PrimitiveType<'string'>;

    readonly pledgeTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new pledge record linked to a campaign, validating against the credits ledger balance.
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
 * Creates a new pledge record linked to a campaign, validating against the credits ledger balance.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isConfirmed]
 * @param {ActionParam.PrimitiveType<"integer">} pledgeAmountCredits
 * @param {ActionParam.PrimitiveType<"string">} pledgerId
 * @param {ActionParam.PrimitiveType<"string">} pledgeSource
 * @param {ActionParam.PrimitiveType<"timestamp">} [pledgeTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordPledge extends ActionDefinition<recordPledge.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordPledge';
    description: 'Creates a new pledge record linked to a campaign, validating against the credits ledger balance.';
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
