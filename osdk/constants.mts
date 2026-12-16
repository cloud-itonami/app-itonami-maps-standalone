export const REPO_FULL_NAME = "cloud-itonami/app-itonami-maps-standalone" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-maps-standalone-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamimapsstandalone" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiMapsStandalone" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Maps Standalone Ontology" as const;
export const ONTOLOGY_SUMMARY = "Geospatial collection, mesh generation, and satellite scene governance ontology for the standalone Itonami Maps actor system." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "itonamiMapsStandaloneToRepositoryAnchor",
    "fromObject": "CollectionJob",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "itonamiMapsStandaloneToCanonicalParent",
    "fromObject": "CollectionJob",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 4 as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-maps-standalone-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CollectionJob": "entityId",
  "GeoFeature": "entityId",
  "MeshArtifact": "entityId",
  "RegionDefinition": "entityId",
  "SatelliteScene": "entityId",
  "SensorAlert": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "start-collection-job": {
    "objectType": "CollectionJob",
    "primaryKey": "entityId"
  },
  "register-geo-feature": {
    "objectType": "GeoFeature",
    "primaryKey": "entityId"
  },
  "generate-mesh-artifact": {
    "objectType": "MeshArtifact",
    "primaryKey": "entityId"
  },
  "validate-satellite-scene": {
    "objectType": "SatelliteScene",
    "primaryKey": "entityId"
  },
  "acknowledge-sensor-alert": {
    "objectType": "SensorAlert",
    "primaryKey": "entityId"
  },
  "deactivate-region": {
    "objectType": "RegionDefinition",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
