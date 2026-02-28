const crypto = require("crypto");
const dns = require("dns").promises;
const { getPayfastConfig, trimTrailingSlash } = require("./env");

const PAYFAST_HOSTS = [
  "www.payfast.co.za",
  "w1w.payfast.co.za",
  "w2w.payfast.co.za",
  "ips.payfast.co.za"
];

function encodeValue(value) {
  return encodeURIComponent(String(value).trim()).replace(/%20/g, "+");
}

function appendQuery(url, params) {
  const query = new URLSearchParams(params).toString();
  const separator = url.includes("?") ? "&" : "?";
  return `${url}${separator}${query}`;
}

function buildSignatureString(entries, passphrase) {
  const filtered = entries.filter(([, value]) => value !== undefined && value !== null && value !== "");
  const encoded = filtered.map(([key, value]) => `${key}=${encodeValue(value)}`);

  if (passphrase) {
    encoded.push(`passphrase=${encodeValue(passphrase)}`);
  }

  return encoded.join("&");
}

function createSignature(entries, passphrase) {
  return crypto
    .createHash("md5")
    .update(buildSignatureString(entries, passphrase))
    .digest("hex");
}

function normalizeAmount(amount) {
  return Number(amount).toFixed(2);
}

function getFirstName(fullName) {
  return String(fullName).trim().split(/\s+/)[0] || "Customer";
}

function mapPublicStatus(paymentStatus) {
  const normalized = String(paymentStatus || "").toUpperCase();

  if (normalized === "COMPLETE") {
    return "paid";
  }

  if (normalized === "CANCELLED") {
    return "cancelled";
  }

  if (normalized === "FAILED") {
    return "failed";
  }

  return "verification_pending";
}

async function resolveAllowedIps() {
  const records = await Promise.all(
    PAYFAST_HOSTS.map(async (host) => {
      try {
        return await dns.resolve4(host);
      } catch (error) {
        return [];
      }
    })
  );

  return new Set(records.flat());
}

async function verifySourceIp(headers) {
  const forwarded = headers["x-forwarded-for"] || headers["X-Forwarded-For"] || "";
  const clientIp = headers["client-ip"] || headers["Client-Ip"] || "";
  const rawIp = forwarded.split(",")[0].trim() || clientIp.trim();

  if (!rawIp) {
    return false;
  }

  const allowedIps = await resolveAllowedIps();
  return allowedIps.has(rawIp);
}

class PayfastProvider {
  constructor() {
    this.config = getPayfastConfig();
  }

  createCheckout(input) {
    const successUrl = appendQuery(this.config.returnBase, {
      reference: input.order_reference
    });
    const cancelUrl = appendQuery(this.config.cancelBase, {
      reference: input.order_reference
    });

    const entries = [
      ["merchant_id", this.config.merchantId],
      ["merchant_key", this.config.merchantKey],
      ["return_url", successUrl],
      ["cancel_url", cancelUrl],
      ["notify_url", this.config.notifyUrl],
      ["name_first", getFirstName(input.customer_name)],
      ["email_address", input.customer_email],
      ["m_payment_id", input.order_reference],
      ["amount", normalizeAmount(input.amount_zar)],
      ["item_name", input.package_name],
      ["item_description", input.package_description]
    ];

    const signature = createSignature(entries, this.config.passphrase);
    const query = new URLSearchParams(entries);
    query.set("signature", signature);

    return Promise.resolve({
      redirect_url: `${trimTrailingSlash(this.config.processUrl)}?${query.toString()}`
    });
  }

  async verifyWebhook(request) {
    const rawBody = request.body || "";
    const params = new URLSearchParams(rawBody);
    const receivedSignature = params.get("signature");
    const entries = [];

    for (const [key, value] of params.entries()) {
      if (key === "signature") {
        continue;
      }

      entries.push([key, value]);
    }

    const expectedSignature = createSignature(entries, this.config.passphrase);
    const orderReference = params.get("m_payment_id");

    return {
      valid: (await verifySourceIp(request.headers || {})) && receivedSignature === expectedSignature && Boolean(orderReference),
      paid: String(params.get("payment_status") || "").toUpperCase() === "COMPLETE",
      status: mapPublicStatus(params.get("payment_status")),
      order_reference: orderReference,
      provider_payment_id: params.get("pf_payment_id"),
      provider_reference: params.get("pf_payment_id"),
      amount_gross: params.get("amount_gross"),
      raw_payload: rawBody
    };
  }
}

module.exports = {
  PayfastProvider,
  mapPublicStatus
};
