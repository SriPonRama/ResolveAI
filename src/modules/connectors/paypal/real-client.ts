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
  PayPalConfigurationError,
} from "./types";

/**
 * Stub implementation of PayPalClient for Real / Sandbox PayPal.
 * Until deferred sandbox verification tasks P0.4–P0.9 are executed with verified credentials,
 * every method throws a safe, actionable PayPalConfigurationError.
 *
 * This guarantees:
 * 1. Zero speculative network requests.
 * 2. Zero accidental credential leaks.
 * 3. Clear failure if PAYPAL_MODE=sandbox is set before credentials are provided.
 */
export class RealPayPalClient implements PayPalClient {
  private throwUnconfiguredError(operation: string): never {
    throw new PayPalConfigurationError(
      `Real PayPal client method "${operation}" cannot be executed. ` +
        `Real sandbox integration is deferred until tasks P0.4–P0.9 are run with valid credentials. ` +
        `Set PAYPAL_MODE=mock in .env for local development and testing.`
    );
  }

  public async getOrder(orderId: string): Promise<PayPalOrderDetails> {
    this.throwUnconfiguredError(`getOrder(${orderId})`);
  }

  public async getCapture(captureId: string): Promise<PayPalCaptureDetails> {
    this.throwUnconfiguredError(`getCapture(${captureId})`);
  }

  public async captureOrder(orderId: string, options?: { requestId?: string }): Promise<PayPalCaptureResult> {
    this.throwUnconfiguredError(`captureOrder(${orderId}${options?.requestId ? ` [requestId=${options.requestId}]` : ""})`);
  }

  public async refundCapture(captureId: string, options?: PayPalRefundOptions): Promise<PayPalRefundResult> {
    this.throwUnconfiguredError(`refundCapture(${captureId}${options?.requestId ? ` [requestId=${options.requestId}]` : ""})`);
  }

  public async refundFull(captureId: string, options?: PayPalFullRefundOptions): Promise<PayPalRefundResult> {
    this.throwUnconfiguredError(`refundFull(${captureId}${options?.requestId ? ` [requestId=${options.requestId}]` : ""})`);
  }

  public async refundPartial(captureId: string, options?: PayPalPartialRefundOptions): Promise<PayPalRefundResult> {
    this.throwUnconfiguredError(`refundPartial(${captureId}${options?.amount ? `, amount=${options.amount.value} ${options.amount.currencyCode}` : ""})`);
  }

  public async addTracking(trackingInfo?: PayPalTrackingRequest): Promise<PayPalTrackingResult> {
    this.throwUnconfiguredError(`addTracking(${trackingInfo?.trackingNumber ?? ""})`);
  }

  public async getDispute(disputeId: string): Promise<PayPalDisputeDetails> {
    this.throwUnconfiguredError(`getDispute(${disputeId})`);
  }

  public async provideEvidence(disputeId: string, evidence?: PayPalEvidenceRequest): Promise<PayPalEvidenceResult> {
    this.throwUnconfiguredError(`provideEvidence(${disputeId}${evidence?.evidenceType ? `, type=${evidence.evidenceType}` : ""})`);
  }

  public async makeOffer(disputeId: string, offer?: PayPalMakeOfferRequest): Promise<PayPalMakeOfferResult> {
    this.throwUnconfiguredError(`makeOffer(${disputeId}${offer?.offerAmount?.value ? `, amount=${offer.offerAmount.value}` : ""})`);
  }

  public async acceptClaim(disputeId: string, acceptance?: PayPalAcceptClaimRequest): Promise<PayPalAcceptClaimResult> {
    this.throwUnconfiguredError(`acceptClaim(${disputeId}${acceptance?.note ? `, reason=${acceptance.note}` : ""})`);
  }

  public async sendMessage(disputeId: string, message?: PayPalSendMessageRequest): Promise<PayPalSendMessageResult> {
    this.throwUnconfiguredError(`sendMessage(${disputeId}${message?.message ? `, length=${message.message.length}` : ""})`);
  }

  public async verifyWebhookSignature(payload?: PayPalWebhookVerificationRequest): Promise<PayPalWebhookVerificationResult> {
    this.throwUnconfiguredError(`verifyWebhookSignature(${payload?.webhookId ? `webhookId=${payload.webhookId}` : ""})`);
  }
}
