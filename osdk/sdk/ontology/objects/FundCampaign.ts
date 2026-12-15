import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PledgeRecord } from './PledgeRecord.js';
import type { EligibilityRule } from './EligibilityRule.js';
import type { DisbursementRequest } from './DisbursementRequest.js';
import type { AuditTrailEntry } from './AuditTrailEntry.js';
import type { FundDestination } from './FundDestination.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace FundCampaign {
  export type PropertyKeys =
    | 'apqcProcessCode'
    | 'campaignTitle'
    | 'cofogClassification'
    | 'createdAt'
    | 'currentPledgedCredits'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isicRev5Code'
    | 'targetAmountCredits'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly auditEntries: AuditTrailEntry.ObjectSet;
    readonly campaign: $SingleLinkAccessor<DisbursementRequest>;
    readonly destinations: FundDestination.ObjectSet;
    readonly eligibilityRules: EligibilityRule.ObjectSet;
    readonly pledges: PledgeRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ApqcProcessCode'
     */
    readonly apqcProcessCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CampaignTitle'
     */
    readonly campaignTitle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CofogClassification'
     */
    readonly cofogClassification: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CurrentPledgedCredits'
     */
    readonly currentPledgedCredits: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsicRev5Code'
     */
    readonly isicRev5Code: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetAmountCredits'
     */
    readonly targetAmountCredits: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<FundCampaign, FundCampaign.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FundCampaign.Props = keyof FundCampaign.Props,
  > = $Osdk.Instance<FundCampaign, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FundCampaign.Props = keyof FundCampaign.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FundCampaign extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FundCampaign';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FundCampaign.ObjectSet;
    props: FundCampaign.Props;
    linksType: FundCampaign.Links;
    strictProps: FundCampaign.StrictProps;
    requiredProps: 'entityId';
    apiName: 'FundCampaign';
    description: 'A publicly launchable fund initiative classified under COFOG, ISIC, and APQC axes, serving as the root entity for pledges and disbursements.';
    displayName: 'Fund Campaign';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      auditEntries: $ObjectMetadata.Link<AuditTrailEntry, true>;
      campaign: $ObjectMetadata.Link<DisbursementRequest, false>;
      destinations: $ObjectMetadata.Link<FundDestination, true>;
      eligibilityRules: $ObjectMetadata.Link<EligibilityRule, true>;
      pledges: $ObjectMetadata.Link<PledgeRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ApqcProcessCode'
       */
      apqcProcessCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CampaignTitle'
       */
      campaignTitle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CofogClassification'
       */
      cofogClassification: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CurrentPledgedCredits'
       */
      currentPledgedCredits: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsicRev5Code'
       */
      isicRev5Code: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetAmountCredits'
       */
      targetAmountCredits: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.FundCampaign';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const FundCampaign = {
  type: 'object',
  apiName: 'FundCampaign',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FundCampaign',
  },
} satisfies FundCampaign & { internalDoNotUseMetadata: { rid: string } } as FundCampaign;
