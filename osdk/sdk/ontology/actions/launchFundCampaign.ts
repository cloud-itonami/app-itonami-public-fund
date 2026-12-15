import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace launchFundCampaign {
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
   * Transitions a draft campaign to active status, making it publicly visible and accepting pledges.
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
     * Transitions a draft campaign to active status, making it publicly visible and accepting pledges.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: launchFundCampaign.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<launchFundCampaign.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transitions a draft campaign to active status, making it publicly visible and accepting pledges.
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
export interface launchFundCampaign extends ActionDefinition<launchFundCampaign.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'launchFundCampaign';
    description: 'Transitions a draft campaign to active status, making it publicly visible and accepting pledges.';
    displayName: 'Launch Fund Campaign';
    modifiedEntities: {
      FundCampaign: {
        created: true;
        modified: false;
      };
    };
    parameters: launchFundCampaign.ParamsDefinition;
    rid: 'ri.action.launch-fund-campaign';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'launch-fund-campaign';

    signatures: launchFundCampaign.Signatures;
  };
  apiName: 'launchFundCampaign';
  type: 'action';
  unsanitizedApiName: 'launch-fund-campaign';
  osdkMetadata: typeof $osdkMetadata;
}

export const launchFundCampaign: launchFundCampaign = {
  apiName: 'launchFundCampaign',
  type: 'action',
  unsanitizedApiName: 'launch-fund-campaign',
  osdkMetadata: $osdkMetadata,
};
