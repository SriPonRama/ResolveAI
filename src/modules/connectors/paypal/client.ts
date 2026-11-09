import type {
  PayPalOrderDetails,
  PayPalCaptureDetails,
  PayPalCaptureResult,
  PayPalRefundOptions,
  PayPalFullRefundOptions,
  PayPalPartialRefundOptions,
  PayPalRefundResult,
  PayPalTrackingRequest,
  PayPalTrackingResult,
  PayPalDisputeDetails,
  PayPalEvidenceRequest,
  PayPalEvidenceResult,
  PayPalMakeOfferRequest,
  PayPalMakeOfferResult,
  PayPalAcceptClaimRequest,
  PayPalAcceptClaimResult,
  PayPalSendMessageRequest,
  PayPalSendMessageResult,
  PayPalWebhookVerificationRequest,
  PayPalWebhookVerificationResult,
} from "./types";

/**
 * Universal interface for PayPal integration.
 * In MOCK mode, MockPayPalClient provides deterministic local testing.
 * In SANDBOX mode, RealPayPalClient acts as the credentialed bridge once verified.
 */
export interface PayPalClient {
  /**
   * Retrieves order status and purchase units from PayPal Orders v2.
   */
  getOrder(orderId: string): Promise<PayPalOrderDetails>;

  /**
   * Retrieves capture details from PayPal Payments v2.
   */
  getCapture(captureId: string): Promise<PayPalCaptureDetails>;

  /**
   * Captures an approved order via PayPal Orders v2.
   */
  captureOrder(orderId: string, options?: { requestId?: string }): Promise<PayPalCaptureResult>;

  /**
   * Issues a full or partial refund for a captured payment via PayPal Payments v2.
   * Passing amount issues a partial refund; omitting amount issues a full refund.
   */
  refundCapture(captureId: string, options?: PayPalRefundOptions): Promise<PayPalRefundResult>;

  /**
   * Helper method explicitly issuing a full refund.
   */
  refundFull(captureId: string, options?: PayPalFullRefundOptions): Promise<PayPalRefundResult>;

  /**
   * Helper method explicitly issuing a partial refund.
   */
  refundPartial(captureId: string, options: PayPalPartialRefundOptions): Promise<PayPalRefundResult>;

  /**
   * Adds shipment tracking details to a transaction.
   */
  addTracking(trackingInfo: PayPalTrackingRequest): Promise<PayPalTrackingResult>;

  /**
   * Fetches dispute details including current lifecycle stage, status, and permissible HATEOAS action links.
   */
  getDispute(disputeId: string): Promise<PayPalDisputeDetails>;

  /**
   * Submits evidence documents and details for an active dispute.
   * Only permitted when dispute status requires seller response and offer link is present.
   */
  provideEvidence(disputeId: string, evidence: PayPalEvidenceRequest): Promise<PayPalEvidenceResult>;

  /**
   * Proposes a settlement offer (e.g. partial refund) directly to the buyer during INQUIRY stage.
   */
  makeOffer(disputeId: string, offer: PayPalMakeOfferRequest): Promise<PayPalMakeOfferResult>;

  /**
   * Accepts liability for the claim, closing the dispute in customer's favor.
   * Note: This is an administrative case resolution outcome and does not perform money transfer.
   */
  acceptClaim(disputeId: string, acceptance: PayPalAcceptClaimRequest): Promise<PayPalAcceptClaimResult>;

  /**
   * Sends a message to the buyer regarding an ongoing dispute (INQUIRY stage only).
   */
  sendMessage(disputeId: string, message: PayPalSendMessageRequest): Promise<PayPalSendMessageResult>;

  /**
   * Verifies an incoming webhook notification signature using PayPal's verification service.
   * Mock implementations must explicitly label results as simulated.
   */
  verifyWebhookSignature(payload: PayPalWebhookVerificationRequest): Promise<PayPalWebhookVerificationResult>;
}

