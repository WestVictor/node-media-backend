const Flutterwave = require("flutterwave-node-v3");
const flw = new Flutterwave(process.env.FLW_SECRET_KEY);

exports.initiatePayment = async (req, res) => {
  const { amount, email, name } = req.body;
  try {
    const response = await flw.Payment.create({
      tx_ref: Date.now(),
      amount,
      currency: "NGN",
      redirect_url: "http://localhost:3000/payment/verify",
      payment_options: "card",
      customer: { email, name },
      customizations: { title: "Download Media" },
    });
    res.json({ paymentLink: response.data.link });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.verifyPayment = async (req, res) => {
  const transaction_id = req.query.transaction_id;
  try {
    const response = await flw.Transaction.verify({ id: transaction_id });
    if (response.data.status === "successful") {
      res.json({ message: "Payment verified" });
    } else {
      res.json({ message: "Payment failed" });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};