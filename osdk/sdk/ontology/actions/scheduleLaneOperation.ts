import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleLaneOperation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    equipmentReady: {
      displayName: 'EquipmentReady';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    laneName: {
      displayName: 'LaneName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scheduledShiftEnd: {
      displayName: 'ScheduledShiftEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    scheduledShiftStart: {
      displayName: 'ScheduledShiftStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    staffingCount: {
      displayName: 'StaffingCount';
      multiplicity: false;
      nullable: true;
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
  };

  /**
   * Creates or updates a lane staffing schedule, coordinating inspector shifts and equipment readiness for border operations.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly equipmentReady?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly laneName: ActionParam.PrimitiveType<'string'>;

    readonly scheduledShiftEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly scheduledShiftStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly staffingCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates or updates a lane staffing schedule, coordinating inspector shifts and equipment readiness for border operations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleLaneOperation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleLaneOperation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates or updates a lane staffing schedule, coordinating inspector shifts and equipment readiness for border operations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"boolean">} [equipmentReady]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} laneName
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledShiftEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledShiftStart
 * @param {ActionParam.PrimitiveType<"integer">} [staffingCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleLaneOperation extends ActionDefinition<scheduleLaneOperation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleLaneOperation';
    description: 'Creates or updates a lane staffing schedule, coordinating inspector shifts and equipment readiness for border operations.';
    displayName: 'Schedule Lane Operation';
    modifiedEntities: {
      LaneSchedule: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleLaneOperation.ParamsDefinition;
    rid: 'ri.action.schedule-lane-operation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-lane-operation';

    signatures: scheduleLaneOperation.Signatures;
  };
  apiName: 'scheduleLaneOperation';
  type: 'action';
  unsanitizedApiName: 'schedule-lane-operation';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleLaneOperation: scheduleLaneOperation = {
  apiName: 'scheduleLaneOperation',
  type: 'action',
  unsanitizedApiName: 'schedule-lane-operation',
  osdkMetadata: $osdkMetadata,
};
