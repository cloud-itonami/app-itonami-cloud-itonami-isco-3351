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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-3351 under ADR-2608130100 and ADR-0093.",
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

export const objInspectionRecord = defineObject({
  apiName: "InspectionRecord",
  displayName: "Inspection Record",
  pluralDisplayName: "Inspection Records",
  description: "A documentation record of a customs inspection event at a border facility, capturing cargo details, inspection outcomes, and audit trail.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cargoDescription: str(),
    inspectionOutcome: str(),
    laneIdentifier: str(),
    inspectionTimestamp: ts(),
    documentationComplete: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLaneSchedule = defineObject({
  apiName: "LaneSchedule",
  displayName: "Lane Schedule",
  pluralDisplayName: "Lane Schedules",
  description: "A staffing and operations schedule for a border inspection lane, coordinating inspector shifts and equipment availability.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    laneName: str(),
    scheduledShiftStart: ts(),
    scheduledShiftEnd: ts(),
    staffingCount: int(),
    equipmentReady: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEquipmentProcurement = defineObject({
  apiName: "EquipmentProcurement",
  displayName: "Equipment Procurement",
  pluralDisplayName: "Equipment Procurements",
  description: "A procurement paperwork record for inspection equipment, tracking purchase orders, delivery status, and compliance documentation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    equipmentType: str(),
    orderAmount: dbl(),
    deliveryDate: ts(),
    complianceFiled: bool(),
    vendorReference: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPolicy = defineObject({
  apiName: "GovernorPolicy",
  displayName: "Governor Policy",
  pluralDisplayName: "Governor Policys",
  description: "A governor-gated policy document that constrains actor operations within the inspection documentation domain, enforcing the documentation-only scope.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyScope: str(),
    allowedOperations: str(),
    enforcementLevel: int(),
    lastModified: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit trail entry recording actor actions, governor decisions, and system events for public transparency.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorIdentifier: str(),
    actionType: str(),
    governorDecision: str(),
    entryTimestamp: ts(),
    tamperEvident: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBorderFacility = defineObject({
  apiName: "BorderFacility",
  displayName: "Border Facility",
  pluralDisplayName: "Border Facilitys",
  description: "A physical border inspection facility containing lanes, equipment, and personnel, serving as the operational context for inspection records.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    facilityName: str(),
    facilityCode: str(),
    laneCount: int(),
    operationalSince: ts(),
    isOperational: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkFacilityContainsLane = defineLink({
  apiName: "facilityContainsLane",
  one: {
    object: objBorderFacility,
    metadata: {
      apiName: "laneSchedules",
      displayName: "laneSchedules",
      pluralDisplayName: "laneSchedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLaneSchedule,
    metadata: {
      apiName: "parentFacility",
      displayName: "parentFacility",
      pluralDisplayName: "parentFacility",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLaneScheduleCoversInspection = defineLink({
  apiName: "laneScheduleCoversInspection",
  one: {
    object: objLaneSchedule,
    metadata: {
      apiName: "inspectionRecords",
      displayName: "inspectionRecords",
      pluralDisplayName: "inspectionRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInspectionRecord,
    metadata: {
      apiName: "parentLaneSchedule",
      displayName: "parentLaneSchedule",
      pluralDisplayName: "parentLaneSchedule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFacilityUsesEquipment = defineLink({
  apiName: "facilityUsesEquipment",
  one: {
    object: objBorderFacility,
    metadata: {
      apiName: "equipmentProcurements",
      displayName: "equipmentProcurements",
      pluralDisplayName: "equipmentProcurements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEquipmentProcurement,
    metadata: {
      apiName: "parentFacility",
      displayName: "parentFacility",
      pluralDisplayName: "parentFacility",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorPolicyConstrainsActor = defineLink({
  apiName: "governorPolicyConstrainsActor",
  one: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "constrainedLedgerEntries",
      displayName: "constrainedLedgerEntries",
      pluralDisplayName: "constrainedLedgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "governingPolicy",
      displayName: "governingPolicy",
      pluralDisplayName: "governingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInspectionRecordLoggedByActor = defineLink({
  apiName: "inspectionRecordLoggedByActor",
  one: {
    object: objInspectionRecord,
    metadata: {
      apiName: "auditLedgerEntries",
      displayName: "auditLedgerEntries",
      pluralDisplayName: "auditLedgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "sourceInspectionRecord",
      displayName: "sourceInspectionRecord",
      pluralDisplayName: "sourceInspectionRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLogInspectionRecord = defineCreateObjectAction({
  objectType: objInspectionRecord,
  apiName: "log-inspection-record",
  displayName: "Log Inspection Record",
  description: "Creates a new inspection record documenting a customs inspection event, gated by the governor policy to ensure documentation-only scope.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cargoDescription: reqStr(),
    inspectionOutcome: reqStr(),
    laneIdentifier: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleLaneOperation = defineCreateObjectAction({
  objectType: objLaneSchedule,
  apiName: "schedule-lane-operation",
  displayName: "Schedule Lane Operation",
  description: "Creates or updates a lane staffing schedule, coordinating inspector shifts and equipment readiness for border operations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    laneName: reqStr(),
    scheduledShiftStart: reqTs(),
    scheduledShiftEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagInspectionConcern = defineCreateObjectAction({
  objectType: objInspectionRecord,
  apiName: "flag-inspection-concern",
  displayName: "Flag Inspection Concern",
  description: "Flags an existing inspection record with a documentation concern for follow-up review, without implying enforcement authority.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cargoDescription: reqStr(),
    inspectionOutcome: reqStr(),
    laneIdentifier: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCoordinateSupplyChain = defineCreateObjectAction({
  objectType: objEquipmentProcurement,
  apiName: "coordinate-supply-chain",
  displayName: "Coordinate Supply Chain",
  description: "Updates procurement paperwork for inspection equipment, tracking delivery status and compliance filing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    equipmentType: reqStr(),
    orderAmount: reqDbl(),
    deliveryDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnforceGovernorPolicy = defineCreateObjectAction({
  objectType: objGovernorPolicy,
  apiName: "enforce-governor-policy",
  displayName: "Enforce Governor Policy",
  description: "Activates, deactivates, or modifies a governor policy to constrain actor operations within the documentation domain.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyScope: reqStr(),
    allowedOperations: reqStr(),
    enforcementLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Entry",
  description: "Appends a tamper-evident entry to the audit ledger, recording actor actions and governor decisions for public transparency.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorIdentifier: reqStr(),
    actionType: reqStr(),
    governorDecision: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
