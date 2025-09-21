const Stripe = require("stripe");

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") return { statusCode: 405, body: "Method Not Allowed" };
  if (!process.env.STRIPE_SECRET_KEY) {
    return { statusCode: 500, body: "Missing STRIPE_SECRET_KEY env var. Add it to .env and restart `netlify dev`." };
  }

  const { mode="payment", priceId, amount } = JSON.parse(event.body || "{}");
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  const base = process.env.PUBLIC_URL || "http://localhost:8888";

  try {
    if (mode === "subscription") {
      const session = await stripe.checkout.sessions.create({
        mode: "subscription",
        line_items: [{ price: priceId, quantity: 1 }],
        success_url: `${base}/payment/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${base}/payment/cancel`,
      });
      return { statusCode: 200, body: JSON.stringify({ url: session.url }) };
    } else {
      const session = await stripe.checkout.sessions.create({
        mode: "payment",
        line_items: [{
          price_data: { currency: "aud", product_data: { name: "Premium (Test)" }, unit_amount: amount ?? 1500 },
          quantity: 1,
        }],
        success_url: `${base}/payment/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${base}/payment/cancel`,
      });
      return { statusCode: 200, body: JSON.stringify({ url: session.url }) };
    }
  } catch (e) {
    return { statusCode: 400, body: JSON.stringify({ error: e.message }) };
  }
};
