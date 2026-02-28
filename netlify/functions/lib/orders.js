const crypto = require("crypto");
const { getSupabaseAdmin } = require("./supabase");

function generateOrderReference() {
  const timePart = Date.now().toString(36).toUpperCase();
  const randomPart = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `TPC-${timePart}-${randomPart}`;
}

async function insertOrder(input) {
  const supabase = getSupabaseAdmin();
  const order = {
    reference: input.reference,
    package_id: input.packageId,
    package_name: input.packageName,
    amount_zar: input.amountZar,
    currency: "ZAR",
    customer_full_name: input.customerFullName,
    customer_email: input.customerEmail,
    customer_phone: input.customerPhone,
    business_name: input.businessName || null,
    notes: input.notes || null,
    status: input.status,
    payment_provider: input.paymentProvider,
    provider_payment_id: input.providerPaymentId || null,
    provider_reference: input.providerReference || null,
    raw_webhook_payload: input.rawWebhookPayload || null
  };

  const { data, error } = await supabase
    .from("orders")
    .insert(order)
    .select()
    .single();

  if (error) {
    throw error;
  }

  return data;
}

async function createPendingOrder(input) {
  let attempts = 0;

  while (attempts < 3) {
    const reference = generateOrderReference();

    try {
      return await insertOrder({
        ...input,
        reference
      });
    } catch (error) {
      attempts += 1;

      if (error.code === "23505" || error.message?.includes("duplicate")) {
        continue;
      }

      throw error;
    }
  }

  throw new Error("Could not generate a unique order reference.");
}

async function getOrderByReference(reference) {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .eq("reference", reference)
    .maybeSingle();

  if (error) {
    throw error;
  }

  return data;
}

async function updateOrderByReference(reference, updates) {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from("orders")
    .update(updates)
    .eq("reference", reference)
    .select()
    .single();

  if (error) {
    throw error;
  }

  return data;
}

module.exports = {
  createPendingOrder,
  getOrderByReference,
  updateOrderByReference
};
