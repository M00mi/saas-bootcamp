# Plan: COD Order Tracker

## One sentence
I help small WhatsApp sellers in Pakistan track orders and
cash-on-delivery payments, so they no longer lose money in
chat messages.

## Who it is for
Solo sellers who take orders on WhatsApp or Instagram and
ship by courier with cash on delivery.

## The MVP does only this
1. Seller signs up and logs in
2. Seller adds an order: customer, phone, items, amount
3. Seller marks the order status: new, shipped, delivered, returned
4. Seller marks payment: pending or received
5. Seller sees a list of unpaid and in-transit orders

## Not in the MVP (later)
- Automatic WhatsApp messages
- Courier integrations
- Reports and charts
- Multiple staff users
- Online payments

## Data (v1)

users: id, email, password_hash, created_at
orders: id, user_id, customer_name, phone, items, amount,
        status, payment, created_at

status values: new, shipped, delivered, returned
payment values: pending, received