import type { PayPalClient } from "./client";
import {
  type PayPalOrderDetails,
  type PayPalCaptureDetails,
  type PayPalCaptureResult,
  type PayPalRefundOptions,
  type PayPalFullRefundOptions,
  type PayPalPartialRefundOptions,
  type PayPalRefundResult,
  type PayPalTrackingRequest,
  type PayPalTrackingResult,
  type PayPalDisputeDetails,
  type PayPalEvidenceRequest,
  type PayPalEvidenceResult,
  type PayPalMakeOfferRequest,
  type PayPalMakeOfferResult,
  type PayPalAcceptClaimRequest,
  type PayPalAcceptClaimResult,
  type PayPalSendMessageRequest,
  type PayPalSendMessageResult,
  type PayPalWebhookVerificationRequest,
  type PayPalWebhookVerificationResult,
  PayPalError,
  PayPalAmountError,
  PayPalNotFoundError,
  PayPalStageError,
  PayPalIdempotencyConflictError,
} from "./types";

interface MockCaptureRecord {
  id: string;
  orderId: string;
  originalAmount: number;
  remainingAmount: number;
  currency: string;
  status: "COMPLETED" | "PARTIALLY_REFUNDED" | "REFUNDED";
}

interface MockRefundIdempotencyRecord {
  captureId: string;
  amount?: {
    value: string;
    currencyCode: string;
  };
  noteToPayer?: string;
  result: PayPalRefundResult;
}

/**
 * Deterministic MockPayPalClient for local development, simulation, and unit tests.
 * All operations run completely in-memory with zero network calls and zero real money movement.
 * All returned entities are explicitly marked with `isSimulated: true`.
 * Documented API findings reference: docs/PayPal-Findings.md
 */
export class MockPayPalClient implements PayPalClient {
  private orders: Map<string, PayPalOrderDetails> = new Map();
  private captures: Map<string, MockCaptureRecord> = new Map();
  private disputes: Map<string, PayPalDisputeDetails> = new Map();
  private refundIdempotencyCache: Map<string, MockRefundIdempotencyRecord> = new Map();
  private refundCounter = 1000;
  private trackerCounter = 2000;
  private messageCounter = 3000;

  constructor() {
    this.seedDefaultData();
  }

  /**
   * Resets mock fixtures to initial clean state (useful for test isolation).
   */
  public reset(): void {
    this.orders.clear();
    this.captures.clear();
    this.disputes.clear();
    this.refundIdempotencyCache.clear();
    this.refundCounter = 1000;
    this.trackerCounter = 2000;
    this.messageCounter = 3000;
    this.seedDefaultData();
  }

  private seedDefaultData(): void {
    // Seed Sample Orders
    this.orders.set("ORD-89421", {
      id: "ORD-89421",
      status: "COMPLETED",
      amount: 89.0,
      currency: "USD",
      captureId: "CAP-SIM-94812",
      items: [
        {
          name: "Wireless ANC Headphones",
          unitAmount: { currencyCode: "USD", value: "89.00" },
          quantity: "1",
          sku: "AUDIO-ANC-01",
        },
      ],
      isSimulated: true,
    });

    this.orders.set("ORD-89419", {
      id: "ORD-89419",
      status: "COMPLETED",
      amount: 199.0,
      currency: "USD",
      captureId: "CAP-SIM-94815",
      items: [
        {
          name: "Ergonomic Mechanical Keyboard",
          unitAmount: { currencyCode: "USD", value: "199.00" },
          quantity: "1",
          sku: "KEY-MECH-PRO",
        },
      ],
      isSimulated: true,
    });

    this.orders.set("ORD-PENDING-01", {
      id: "ORD-PENDING-01",
      status: "APPROVED",
      amount: 55.0,
      currency: "USD",
      items: [
        {
          name: "USB-C Travel Hub",
          unitAmount: { currencyCode: "USD", value: "55.00" },
          quantity: "1",
          sku: "HUB-USBC-03",
        },
      ],
      isSimulated: true,
    });

    // Seed Captures
    this.captures.set("CAP-SIM-94812", {
      id: "CAP-SIM-94812",
      orderId: "ORD-89421",
      originalAmount: 89.0,
      remainingAmount: 89.0,
      currency: "USD",
      status: "COMPLETED",
    });

    this.captures.set("CAP-SIM-94815", {
      id: "CAP-SIM-94815",
      orderId: "ORD-89419",
      originalAmount: 199.0,
      remainingAmount: 199.0,
      currency: "USD",
      status: "COMPLETED",
    });

    // Seed Disputes
    // Dispute 1: CHARGEBACK stage - Escalated dispute, evidence submission permitted, make-offer blocked
    this.disputes.set("PP-D-5501", {
      id: "PP-D-5501",
      status: "WAITING_FOR_SELLER_RESPONSE",
      stage: "CHARGEBACK",
      reason: "MERCHANDISE_OR_SERVICE_NOT_RECEIVED",
      disputeAmount: { currencyCode: "USD", value: "199.00" },
      sellerResponseDueDate: "2026-11-20T23:59:59Z",
      links: [
        { href: "/v1/customer/disputes/PP-D-5501/provide-evidence", rel: "provide-evidence", method: "POST" },
        { href: "/v1/customer/disputes/PP-D-5501/accept-claim", rel: "accept-claim", method: "POST" },
      ],
      isSimulated: true,
    });

    // Dispute 2: INQUIRY stage - Pre-claim phase, messaging and settlement offers permitted
    this.disputes.set("PP-D-5502", {
      id: "PP-D-5502",
      status: "WAITING_FOR_SELLER_RESPONSE",
      stage: "INQUIRY",
      reason: "SIGNIFICANTLY_NOT_AS_DESCRIBED",
      disputeAmount: { currencyCode: "USD", value: "64.00" },
      sellerResponseDueDate: "2026-11-25T23:59:59Z",
      links: [
        { href: "/v1/customer/disputes/PP-D-5502/make-offer", rel: "make-offer", method: "POST" },
        { href: "/v1/customer/disputes/PP-D-5502/send-message", rel: "send-message", method: "POST" },
        { href: "/v1/customer/disputes/PP-D-5502/accept-claim", rel: "accept-claim", method: "POST" },
      ],
      isSimulated: true,
    });
  }

  // -------------------------------------------------------------------------
  // Orders & Captures
  // Docs:
  // - Show Order: https://developer.paypal.com/docs/api/orders/v2/#orders_get
  // - Show Capture: https://developer.paypal.com/docs/api/payments/v2/#captures_get
  // - Capture Order: https://developer.paypal.com/docs/api/orders/v2/#orders_capture
  // -------------------------------------------------------------------------

  public async getOrder(orderId: string): Promise<PayPalOrderDetails> {
    const order = this.orders.get(orderId);
    if (!order) {
      throw new PayPalNotFoundError(`Order not found in mock store: ${orderId}`);
    }
    return { ...order };
  }

  public async getCapture(captureId: string): Promise<PayPalCaptureDetails> {
    const capture = this.captures.get(captureId);
    if (!capture) {
      throw new PayPalNotFoundError(`Capture not found in mock store: ${captureId}`);
    }
    return {
      id: capture.id,
      status: capture.status,
      amount: {
        currencyCode: capture.currency,
        value: capture.remainingAmount.toFixed(2),
      },
      sellerReceivableBreakdown: {
        grossAmount: { currencyCode: capture.currency, value: capture.originalAmount.toFixed(2) },
      },
      isSimulated: true,
    };
  }

  public async captureOrder(orderId: string, options?: { requestId?: string }): Promise<PayPalCaptureResult> {
    if (options?.requestId && typeof options.requestId !== "string") {
      throw new PayPalError("Invalid requestId provided for order capture.");
    }
    const order = this.orders.get(orderId);
    if (!order) {
      throw new PayPalNotFoundError(`Order not found for capture: ${orderId}`);
    }

    if (order.status === "COMPLETED" && order.captureId) {
      const existing = this.captures.get(order.captureId);
      return {
        captureId: order.captureId,
        status: existing?.status ?? "COMPLETED",
        orderId: order.id,
        amount: { currencyCode: order.currency, value: order.amount.toFixed(2) },
        capturedAt: new Date().toISOString(),
        isSimulated: true,
      };
    }

    const captureId = `CAP-SIM-${Date.now().toString().slice(-6)}`;
    order.status = "COMPLETED";
    order.captureId = captureId;

    this.captures.set(captureId, {
      id: captureId,
      orderId: order.id,
      originalAmount: order.amount,
      remainingAmount: order.amount,
      currency: order.currency,
      status: "COMPLETED",
    });

    return {
      captureId,
      status: "COMPLETED",
      orderId: order.id,
      amount: { currencyCode: order.currency, value: order.amount.toFixed(2) },
      capturedAt: new Date().toISOString(),
      isSimulated: true,
    };
  }

  // -------------------------------------------------------------------------
  // Refunds (Full and Partial) with Request-ID Idempotency
  // Docs: https://developer.paypal.com/docs/api/payments/v2/#captures_refund
  // Idempotency: https://developer.paypal.com/api/rest/reference/api-requests/#paypal-request-id
  // -------------------------------------------------------------------------

  public async refundCapture(captureId: string, options?: PayPalRefundOptions): Promise<PayPalRefundResult> {
    // 1. Check idempotency cache first
    if (options?.requestId && this.refundIdempotencyCache.has(options.requestId)) {
      const record = this.refundIdempotencyCache.get(options.requestId)!;

      const isSameCapture = record.captureId === captureId;
      const isSameAmount =
        (!record.amount && !options.amount) ||
        (Boolean(record.amount) &&
          Boolean(options.amount) &&
          record.amount?.value === options.amount?.value &&
          record.amount?.currencyCode === options.amount?.currencyCode);
      const isSameNote = (record.noteToPayer ?? "") === (options.noteToPayer ?? "");

      if (!isSameCapture || !isSameAmount || !isSameNote) {
        throw new PayPalIdempotencyConflictError(
          `Idempotency conflict for request ID "${options.requestId}": Cached refund parameters do not match current request. ` +
            `Cached [captureId=${record.captureId}, amount=${record.amount ? `${record.amount.value} ${record.amount.currencyCode}` : "FULL"}, note=${record.noteToPayer ?? "none"}], ` +
            `Received [captureId=${captureId}, amount=${options.amount ? `${options.amount.value} ${options.amount.currencyCode}` : "FULL"}, note=${options.noteToPayer ?? "none"}].`
        );
      }

      return {
        ...record.result,
        cachedResponse: true,
      };
    }

    const capture = this.captures.get(captureId);
    if (!capture) {
      throw new PayPalNotFoundError(`Capture not found for refund: ${captureId}`);
    }

    if (capture.remainingAmount <= 0) {
      throw new PayPalAmountError(`Capture ${captureId} has already been fully refunded (remaining: 0.00).`);
    }

    const isPartial = options?.amount !== undefined;
    let refundValue: number;

    if (isPartial) {
      refundValue = parseFloat(options.amount!.value);
      if (isNaN(refundValue) || refundValue <= 0) {
        throw new PayPalAmountError(`Invalid partial refund amount: ${options.amount?.value}`);
      }
      if (options.amount!.currencyCode !== capture.currency) {
        throw new PayPalAmountError(`Currency mismatch: requested ${options.amount!.currencyCode}, capture is ${capture.currency}`);
      }
      if (refundValue > capture.remainingAmount) {
        throw new PayPalAmountError(
          `Requested refund of ${refundValue.toFixed(2)} exceeds remaining capture balance of ${capture.remainingAmount.toFixed(2)}`
        );
      }
    } else {
      // Full refund of all remaining captured funds
      refundValue = capture.remainingAmount;
    }

    capture.remainingAmount = Math.max(0, capture.remainingAmount - refundValue);
    capture.status = capture.remainingAmount === 0 ? "REFUNDED" : "PARTIALLY_REFUNDED";

    this.refundCounter += 1;
    const refundId = `SIM-REF-${this.refundCounter}`;

    const result: PayPalRefundResult = {
      refundId,
      captureId,
      status: "COMPLETED",
      amount: {
        currencyCode: capture.currency,
        value: refundValue.toFixed(2),
      },
      refundedAt: new Date().toISOString(),
      noteToPayer: options?.noteToPayer,
      isSimulated: true,
      cachedResponse: false,
    };

    if (options?.requestId) {
      this.refundIdempotencyCache.set(options.requestId, {
        captureId,
        amount: options.amount ? { ...options.amount } : undefined,
        noteToPayer: options.noteToPayer,
        result,
      });
    }

    return result;
  }

  public async refundFull(captureId: string, options?: PayPalFullRefundOptions): Promise<PayPalRefundResult> {
    return this.refundCapture(captureId, {
      noteToPayer: options?.noteToPayer,
      requestId: options?.requestId,
    });
  }

  public async refundPartial(captureId: string, options: PayPalPartialRefundOptions): Promise<PayPalRefundResult> {
    return this.refundCapture(captureId, {
      amount: options.amount,
      noteToPayer: options.noteToPayer,
      requestId: options.requestId,
    });
  }

  // -------------------------------------------------------------------------
  // Shipment Tracking
  // Docs: https://developer.paypal.com/docs/api/tracking/v1/#trackers_post
  // -------------------------------------------------------------------------

  public async addTracking(trackingInfo: PayPalTrackingRequest): Promise<PayPalTrackingResult> {
    if (!trackingInfo.transactionId) {
      throw new PayPalError("transactionId is required to add tracking", "MISSING_TRANSACTION_ID", 400);
    }
    if (!trackingInfo.trackingNumber) {
      throw new PayPalError("trackingNumber is required to add tracking", "MISSING_TRACKING_NUMBER", 400);
    }

    this.trackerCounter += 1;
    return {
      trackerId: `SIM-TRK-${this.trackerCounter}`,
      transactionId: trackingInfo.transactionId,
      status: trackingInfo.status,
      carrier: trackingInfo.carrier,
      trackingNumber: trackingInfo.trackingNumber,
      updatedAt: new Date().toISOString(),
      isSimulated: true,
    };
  }

  // -------------------------------------------------------------------------
  // Customer Disputes
  // Docs:
  // - Show Dispute: https://developer.paypal.com/docs/api/customer-disputes/v1/#disputes_get
  // - Provide Evidence: https://developer.paypal.com/docs/api/customer-disputes/v1/#disputes_provide-evidence
  // - Make Offer: https://developer.paypal.com/docs/api/customer-disputes/v1/#disputes_make-offer
  // - Accept Claim: https://developer.paypal.com/docs/api/customer-disputes/v1/#disputes_accept-claim
  // - Send Message: https://developer.paypal.com/docs/api/customer-disputes/v1/#disputes_send-message
  // -------------------------------------------------------------------------

  public async getDispute(disputeId: string): Promise<PayPalDisputeDetails> {
    const dispute = this.disputes.get(disputeId);
    if (!dispute) {
      throw new PayPalNotFoundError(`Dispute not found in mock store: ${disputeId}`);
    }
    return { ...dispute };
  }

  public async provideEvidence(disputeId: string, evidence: PayPalEvidenceRequest): Promise<PayPalEvidenceResult> {
    if (!evidence || !evidence.evidenceType) {
      throw new PayPalError("Invalid evidence payload: evidenceType is required.");
    }
    const dispute = this.disputes.get(disputeId);
    if (!dispute) {
      throw new PayPalNotFoundError(`Dispute not found: ${disputeId}`);
    }

    const hasLink = dispute.links.some((l) => l.rel === "provide-evidence");
    if (!hasLink || dispute.status !== "WAITING_FOR_SELLER_RESPONSE") {
      throw new PayPalStageError(
        `Cannot provide evidence: Dispute ${disputeId} is not in a state waiting for seller response (current status: ${dispute.status}).`
      );
    }

    dispute.status = "UNDER_REVIEW";
    // Once submitted, provide-evidence link is removed from available actions
    dispute.links = dispute.links.filter((l) => l.rel !== "provide-evidence");

    return {
      disputeId,
      status: "UNDER_REVIEW",
      evidenceSubmittedAt: new Date().toISOString(),
      isSimulated: true,
    };
  }

  public async makeOffer(disputeId: string, offer: PayPalMakeOfferRequest): Promise<PayPalMakeOfferResult> {
    if (!offer || !offer.offerAmount || !offer.offerAmount.value) {
      throw new PayPalError("Invalid offer payload: offerAmount is required.");
    }
    const dispute = this.disputes.get(disputeId);
    if (!dispute) {
      throw new PayPalNotFoundError(`Dispute not found: ${disputeId}`);
    }

    if (dispute.stage !== "INQUIRY") {
      throw new PayPalStageError(
        `Cannot make offer: Dispute ${disputeId} is in stage "${dispute.stage}". Settlement offers are only allowed in "INQUIRY" stage.`
      );
    }

    const hasLink = dispute.links.some((l) => l.rel === "make-offer");
    if (!hasLink) {
      throw new PayPalStageError(`Dispute ${disputeId} does not offer a make-offer action.`);
    }

    dispute.status = "WAITING_FOR_BUYER_RESPONSE";

    return {
      disputeId,
      offerAcceptedByBuyer: false,
      status: "WAITING_FOR_BUYER_RESPONSE",
      offeredAt: new Date().toISOString(),
      isSimulated: true,
    };
  }

  public async acceptClaim(disputeId: string, acceptance: PayPalAcceptClaimRequest): Promise<PayPalAcceptClaimResult> {
    if (!acceptance || !acceptance.note) {
      throw new PayPalError("Invalid accept claim payload: note is required.");
    }
    const dispute = this.disputes.get(disputeId);
    if (!dispute) {
      throw new PayPalNotFoundError(`Dispute not found: ${disputeId}`);
    }

    const hasLink = dispute.links.some((l) => l.rel === "accept-claim");
    if (!hasLink) {
      throw new PayPalStageError(`Dispute ${disputeId} does not offer an accept-claim action link.`);
    }

    dispute.status = "RESOLVED";
    dispute.links = [];

    return {
      disputeId,
      claimStatus: "RESOLVED",
      resolutionOutcome: "RESOLVED_BUYER_FAVOUR_SIMULATED",
      acceptedAt: new Date().toISOString(),
      isSimulated: true,
      financialRefundIssued: false, // Administrative acceptance only; real-money refund is separate
    };
  }

  public async sendMessage(disputeId: string, message: PayPalSendMessageRequest): Promise<PayPalSendMessageResult> {
    if (!message || !message.message) {
      throw new PayPalError("Invalid message payload: message content is required.");
    }
    const dispute = this.disputes.get(disputeId);
    if (!dispute) {
      throw new PayPalNotFoundError(`Dispute not found: ${disputeId}`);
    }

    if (dispute.stage !== "INQUIRY") {
      throw new PayPalStageError(
        `Cannot send message: Dispute ${disputeId} is in stage "${dispute.stage}". In-dispute messaging is strictly restricted to "INQUIRY" stage.`
      );
    }

    this.messageCounter += 1;
    return {
      disputeId,
      messageId: `SIM-MSG-${this.messageCounter}`,
      sentAt: new Date().toISOString(),
      isSimulated: true,
    };
  }

  // -------------------------------------------------------------------------
  // Webhooks
  // Docs: https://developer.paypal.com/docs/api/webhooks/v1/#verify-webhook-signature_post
  // -------------------------------------------------------------------------

  public async verifyWebhookSignature(payload: PayPalWebhookVerificationRequest): Promise<PayPalWebhookVerificationResult> {
    const isValidTestPayload =
      Boolean(payload.authAlgo) &&
      Boolean(payload.certUrl) &&
      Boolean(payload.transmissionId) &&
      Boolean(payload.transmissionSig) &&
      Boolean(payload.transmissionTime) &&
      Boolean(payload.webhookId) &&
      payload.webhookId !== "INVALID";

    if (!isValidTestPayload) {
      return {
        verification_status: "FAILURE",
        isSimulated: true,
        note: "SIMULATED_VERIFICATION_ONLY: Invalid test payload or mismatched simulated webhook ID.",
      };
    }

    return {
      verification_status: "SUCCESS",
      isSimulated: true,
      note: "SIMULATED_VERIFICATION_ONLY: Mock signature format validation passed. Not genuine cryptographic validation.",
    };
  }
}

