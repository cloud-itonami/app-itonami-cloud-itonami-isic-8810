import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchCheckInVisit {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completedDate: {
      displayName: 'CompletedDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    scheduledDate: {
      displayName: 'ScheduledDate';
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
    visitDurationMinutes: {
      displayName: 'VisitDurationMinutes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    visitStatus: {
      displayName: 'VisitStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Schedule and dispatch a home or community check-in visit for a care recipient.
   */
  export interface Params {
    readonly completedDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly scheduledDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly visitDurationMinutes: ActionParam.PrimitiveType<'integer'>;

    readonly visitStatus?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Schedule and dispatch a home or community check-in visit for a care recipient.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchCheckInVisit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchCheckInVisit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Schedule and dispatch a home or community check-in visit for a care recipient.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} completedDate
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} visitDurationMinutes
 * @param {ActionParam.PrimitiveType<"string">} [visitStatus]
 */
export interface dispatchCheckInVisit extends ActionDefinition<dispatchCheckInVisit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchCheckInVisit';
    description: 'Schedule and dispatch a home or community check-in visit for a care recipient.';
    displayName: 'Dispatch Check-In Visit';
    modifiedEntities: {
      CheckInVisit: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchCheckInVisit.ParamsDefinition;
    rid: 'ri.action.dispatch-check-in-visit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-check-in-visit';

    signatures: dispatchCheckInVisit.Signatures;
  };
  apiName: 'dispatchCheckInVisit';
  type: 'action';
  unsanitizedApiName: 'dispatch-check-in-visit';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchCheckInVisit: dispatchCheckInVisit = {
  apiName: 'dispatchCheckInVisit',
  type: 'action',
  unsanitizedApiName: 'dispatch-check-in-visit',
  osdkMetadata: $osdkMetadata,
};
