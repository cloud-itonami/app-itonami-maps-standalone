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
  description: "Common governed interface for cloud-itonami/app-itonami-maps-standalone under ADR-2608130100 and ADR-0093.",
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

export const objCollectionJob = defineObject({
  apiName: "CollectionJob",
  displayName: "Collection Job",
  pluralDisplayName: "Collection Jobs",
  description: "A scheduled or ad-hoc job that orchestrates POI and feature collection from external sources such as OSM or Wikidata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jobName: str(),
    status: str(),
    startedAt: ts(),
    completedAt: ts(),
    retryCount: int(),
    isArchived: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGeoFeature = defineObject({
  apiName: "GeoFeature",
  displayName: "Geo Feature",
  pluralDisplayName: "Geo Features",
  description: "A geographic feature record such as a point of interest, natural zone, or vertical zone extracted from map data sources.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    featureType: str(),
    displayName: str(),
    latitude: dbl(),
    longitude: dbl(),
    elevationMeters: dbl(),
    sourceUri: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSatelliteScene = defineObject({
  apiName: "SatelliteScene",
  displayName: "Satellite Scene",
  pluralDisplayName: "Satellite Scenes",
  description: "A captured satellite imagery scene used as input for mesh generation and 3D map rendering.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sceneId: str(),
    captureTimestamp: ts(),
    resolutionMpp: dbl(),
    cloudCoverPercent: dbl(),
    isUsable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMeshArtifact = defineObject({
  apiName: "MeshArtifact",
  displayName: "Mesh Artifact",
  pluralDisplayName: "Mesh Artifacts",
  description: "A generated 3D mesh artifact produced from satellite scenes and geo features for maps3d rendering.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    meshFormat: str(),
    vertexCount: int(),
    triangleCount: int(),
    boundingBoxDiagonal: dbl(),
    generatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegionDefinition = defineObject({
  apiName: "RegionDefinition",
  displayName: "Region Definition",
  pluralDisplayName: "Region Definitions",
  description: "A named geographic region used to scope collection jobs, coverage cycles, and layer coordination.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    regionCode: str(),
    regionName: str(),
    tier: str(),
    isActive: bool(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSensorAlert = defineObject({
  apiName: "SensorAlert",
  displayName: "Sensor Alert",
  pluralDisplayName: "Sensor Alerts",
  description: "An alert triggered by device sensors or vision results indicating anomalies in map data or coverage.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    alertSeverity: str(),
    alertMessage: str(),
    triggeredAt: ts(),
    acknowledgedAt: ts(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkJobProducesFeatures = defineLink({
  apiName: "jobProducesFeatures",
  one: {
    object: objCollectionJob,
    metadata: {
      apiName: "producedFeatures",
      displayName: "producedFeatures",
      pluralDisplayName: "producedFeatures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGeoFeature,
    metadata: {
      apiName: "producingJob",
      displayName: "producingJob",
      pluralDisplayName: "producingJob",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFeatureBelongsToRegion = defineLink({
  apiName: "featureBelongsToRegion",
  one: {
    object: objGeoFeature,
    metadata: {
      apiName: "regionFeatures",
      displayName: "regionFeatures",
      pluralDisplayName: "regionFeatures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegionDefinition,
    metadata: {
      apiName: "featureRegions",
      displayName: "featureRegions",
      pluralDisplayName: "featureRegions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSceneFeedsMesh = defineLink({
  apiName: "sceneFeedsMesh",
  one: {
    object: objSatelliteScene,
    metadata: {
      apiName: "derivedMeshes",
      displayName: "derivedMeshes",
      pluralDisplayName: "derivedMeshes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMeshArtifact,
    metadata: {
      apiName: "sourceScene",
      displayName: "sourceScene",
      pluralDisplayName: "sourceScene",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAlertTargetsFeature = defineLink({
  apiName: "alertTargetsFeature",
  one: {
    object: objSensorAlert,
    metadata: {
      apiName: "targetedFeatures",
      displayName: "targetedFeatures",
      pluralDisplayName: "targetedFeatures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGeoFeature,
    metadata: {
      apiName: "relatedAlerts",
      displayName: "relatedAlerts",
      pluralDisplayName: "relatedAlerts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegionContainsScene = defineLink({
  apiName: "regionContainsScene",
  one: {
    object: objRegionDefinition,
    metadata: {
      apiName: "sceneRecords",
      displayName: "sceneRecords",
      pluralDisplayName: "sceneRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSatelliteScene,
    metadata: {
      apiName: "containingRegion",
      displayName: "containingRegion",
      pluralDisplayName: "containingRegion",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionStartCollectionJob = defineCreateObjectAction({
  objectType: objCollectionJob,
  apiName: "start-collection-job",
  displayName: "Start Collection Job",
  description: "Initiates a new collection job for a specified region and source, transitioning status to running.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jobName: reqStr(),
    status: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterGeoFeature = defineCreateObjectAction({
  objectType: objGeoFeature,
  apiName: "register-geo-feature",
  displayName: "Register Geo Feature",
  description: "Registers a new geographic feature record with coordinates and source metadata into the ontology.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    featureType: reqStr(),
    displayName: reqStr(),
    latitude: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateSatelliteScene = defineCreateObjectAction({
  objectType: objSatelliteScene,
  apiName: "validate-satellite-scene",
  displayName: "Validate Satellite Scene",
  description: "Runs quality checks on a satellite scene and updates the isUsable flag based on cloud cover and resolution thresholds.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sceneId: reqStr(),
    captureTimestamp: reqTs(),
    resolutionMpp: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateMeshArtifact = defineCreateObjectAction({
  objectType: objMeshArtifact,
  apiName: "generate-mesh-artifact",
  displayName: "Generate Mesh Artifact",
  description: "Triggers 3D mesh generation from validated satellite scenes and associated geo features.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    meshFormat: reqStr(),
    vertexCount: reqInt(),
    triangleCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAcknowledgeSensorAlert = defineCreateObjectAction({
  objectType: objSensorAlert,
  apiName: "acknowledge-sensor-alert",
  displayName: "Acknowledge Sensor Alert",
  description: "Marks a sensor alert as acknowledged and records the acknowledgment timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    alertSeverity: reqStr(),
    alertMessage: reqStr(),
    triggeredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateRegion = defineCreateObjectAction({
  objectType: objRegionDefinition,
  apiName: "deactivate-region",
  displayName: "Deactivate Region",
  description: "Sets a region definition to inactive, preventing new collection jobs from targeting it.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    regionCode: reqStr(),
    regionName: reqStr(),
    tier: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
