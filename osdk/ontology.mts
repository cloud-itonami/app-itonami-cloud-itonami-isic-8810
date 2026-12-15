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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-8810 under ADR-2608130100 and ADR-0093.",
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

export const objCareRecipientCase = defineObject({
  apiName: "CareRecipientCase",
  displayName: "Care Recipient Case",
  pluralDisplayName: "Care Recipient Cases",
  description: "A registered case for a person receiving community care coordination services under ISIC 8810.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    recipientName: str(),
    registrationDate: ts(),
    careLevel: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafeguardingSignal = defineObject({
  apiName: "SafeguardingSignal",
  displayName: "Safeguarding Signal",
  pluralDisplayName: "Safeguarding Signals",
  description: "A flagged concern or risk indicator detected during care coordination activities.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    severity: str(),
    detectedAt: ts(),
    sourceChannel: str(),
    resolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCheckInVisit = defineObject({
  apiName: "CheckInVisit",
  displayName: "Check-In Visit",
  pluralDisplayName: "Check-In Visits",
  description: "A dispatched home or community visit to a care recipient for assessment or companionship.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scheduledDate: ts(),
    completedDate: ts(),
    visitDurationMinutes: int(),
    visitStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCareCoordinator = defineObject({
  apiName: "CareCoordinator",
  displayName: "Care Coordinator",
  pluralDisplayName: "Care Coordinators",
  description: "A qualified operator or coordinator responsible for managing care coordination activities.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    coordinatorName: str(),
    certificationLevel: int(),
    activeRegions: str(),
    isOnDuty: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryAssessment = defineObject({
  apiName: "RegulatoryAssessment",
  displayName: "Regulatory Assessment",
  pluralDisplayName: "Regulatory Assessments",
  description: "A compliance and regulatory evaluation record for a care coordination case.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessmentDate: ts(),
    complianceScore: dbl(),
    findingsCount: int(),
    assessmentPassed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCaseClosureRecord = defineObject({
  apiName: "CaseClosureRecord",
  displayName: "Case Closure Record",
  pluralDisplayName: "Case Closure Records",
  description: "A record documenting the formal closure of a care recipient case.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    closureDate: ts(),
    closureReason: str(),
    totalVisitsCompleted: int(),
    followUpRequired: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCaseHasSafeguardingSignal = defineLink({
  apiName: "caseHasSafeguardingSignal",
  one: {
    object: objCareRecipientCase,
    metadata: {
      apiName: "safeguardingSignals",
      displayName: "safeguardingSignals",
      pluralDisplayName: "safeguardingSignals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafeguardingSignal,
    metadata: {
      apiName: "parentCase",
      displayName: "parentCase",
      pluralDisplayName: "parentCase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCaseHasCheckInVisits = defineLink({
  apiName: "caseHasCheckInVisits",
  one: {
    object: objCareRecipientCase,
    metadata: {
      apiName: "checkInVisits",
      displayName: "checkInVisits",
      pluralDisplayName: "checkInVisits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCheckInVisit,
    metadata: {
      apiName: "parentCase",
      displayName: "parentCase",
      pluralDisplayName: "parentCase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCoordinatorManagesCase = defineLink({
  apiName: "coordinatorManagesCase",
  one: {
    object: objCareCoordinator,
    metadata: {
      apiName: "managedCases",
      displayName: "managedCases",
      pluralDisplayName: "managedCases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCareRecipientCase,
    metadata: {
      apiName: "managingCoordinator",
      displayName: "managingCoordinator",
      pluralDisplayName: "managingCoordinator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCaseHasRegulatoryAssessment = defineLink({
  apiName: "caseHasRegulatoryAssessment",
  one: {
    object: objCareRecipientCase,
    metadata: {
      apiName: "regulatoryAssessments",
      displayName: "regulatoryAssessments",
      pluralDisplayName: "regulatoryAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryAssessment,
    metadata: {
      apiName: "parentCase",
      displayName: "parentCase",
      pluralDisplayName: "parentCase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCaseClosedByClosureRecord = defineLink({
  apiName: "caseClosedByClosureRecord",
  one: {
    object: objCareRecipientCase,
    metadata: {
      apiName: "closureRecord",
      displayName: "closureRecord",
      pluralDisplayName: "closureRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCaseClosureRecord,
    metadata: {
      apiName: "closedCase",
      displayName: "closedCase",
      pluralDisplayName: "closedCase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterCareRecipientCase = defineCreateObjectAction({
  objectType: objCareRecipientCase,
  apiName: "register-care-recipient-case",
  displayName: "Register Care Recipient Case",
  description: "Create a new care recipient case record for intake under ISIC 8810 social work activities.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    recipientName: reqStr(),
    registrationDate: reqTs(),
    careLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSafeguardingSignal = defineCreateObjectAction({
  objectType: objSafeguardingSignal,
  apiName: "flag-safeguarding-signal",
  displayName: "Flag Safeguarding Signal",
  description: "Record a new safeguarding concern detected during care coordination activities.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    severity: reqStr(),
    detectedAt: reqTs(),
    sourceChannel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchCheckInVisit = defineCreateObjectAction({
  objectType: objCheckInVisit,
  apiName: "dispatch-check-in-visit",
  displayName: "Dispatch Check-In Visit",
  description: "Schedule and dispatch a home or community check-in visit for a care recipient.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scheduledDate: reqTs(),
    completedDate: reqTs(),
    visitDurationMinutes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConductRegulatoryAssessment = defineCreateObjectAction({
  objectType: objRegulatoryAssessment,
  apiName: "conduct-regulatory-assessment",
  displayName: "Conduct Regulatory Assessment",
  description: "Perform a compliance and regulatory evaluation for an active care coordination case.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assessmentDate: reqTs(),
    complianceScore: reqDbl(),
    findingsCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCloseCareRecipientCase = defineCreateObjectAction({
  objectType: objCaseClosureRecord,
  apiName: "close-care-recipient-case",
  displayName: "Close Care Recipient Case",
  description: "Formally close a care recipient case and generate a closure record with outcome summary.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    closureDate: reqTs(),
    closureReason: reqStr(),
    totalVisitsCompleted: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
