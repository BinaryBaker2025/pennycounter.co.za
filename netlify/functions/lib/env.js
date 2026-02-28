function getRequiredEnv(name) {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

function trimTrailingSlash(value) {
  return value.replace(/\/+$/, "");
}

function getPublicSiteUrl() {
  const configured = process.env.PUBLIC_SITE_URL || "https://pennycounter.co.za";
  return trimTrailingSlash(configured);
}

function getAdminNotificationEmail() {
  return process.env.ADMIN_NOTIFICATION_EMAIL || "admin@pennycounter.co.za";
}

function getPayfastConfig() {
  const publicSiteUrl = getPublicSiteUrl();
  const returnBase = trimTrailingSlash(process.env.PAYFAST_RETURN_URL || `${publicSiteUrl}/order-success`);
  const cancelBase = trimTrailingSlash(process.env.PAYFAST_CANCEL_URL || `${publicSiteUrl}/.netlify/functions/payment-cancel`);
  const notifyUrl = process.env.PAYFAST_NOTIFY_URL || `${publicSiteUrl}/.netlify/functions/payment-webhook`;
  const processUrl = process.env.PAYFAST_PROCESS_URL || "https://www.payfast.co.za/eng/process";

  return {
    merchantId: getRequiredEnv("PAYFAST_MERCHANT_ID"),
    merchantKey: getRequiredEnv("PAYFAST_MERCHANT_KEY"),
    passphrase: process.env.PAYFAST_PASSPHRASE || "",
    processUrl,
    notifyUrl,
    returnBase,
    cancelBase
  };
}

module.exports = {
  getAdminNotificationEmail,
  getPayfastConfig,
  getPublicSiteUrl,
  getRequiredEnv,
  trimTrailingSlash
};
