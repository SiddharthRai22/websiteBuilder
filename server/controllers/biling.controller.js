import { PLANS } from "../config/plan.js";
import stripe from "../config/stripe.js";

export const billing = async (req, res) => {
  try {
    if (!stripe) {
      return res
        .status(503)
        .json({ message: "Stripe billing is not configured in this environment." });
    }

    const { planType } = req.body;
    const userId = req.user._id;
    const plan = PLANS[planType];
    if (!plan || plan.price == 0) {
      return res.status(400).json({ message: "invalid paid plan" });
    }

    const frontendUrl = (
      process.env.FRONTEND_URL || `${req.protocol}://${req.get("host")}`
    ).replace(/\/+$/, "");

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "inr",
            product_data: {
              name: `WebGen.ai ${planType.toUpperCase()} plan`,
            },
            unit_amount: plan.price * 100,
          },
          quantity: 1,
        },
      ],
      metadata: {
        userId: userId.toString(),
        credits: plan.credits,
        plan: plan.plan,
      },
      success_url: `${frontendUrl}/`,
      cancel_url: `${frontendUrl}/pricing`,
    });

    return res.status(200).json({
      sessionUrl: session.url,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: `billing error: ${error}` });
  }
};