const { sendPaymentEmails } = require("./lib/email");
const { getOrderByReference, updateOrderByReference } = require("./lib/orders");
const { json } = require("./lib/http");
const { PayfastProvider } = require("./lib/payfast");

function getRawBody(event) {
  if (!event.body) {
    return "";
  }

  if (event.isBase64Encoded) {
    return Buffer.from(event.body, "base64").toString("utf8");
  }

  return event.body;
}

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return json(405, {
      error: "Method not allowed."
    });
  }

  try {
    const provider = new PayfastProvider();
    const verification = await provider.verifyWebhook({
      headers: event.headers || {},
      body: getRawBody(event)
    });

    if (!verification.valid || !verification.order_reference) {
      return json(401, {
        error: "Invalid payment notification."
      });
    }

    const order = await getOrderByReference(verification.order_reference);

    if (!order) {
      return json(404, {
        error: "Order not found."
      });
    }

    const expectedAmount = Number(order.amount_zar).toFixed(2);
    if (verification.amount_gross && Number(verification.amount_gross).toFixed(2) !== expectedAmount) {
      return json(400, {
        error: "Amount mismatch."
      });
    }

    const nextStatus = verification.status;

    if (order.status === "paid" && nextStatus === "paid") {
      return json(200, {
        received: true
      });
    }

    const updatedOrder = await updateOrderByReference(order.reference, {
      status: nextStatus,
      provider_payment_id: verification.provider_payment_id,
      provider_reference: verification.provider_reference,
      raw_webhook_payload: verification.raw_payload,
      paid_at: nextStatus === "paid" ? new Date().toISOString() : order.paid_at
    });

    if (nextStatus === "paid" && order.status !== "paid") {
      try {
        await sendPaymentEmails(updatedOrder);
      } catch (emailError) {
        console.error("Payment email sending failed", emailError);
      }
    }

    return json(200, {
      received: true
    });
  } catch (error) {
    console.error("Payment webhook failed", error);
    return json(500, {
      error: "Webhook processing failed."
    });
  }
};
