LESSONS["stripe"] = [
    ["Dùng Stripe ở chế độ thử", "Using Stripe in test mode", [
      ["Tạo trang thanh toán", "Creating a checkout page",
        "Khóa `sk_test_` để ở biến môi trường. Giá lấy từ server.",
        "Keep the `sk_test_` key in an environment variable. The price comes from the server.",
        [[`import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
const PRICES = { pen: "price_123", bag: "price_456" };

app.post("/checkout", async (req, res) => {
  const price = PRICES[req.body.item];
  if (!price) return res.status(400).send("Unknown item");
  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: [{ price, quantity: 1 }],
    success_url: "http://localhost:3000/thanks",
    cancel_url: "http://localhost:3000/cart",
  });
  res.redirect(303, session.url);
});`, "", "js"]]],
      ["Xác nhận đã trả tiền", "Confirming payment",
        "Phải đọc body thô thì mới kiểm tra được chữ ký. Một sự kiện có thể tới hai lần, nên ghi nhớ mã đã xử lý.",
        "The raw body is needed to check the signature. An event can arrive twice, so remember the ones you handled.",
        [[`app.post("/webhook", express.raw({ type: "application/json" }), async (req, res) => {
  let event;
  try {
    event = stripe.webhooks.constructEvent(
      req.body, req.headers["stripe-signature"], process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch {
    return res.sendStatus(400);
  }
  if (event.type === "checkout.session.completed") {
    await markPaidOnce(event.id, event.data.object.id);
  }
  res.sendStatus(200);
});`, "", "js"]]],
      ["Thử trên máy mình", "Testing locally",
        "`stripe listen` chuyển webhook về máy bạn. Thẻ thử không trừ tiền thật.",
        "`stripe listen` forwards webhooks to your machine. Test cards move no real money.",
        [[`stripe login
stripe listen --forward-to localhost:3000/webhook
stripe trigger checkout.session.completed`, "", "sh"],
        [`4242 4242 4242 4242   succeeds
4000 0000 0000 9995   declined: insufficient funds
4000 0025 0000 3155   asks for extra authentication`, "", "text"]]]
    ]]
];
