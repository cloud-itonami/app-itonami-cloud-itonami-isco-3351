import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace coordinateSupplyChain {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    complianceFiled: {
      displayName: 'ComplianceFiled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deliveryDate: {
      displayName: 'DeliveryDate';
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
    equipmentType: {
      displayName: 'EquipmentType';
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
    orderAmount: {
      displayName: 'OrderAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    vendorReference: {
      displayName: 'VendorReference';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Updates procurement paperwork for inspection equipment, tracking delivery status and compliance filing.
   */
  export interface Params {
    readonly complianceFiled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deliveryDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly equipmentType: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly orderAmount: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vendorReference?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates procurement paperwork for inspection equipment, tracking delivery status and compliance filing.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: coordinateSupplyChain.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<coordinateSupplyChain.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates procurement paperwork for inspection equipment, tracking delivery status and compliance filing.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [complianceFiled]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} deliveryDate
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} equipmentType
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} orderAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [vendorReference]
 */
export interface coordinateSupplyChain extends ActionDefinition<coordinateSupplyChain.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'coordinateSupplyChain';
    description: 'Updates procurement paperwork for inspection equipment, tracking delivery status and compliance filing.';
    displayName: 'Coordinate Supply Chain';
    modifiedEntities: {
      EquipmentProcurement: {
        created: true;
        modified: false;
      };
    };
    parameters: coordinateSupplyChain.ParamsDefinition;
    rid: 'ri.action.coordinate-supply-chain';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'coordinate-supply-chain';

    signatures: coordinateSupplyChain.Signatures;
  };
  apiName: 'coordinateSupplyChain';
  type: 'action';
  unsanitizedApiName: 'coordinate-supply-chain';
  osdkMetadata: typeof $osdkMetadata;
}

export const coordinateSupplyChain: coordinateSupplyChain = {
  apiName: 'coordinateSupplyChain',
  type: 'action',
  unsanitizedApiName: 'coordinate-supply-chain',
  osdkMetadata: $osdkMetadata,
};
