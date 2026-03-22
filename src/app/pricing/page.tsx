"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function PricingPage() {
  const [loading, setLoading] = useState(false);

  const handleUpgrade = async () => {
    setLoading(true);
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      window.location.href = "/auth";
      return;
    }

    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId: user.id,
        email: user.email,
        priceId: process.env.NEXT_PUBLIC_STRIPE_PRICE_ID || "",
      }),
    });

    const data = await res.json();
    if (data.url) {
      window.location.href = data.url;
    } else {
      alert("Error creating checkout session");
    }
    setLoading(false);
  };

  return (
    <div className="max-w-5xl mx-auto py-20 px-6">
      <h1 className="text-4xl font-bold text-center mb-4">Simple, transparent pricing</h1>
      <p className="text-center text-gray-500 mb-12">Start free, upgrade when you need more.</p>

      <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
        {/* Free Plan */}
        <div className="rounded-2xl border border-gray-200 dark:border-gray-700 p-8 flex flex-col">
          <h2 className="text-2xl font-bold mb-2">Free</h2>
          <p className="text-4xl font-extrabold mb-1">$0 <span className="text-base font-normal text-gray-500">forever</span></p>
          <ul className="mt-6 mb-8 space-y-3 flex-1">
            <li className="flex items-center gap-2 text-sm"><span className="text-green-500">&#10003;</span> Core features</li>
            <li className="flex items-center gap-2 text-sm"><span className="text-green-500">&#10003;</span> Community support</li>
            <li className="flex items-center gap-2 text-sm"><span className="text-green-500">&#10003;</span> Basic usage limits</li>
          </ul>
          <a href="/auth" className="block text-center font-semibold py-3 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition">
            Get Started
          </a>
        </div>

        {/* Premium Plan */}
        <div className="rounded-2xl border-2 border-indigo-500 p-8 flex flex-col shadow-lg shadow-indigo-100 dark:shadow-indigo-900/30">
          <div className="flex items-center gap-2 mb-2">
            <h2 className="text-2xl font-bold">Premium</h2>
            <span className="bg-indigo-100 dark:bg-indigo-900 text-indigo-600 dark:text-indigo-400 text-xs font-bold px-2 py-1 rounded-full">7-DAY TRIAL</span>
          </div>
          <p className="text-4xl font-extrabold mb-1">$9.99 <span className="text-base font-normal text-gray-500">/month</span></p>
          <ul className="mt-6 mb-8 space-y-3 flex-1">
            <li className="flex items-center gap-2 text-sm"><span className="text-green-500">&#10003;</span> Everything in Free</li>
            <li className="flex items-center gap-2 text-sm"><span className="text-green-500">&#10003;</span> Unlimited usage</li>
            <li className="flex items-center gap-2 text-sm"><span className="text-green-500">&#10003;</span> Priority support</li>
            <li className="flex items-center gap-2 text-sm"><span className="text-green-500">&#10003;</span> Advanced analytics</li>
            <li className="flex items-center gap-2 text-sm"><span className="text-green-500">&#10003;</span> API access</li>
          </ul>
          <button
            onClick={handleUpgrade}
            disabled={loading}
            className="block w-full text-center font-semibold py-3 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition disabled:opacity-50"
          >
            {loading ? "Redirecting to Stripe..." : "Start Free Trial"}
          </button>
        </div>
      </div>

      <p className="text-center text-sm text-gray-400 mt-8">
        Secure payment via Stripe. Cancel anytime. No hidden fees.
      </p>
    </div>
  );
}
