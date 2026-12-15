import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateMeshArtifact {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    boundingBoxDiagonal: {
      displayName: 'BoundingBoxDiagonal';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    generatedAt: {
      displayName: 'GeneratedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    meshFormat: {
      displayName: 'MeshFormat';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    triangleCount: {
      displayName: 'TriangleCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    vertexCount: {
      displayName: 'VertexCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Triggers 3D mesh generation from validated satellite scenes and associated geo features.
   */
  export interface Params {
    readonly boundingBoxDiagonal?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly meshFormat: ActionParam.PrimitiveType<'string'>;

    readonly triangleCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vertexCount: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers 3D mesh generation from validated satellite scenes and associated geo features.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateMeshArtifact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateMeshArtifact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers 3D mesh generation from validated satellite scenes and associated geo features.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [boundingBoxDiagonal]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [generatedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} meshFormat
 * @param {ActionParam.PrimitiveType<"integer">} triangleCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} vertexCount
 */
export interface generateMeshArtifact extends ActionDefinition<generateMeshArtifact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateMeshArtifact';
    description: 'Triggers 3D mesh generation from validated satellite scenes and associated geo features.';
    displayName: 'Generate Mesh Artifact';
    modifiedEntities: {
      MeshArtifact: {
        created: true;
        modified: false;
      };
    };
    parameters: generateMeshArtifact.ParamsDefinition;
    rid: 'ri.action.generate-mesh-artifact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-mesh-artifact';

    signatures: generateMeshArtifact.Signatures;
  };
  apiName: 'generateMeshArtifact';
  type: 'action';
  unsanitizedApiName: 'generate-mesh-artifact';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateMeshArtifact: generateMeshArtifact = {
  apiName: 'generateMeshArtifact',
  type: 'action',
  unsanitizedApiName: 'generate-mesh-artifact',
  osdkMetadata: $osdkMetadata,
};
