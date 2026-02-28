const { getPackageById } = require("./lib/catalog");
const { createPendingOrder, updateOrderByReference } = require("./lib/orders");
const { getJsonBody, json } = require("./lib/http");
const { PayfastProvider } = require("./lib/payfast");

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || "").trim());
}

function normalizeString(value) {
  return String(value || "").trim();
}

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return json(405, {
      error: "Method not allowed."
    });
  }

  try {
    const payload = getJsonBody(event);
    const packageId = normalizeString(payload.package_id);
    const fullName = normalizeString(payload.full_name);
    const email = normalizeString(payload.email).toLowerCase();
    const phone = normalizeString(payload.phone);
    const businessName = normalizeString(payload.business_name);
    const notes = normalizeString(payload.notes).slice(0, 1000);
    const consent = payload.consent === true;
    const packageItem = getPackageById(packageId);

    if (!packageItem) {
      return json(400, {
        error: "Unknown package selected."
      });
    }

    if (!packageItem.purchasable || packageItem.amountZar === null) {
      return json(400, {
        error: "This package is quote-only and cannot be purchased online."
      });
    }

    if (!fullName || !validateEmail(email) || !phone || !businessName || !consent) {
      return json(400, {
        error: "Please complete all required checkout fields before continuing."
      });
    }

    const order = await createPendingOrder({
      packageId: packageItem.id,
      packageName: packageItem.name,
      amountZar: packageItem.amountZar,
      customerFullName: fullName,
      customerEmail: email,
      customerPhone: phone,
      businessName,
      notes,
      status: "pending",
      paymentProvider: "payfast"
    });

    const provider = new PayfastProvider();
    const checkout = await provider.createCheckout({
      order_reference: order.reference,
      package_name: packageItem.name,
      package_description: packageItem.description,
      amount_zar: packageItem.amountZar,
      customer_email: email,
      customer_name: fullName
    });

    await updateOrderByReference(order.reference, {
      status: "redirected"
    });

    return json(200, {
      order_reference: order.reference,
      redirect_url: checkout.redirect_url
    });
  } catch (error) {
    console.error("Checkout creation failed", error);
    return json(500, {
      error: "We could not start checkout right now. Please try again."
    });
  }
};
