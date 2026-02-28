const { getPublicSiteUrl } = require("./lib/env");
const { getOrderByReference, updateOrderByReference } = require("./lib/orders");
const { redirect } = require("./lib/http");

exports.handler = async (event) => {
  const reference = String(event.queryStringParameters?.reference || "").trim();
  const siteUrl = getPublicSiteUrl();

  if (!reference) {
    return redirect(`${siteUrl}/order-cancelled/`);
  }

  try {
    const order = await getOrderByReference(reference);

    if (order && order.status !== "paid" && order.status !== "cancelled") {
      await updateOrderByReference(reference, {
        status: "cancelled"
      });
    }
  } catch (error) {
    console.error("Order cancellation marker failed", error);
  }

  return redirect(`${siteUrl}/order-cancelled/?reference=${encodeURIComponent(reference)}`);
};
