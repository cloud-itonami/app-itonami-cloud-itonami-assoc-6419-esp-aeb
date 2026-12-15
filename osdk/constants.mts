export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-6419-esp-aeb" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-64-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.aebindustryrulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc6419EspAe" as const;
export const ONTOLOGY_DISPLAY_NAME = "AEB Industry Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking self-regulatory rules, compliance obligations, and governance artifacts of the Asociación Española de Banca (AEB) under ISIC 6419 monetary intermediation." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/aeb-industry-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RegulatoryRule": "entityId",
  "MemberInstitution": "entityId",
  "ComplianceObligation": "entityId",
  "AuditLedgerEntry": "entityId",
  "GovernanceBody": "entityId",
  "SanctionRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "publish-regulatory-rule": {
    "objectType": "RegulatoryRule",
    "primaryKey": "entityId"
  },
  "register-member-institution": {
    "objectType": "MemberInstitution",
    "primaryKey": "entityId"
  },
  "fulfill-compliance-obligation": {
    "objectType": "ComplianceObligation",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "impose-sanction": {
    "objectType": "SanctionRecord",
    "primaryKey": "entityId"
  },
  "revoke-rule-revision": {
    "objectType": "RegulatoryRule",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
