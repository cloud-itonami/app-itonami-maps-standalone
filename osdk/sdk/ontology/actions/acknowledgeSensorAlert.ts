import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace acknowledgeSensorAlert {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    acknowledgedAt: {
      displayName: 'AcknowledgedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    alertMessage: {
      displayName: 'AlertMessage';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    alertSeverity: {
      displayName: 'AlertSeverity';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isResolved: {
      displayName: 'IsResolved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    triggeredAt: {
      displayName: 'TriggeredAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Marks a sensor alert as acknowledged and records the acknowledgment timestamp.
   */
  export interface Params {
    readonly acknowledgedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly alertMessage: ActionParam.PrimitiveType<'string'>;

    readonly alertSeverity: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isResolved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly triggeredAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a sensor alert as acknowledged and records the acknowledgment timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: acknowledgeSensorAlert.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<acknowledgeSensorAlert.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a sensor alert as acknowledged and records the acknowledgment timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [acknowledgedAt]
 * @param {ActionParam.PrimitiveType<"string">} alertMessage
 * @param {ActionParam.PrimitiveType<"string">} alertSeverity
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isResolved]
 * @param {ActionParam.PrimitiveType<"timestamp">} triggeredAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface acknowledgeSensorAlert extends ActionDefinition<acknowledgeSensorAlert.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'acknowledgeSensorAlert';
    description: 'Marks a sensor alert as acknowledged and records the acknowledgment timestamp.';
    displayName: 'Acknowledge Sensor Alert';
    modifiedEntities: {
      SensorAlert: {
        created: true;
        modified: false;
      };
    };
    parameters: acknowledgeSensorAlert.ParamsDefinition;
    rid: 'ri.action.acknowledge-sensor-alert';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'acknowledge-sensor-alert';

    signatures: acknowledgeSensorAlert.Signatures;
  };
  apiName: 'acknowledgeSensorAlert';
  type: 'action';
  unsanitizedApiName: 'acknowledge-sensor-alert';
  osdkMetadata: typeof $osdkMetadata;
}

export const acknowledgeSensorAlert: acknowledgeSensorAlert = {
  apiName: 'acknowledgeSensorAlert',
  type: 'action',
  unsanitizedApiName: 'acknowledge-sensor-alert',
  osdkMetadata: $osdkMetadata,
};
