export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-3351" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-335-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.customsinspectiondocumentation" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco3351" as const;
export const ONTOLOGY_DISPLAY_NAME = "Customs Inspection Documentation Support" as const;
export const ONTOLOGY_SUMMARY = "Governor-gated ontology for ISCO-08 3351 customs and border inspection documentation, lane-staffing schedules, and equipment-procurement paperwork coordination." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/customs-inspection-documentation-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "InspectionRecord": "entityId",
  "LaneSchedule": "entityId",
  "EquipmentProcurement": "entityId",
  "GovernorPolicy": "entityId",
  "AuditLedgerEntry": "entityId",
  "BorderFacility": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-inspection-record": {
    "objectType": "InspectionRecord",
    "primaryKey": "entityId"
  },
  "schedule-lane-operation": {
    "objectType": "LaneSchedule",
    "primaryKey": "entityId"
  },
  "flag-inspection-concern": {
    "objectType": "InspectionRecord",
    "primaryKey": "entityId"
  },
  "coordinate-supply-chain": {
    "objectType": "EquipmentProcurement",
    "primaryKey": "entityId"
  },
  "enforce-governor-policy": {
    "objectType": "GovernorPolicy",
    "primaryKey": "entityId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
