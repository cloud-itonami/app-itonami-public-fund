export const REPO_FULL_NAME = "cloud-itonami/app-itonami-public-fund" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-public-fund-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.publicfund" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiPublicFund" as const;
export const ONTOLOGY_DISPLAY_NAME = "Public Fund Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governs the lifecycle of public fund campaigns from launch through pledge, eligibility, disbursement, and audit, aligned with COFOG/ISIC/APQC classification axes." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "publicFundToRepositoryAnchor",
    "fromObject": "FundCampaign",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "publicFundToCanonicalParent",
    "fromObject": "FundCampaign",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 8 as const;
export const SDK_PACKAGE_NAME = "@itonami/public-fund-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FundCampaign": "entityId",
  "PledgeRecord": "entityId",
  "EligibilityRule": "entityId",
  "DisbursementRequest": "entityId",
  "FundDestination": "entityId",
  "AuditTrailEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "launch-fund-campaign": {
    "objectType": "FundCampaign",
    "primaryKey": "entityId"
  },
  "record-pledge": {
    "objectType": "PledgeRecord",
    "primaryKey": "entityId"
  },
  "approve-disbursement": {
    "objectType": "DisbursementRequest",
    "primaryKey": "entityId"
  },
  "reject-disbursement": {
    "objectType": "DisbursementRequest",
    "primaryKey": "entityId"
  },
  "activate-fund-destination": {
    "objectType": "FundDestination",
    "primaryKey": "entityId"
  },
  "close-fund-campaign": {
    "objectType": "FundCampaign",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
