export const REPO_FULL_NAME = "cloud-itonami/app-itonami-maps-standalone" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-maps-standalone-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamimapsstandalone" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiMapsStandalone" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Maps Standalone Ontology" as const;
export const ONTOLOGY_SUMMARY = "Domain ontology for the standalone maps actor covering POI collection, geographic zoning, satellite scene ingestion, and 3D mesh pipeline orchestration." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "SatelliteScene": "entityId",
  "MeshArtifact": "entityId",
  "RegionDefinition": "entityId",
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
  "validate-satellite-scene": {
    "objectType": "SatelliteScene",
    "primaryKey": "entityId"
  },
  "generate-mesh-artifact": {
    "objectType": "MeshArtifact",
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
