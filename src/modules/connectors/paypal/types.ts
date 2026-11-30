/**
 * PayPal domain types and interfaces based on official PayPal REST documentation.
 * All mock data generated using these types must be explicitly marked as simulated.
 */

export interface PayPalMoney {
  currencyCode: string;
  value: string;
}

export interface PayPalHateoasLink {
  href: string;
  rel: string;
  method: "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
}

// ---------------------------------------------------------------------------
// Orders & Captures
// ---------------------------------------------------------------------------

export type PayPalOrderStatus = "CREATED" | "SAVED" | "APPROVED" | "VOIDED" | "COMPLETED";

export interface PayPalOrderItem {
  name: string;
  unitAmount: PayPalMoney;
  quantity: string;
  sku?: string;
  description?: string;
}

export interface PayPalOrderDetails {
  id: string;
  status: PayPalOrderStatus;
  amount: number;
  currency: string;
  captureId?: string;
  items?: PayPalOrderItem[];
  isSimulated?: boolean;
}

export type PayPalCaptureStatus = "COMPLETED" | "DECLINED" | "PARTIALLY_REFUNDED" | "PENDING" | "REFUNDED";

export interface PayPalCaptureDetails {
  id: string;
  status: PayPalCaptureStatus;
  amount: PayPalMoney;
  sellerReceivableBreakdown?: {
    grossAmount: PayPalMoney;
    paypalFee?: PayPalMoney;
    netAmount?: PayPalMoney;
  };
  isSimulated?: boolean;
}

export interface PayPalCaptureResult {
  captureId: string;
  status: PayPalCaptureStatus;
  orderId: string;
  amount: PayPalMoney;
  capturedAt: string;
  isSimulated: boolean;
}

// ---------------------------------------------------------------------------
// Refunds (Full and Partial)
// ---------------------------------------------------------------------------

export type PayPalRefundStatus = "COMPLETED" | "PENDING" | "FAILED" | "CANCELLED";

export interface PayPalFullRefundOptions {
  noteToPayer?: string;
  requestId?: string;
}

export interface PayPalPartialRefundOptions {
  amount: PayPalMoney;
  noteToPayer?: string;
  requestId?: string;
}

export type PayPalRefundOptions = PayPalFullRefundOptions & {
  amount?: PayPalMoney;
};

export interface PayPalRefundResult {
  refundId: string;
  captureId: string;
  status: PayPalRefundStatus;
  amount: PayPalMoney;
  refundedAt: string;
  noteToPayer?: string;
  isSimulated: boolean;
  cachedResponse?: boolean;
}

// ---------------------------------------------------------------------------
// Shipment Tracking
// ---------------------------------------------------------------------------

export type PayPalShipmentStatus = "SHIPPED" | "IN_TRANSIT" | "DELIVERED" | "CANCELLED" | "ON_HOLD";

export interface PayPalTrackingRequest {
  transactionId: string;
  trackingNumber: string;
  status: PayPalShipmentStatus;
  carrier: string;
  carrierNameOther?: string;
  notifyBuyer?: boolean;
}

export interface PayPalTrackingResult {
  trackerId: string;
  transactionId: string;
  status: PayPalShipmentStatus;
  carrier: string;
  trackingNumber: string;
  updatedAt: string;
  isSimulated: boolean;
}

// ---------------------------------------------------------------------------
// Customer Disputes
// ---------------------------------------------------------------------------

export type PayPalDisputeLifeCycleStage = "INQUIRY" | "CHARGEBACK" | "PRE_ARBITRATION" | "ARBITRATION";

export type PayPalDisputeStatus =
  | "OPEN"
  | "WAITING_FOR_BUYER_RESPONSE"
  | "WAITING_FOR_SELLER_RESPONSE"
  | "UNDER_REVIEW"
  | "RESOLVED"
  | "CLOSED";

export interface PayPalDisputeDetails {
  id: string;
  status: PayPalDisputeStatus;
  stage: PayPalDisputeLifeCycleStage;
  reason: string;
  disputeAmount: PayPalMoney;
  sellerResponseDueDate?: string;
  links: PayPalHateoasLink[];
  isSimulated?: boolean;
}

export interface PayPalEvidenceDocument {
  name: string;
  sizeBytes: number;
  mimeType: string;
}

export interface PayPalEvidenceRequest {
  evidenceType: "PROOF_OF_FULFILLMENT" | "PROOF_OF_REFUND" | "PROOF_OF_DELIVERY_SIGNATURE" | "OTHER";
  notes?: string;
  trackingNumber?: string;
  carrier?: string;
  documents?: PayPalEvidenceDocument[];
}

export interface PayPalEvidenceResult {
  disputeId: string;
  status: PayPalDisputeStatus;
  evidenceSubmittedAt: string;
  isSimulated: boolean;
}

export interface PayPalMakeOfferRequest {
  offerAmount: PayPalMoney;
  offerType: "REFUND" | "PARTIAL_REFUND";
  note: string;
}

export interface PayPalMakeOfferResult {
  disputeId: string;
  offerAcceptedByBuyer?: boolean;
  status: PayPalDisputeStatus;
  offeredAt: string;
  isSimulated: boolean;
}

export interface PayPalAcceptClaimRequest {
  note?: string;
  acceptReason?: "DID_NOT_SHIP_ITEM" | "CANNOT_FULFILL_ORDER" | "BUYER_RETURNED_ITEM";
}

/**
 * Result of accepting a dispute claim.
 * Note: Dispute acceptance is an administrative case resolution outcome and
 * is strictly isolated from financial payment/refund execution.
 */
export interface PayPalAcceptClaimResult {
  disputeId: string;
  claimStatus: "RESOLVED";
  resolutionOutcome: "RESOLVED_BUYER_FAVOUR_SIMULATED";
  acceptedAt: string;
  isSimulated: boolean;
  financialRefundIssued: false; // Explicitly indicates no real-money movement was executed by this call
}

export interface PayPalSendMessageRequest {
  message: string;
}

export interface PayPalSendMessageResult {
  disputeId: string;
  messageId: string;
  sentAt: string;
  isSimulated: boolean;
}

// ---------------------------------------------------------------------------
// Webhook Signature Verification
// ---------------------------------------------------------------------------

export interface PayPalWebhookVerificationRequest {
  authAlgo: string;
  certUrl: string;
  transmissionId: string;
  transmissionSig: string;
  transmissionTime: string;
  webhookId: string;
  webhookEvent: Record<string, unknown>;
}

export interface PayPalWebhookVerificationResult {
  verification_status: "SUCCESS" | "FAILURE";
  isSimulated: boolean;
  note?: string;
}

// ---------------------------------------------------------------------------
// Errors
// ---------------------------------------------------------------------------

export class PayPalError extends Error {
  constructor(message: string, public readonly code: string = "PAYPAL_ERROR", public readonly statusCode: number = 400) {
    super(message);
    this.name = "PayPalError";
  }
}

export class PayPalConfigurationError extends PayPalError {
  constructor(message: string) {
    super(message, "CONFIGURATION_ERROR", 500);
    this.name = "PayPalConfigurationError";
  }
}

export class PayPalStageError extends PayPalError {
  constructor(message: string) {
    super(message, "INVALID_DISPUTE_STAGE", 422);
    this.name = "PayPalStageError";
  }
}

export class PayPalAmountError extends PayPalError {
  constructor(message: string) {
    super(message, "INVALID_AMOUNT", 422);
    this.name = "PayPalAmountError";
  }
}

export class PayPalNotFoundError extends PayPalError {
  constructor(message: string) {
    super(message, "RESOURCE_NOT_FOUND", 404);
    this.name = "PayPalNotFoundError";
  }
}

export class PayPalIdempotencyConflictError extends PayPalError {
  constructor(message: string) {
    super(message, "IDEMPOTENCY_CONFLICT", 422);
    this.name = "PayPalIdempotencyConflictError";
  }
}

