import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateSatelliteScene {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    captureTimestamp: {
      displayName: 'CaptureTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    cloudCoverPercent: {
      displayName: 'CloudCoverPercent';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isUsable: {
      displayName: 'IsUsable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    resolutionMpp: {
      displayName: 'ResolutionMpp';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    sceneId: {
      displayName: 'SceneId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
  };

  /**
   * Runs quality checks on a satellite scene and updates the isUsable flag based on cloud cover and resolution thresholds.
   */
  export interface Params {
    readonly captureTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly cloudCoverPercent?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isUsable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly resolutionMpp: ActionParam.PrimitiveType<'double'>;

    readonly sceneId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs quality checks on a satellite scene and updates the isUsable flag based on cloud cover and resolution thresholds.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateSatelliteScene.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateSatelliteScene.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs quality checks on a satellite scene and updates the isUsable flag based on cloud cover and resolution thresholds.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} captureTimestamp
 * @param {ActionParam.PrimitiveType<"double">} [cloudCoverPercent]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isUsable]
 * @param {ActionParam.PrimitiveType<"double">} resolutionMpp
 * @param {ActionParam.PrimitiveType<"string">} sceneId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateSatelliteScene extends ActionDefinition<validateSatelliteScene.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateSatelliteScene';
    description: 'Runs quality checks on a satellite scene and updates the isUsable flag based on cloud cover and resolution thresholds.';
    displayName: 'Validate Satellite Scene';
    modifiedEntities: {
      SatelliteScene: {
        created: true;
        modified: false;
      };
    };
    parameters: validateSatelliteScene.ParamsDefinition;
    rid: 'ri.action.validate-satellite-scene';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-satellite-scene';

    signatures: validateSatelliteScene.Signatures;
  };
  apiName: 'validateSatelliteScene';
  type: 'action';
  unsanitizedApiName: 'validate-satellite-scene';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateSatelliteScene: validateSatelliteScene = {
  apiName: 'validateSatelliteScene',
  type: 'action',
  unsanitizedApiName: 'validate-satellite-scene',
  osdkMetadata: $osdkMetadata,
};
