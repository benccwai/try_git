/** Who a request is made for. Passed explicitly to everything that needs it. */
export interface RequestContext {
  /** The operator (tenant) the request is made for. */
  operatorId: string;
  /** The back office user making the request. */
  userId: string;
}
