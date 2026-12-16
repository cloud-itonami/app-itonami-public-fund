<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-public-fund — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-public-fund-v1`
- **Display Name**: Public Fund Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `publicFundToRepositoryAnchor` -> `gov.RepositoryAnchor`, `publicFundToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 8 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `FundCampaign` (PK: `entityId`) — A public fund campaign that can be launched by anyone on pb.etzhayyim.com, classified by COFOG policy purpose and ISIC industry code.
- `PledgeRecord` (PK: `entityId`) — An individual pledge of credits by a contributor toward a fund campaign, including direct pledges and auto-routed 10% allocations.
- `EligibilityRule` (PK: `entityId`) — A rule defining conditions under which a disbursement request qualifies for approval within a fund campaign.
- `DisbursementRequest` (PK: `entityId`) — A request to disburse credits from a fund campaign to a recipient, subject to eligibility review and approval.
- `FundDestination` (PK: `entityId`) — A selectable destination within a fund campaign where auto-routed credits from the common fund can be allocated.
- `AuditTrailEntry` (PK: `entityId`) — An immutable record of state transitions and actions performed on fund campaign artifacts, supporting public dashboard transparency.
