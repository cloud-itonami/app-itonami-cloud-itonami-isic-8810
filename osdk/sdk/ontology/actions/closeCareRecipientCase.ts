import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace closeCareRecipientCase {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    closureDate: {
      displayName: 'ClosureDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    closureReason: {
      displayName: 'ClosureReason';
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
    followUpRequired: {
      displayName: 'FollowUpRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalVisitsCompleted: {
      displayName: 'TotalVisitsCompleted';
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
  };

  /**
   * Formally close a care recipient case and generate a closure record with outcome summary.
   */
  export interface Params {
    readonly closureDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly closureReason: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly followUpRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly totalVisitsCompleted: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Formally close a care recipient case and generate a closure record with outcome summary.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: closeCareRecipientCase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<closeCareRecipientCase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Formally close a care recipient case and generate a closure record with outcome summary.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} closureDate
 * @param {ActionParam.PrimitiveType<"string">} closureReason
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"boolean">} [followUpRequired]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} totalVisitsCompleted
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface closeCareRecipientCase extends ActionDefinition<closeCareRecipientCase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'closeCareRecipientCase';
    description: 'Formally close a care recipient case and generate a closure record with outcome summary.';
    displayName: 'Close Care Recipient Case';
    modifiedEntities: {
      CaseClosureRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: closeCareRecipientCase.ParamsDefinition;
    rid: 'ri.action.close-care-recipient-case';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'close-care-recipient-case';

    signatures: closeCareRecipientCase.Signatures;
  };
  apiName: 'closeCareRecipientCase';
  type: 'action';
  unsanitizedApiName: 'close-care-recipient-case';
  osdkMetadata: typeof $osdkMetadata;
}

export const closeCareRecipientCase: closeCareRecipientCase = {
  apiName: 'closeCareRecipientCase',
  type: 'action',
  unsanitizedApiName: 'close-care-recipient-case',
  osdkMetadata: $osdkMetadata,
};
