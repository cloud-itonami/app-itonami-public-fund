import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace closeFundCampaign {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    apqcProcessCode: {
      displayName: 'ApqcProcessCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    campaignTitle: {
      displayName: 'CampaignTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    cofogClassification: {
      displayName: 'CofogClassification';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentPledgedCredits: {
      displayName: 'CurrentPledgedCredits';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    isicRev5Code: {
      displayName: 'IsicRev5Code';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetAmountCredits: {
      displayName: 'TargetAmountCredits';
      multiplicity: false;
      nullable: true;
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
   * Closes an active campaign, preventing new pledges and finalizing remaining disbursements.
   */
  export interface Params {
    readonly apqcProcessCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly campaignTitle: ActionParam.PrimitiveType<'string'>;

    readonly cofogClassification: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentPledgedCredits?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isicRev5Code: ActionParam.PrimitiveType<'string'>;

    readonly targetAmountCredits?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Closes an active campaign, preventing new pledges and finalizing remaining disbursements.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: closeFundCampaign.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<closeFundCampaign.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Closes an active campaign, preventing new pledges and finalizing remaining disbursements.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [apqcProcessCode]
 * @param {ActionParam.PrimitiveType<"string">} campaignTitle
 * @param {ActionParam.PrimitiveType<"string">} cofogClassification
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [currentPledgedCredits]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} isicRev5Code
 * @param {ActionParam.PrimitiveType<"integer">} [targetAmountCredits]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface closeFundCampaign extends ActionDefinition<closeFundCampaign.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'closeFundCampaign';
    description: 'Closes an active campaign, preventing new pledges and finalizing remaining disbursements.';
    displayName: 'Close Fund Campaign';
    modifiedEntities: {
      FundCampaign: {
        created: true;
        modified: false;
      };
    };
    parameters: closeFundCampaign.ParamsDefinition;
    rid: 'ri.action.close-fund-campaign';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'close-fund-campaign';

    signatures: closeFundCampaign.Signatures;
  };
  apiName: 'closeFundCampaign';
  type: 'action';
  unsanitizedApiName: 'close-fund-campaign';
  osdkMetadata: typeof $osdkMetadata;
}

export const closeFundCampaign: closeFundCampaign = {
  apiName: 'closeFundCampaign',
  type: 'action',
  unsanitizedApiName: 'close-fund-campaign',
  osdkMetadata: $osdkMetadata,
};
