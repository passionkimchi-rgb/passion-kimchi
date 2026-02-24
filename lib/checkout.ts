"use client";

import { loadStripe } from "@stripe/stripe-js";
import type { CartItem } from "./use-cart";

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

export const startCheckout = async (cart: CartItem[]) => {
  const response = await fetch("/api/checkout", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      items: cart.map((item) => ({
        name: item.name,
        priceAmount: item.price,
        quantity: item.quantity,
        image: "https://passionkimchi.com/placeholder.jpg",
      })),
    }),
  });

  const session = await response.json();
  const stripeObj = (await stripePromise) as any;
  if (session.id && stripeObj) {
    const { error } = await stripeObj.redirectToCheckout({ sessionId: session.id });
    if (error) {
      throw new Error(error.message || "Stripe checkout error");
    }
  } else {
    throw new Error("Checkout session not created");
  }
};
