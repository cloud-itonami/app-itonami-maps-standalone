<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-maps-standalone — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-maps-standalone-v1`
- **Display Name**: Itonami Maps Standalone Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiMapsStandaloneToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiMapsStandaloneToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `CollectionJob` (PK: `entityId`) — A scheduled or ad-hoc geospatial data collection job that orchestrates ingestion from multiple sources.
- `GeoFeature` (PK: `entityId`) — A registered geographic feature or point-of-interest tracked within the maps ontology.
- `MeshArtifact` (PK: `entityId`) — A generated 3D mesh artifact produced from geospatial data for rendering and analysis.
- `RegionDefinition` (PK: `entityId`) — A defined geographic region used to scope collection jobs, mesh generation, and feature registration.
- `SatelliteScene` (PK: `entityId`) — An ingested satellite imagery scene requiring validation before downstream processing.
- `SensorAlert` (PK: `entityId`) — An alert raised by field sensors indicating anomalies or events requiring operator acknowledgment.
