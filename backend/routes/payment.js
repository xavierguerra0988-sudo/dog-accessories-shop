const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const Order = require('../models/Order');
const Product = require('../models/Product');
const MercadoPago = require('mercadopago');

MercadoPago.configure({
  access_token: process.env.MERCADO_PAGO_ACCESS_TOKEN,
});

router.post('/create-preference', protect, async (req, res) => {
  try {
    const { items, shippingAddress } = req.body;

    const preferenceItems = items.map(item => ({
      title: item.name,
      unit_price: item.price,
      quantity: item.quantity,
      currency_id: 'MXN',
    }));

    const preference = await MercadoPago.preferences.create({
      items: preferenceItems,
      back_urls: {
        success: `${process.env.FRONTEND_URL || 'http://localhost:3000'}/success`,
        failure: `${process.env.FRONTEND_URL || 'http://localhost:3000'}/failure`,
        pending: `${process.env.FRONTEND_URL || 'http://localhost:3000'}/pending`,
      },
      auto_return: 'approved',
      external_reference: req.user._id.toString(),
    });

    res.json({
      id: preference.body.id,
      init_point: preference.body.init_point,
      sandbox_init_point: preference.body.sandbox_init_point,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/webhook', async (req, res) => {
  try {
    const { data, type } = req.body;

    if (type === 'payment') {
      const payment = await MercadoPago.payment.get(data.id);

      if (payment.body.status === 'approved') {
        const order = await Order.findOne({ paymentId: payment.body.id });
        if (order) {
          order.status = 'paid';
          await order.save();
        }
      }
    }

    res.sendStatus(200);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/confirm', protect, async (req, res) => {
  try {
    const { items, total, paymentId, shippingAddress } = req.body;

    const order = await Order.create({
      user: req.user._id,
      items,
      total,
      status: 'paid',
      paymentId,
      shippingAddress,
    });

    for (const item of items) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stock: -item.quantity },
      });
    }

    res.json({ success: true, order });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
