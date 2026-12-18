export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-8810" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-881-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.isic8810" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic8810" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISIC-8810 Canonical Taxonomy" as const;
export const ONTOLOGY_SUMMARY = "ISIC-8810: cloud-itonami-isic-8810" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "confirmed" as const;
export const CANONICAL_PARENT_OBJECT = "oac.BunruiTaikeiScheme" as const;
export const CANONICAL_PARENT_INTERFACE = "oac.SangyoKeizaiBunrui" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.BunruiTaikeiScheme)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "isic8810ToRepositoryAnchor",
    "fromObject": "Isic8810SchemeEntry",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "isic8810ToCanonicalParent",
    "fromObject": "Isic8810SchemeEntry",
    "targetObject": "oac.BunruiTaikeiScheme",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 11 as const;
export const SDK_PACKAGE_NAME = "@itonami/isic-8810-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Isic8810SchemeEntry": "schemeEntryId",
  "Isic8810ConceptNode": "conceptNodeId",
  "Isic8810CrosswalkEdge": "crosswalkEdgeId",
  "Isic8810Receipt": "receiptId"
} as const;
export const ACTION_BINDINGS = {
  "confirm-taxonomy-scheme": {
    "objectType": "Isic8810SchemeEntry",
    "primaryKey": "schemeEntryId"
  },
  "register-concept-node": {
    "objectType": "Isic8810ConceptNode",
    "primaryKey": "conceptNodeId"
  },
  "record-crosswalk-edge": {
    "objectType": "Isic8810CrosswalkEdge",
    "primaryKey": "crosswalkEdgeId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
