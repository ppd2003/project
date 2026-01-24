import Order from "../models/Order.js"
import Product from "../models/Product.js";
import Stripe from "stripe";
import dotenv from "dotenv";
import User from "../models/User.js"
dotenv.config();


//Place Order COD : /api/order/cod
export const placeOrder = async (req, res) => {
  try {
    const { items, address } = req.body;   // ❌ no userId here
    const userId = req.user._id;           // ✅ from auth

    if (!address || items.length === 0) {
      return res.json({ success: false, message: "Invalid data" });
    }

    let amount = await items.reduce(async (acc, item) => {
      const product = await Product.findById(item.product);
      return (await acc) + product.offerPrice * item.quantity;
    }, 0);

    amount += Math.floor(amount * 0.02);

    await Order.create({
      userId,
      items,
      amount,
      address,
      paymentType: "COD"
    });

    return res.json({ success: true, message: "Order Placed Successfully" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};


//Place Order Stripe : /api/order/stripe

export const placeOrderStripe = async (req, res) => {
    try {
        const { items, address } = req.body;
        const userId = req.user._id;   // ✅ ONLY source of userId
        const { origin } = req.headers;

        if (!address || items.length === 0) {
            return res.json({ success: false, message: "Invalid data" })
        }

        let productData = [];


        //calculate amount  using Items
        let amount = await items.reduce(async (acc, item) => {
            const product = await Product.findById(item.product);
            productData.push({
                name: product.name,
                price: product.price,
                quantity: item.quantity
            })
            return (await acc) + product.offerPrice * item.quantity;

        }, 0)

        //ADD Tax charges(2%)
        amount += Math.floor(amount * 0.02);

        const order = await Order.create({
            userId,
            items,
            amount,
            address,
            paymentType: "Online",
        });


        // Stripe GateWay Initialize
        const stripeInstance = new Stripe(process.env.STRIPE_SECRET_KEY)

        // Create line items  for stripe
        const line_items = productData.map((item) => {
            return {
                price_data: {
                    currency: 'usd',
                    product_data: {
                        name: item.name,
                    },
                    unit_amount: Math.floor((item.price * 1.02) * 100)
                },
                quantity: item.quantity,

            }
        })

        // Create session
        const session = await stripeInstance.checkout.sessions.create({
            line_items,
            mode: "payment",
            success_url: `${origin}/loader?next=my-orders`,
            cancel_url: `${origin}/cart`,
            metadata: {
                orderId: order._id.toString(),
                userId: userId.toString(),
            }
        })

        return res.json({ success: true, url: session.url });

    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}

// Stripe Webhooks to verify  Payments Action  : /stripe
export const stripeWebhooks = async (request, Response) => {

    // Stripe GateWay Initialize
    const stripeInstance = new Stripe(process.env.STRIPE_SECRET_KEY)

    const sig = request.headers["stripe-signature"];
    let event;

    try {
        event = stripeInstance.webhooks.constructEvent(
            request.body,
            sig,
            process.env.STRIPE_WEBHOOK_SECRET
        )
    } catch (error) {
        Response.status(400).send(`WebHook Error: ${error.message}`)
    }

    // Handle Event
    switch (event.type) {

        case "payment_intent.succeeded": {
            const paymentIntent = event.data.object;
            const paymentIntentId = paymentIntent.id;

            // Getting Session Metadata
            const session = stripeInstance.checkout.sessions.list({
                payment_intent: paymentIntentId,
            })

            const { orderId, userId } = session.data[0].metadata;
            // Mark PayMent As Paid
            await Order.findByIdAndUpdate(orderId, { isPaid: true })

            // Clear User Cart
            await User.findByIdAndUpdate(userId, { cartItems: {} });
            break;
        }

        case "payment_intent.payment_failed": {
            const paymentIntent = event.data.object;
            const paymentIntentId = paymentIntent.id;

            // Getting Session Metadata
            const session = new stripeInstance.checkout.sessions.list({
                payment_intent: paymentIntentId,
            })

            const { orderId } = session.data[0].metadata;
            await Order.findByIdAndDelete(orderId);
            break;
        }

        default:
            console.error(`Unhandled Event Type ${event.type}`)
            break;
    }
    Response.json({ received: true })
}

//Get Order by UserId : /api/order/user
export const getUserOrder = async (req, res) => {

    try {
         const userId = req.user._id;  
        const orders = await Order.find({
            userId,
            $or: [{ paymentType: "COD" }, { isPaid: true }]
        }).populate("items.product address").sort({ createdAt: -1 });
        res.json({ success: true, orders })

    } catch (error) {
        res.json({ success: false, message: error.message })
    }
    console.log("REQ USER:", req.user);

}

//Get All Orders ( for Seller/ Admin): /api/order/seller
export const getAllOrder = async (req, res) => {
    try {

        const orders = await Order.find({
            $or: [{ paymentType: "COD" }, { isPaid: true }]
        }).populate("items.product address").sort({ createdAt: -1 });
        res.json({ success: true, orders })
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}

