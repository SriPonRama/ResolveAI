import { describe, it, expect, beforeEach } from "vitest";
import {
  getPayPalClient,
  createPayPalClient,
  MockPayPalClient,
  RealPayPalClient,
  PayPalConfigurationError,
  PayPalStageError,
  PayPalAmountError,
  PayPalNotFoundError,
  PayPalIdempotencyConflictError,
} from "./index";

describe("PayPal Client Suite (P0.12)", () => {
  let mockClient: MockPayPalClient;

  beforeEach(() => {
    mockClient = new MockPayPalClient();
    mockClient.reset();
  });

  // -------------------------------------------------------------------------
  // 1. Factory Selection & Configuration
  // -------------------------------------------------------------------------
  describe("Client Factory & Mode Selection", () => {
    it("selects MockPayPalClient when mode is 'mock'", () => {
      const client = getPayPalClient("mock");
      expect(client).toBeInstanceOf(MockPayPalClient);
    });

    it("selects RealPayPalClient when mode is 'sandbox'", () => {
      const client = getPayPalClient("sandbox");
      expect(client).toBeInstanceOf(RealPayPalClient);
    });

    it("throws explicit error when unsupported mode is supplied", () => {
      expect(() => getPayPalClient("invalid-mode" as unknown as "mock" | "sandbox")).toThrowError(
        PayPalConfigurationError
      );
      expect(() => createPayPalClient("invalid-mode" as unknown as "mock" | "sandbox")).toThrowError(
        /Unsupported PAYPAL_MODE/
      );
    });
  });

  // -------------------------------------------------------------------------
  // 2. RealPayPalClient Stub Safety
  // -------------------------------------------------------------------------
  describe("RealPayPalClient Stub Safeguards", () => {
    const realClient = new RealPayPalClient();

    it("throws actionable configuration error for every operation without making network calls", async () => {
      await expect(realClient.getOrder("ORD-123")).rejects.toThrowError(PayPalConfigurationError);
      await expect(realClient.getCapture("CAP-123")).rejects.toThrowError(/Real sandbox integration is deferred/);
      await expect(realClient.captureOrder("ORD-123")).rejects.toThrowError(PayPalConfigurationError);
      await expect(realClient.refundCapture("CAP-123")).rejects.toThrowError(PayPalConfigurationError);
      await expect(realClient.refundFull("CAP-123")).rejects.toThrowError(PayPalConfigurationError);
      await expect(
        realClient.refundPartial("CAP-123", { amount: { value: "10.00", currencyCode: "USD" } })
      ).rejects.toThrowError(PayPalConfigurationError);
      await expect(
        realClient.addTracking({
          transactionId: "TX-1",
          trackingNumber: "TRK-1",
          carrier: "UPS",
          status: "SHIPPED",
        })
      ).rejects.toThrowError(PayPalConfigurationError);
      await expect(realClient.getDispute("DISP-1")).rejects.toThrowError(PayPalConfigurationError);
      await expect(realClient.provideEvidence("DISP-1")).rejects.toThrowError(PayPalConfigurationError);
      await expect(realClient.makeOffer("DISP-1")).rejects.toThrowError(PayPalConfigurationError);
      await expect(realClient.acceptClaim("DISP-1")).rejects.toThrowError(PayPalConfigurationError);
      await expect(realClient.sendMessage("DISP-1")).rejects.toThrowError(PayPalConfigurationError);
      await expect(
        realClient.verifyWebhookSignature({
          authAlgo: "a",
          certUrl: "c",
          transmissionId: "t",
          transmissionSig: "s",
          transmissionTime: "d",
          webhookId: "w",
          webhookEvent: {},
        })
      ).rejects.toThrowError(PayPalConfigurationError);
    });
  });

  // -------------------------------------------------------------------------
  // 3. Mock Orders & Captures
  // -------------------------------------------------------------------------
  describe("Mock Orders & Captures", () => {
    it("retrieves seeded order details with simulated markings", async () => {
      const order = await mockClient.getOrder("ORD-89421");
      expect(order.id).toBe("ORD-89421");
      expect(order.status).toBe("COMPLETED");
      expect(order.amount).toBe(89.0);
      expect(order.currency).toBe("USD");
      expect(order.isSimulated).toBe(true);
    });

    it("throws PayPalNotFoundError for unknown order IDs", async () => {
      await expect(mockClient.getOrder("ORD-UNKNOWN")).rejects.toThrowError(PayPalNotFoundError);
    });

    it("captures an approved order and returns simulated capture ID", async () => {
      const capture = await mockClient.captureOrder("ORD-PENDING-01");
      expect(capture.isSimulated).toBe(true);
      expect(capture.status).toBe("COMPLETED");
      expect(capture.captureId).toMatch(/^CAP-SIM-/);

      // Verify order status updated
      const updatedOrder = await mockClient.getOrder("ORD-PENDING-01");
      expect(updatedOrder.status).toBe("COMPLETED");
      expect(updatedOrder.captureId).toBe(capture.captureId);
    });
  });

  // -------------------------------------------------------------------------
  // 4. Full and Partial Refunds & Idempotency
  // -------------------------------------------------------------------------
  describe("Refunds & Idempotency", () => {
    it("issues a full refund and drains remaining capture balance", async () => {
      const result = await mockClient.refundFull("CAP-SIM-94812", {
        noteToPayer: "Full refund for lost package",
      });

      expect(result.isSimulated).toBe(true);
      expect(result.status).toBe("COMPLETED");
      expect(result.amount.value).toBe("89.00");
      expect(result.refundId).toMatch(/^SIM-REF-/);

      // Check capture status
      const capture = await mockClient.getCapture("CAP-SIM-94812");
      expect(capture.status).toBe("REFUNDED");
      expect(capture.amount.value).toBe("0.00");
    });

    it("issues a partial refund and decrements remaining balance", async () => {
      const result = await mockClient.refundPartial("CAP-SIM-94815", {
        amount: { value: "50.00", currencyCode: "USD" },
        noteToPayer: "Partial settlement",
      });

      expect(result.isSimulated).toBe(true);
      expect(result.status).toBe("COMPLETED");
      expect(result.amount.value).toBe("50.00");

      const capture = await mockClient.getCapture("CAP-SIM-94815");
      expect(capture.status).toBe("PARTIALLY_REFUNDED");
      expect(capture.amount.value).toBe("149.00");
    });

    it("prevents refunding more than the remaining captured balance", async () => {
      await expect(
        mockClient.refundPartial("CAP-SIM-94812", {
          amount: { value: "999.00", currencyCode: "USD" },
        })
      ).rejects.toThrowError(PayPalAmountError);
    });

    it("returns cached response on repeated request IDs with identical parameters (idempotency)", async () => {
      const requestId = "IDEMP-TEST-REQ-001";

      const firstCall = await mockClient.refundPartial("CAP-SIM-94815", {
        amount: { value: "25.00", currencyCode: "USD" },
        requestId,
      });

      expect(firstCall.cachedResponse).toBe(false);

      // Re-run with exact same requestId and parameters
      const secondCall = await mockClient.refundPartial("CAP-SIM-94815", {
        amount: { value: "25.00", currencyCode: "USD" },
        requestId,
      });

      expect(secondCall.cachedResponse).toBe(true);
      expect(secondCall.refundId).toBe(firstCall.refundId);
      expect(secondCall.amount.value).toBe(firstCall.amount.value);

      // Verify balance was only debited once ($199 - $25 = $174)
      const capture = await mockClient.getCapture("CAP-SIM-94815");
      expect(capture.amount.value).toBe("174.00");
    });

    it("rejects reusing the same request ID with a different refund amount", async () => {
      const requestId = "IDEMP-CONFLICT-AMT-001";

      await mockClient.refundPartial("CAP-SIM-94815", {
        amount: { value: "20.00", currencyCode: "USD" },
        requestId,
      });

      // Try same requestId with different amount
      await expect(
        mockClient.refundPartial("CAP-SIM-94815", {
          amount: { value: "40.00", currencyCode: "USD" },
          requestId,
        })
      ).rejects.toThrowError(PayPalIdempotencyConflictError);
    });

    it("rejects reusing the same request ID with a different capture ID", async () => {
      const requestId = "IDEMP-CONFLICT-CAP-001";

      await mockClient.refundPartial("CAP-SIM-94815", {
        amount: { value: "10.00", currencyCode: "USD" },
        requestId,
      });

      // Try same requestId on a different capture
      await expect(
        mockClient.refundPartial("CAP-SIM-94812", {
          amount: { value: "10.00", currencyCode: "USD" },
          requestId,
        })
      ).rejects.toThrowError(PayPalIdempotencyConflictError);
    });

    it("rejects reusing the same request ID for full refund when originally partial", async () => {
      const requestId = "IDEMP-CONFLICT-TYPE-001";

      await mockClient.refundPartial("CAP-SIM-94815", {
        amount: { value: "15.00", currencyCode: "USD" },
        requestId,
      });

      // Try full refund with the same request ID
      await expect(
        mockClient.refundFull("CAP-SIM-94815", {
          requestId,
        })
      ).rejects.toThrowError(PayPalIdempotencyConflictError);
    });
  });

  // -------------------------------------------------------------------------
  // 5. Shipment Tracking
  // -------------------------------------------------------------------------
  describe("Shipment Tracking", () => {
    it("adds shipment tracking and returns a simulated tracker ID", async () => {
      const result = await mockClient.addTracking({
        transactionId: "CAP-SIM-94812",
        trackingNumber: "1Z9999999999999999",
        carrier: "UPS",
        status: "SHIPPED",
        notifyBuyer: true,
      });

      expect(result.isSimulated).toBe(true);
      expect(result.trackerId).toMatch(/^SIM-TRK-/);
      expect(result.carrier).toBe("UPS");
      expect(result.status).toBe("SHIPPED");
    });

    it("throws error when transactionId or trackingNumber is missing", async () => {
      await expect(
        mockClient.addTracking({
          transactionId: "",
          trackingNumber: "1Z999",
          carrier: "UPS",
          status: "SHIPPED",
        })
      ).rejects.toThrowError(/transactionId is required/);
    });
  });

  // -------------------------------------------------------------------------
  // 6. Dispute Lifecycle & Stage Restrictions
  // -------------------------------------------------------------------------
  describe("Dispute Lifecycle & Action Stage Restrictions", () => {
    it("retrieves dispute details with lifecycle stage and HATEOAS links", async () => {
      const dispute = await mockClient.getDispute("PP-D-5501");
      expect(dispute.id).toBe("PP-D-5501");
      expect(dispute.stage).toBe("CHARGEBACK");
      expect(dispute.status).toBe("WAITING_FOR_SELLER_RESPONSE");
      expect(dispute.isSimulated).toBe(true);
      expect(dispute.links.some((l) => l.rel === "provide-evidence")).toBe(true);
    });

    it("allows makeOffer during INQUIRY stage and transitions status", async () => {
      const offer = await mockClient.makeOffer("PP-D-5502", {
        offerAmount: { currencyCode: "USD", value: "30.00" },
        offerType: "PARTIAL_REFUND",
        note: "Offering $30 partial refund for item condition",
      });

      expect(offer.isSimulated).toBe(true);
      expect(offer.status).toBe("WAITING_FOR_BUYER_RESPONSE");
    });

    it("blocks makeOffer during CHARGEBACK stage with PayPalStageError", async () => {
      await expect(
        mockClient.makeOffer("PP-D-5501", {
          offerAmount: { currencyCode: "USD", value: "50.00" },
          offerType: "PARTIAL_REFUND",
          note: "Cannot make offer on escalated chargeback",
        })
      ).rejects.toThrowError(PayPalStageError);
    });

    it("allows sendMessage during INQUIRY stage", async () => {
      const result = await mockClient.sendMessage("PP-D-5502", {
        message: "Hello, we are investigating your tracking update.",
      });

      expect(result.isSimulated).toBe(true);
      expect(result.messageId).toMatch(/^SIM-MSG-/);
    });

    it("blocks sendMessage during CHARGEBACK stage with PayPalStageError", async () => {
      await expect(
        mockClient.sendMessage("PP-D-5501", {
          message: "Attempting message on chargeback",
        })
      ).rejects.toThrowError(PayPalStageError);
    });

    it("allows provideEvidence when dispute is WAITING_FOR_SELLER_RESPONSE and link exists", async () => {
      const result = await mockClient.provideEvidence("PP-D-5501", {
        evidenceType: "PROOF_OF_FULFILLMENT",
        trackingNumber: "1Z9999999999999999",
        carrier: "UPS",
        notes: "Item was delivered and signed for by buyer.",
      });

      expect(result.isSimulated).toBe(true);
      expect(result.status).toBe("UNDER_REVIEW");

      // Attempting second time should fail because provide-evidence link was consumed
      await expect(
        mockClient.provideEvidence("PP-D-5501", {
          evidenceType: "PROOF_OF_FULFILLMENT",
        })
      ).rejects.toThrowError(PayPalStageError);
    });

    it("acceptClaim records administrative resolution without executing a financial refund", async () => {
      const result = await mockClient.acceptClaim("PP-D-5502", {
        note: "Accepting claim to resolve customer dispute",
      });

      expect(result.isSimulated).toBe(true);
      expect(result.claimStatus).toBe("RESOLVED");
      expect(result.resolutionOutcome).toBe("RESOLVED_BUYER_FAVOUR_SIMULATED");
      // Explicitly verifies isolation between dispute outcome and payment refund execution
      expect(result.financialRefundIssued).toBe(false);

      const dispute = await mockClient.getDispute("PP-D-5502");
      expect(dispute.status).toBe("RESOLVED");
    });
  });

  // -------------------------------------------------------------------------
  // 7. Webhook Signature Verification Mock Behavior
  // -------------------------------------------------------------------------
  describe("Webhook Signature Verification Mock", () => {
    it("returns simulated SUCCESS for valid test payload format with simulated label", async () => {
      const result = await mockClient.verifyWebhookSignature({
        authAlgo: "SHA256withRSA",
        certUrl: "https://api.sandbox.paypal.com/v1/notifications/certs/CERT-1234",
        transmissionId: "69cd13f0-d67a-11e5-baa3-778b53f4ae55",
        transmissionSig: "MEYCIQDE...==",
        transmissionTime: "2026-11-04T12:00:00Z",
        webhookId: "WH-SIM-001",
        webhookEvent: { id: "WH-EV-1", event_type: "CUSTOMER.DISPUTE.CREATED" },
      });

      expect(result.verification_status).toBe("SUCCESS");
      expect(result.isSimulated).toBe(true);
      expect(result.note).toMatch(/SIMULATED_VERIFICATION_ONLY/);
    });

    it("returns simulated FAILURE when required transmission header or webhook ID is invalid", async () => {
      const result = await mockClient.verifyWebhookSignature({
        authAlgo: "",
        certUrl: "",
        transmissionId: "",
        transmissionSig: "",
        transmissionTime: "",
        webhookId: "INVALID",
        webhookEvent: {},
      });

      expect(result.verification_status).toBe("FAILURE");
      expect(result.isSimulated).toBe(true);
      expect(result.note).toMatch(/SIMULATED_VERIFICATION_ONLY/);
    });
  });
});
