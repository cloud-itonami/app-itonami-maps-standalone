import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCollectionJob = defineObject({
  apiName: "CollectionJob",
  displayName: "Collection Job",
  pluralDisplayName: "Collection Jobs",
  description: "A scheduled or ad-hoc geospatial data collection job that orchestrates ingestion from multiple sources.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jobName: str(),
    status: str(),
    priority: int(),
    startedAt: ts(),
    completedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGeoFeature = defineObject({
  apiName: "GeoFeature",
  displayName: "Geo Feature",
  pluralDisplayName: "Geo Features",
  description: "A registered geographic feature or point-of-interest tracked within the maps ontology.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    featureName: str(),
    latitude: dbl(),
    longitude: dbl(),
    elevationMeters: dbl(),
    featureType: str(),
    registeredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMeshArtifact = defineObject({
  apiName: "MeshArtifact",
  displayName: "Mesh Artifact",
  pluralDisplayName: "Mesh Artifacts",
  description: "A generated 3D mesh artifact produced from geospatial data for rendering and analysis.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactName: str(),
    vertexCount: int(),
    faceCount: int(),
    boundingVolumeDiagonal: dbl(),
    generatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegionDefinition = defineObject({
  apiName: "RegionDefinition",
  displayName: "Region Definition",
  pluralDisplayName: "Region Definitions",
  description: "A defined geographic region used to scope collection jobs, mesh generation, and feature registration.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    regionName: str(),
    areaSquareKm: dbl(),
    isActive: bool(),
    activatedAt: ts(),
    deactivatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSatelliteScene = defineObject({
  apiName: "SatelliteScene",
  displayName: "Satellite Scene",
  pluralDisplayName: "Satellite Scenes",
  description: "An ingested satellite imagery scene requiring validation before downstream processing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sceneId: str(),
    captureTimestamp: ts(),
    cloudCoverPercent: dbl(),
    resolutionMeters: dbl(),
    isValidated: bool(),
    validatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSensorAlert = defineObject({
  apiName: "SensorAlert",
  displayName: "Sensor Alert",
  pluralDisplayName: "Sensor Alerts",
  description: "An alert raised by field sensors indicating anomalies or events requiring operator acknowledgment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    alertType: str(),
    severity: int(),
    detectedAt: ts(),
    acknowledgedAt: ts(),
    isAcknowledged: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCollectionJobCoversRegion = defineLink({
  apiName: "collectionJobCoversRegion",
  one: {
    object: objCollectionJob,
    metadata: {
      apiName: "regionDefinition",
      displayName: "regionDefinition",
      pluralDisplayName: "regionDefinition",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegionDefinition,
    metadata: {
      apiName: "collectionJobs",
      displayName: "collectionJobs",
      pluralDisplayName: "collectionJobs",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCollectionJobProducesMesh = defineLink({
  apiName: "collectionJobProducesMesh",
  one: {
    object: objCollectionJob,
    metadata: {
      apiName: "meshArtifact",
      displayName: "meshArtifact",
      pluralDisplayName: "meshArtifact",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMeshArtifact,
    metadata: {
      apiName: "collectionJobs",
      displayName: "collectionJobs",
      pluralDisplayName: "collectionJobs",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegionContainsGeoFeature = defineLink({
  apiName: "regionContainsGeoFeature",
  one: {
    object: objRegionDefinition,
    metadata: {
      apiName: "geoFeature",
      displayName: "geoFeature",
      pluralDisplayName: "geoFeature",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGeoFeature,
    metadata: {
      apiName: "regions",
      displayName: "regions",
      pluralDisplayName: "regions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSatelliteSceneFeedsCollection = defineLink({
  apiName: "satelliteSceneFeedsCollection",
  one: {
    object: objSatelliteScene,
    metadata: {
      apiName: "collectionJob",
      displayName: "collectionJob",
      pluralDisplayName: "collectionJob",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCollectionJob,
    metadata: {
      apiName: "satelliteScenes",
      displayName: "satelliteScenes",
      pluralDisplayName: "satelliteScenes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSensorAlertMonitorsRegion = defineLink({
  apiName: "sensorAlertMonitorsRegion",
  one: {
    object: objSensorAlert,
    metadata: {
      apiName: "regionDefinition",
      displayName: "regionDefinition",
      pluralDisplayName: "regionDefinition",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegionDefinition,
    metadata: {
      apiName: "sensorAlerts",
      displayName: "sensorAlerts",
      pluralDisplayName: "sensorAlerts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiMapsStandaloneToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiMapsStandaloneGovernedRecords",
      displayName: "itonamiMapsStandaloneGovernedRecords",
      pluralDisplayName: "itonamiMapsStandaloneGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCollectionJob,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "itonamiMapsStandaloneToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiMapsStandaloneDomainItems",
      displayName: "itonamiMapsStandaloneDomainItems",
      pluralDisplayName: "itonamiMapsStandaloneDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCollectionJob,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionStartCollectionJob = defineCreateObjectAction({
  objectType: objCollectionJob,
  apiName: "start-collection-job",
  displayName: "Start Collection Job",
  description: "Initiates a new collection job for the specified region, setting status to running and recording the start timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jobName: reqStr(),
    status: reqStr(),
    priority: reqInt(),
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
  description: "Registers a new geographic feature with coordinates and classification within a defined region.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    featureName: reqStr(),
    latitude: reqDbl(),
    longitude: reqDbl(),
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
  description: "Produces a 3D mesh artifact from collected geospatial data, computing vertex and face counts.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactName: reqStr(),
    vertexCount: reqInt(),
    faceCount: reqInt(),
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
  description: "Runs validation checks on an ingested satellite scene, updating the validated flag and recording the validation timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sceneId: reqStr(),
    captureTimestamp: reqTs(),
    cloudCoverPercent: reqDbl(),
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
  description: "Marks a sensor alert as acknowledged by an operator, recording the acknowledgment timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    alertType: reqStr(),
    severity: reqInt(),
    detectedAt: reqTs(),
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
  description: "Deactivates a region definition, halting further collection jobs and recording the deactivation timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    regionName: reqStr(),
    areaSquareKm: reqDbl(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
