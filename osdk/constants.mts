export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-8810" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-881-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communitycarecoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic8810" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Care Coordination Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 8810 social work activities without accommodation, covering case intake, safeguarding screening, visit dispatch, and case closure for community care coordination." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/community-care-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CareRecipientCase": "entityId",
  "SafeguardingSignal": "entityId",
  "CheckInVisit": "entityId",
  "CareCoordinator": "entityId",
  "RegulatoryAssessment": "entityId",
  "CaseClosureRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-care-recipient-case": {
    "objectType": "CareRecipientCase",
    "primaryKey": "entityId"
  },
  "flag-safeguarding-signal": {
    "objectType": "SafeguardingSignal",
    "primaryKey": "entityId"
  },
  "dispatch-check-in-visit": {
    "objectType": "CheckInVisit",
    "primaryKey": "entityId"
  },
  "conduct-regulatory-assessment": {
    "objectType": "RegulatoryAssessment",
    "primaryKey": "entityId"
  },
  "close-care-recipient-case": {
    "objectType": "CaseClosureRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
