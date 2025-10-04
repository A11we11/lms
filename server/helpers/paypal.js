/* const paypal = require("@paypal/paypal-server-sdk");
const dotenv = require("dotenv");

dotenv.config();

function environment() {
  if (process.env.PAYPAL_ENVIRONMENT === "live") {
    return new paypal.core.LiveEnvironment(
      process.env.PAYPAL_CLIENT_ID,
      process.env.PAYPAL_CLIENT_SECRET
    );
  } else {
    return new paypal.core.SandboxEnvironment(
      process.env.PAYPAL_CLIENT_ID,
      process.env.PAYPAL_CLIENT_SECRET
    );
  }
}

function client() {
  return new paypal.core.PayPalHttpClient(environment());
}

module.exports = {
  client,
};
 */

const paypal = require("@paypal/paypal-server-sdk");

function client() {
  return new paypal.PayPalApi({
    environment:
      process.env.PAYPAL_ENVIRONMENT === "live"
        ? paypal.Environment.Live
        : paypal.Environment.Sandbox,
    clientId: process.env.PAYPAL_CLIENT_ID,
    clientSecret: process.env.PAYPAL_CLIENT_SECRET,
  });
}

module.exports = { client };
