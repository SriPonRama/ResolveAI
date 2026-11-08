# PayPal Findings (Source of Truth for ResolveAI)

> **Rule:** Every finding documented from documentation alone must be marked **`UNVERIFIED (docs only)`**.  
> Reading official documentation establishes what PayPal documents, but is **not** proof that an endpoint or workflow works in our specific sandbox configuration.  
> Actual operational behavior will be verified during the deferred sandbox verification tasks (`P0.4`–`P0.9`).

---

## 1. Core API Capabilities Summary Matrix

| Capability | HTTP & Endpoint | Official Documentation URL | Status | Documented Constraints & Behavior |
|---|---|---|---|---|
| **OAuth 2.0 Access Token** | `POST /v1/oauth2/token` | [PayPal OAuth Docs](https://developer.paypal.com/api/rest/authentication/) | **UNVERIFIED (docs only)** | Requires HTTP Basic Auth with `client_id:client_secret`. Form payload `grant_type=client_credentials`. Returns `access_token` and `expires_in` (~32400s / 9h). |
| **Orders: Show Details** | `GET /v2/checkout/orders/{id}` | [Orders v2 Show Details](https://developer.paypal.com/docs/api/orders/v2/#orders_get) | **UNVERIFIED (docs only)** | Requires `Bearer` token. Returns order status (`CREATED`, `SAVED`, `APPROVED`, `VOIDED`, `COMPLETED`), purchase units, and customer information. |
| **Orders: Capture Order** | `POST /v2/checkout/orders/{id}/capture` | [Orders v2 Capture](https://developer.paypal.com/docs/api/orders/v2/#orders_capture) | **UNVERIFIED (docs only)** | Buyer must have approved the order. Returns capture IDs under `purchase_units[].payments.captures[].id`. Supports `PayPal-Request-Id` idempotency header. |
| **Refunds: Full Refund** | `POST /v2/payments/captures/{capture_id}/refund` | [Captures Refund Docs](https://developer.paypal.com/docs/api/payments/v2/#captures_refund) | **UNVERIFIED (docs only)** | Passing an empty JSON body `{}` initiates a full refund of remaining captured balance. Possible response statuses: `COMPLETED`, `PENDING`, `FAILED`, `CANCELLED`. |
| **Refunds: Partial Refund** | `POST /v2/payments/captures/{capture_id}/refund` | [Captures Refund Docs](https://developer.paypal.com/docs/api/payments/v2/#captures_refund) | **UNVERIFIED (docs only)** | Specify `amount.value` and `amount.currency_code`. Optional `note_to_payer`. Remaining capture amount decreases; multiple partial refunds allowed until depleted. |
| **Idempotency (Request ID)** | Header: `PayPal-Request-Id: <UUID>` | [PayPal API Request Headers](https://developer.paypal.com/api/rest/reference/api-requests/#paypal-request-id) | **UNVERIFIED (docs only)** | Applicable to POST/PUT calls. When a call is retried with the same request ID, PayPal returns the cached original response without re-executing the payment or refund. |
| **Shipment Tracking** | `POST /v1/shipping/trackers` | [Shipment Tracking Docs](https://developer.paypal.com/docs/api/tracking/v1/#trackers_post) | **UNVERIFIED (docs only)** | Links tracking number and carrier to a PayPal `transaction_id`. Requires predefined carrier enums (e.g. `UPS`, `FEDEX`, `USPS`) or `OTHER` with `carrier_name_other`. |
| **Disputes: Get Details** | `GET /v1/customer/disputes/{dispute_id}` | [Disputes v1 Show](https://developer.paypal.com/docs/api/customer-disputes/v1/#disputes_get) | **UNVERIFIED (docs only)** | Returns `dispute_life_cycle_stage`, `status`, `dispute_amount`, `reason`, `seller_response_due_date`, and an array of HATEOAS `links` defining available actions. |
| **Disputes: Provide Evidence** | `POST /v1/customer/disputes/{dispute_id}/provide-evidence` | [Disputes Provide Evidence](https://developer.paypal.com/docs/api/customer-disputes/v1/#disputes_provide-evidence) | **UNVERIFIED (docs only)** | `multipart/form-data`. Only valid when PayPal awaits seller action (indicated by `rel: provide-evidence`). Max 10 MB per file, max 50 MB total. Allowed: JPG, PNG, GIF, PDF. |
| **Disputes: Make Offer** | `POST /v1/customer/disputes/{dispute_id}/make-offer` | [Disputes Make Offer](https://developer.paypal.com/docs/api/customer-disputes/v1/#disputes_make-offer) | **UNVERIFIED (docs only)** | Proposes a settlement (refund/replacement) to buyer. Documented as valid primarily during `INQUIRY` lifecycle stage when `rel: make-offer` link is present. |
| **Disputes: Accept Claim** | `POST /v1/customer/disputes/{dispute_id}/accept-claim` | [Disputes Accept Claim](https://developer.paypal.com/docs/api/customer-disputes/v1/#disputes_accept-claim) | **UNVERIFIED (docs only)** | Accepts liability and authorizes refund to buyer to immediately close the dispute. Permitted when `rel: accept-claim` link is offered. |
| **Disputes: Send Message** | `POST /v1/customer/disputes/{dispute_id}/send-message` | [Disputes Send Message](https://developer.paypal.com/docs/api/customer-disputes/v1/#disputes_send-message) | **UNVERIFIED (docs only)** | Sends text communication to the counter-party. Documented as strictly restricted to `INQUIRY` stage; calls during later stages fail with HTTP 422. |
| **Webhook Subscriptions** | `POST /v1/notifications/webhooks` | [Webhooks Management](https://developer.paypal.com/docs/api/webhooks/v1/#webhooks_post) | **UNVERIFIED (docs only)** | Registers webhook URL and event filters (e.g. `CUSTOMER.DISPUTE.*`, `PAYMENT.CAPTURE.*`). Requires public HTTPS destination. |
| **Webhook Signature Verification** | `POST /v1/notifications/verify-webhook-signature` | [Verify Webhook Signature](https://developer.paypal.com/docs/api/webhooks/v1/#verify-webhook-signature_post) | **UNVERIFIED (docs only)** | Validates authenticity via PayPal API. Requires transmission headers (`PAYPAL-AUTH-ALGO`, `PAYPAL-CERT-URL`, etc.), configured `webhook_id`, and raw `webhook_event`. |
| **Dispute Creation via API** | `POST /v1/customer/disputes` | [Sandbox Dispute Simulation](https://developer.paypal.com/tools/sandbox/) | **UNVERIFIED (docs only)** | Sandbox-only simulation capability. Not supported in live production (where disputes originate from buyer accounts or card networks). Requires buyer transaction ID. |
| **PayPal Agent Toolkit Dispute Tools** | Official Repository Tools Review | [PayPal Agent Toolkit GitHub](https://github.com/paypal/agent-toolkit) | **Confirmed** (2026-10-27) | Only 3 dispute tools exist: `list_disputes`, `get_dispute`, `accept_dispute_claim`. NO `provide_evidence` or `make_offer` tool exists. Direct REST Disputes API is required. |

---

## 2. Detailed Technical Specifications (from Official Docs)

### 2.1 Authentication & Token Acquisition
- **Endpoint:** `POST https://api-m.sandbox.paypal.com/v1/oauth2/token`
- **Official URL:** `https://developer.paypal.com/api/rest/authentication/`
- **Method:** `POST`
- **Headers:**
  - `Accept: application/json`
  - `Accept-Language: en_US`
  - `Authorization: Basic <base64(client_id:client_secret)>`
  - `Content-Type: application/x-www-form-urlencoded`
- **Body:** `grant_type=client_credentials`
- **Documented Response:**
  ```json
  {
    "scope": "https://uri.paypal.com/services/disputes/read ...",
    "access_token": "<ACCESS_TOKEN>",
    "token_type": "Bearer",
    "app_id": "APP-80W284485P519543T",
    "expires_in": 32400
  }
  ```
- **Status:** **UNVERIFIED (docs only)**

---

### 2.2 Orders & Captures
- **Official URLs:**
  - `https://developer.paypal.com/docs/api/orders/v2/#orders_get`
  - `https://developer.paypal.com/docs/api/orders/v2/#orders_capture`
- **Order Retrieval:** `GET /v2/checkout/orders/{id}`
  - Used to fetch order status, buyer identity, and purchase unit amounts.
- **Order Capture:** `POST /v2/checkout/orders/{id}/capture`
  - Headers: `Authorization: Bearer <token>`, `Content-Type: application/json`, `PayPal-Request-Id: <UUID>`
  - Documented prerequisite: Order must be in `APPROVED` status (buyer completed approval).
  - Crucial field: Returns `purchase_units[].payments.captures[].id`. This Capture ID must be stored in ResolveAI store records at checkout because refund endpoints operate on Capture IDs, not Order IDs.
- **Status:** **UNVERIFIED (docs only)**

---

### 2.3 Refunds & Idempotency
- **Endpoint:** `POST /v2/payments/captures/{capture_id}/refund`
- **Official URLs:**
  - `https://developer.paypal.com/docs/api/payments/v2/#captures_refund`
  - `https://developer.paypal.com/api/rest/reference/api-requests/#paypal-request-id`
- **Full Refund:**
  - Body: `{}` (empty JSON object).
- **Partial Refund:**
  - Body:
    ```json
    {
      "amount": {
        "value": "25.00",
        "currency_code": "USD"
      },
      "note_to_payer": "Partial refund for missing accessory."
    }
    ```
- **Possible Documented Response Statuses:**
  - `COMPLETED`: The refund was completed successfully.
  - `PENDING`: The refund is pending (e.g. eCheck settlement).
  - `FAILED`: The refund failed.
  - `CANCELLED`: The refund was cancelled.
- **Idempotency Specification (`PayPal-Request-Id`):**
  - PayPal officially supports the `PayPal-Request-Id` header for POST/PUT payments and refunds.
  - Retrying with the same request ID within a 45-day window returns the stored response of the original transaction without issuing duplicate funds.
- **Status:** **UNVERIFIED (docs only)**

---

### 2.4 Shipment Tracking & Carrier Restrictions
- **Endpoint:** `POST /v1/shipping/trackers`
- **Official URL:** `https://developer.paypal.com/docs/api/tracking/v1/#trackers_post`
- **Payload:**
  ```json
  {
    "trackers": [
      {
        "transaction_id": "<PAYPAL_CAPTURE_OR_TRANSACTION_ID>",
        "tracking_number": "1Z9999999999999999",
        "status": "SHIPPED",
        "carrier": "UPS",
        "notify_buyer": true
      }
    ]
  }
  ```
- **Carrier Constraints:**
  - Must match an enumerated PayPal carrier string (e.g. `UPS`, `FEDEX`, `USPS`, `DHL`).
  - If a regional carrier is not listed, `carrier: "OTHER"` must be supplied alongside `carrier_name_other`.
- **Webhook Behavior Note:**
  - Adding tracking information updates the transaction state, but official docs do not guarantee an immediate dedicated tracking webhook unless a webhook subscription includes tracking-specific events (or order/payment update events).
- **Status:** **UNVERIFIED (docs only)**

---

### 2.5 Customer Disputes: Lifecycle, Stages & Action Links
- **Official URL:** `https://developer.paypal.com/docs/api/customer-disputes/v1/`
- **Lifecycle Stages (`dispute_life_cycle_stage`):**
  1. `INQUIRY`: The initial mutual-resolution phase between buyer and seller (typically 20 days). No PayPal dispute fees incurred. Messages and settlement offers are exchanged here.
  2. `CHARGEBACK`: An escalated dispute under formal investigation by PayPal (or initiated directly as a claim). Evidence submission and claims acceptance take place here.
  3. `PRE_ARBITRATION`: First appeal stage if a claim is decided against a merchant.
  4. `ARBITRATION`: Final appeal stage under network arbitration rules.
- **Statuses (`status`):**
  - `OPEN`, `WAITING_FOR_BUYER_RESPONSE`, `WAITING_FOR_SELLER_RESPONSE`, `UNDER_REVIEW`, `RESOLVED`, `CLOSED`.
- **HATEOAS Action Links:**
  - The dispute JSON response includes a `links` array:
    ```json
    [
      { "href": ".../provide-evidence", "rel": "provide_evidence", "method": "POST" },
      { "href": ".../accept-claim", "rel": "accept_claim", "method": "POST" }
    ]
    ```
  - **Rule:** ResolveAI must gate UI and executor actions by the presence of the corresponding `rel` link. Never assume an action endpoint can be called without confirming its link is offered in the current payload.
- **Action Endpoints:**
  - **`provide-evidence`:** `POST /v1/customer/disputes/{id}/provide-evidence`
    - Supported file formats: `.jpg`, `.jpeg`, `.gif`, `.png`, `.pdf`.
    - Limit: < 10 MB per individual file; <= 50 MB total per request.
    - Evidence types: `PROOF_OF_FULFILLMENT`, `PROOF_OF_REFUND`, `PROOF_OF_DELIVERY_SIGNATURE`, etc.
  - **`make-offer`:** `POST /v1/customer/disputes/{id}/make-offer`
    - Restricted to `INQUIRY` stage where `rel: make-offer` is returned.
  - **`accept-claim`:** `POST /v1/customer/disputes/{id}/accept-claim`
    - Accepts liability, initiates refund, and closes the dispute.
  - **`send-message`:** `POST /v1/customer/disputes/{id}/send-message`
    - Restricted strictly to `INQUIRY` stage. Calling during `CHARGEBACK` returns HTTP 422.
- **Status:** **UNVERIFIED (docs only)**

---

### 2.6 Webhooks & Signature Verification
- **Official URLs:**
  - `https://developer.paypal.com/docs/api/webhooks/v1/`
  - `https://developer.paypal.com/docs/api/webhooks/v1/#verify-webhook-signature_post`
- **Critical Dispute Event Types:**
  - `CUSTOMER.DISPUTE.CREATED`: Emitted when a customer opens an inquiry or dispute.
  - `CUSTOMER.DISPUTE.UPDATED`: Emitted on stage change, evidence upload, or status progression.
  - `CUSTOMER.DISPUTE.RESOLVED`: Emitted when closed in merchant favor, customer favor, or cancelled.
- **Signature Verification Endpoint:**
  - `POST /v1/notifications/verify-webhook-signature`
  - **Payload Structure:**
    ```json
    {
      "auth_algo": "<from PAYPAL-AUTH-ALGO header>",
      "cert_url": "<from PAYPAL-CERT-URL header>",
      "transmission_id": "<from PAYPAL-TRANSMISSION-ID header>",
      "transmission_sig": "<from PAYPAL-TRANSMISSION-SIG header>",
      "transmission_time": "<from PAYPAL-TRANSMISSION-TIME header>",
      "webhook_id": "<Configured Webhook ID in PayPal Dashboard>",
      "webhook_event": { ...raw webhook json body... }
    }
    ```
  - **Response:**
    - `{"verification_status": "SUCCESS"}` -> Valid event.
    - `{"verification_status": "FAILURE"}` -> Spoofed, tampered, or mismatched ID.
- **Status:** **UNVERIFIED (docs only)**

---

### 2.7 Sandbox Documented Quirks & Differences
- **Dispute Creation via API:**
  - Official documentation marks `POST /v1/customer/disputes` as a limited-release, sandbox-only simulation endpoint. It requires a completed sandbox transaction (`buyer_transaction_id`).
  - It is **not** available in production.
- **Resolution Center Fallback:**
  - If the sandbox API creation endpoint fails or lacks authorization scope, disputes can be created manually by logging into `https://sandbox.paypal.com` as the sandbox personal/buyer account and navigating to the Resolution Center.
- **Webhook Simulator:**
  - The PayPal Developer Dashboard provides a mock event emitter allowing testing of webhook endpoints before receiving live or sandbox transaction events.
- **Status:** **UNVERIFIED (docs only)**

---

## 3. Unknowns & Ambiguities in Official Docs

The following details are not fully specified in official documentation and require empirical determination during hands-on sandbox testing:

1. **Exact Error Response on Out-of-Stage Calls:** While PayPal notes that endpoints like `send-message` or `make-offer` fail if invoked outside the `INQUIRY` stage, the exact error body (JSON error schema, `issue` code, or sub-details) is not documented with full schema guarantees.
2. **Timing of Link Availability in Responses:** Does `links[]` immediately reflect a state transition within the same HTTP session, or is there an asynchronous delay while PayPal's internal dispute engine updates?
3. **Capture ID Searchability:** Can a capture ID always be looked up from an Order ID via REST API after the order has transitioned to `COMPLETED`, or must it be stored proactively at time of capture? (Docs advise saving capture ID).
4. **Dispute Creation API Scope Requirements:** It is ambiguous whether new sandbox REST apps receive the necessary OAuth scope (`https://uri.paypal.com/services/disputes/create`) by default or if developer apps require manual provisioning by PayPal support.

---

## 4. Sandbox Verification Plan (Mapped to Phase 0 Tasks)

When credentials are provided in `.env`, the deferred tasks will resolve each row of findings:

| Task ID | Description | Exact Questions to Resolve in Sandbox |
|---|---|---|
| **`P0.4`** | Sandbox Runner Scripts (Token, Order, Capture, Refund, Tracking) | 1. Does `POST /v2/payments/captures/{id}/refund` with body `{}` reliably issue a full refund?<br>2. Does retrying the refund with the same `PayPal-Request-Id` return the cached response without double-refunding?<br>3. Does adding tracking via `POST /v1/shipping/trackers` successfully update the sandbox transaction? |
| **`P0.5`** | Buyer Order Approval | 1. Can a sandbox buyer successfully log into the approval URL and approve the order?<br>2. Does the order capture immediately yield a valid Capture ID for storage? |
| **`P0.6`** | Resolution Center Dispute Filing | 1. Can a sandbox buyer file an Item Not Received dispute from `sandbox.paypal.com` Resolution Center?<br>2. Does the dispute immediately enter `INQUIRY` stage? |
| **`P0.7`** | Dispute Introspection & Action Testing | 1. What exact `links[]` are offered when GETting the dispute at `INQUIRY` vs `CHARGEBACK`?<br>2. What is the exact HTTP response code and error payload when attempting `provide-evidence` at the wrong stage?<br>3. What is the exact HTTP response when attempting `make-offer` at the wrong stage? |
| **`P0.8`** | Dispute Creation API Feasibility | 1. Does `POST /v1/customer/disputes` succeed in the sandbox with our app credentials, or does it return a 403 Forbidden / missing scope error requiring the Buyer UI fallback? |
| **`P0.9`** | Webhook Tunnel & Signature Verification | 1. Does the tunnel receive webhook events from the PayPal webhook simulator?<br>2. Does `POST /v1/notifications/verify-webhook-signature` return `SUCCESS` when given real headers and payloads? |

---

## 5. Beliefs from Merged Plan (Status Record)

| Item | Belief | Documented Finding | Planned Sandbox Verification |
|---|---|---|---|
| **Refund Call** | Empty body = full refund; request-ID header makes retries idempotent. | Documented in Payments v2 API. | Verify in `P0.4`. |
| **Dispute Stages & Links** | Offers in inquiry only; evidence when waiting for seller; actions indicated by links in response. | Documented in Customer Disputes v1 API (`dispute_life_cycle_stage` and `links[]`). | Verify in `P0.7`. |
| **Dispute Creation via API** | Needs special sandbox scope that may be blocked. | Documented as limited-release sandbox endpoint (`POST /v1/customer/disputes`). | Test in `P0.8`; fallback to Buyer UI. |
| **Evidence Types & Limits** | Item-not-received accepts carrier, tracking, notes, documents; file limits exist. | Documented: JPG/PNG/GIF/PDF, <10MB file, <=50MB total. | Verify in `P0.7`. |
| **MCP / Toolkit Tools** | Official toolkit does not offer `provide_evidence` or `make_offer`. | Confirmed: only `list_disputes`, `get_dispute`, `accept_dispute_claim`. | Use direct REST API. |
| **Webhook Verification** | PayPal provides endpoint to verify signatures. | Documented: `POST /v1/notifications/verify-webhook-signature`. | Verify in `P0.9`. |
| **Sandbox Country & Currency** | REST and dispute features require full REST country. | Documented: US / USD recommended for complete sandbox feature set. | Confirm at `P0.1`. |
