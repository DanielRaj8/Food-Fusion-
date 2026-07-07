import Stripe from 'stripe';

// Initialize Stripe with secret key
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_placeholder');

// @desc    Create payment intent
// @route   POST /api/payment/create-intent
export const createPaymentIntent = async (req, res) => {
  try {
    const { amount, currency = 'inr' } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({ message: 'Invalid payment amount' });
    }

    // In demo mode, return a mock payment intent
    if (!process.env.STRIPE_SECRET_KEY || process.env.STRIPE_SECRET_KEY === 'sk_test_placeholder') {
      return res.json({
        clientSecret: 'demo_secret_' + Date.now(),
        paymentIntentId: 'demo_pi_' + Date.now(),
        amount,
        currency,
        status: 'succeeded',
        demo: true,
      });
    }

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100), // Stripe expects amount in paise
      currency,
      metadata: {
        userId: req.user._id.toString(),
      },
    });

    res.json({
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id,
      amount,
      currency,
      status: paymentIntent.status,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Confirm payment (demo mode)
// @route   POST /api/payment/confirm
export const confirmPayment = async (req, res) => {
  try {
    const { paymentIntentId, orderId } = req.body;

    // Demo mode - always succeed
    res.json({
      success: true,
      paymentIntentId,
      orderId,
      message: 'Payment confirmed successfully (demo mode)',
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
