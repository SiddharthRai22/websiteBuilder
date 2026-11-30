import dotenv from "dotenv";
dotenv.config();
import Stripe from "stripe";

let stripe = null;
if (process.env.STRIPE_SECRET_KEY) {
  stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
} else {
  console.warn("[AI Studio] STRIPE_SECRET_KEY not set — Stripe billing disabled");
}

export default stripe;