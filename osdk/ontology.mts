import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objFundCampaign = defineObject({
  apiName: "FundCampaign",
  displayName: "Fund Campaign",
  pluralDisplayName: "Fund Campaigns",
  description: "A public fund campaign that can be launched by anyone on pb.etzhayyim.com, classified by COFOG policy purpose and ISIC industry code.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    campaignName: str(),
    cofogCode: str(),
    isicCode: str(),
    apqcProcessCode: str(),
    targetAmount: dbl(),
    currentPledged: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPledgeRecord = defineObject({
  apiName: "PledgeRecord",
  displayName: "Pledge Record",
  pluralDisplayName: "Pledge Records",
  description: "An individual pledge of credits by a contributor toward a fund campaign, including direct pledges and auto-routed 10% allocations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pledgerId: str(),
    amountCredits: dbl(),
    pledgeSource: str(),
    pledgedAt: ts(),
    isConfirmed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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
    minPledgeThreshold: dbl(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDisbursementRequest = defineObject({
  apiName: "DisbursementRequest",
  displayName: "Disbursement Request",
  pluralDisplayName: "Disbursement Requests",
  description: "A request to disburse credits from a fund campaign to a recipient, subject to eligibility review and approval.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    requesterId: str(),
    requestedAmount: dbl(),
    purposeDescription: str(),
    status: str(),
    submittedAt: ts(),
    approvedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFundDestination = defineObject({
  apiName: "FundDestination",
  displayName: "Fund Destination",
  pluralDisplayName: "Fund Destinations",
  description: "A selectable destination within a fund campaign where auto-routed credits from the common fund can be allocated.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    destinationName: str(),
    allocationPercentage: dbl(),
    isActive: bool(),
    activatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditTrailEntry = defineObject({
  apiName: "AuditTrailEntry",
  displayName: "Audit Trail Entry",
  pluralDisplayName: "Audit Trail Entrys",
  description: "An immutable record of state transitions and actions performed on fund campaign artifacts, supporting public dashboard transparency.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorId: str(),
    actionType: str(),
    targetEntityId: str(),
    occurredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCampaignPledges = defineLink({
  apiName: "campaignPledges",
  one: {
    object: objFundCampaign,
    metadata: {
      apiName: "pledgeRecords",
      displayName: "pledgeRecords",
      pluralDisplayName: "pledgeRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPledgeRecord,
    metadata: {
      apiName: "fundCampaign",
      displayName: "fundCampaign",
      pluralDisplayName: "fundCampaign",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCampaignDisbursements = defineLink({
  apiName: "campaignDisbursements",
  one: {
    object: objFundCampaign,
    metadata: {
      apiName: "disbursementRequests",
      displayName: "disbursementRequests",
      pluralDisplayName: "disbursementRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDisbursementRequest,
    metadata: {
      apiName: "fundCampaign",
      displayName: "fundCampaign",
      pluralDisplayName: "fundCampaign",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCampaignDestinations = defineLink({
  apiName: "campaignDestinations",
  one: {
    object: objFundCampaign,
    metadata: {
      apiName: "fundDestinations",
      displayName: "fundDestinations",
      pluralDisplayName: "fundDestinations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFundDestination,
    metadata: {
      apiName: "fundCampaign",
      displayName: "fundCampaign",
      pluralDisplayName: "fundCampaign",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCampaignEligibilityRules = defineLink({
  apiName: "campaignEligibilityRules",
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
      apiName: "fundCampaign",
      displayName: "fundCampaign",
      pluralDisplayName: "fundCampaign",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDisbursementAuditEntries = defineLink({
  apiName: "disbursementAuditEntries",
  one: {
    object: objDisbursementRequest,
    metadata: {
      apiName: "auditTrailEntries",
      displayName: "auditTrailEntries",
      pluralDisplayName: "auditTrailEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditTrailEntry,
    metadata: {
      apiName: "disbursementRequest",
      displayName: "disbursementRequest",
      pluralDisplayName: "disbursementRequest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "publicFundToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "publicFundGovernedRecords",
      displayName: "publicFundGovernedRecords",
      pluralDisplayName: "publicFundGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFundCampaign,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "publicFundToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "publicFundDomainItems",
      displayName: "publicFundDomainItems",
      pluralDisplayName: "publicFundDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFundCampaign,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionLaunchFundCampaign = defineCreateObjectAction({
  objectType: objFundCampaign,
  apiName: "launch-fund-campaign",
  displayName: "Launch Fund Campaign",
  description: "Transitions a draft campaign to active status, enabling pledge acceptance and recording the launch timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    campaignName: reqStr(),
    cofogCode: reqStr(),
    isicCode: reqStr(),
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
  description: "Creates a new pledge record linking a contributor's credit commitment to an active fund campaign.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pledgerId: reqStr(),
    amountCredits: reqDbl(),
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
  description: "Approves a pending disbursement request after eligibility rule validation, recording the approval timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    requesterId: reqStr(),
    requestedAmount: reqDbl(),
    purposeDescription: reqStr(),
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
  description: "Rejects a pending disbursement request with reason, preventing credit outflow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    requesterId: reqStr(),
    requestedAmount: reqDbl(),
    purposeDescription: reqStr(),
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
  description: "Activates a fund destination to receive auto-routed allocations from the common fund pool.",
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

export const actionCloseFundCampaign = defineCreateObjectAction({
  objectType: objFundCampaign,
  apiName: "close-fund-campaign",
  displayName: "Close Fund Campaign",
  description: "Closes an active campaign, preventing new pledges and triggering final settlement of outstanding disbursements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    campaignName: reqStr(),
    cofogCode: reqStr(),
    isicCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
