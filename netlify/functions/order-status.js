const { getOrderByReference } = require("./lib/orders");
const { json } = require("./lib/http");

function mapStatus(status) {
  if (status === "redirected") {
    return "verification_pending";
  }

  return status;
}

exports.handler = async (event) => {
  if (event.httpMethod !== "GET") {
    return json(405, {
      error: "Method not allowed."
    });
  }

  const reference = String(event.queryStringParameters?.reference || "").trim();

  if (!reference) {
    return json(400, {
      error: "Missing order reference."
    });
  }

  try {
    const order = await getOrderByReference(reference);

    if (!order) {
      return json(404, {
        error: "Order not found."
      });
    }

    return json(200, {
      reference: order.reference,
      status: mapStatus(order.status),
      package_name: order.package_name,
      amount_zar: order.amount_zar
    });
  } catch (error) {
    console.error("Order status lookup failed", error);
    return json(500, {
      error: "We could not load the order status right now."
    });
  }
};
