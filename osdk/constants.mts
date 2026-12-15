export const REPO_FULL_NAME = "cloud-itonami/app-itonami-public-fund" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-public-fund-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.publicfund" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiPublicFund" as const;
export const ONTOLOGY_DISPLAY_NAME = "Public Fund Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for managing public fund campaigns, pledges, eligibility, disbursements, and audit trails within the COFOG-classified crowdfunding platform at pb.etzhayyim.com." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "AuditTrailEntry": "entityId",
  "FundDestination": "entityId"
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
  "close-fund-campaign": {
    "objectType": "FundCampaign",
    "primaryKey": "entityId"
  },
  "activate-fund-destination": {
    "objectType": "FundDestination",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
