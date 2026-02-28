const { Resend } = require("resend");
const { getAdminNotificationEmail, getRequiredEnv } = require("./env");

let resendClient = null;

function getResendClient() {
  if (!process.env.RESEND_API_KEY) {
    return null;
  }

  if (!resendClient) {
    resendClient = new Resend(process.env.RESEND_API_KEY);
  }

  return resendClient;
}

async function sendPaymentEmails(order) {
  const resend = getResendClient();

  if (!resend) {
    console.warn("RESEND_API_KEY is not configured. Skipping payment emails.");
    return;
  }

  const fromEmail = getRequiredEnv("RESEND_FROM_EMAIL");
  const adminEmail = getAdminNotificationEmail();
  const amount = `R${Number(order.amount_zar).toLocaleString("en-ZA")}`;
  const notes = order.notes ? order.notes : "No additional notes submitted.";

  const customerSubject = `Payment received: ${order.package_name}`;
  const customerHtml = `
    <p>Payment received for <strong>${order.package_name}</strong>.</p>
    <p>Order reference: <strong>${order.reference}</strong></p>
    <p>Amount paid: <strong>${amount}</strong></p>
    <p>We will follow up within 1 business day with the next steps and any documents needed to complete the service.</p>
    <p>If you need anything sooner, contact us at <a href="mailto:admin@pennycounter.co.za">admin@pennycounter.co.za</a> or call 078 456 0007.</p>
  `;

  const adminSubject = `New paid order: ${order.package_name}`;
  const adminHtml = `
    <p>A new paid order has been received.</p>
    <ul>
      <li><strong>Reference:</strong> ${order.reference}</li>
      <li><strong>Package:</strong> ${order.package_name}</li>
      <li><strong>Amount:</strong> ${amount}</li>
      <li><strong>Name:</strong> ${order.customer_full_name}</li>
      <li><strong>Email:</strong> ${order.customer_email}</li>
      <li><strong>Phone:</strong> ${order.customer_phone}</li>
      <li><strong>Business:</strong> ${order.business_name || "Not supplied"}</li>
      <li><strong>Notes:</strong> ${notes}</li>
    </ul>
  `;

  await Promise.all([
    resend.emails.send({
      from: fromEmail,
      to: order.customer_email,
      subject: customerSubject,
      html: customerHtml
    }),
    resend.emails.send({
      from: fromEmail,
      to: adminEmail,
      subject: adminSubject,
      html: adminHtml
    })
  ]);
}

module.exports = {
  sendPaymentEmails
};
