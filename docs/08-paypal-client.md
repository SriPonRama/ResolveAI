# PayPal Client Abstraction & Mock Provider (P0.12)

> **Status Notice:**  
> All real PayPal API behavior remains **UNVERIFIED (docs only)** until deferred credentials-dependent sandbox verification tasks (`P0.4`–`P0.9`) are completed.  
> **Milestone Gate M0 remains pending.**  
> For the documented API specifications and source links, refer to [docs/PayPal-Findings.md](./PayPal-Findings.md).

---

## 1. Overview & Architecture

ResolveAI adheres strictly to the architectural tenet:
> **The AI thinks. Rules decide. Humans approve the risky cases.**

All PayPal integrations are isolated behind a provider-agnostic, strongly typed client interface: `PayPalClient`.

In accordance with Phase 0 decisions (`docs/DECISIONS.md`), the application executes in two distinct modes configured via environment variable:
- `PAYPAL_MODE=mock`: Fully in-memory, deterministic simulation for local development, rapid iterations, and CI. Zero network requests, zero real money movement, and zero credential dependencies.
- `PAYPAL_MODE=sandbox`: Credentialed integration intended for sandbox verification (`P0.4`–`P0.9`).

---

## 2. PayPalClient Interface

Located at [`src/modules/connectors/paypal/client.ts`](../src/modules/connectors/paypal/client.ts), the `PayPalClient` interface defines 13 strongly typed operations:

### 2.1 Orders & Captures
- `getOrder(orderId: string): Promise<PayPalOrderDetails>`
  - Retrieves order status and purchase units from PayPal Orders v2.
  - Cites: [Orders v2 Show Details](https://developer.paypal.com/docs/api/orders/v2/#orders_get).
- `getCapture(captureId: string): Promise<PayPalCaptureDetails>`
  - Retrieves capture status, breakdown, and remaining refundable amounts from PayPal Payments v2.
  - Cites: [Payments v2 Show Capture](https://developer.paypal.com/docs/api/payments/v2/#captures_get).
- `captureOrder(orderId: string, options?: { requestId?: string }): Promise<PayPalCaptureResult>`
  - Captures an approved order via PayPal Orders v2.
  - Cites: [Orders v2 Capture](https://developer.paypal.com/docs/api/orders/v2/#orders_capture).

### 2.2 Refunds
- `refundCapture(captureId: string, options?: PayPalRefundOptions): Promise<PayPalRefundResult>`
  - Unified refund method. Passing an empty options body initiates a full refund; supplying `options.amount` initiates a partial refund.
- `refundFull(captureId: string, options?: PayPalFullRefundOptions): Promise<PayPalRefundResult>`
  - Explicit helper method issuing a full refund of remaining captured balance.
- `refundPartial(captureId: string, options: PayPalPartialRefundOptions): Promise<PayPalRefundResult>`
  - Explicit helper method issuing a partial refund of a specified amount.
  - Cites: [Payments v2 Capture Refund](https://developer.paypal.com/docs/api/payments/v2/#captures_refund) and [API Request Headers (Idempotency)](https://developer.paypal.com/api/rest/reference/api-requests/#paypal-request-id).

### 2.3 Shipment Tracking
- `addTracking(trackingInfo: PayPalTrackingRequest): Promise<PayPalTrackingResult>`
  - Attaches carrier tracking numbers and shipment status to a transaction.
  - Cites: [Tracking v1 Add Trackers](https://developer.paypal.com/docs/api/tracking/v1/#trackers_post).

### 2.4 Dispute Management
- `getDispute(disputeId: string): Promise<PayPalDisputeDetails>`
  - Retrieves dispute status, lifecycle stage (`INQUIRY`, `CHARGEBACK`, `PRE_ARBITRATION`, `ARBITRATION`), amounts, and permissible HATEOAS action links (`links[]`).
  - Cites: [Customer Disputes v1 Show](https://developer.paypal.com/docs/api/customer-disputes/v1/#disputes_get).
- `provideEvidence(disputeId: string, evidence: PayPalEvidenceRequest): Promise<PayPalEvidenceResult>`
  - Submits merchant evidence (proof of fulfillment, carrier tracking, notes, documents).
  - Cites: [Disputes Provide Evidence](https://developer.paypal.com/docs/api/customer-disputes/v1/#disputes_provide-evidence).
- `makeOffer(disputeId: string, offer: PayPalMakeOfferRequest): Promise<PayPalMakeOfferResult>`
  - Submits a settlement offer (refund/replacement) to buyer.
  - Cites: [Disputes Make Offer](https://developer.paypal.com/docs/api/customer-disputes/v1/#disputes_make-offer).
- `acceptClaim(disputeId: string, acceptance: PayPalAcceptClaimRequest): Promise<PayPalAcceptClaimResult>`
  - Administratively accepts a claim in favor of the customer.
  - Cites: [Disputes Accept Claim](https://developer.paypal.com/docs/api/customer-disputes/v1/#disputes_accept-claim).
- `sendMessage(disputeId: string, message: PayPalSendMessageRequest): Promise<PayPalSendMessageResult>`
  - Sends an in-dispute text communication to the counter-party.
  - Cites: [Disputes Send Message](https://developer.paypal.com/docs/api/customer-disputes/v1/#disputes_send-message).

### 2.5 Webhook Verification
- `verifyWebhookSignature(payload: PayPalWebhookVerificationRequest): Promise<PayPalWebhookVerificationResult>`
  - Verifies incoming event authenticity against configured webhook IDs and transmission headers.
  - Cites: [Verify Webhook Signature](https://developer.paypal.com/docs/api/webhooks/v1/#verify-webhook-signature_post).

---

## 3. Central Factory Selection

Located at [`src/modules/connectors/paypal/factory.ts`](../src/modules/connectors/paypal/factory.ts):

```typescript
export function getPayPalClient(mode?: "mock" | "sandbox"): PayPalClient
export function createPayPalClient(mode: "mock" | "sandbox"): PayPalClient
```

- When `PAYPAL_MODE=mock`: Returns the singleton `MockPayPalClient` instance (or fresh instance via `createPayPalClient`).
- When `PAYPAL_MODE=sandbox`: Returns `RealPayPalClient`.
- Unsupported modes throw a `PayPalConfigurationError`.
- **Fail-Safe Guarantee:** Sandbox mode **never** silently falls back to mock. If configured for sandbox, only the real client is returned.

---

## 4. Deterministic Mock Behavior & Fixtures (`MockPayPalClient`)

Located at [`src/modules/connectors/paypal/mock-client.ts`](../src/modules/connectors/paypal/mock-client.ts):

### 4.1 Seeded Fixtures
- **Orders:**
  - `ORD-89421`: Status `COMPLETED`, amount `$89.00 USD`, associated with capture `CAP-SIM-94812`.
  - `ORD-89422`: Status `APPROVED`, amount `$199.00 USD`, ready for capture testing.
- **Captures:**
  - `CAP-SIM-94812`: Initial amount `$89.00 USD`, status `COMPLETED`.
  - `CAP-SIM-94815`: Initial amount `$199.00 USD`, status `COMPLETED`.
- **Disputes:**
  - `PP-D-5501`: Lifecycle stage `CHARGEBACK`, status `WAITING_FOR_SELLER_RESPONSE`, amount `$89.00 USD`. Action links include `rel="provide-evidence"`.
  - `PP-D-5502`: Lifecycle stage `INQUIRY`, status `WAITING_FOR_SELLER_RESPONSE`, amount `$64.00 USD`. Action links include `rel="make-offer"`, `rel="send-message"`, and `rel="accept-claim"`.

### 4.2 Simulation Markings
All mock responses carry `isSimulated: true` and identifiers prefixed with `SIM-` (`SIM-REF-...`, `SIM-TRK-...`, `SIM-MSG-...`). Mock data cannot be mistaken for live PayPal responses.

---

## 5. Refund Mechanics & Idempotency Safety

### 5.1 Full vs. Partial Refunds
- Both `refundFull` and `refundPartial` route through `refundCapture`.
- Full refunds drain the entire `remainingAmount` of the capture, transitioning its status to `REFUNDED`.
- Partial refunds decrease `remainingAmount`, transitioning the capture status to `PARTIALLY_REFUNDED`.
- Over-refunding (amount > `remainingAmount`) or refunding an already exhausted capture throws `PayPalAmountError`.

### 5.2 Idempotency Safety Rules
When a refund is submitted with a `requestId` (`PayPal-Request-Id`):
1. **Identical Replay:** If the same `requestId` is submitted with the exact same parameters (`captureId`, `amount`, `noteToPayer`), the mock returns the cached original response with `cachedResponse: true` without deducting funds a second time.
2. **Conflicting Replay Rejection:** If the same `requestId` is submitted with conflicting parameters (different capture ID, different refund amount, or mismatched full/partial type), the mock rejects the call immediately by throwing a typed `PayPalIdempotencyConflictError`.

---

## 6. Dispute Lifecycle & Action Stage Restrictions

In accordance with documented PayPal restrictions:
- **`makeOffer`:** Strictly permitted only during the `INQUIRY` lifecycle stage when `rel="make-offer"` is present. Attempting to make an offer during `CHARGEBACK` throws `PayPalStageError`.
- **`sendMessage`:** Strictly restricted to the `INQUIRY` stage. Attempting to send in-dispute messages during `CHARGEBACK` throws `PayPalStageError`.
- **`provideEvidence`:** Permitted only when dispute status is `WAITING_FOR_SELLER_RESPONSE` and `rel="provide-evidence"` is offered. Upon successful submission, the link is consumed and removed from available actions.

---

## 7. Claim Acceptance vs. Financial Payout Isolation

When `acceptClaim` is called on the mock client:
- The dispute status transitions to `RESOLVED` with outcome `RESOLVED_BUYER_FAVOUR_SIMULATED`.
- The method returns `financialRefundIssued: false`.
- **Architectural Boundary:** Administrative dispute resolution is strictly isolated from financial payment outcomes. In mock mode, accepting a claim does **not** silently deduct funds or trigger automated money transfers.

---

## 8. Simulated Webhook Verification Limitations

The mock implementation of `verifyWebhookSignature`:
- Verifies that required transmission headers (`authAlgo`, `certUrl`, `transmissionId`, `transmissionSig`, `transmissionTime`, `webhookId`) are present and not equal to `"INVALID"`.
- Returns:
  ```json
  {
    "verification_status": "SUCCESS",
    "isSimulated": true,
    "note": "SIMULATED_VERIFICATION_ONLY: Mock signature format validation passed. Not genuine cryptographic validation."
  }
  ```
- **Limitation:** The mock does **not** perform real RSA public-key retrieval or cryptographic signature verification. Real verification will be tested in `P0.9` using the PayPal webhook simulator.

---

## 9. RealPayPalClient Stub Behavior

Located at [`src/modules/connectors/paypal/real-client.ts`](../src/modules/connectors/paypal/real-client.ts):
- Every method throws `PayPalConfigurationError`:
  > *"Real PayPal client method '...' cannot be executed. Real sandbox integration is deferred until tasks P0.4–P0.9 are run with valid credentials. Set PAYPAL_MODE=mock in .env for local development and testing."*
- Guarantees zero accidental network calls or secret leaks while credentials-dependent tasks remain deferred.

---

## 10. Running Tests

### 10.1 Focused PayPal Client Tests
Run only the PayPal client suite (25 tests covering factory selection, real-client safeguards, mock fixtures, refund balance/idempotency safety, dispute stage rules, and webhook simulations):
```bash
npx vitest run src/modules/connectors/paypal/paypal-client.test.ts
```

### 10.2 Full Test Suite
```bash
npm test
```

### 10.3 Code Quality Checks
```bash
npm run lint
npx tsc --noEmit
```

