import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-public-fund under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objFundCampaign = defineObject({
  apiName: "FundCampaign",
  displayName: "Fund Campaign",
  pluralDisplayName: "Fund Campaigns",
  description: "A publicly launchable fund initiative classified under COFOG, ISIC, and APQC axes, serving as the root entity for pledges and disbursements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    campaignTitle: str(),
    cofogClassification: str(),
    isicRev5Code: str(),
    apqcProcessCode: str(),
    targetAmountCredits: int(),
    currentPledgedCredits: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPledgeRecord = defineObject({
  apiName: "PledgeRecord",
  displayName: "Pledge Record",
  pluralDisplayName: "Pledge Records",
  description: "An individual credit pledge by a contributor, including direct pledges and auto-routed 10% allocation from credits spend.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pledgerId: str(),
    pledgeAmountCredits: int(),
    pledgeSource: str(),
    pledgeTimestamp: ts(),
    isConfirmed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEligibilityRule = defineObject({
  apiName: "EligibilityRule",
  displayName: "Eligibility Rule",
  pluralDisplayName: "Eligibility Rules",
  description: "A rule defining conditions under which a disbursement request qualifies for approval within a fund campaign.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleName: str(),
    ruleExpression: str(),
    isActive: bool(),
    createdTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDisbursementRequest = defineObject({
  apiName: "DisbursementRequest",
  displayName: "Disbursement Request",
  pluralDisplayName: "Disbursement Requests",
  description: "An application for fund distribution, subject to eligibility review and approval workflow.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    requesterId: str(),
    requestedAmountCredits: int(),
    reviewStatus: str(),
    submittedTimestamp: ts(),
    approvedTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditTrailEntry = defineObject({
  apiName: "AuditTrailEntry",
  displayName: "Audit Trail Entry",
  pluralDisplayName: "Audit Trail Entrys",
  description: "An immutable record of state transitions and actions within the fund lifecycle, supporting public dashboard transparency.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorId: str(),
    eventType: str(),
    eventTimestamp: ts(),
    payloadHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFundDestination = defineObject({
  apiName: "FundDestination",
  displayName: "Fund Destination",
  pluralDisplayName: "Fund Destinations",
  description: "A selectable destination for auto-routed 10% credit allocations from the credits ledger.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    destinationName: str(),
    allocationPercentage: dbl(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCampaignHasPledges = defineLink({
  apiName: "campaignHasPledges",
  one: {
    object: objFundCampaign,
    metadata: {
      apiName: "pledges",
      displayName: "pledges",
      pluralDisplayName: "pledges",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPledgeRecord,
    metadata: {
      apiName: "campaign",
      displayName: "campaign",
      pluralDisplayName: "campaign",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCampaignHasEligibilityRules = defineLink({
  apiName: "campaignHasEligibilityRules",
  one: {
    object: objFundCampaign,
    metadata: {
      apiName: "eligibilityRules",
      displayName: "eligibilityRules",
      pluralDisplayName: "eligibilityRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEligibilityRule,
    metadata: {
      apiName: "campaign",
      displayName: "campaign",
      pluralDisplayName: "campaign",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDisbursementRequestBelongsToCampaign = defineLink({
  apiName: "disbursementRequestBelongsToCampaign",
  one: {
    object: objDisbursementRequest,
    metadata: {
      apiName: "disbursementRequests",
      displayName: "disbursementRequests",
      pluralDisplayName: "disbursementRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFundCampaign,
    metadata: {
      apiName: "campaign",
      displayName: "campaign",
      pluralDisplayName: "campaign",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCampaignHasAuditEntries = defineLink({
  apiName: "campaignHasAuditEntries",
  one: {
    object: objFundCampaign,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditTrailEntry,
    metadata: {
      apiName: "campaign",
      displayName: "campaign",
      pluralDisplayName: "campaign",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCampaignRoutesToDestinations = defineLink({
  apiName: "campaignRoutesToDestinations",
  one: {
    object: objFundCampaign,
    metadata: {
      apiName: "destinations",
      displayName: "destinations",
      pluralDisplayName: "destinations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFundDestination,
    metadata: {
      apiName: "campaign",
      displayName: "campaign",
      pluralDisplayName: "campaign",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLaunchFundCampaign = defineCreateObjectAction({
  objectType: objFundCampaign,
  apiName: "launch-fund-campaign",
  displayName: "Launch Fund Campaign",
  description: "Transitions a draft campaign to active status, making it publicly visible and accepting pledges.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    campaignTitle: reqStr(),
    cofogClassification: reqStr(),
    isicRev5Code: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordPledge = defineCreateObjectAction({
  objectType: objPledgeRecord,
  apiName: "record-pledge",
  displayName: "Record Pledge",
  description: "Creates a new pledge record linked to a campaign, validating against the credits ledger balance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pledgerId: reqStr(),
    pledgeAmountCredits: reqInt(),
    pledgeSource: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveDisbursement = defineCreateObjectAction({
  objectType: objDisbursementRequest,
  apiName: "approve-disbursement",
  displayName: "Approve Disbursement",
  description: "Approves a pending disbursement request after eligibility rule evaluation, triggering credit transfer.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    requesterId: reqStr(),
    requestedAmountCredits: reqInt(),
    reviewStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRejectDisbursement = defineCreateObjectAction({
  objectType: objDisbursementRequest,
  apiName: "reject-disbursement",
  displayName: "Reject Disbursement",
  description: "Rejects a pending disbursement request with a reason code, recording the decision in the audit trail.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    requesterId: reqStr(),
    requestedAmountCredits: reqInt(),
    reviewStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCloseFundCampaign = defineCreateObjectAction({
  objectType: objFundCampaign,
  apiName: "close-fund-campaign",
  displayName: "Close Fund Campaign",
  description: "Closes an active campaign, preventing new pledges and finalizing remaining disbursements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    campaignTitle: reqStr(),
    cofogClassification: reqStr(),
    isicRev5Code: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateFundDestination = defineCreateObjectAction({
  objectType: objFundDestination,
  apiName: "activate-fund-destination",
  displayName: "Activate Fund Destination",
  description: "Enables a fund destination to receive auto-routed credit allocations from the credits ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    destinationName: reqStr(),
    allocationPercentage: reqDbl(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
