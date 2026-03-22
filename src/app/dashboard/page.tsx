"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState("529_savings_tracking");
  const [isPremium, setIsPremium] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const init = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.push("/auth");
        return;
      }
      setUser(user);

      // Load user data
      const { data: userData } = await supabase
        .from("user_data")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });
      if (userData) setItems(userData);

      // Check subscription
      const { data: subs } = await supabase
        .from("subscriptions")
        .select("status")
        .eq("user_id", user.id)
        .eq("status", "active");
      if (subs && subs.length > 0) setIsPremium(true);

      setLoading(false);
    };
    init();
  }, [router]);

  const handleAdd = async (type: string) => {
    if (!user) return;
    const title = prompt("Enter a title:");
    if (!title) return;
    const description = prompt("Enter a description (optional):") || "";

    const { data, error } = await supabase
      .from("user_data")
      .insert({
        user_id: user.id,
        type,
        title,
        content: { description },
      })
      .select()
      .single();

    if (data) setItems([data, ...items]);
    if (error) alert("Error: " + error.message);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this item?")) return;
    await supabase.from("user_data").delete().eq("id", id);
    setItems(items.filter(i => i.id !== id));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin h-8 w-8 border-4 border-indigo-500 border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto py-8 px-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold">529 Manager</h1>
          <p className="text-gray-500 text-sm">Welcome, {user?.email}</p>
        </div>
        <div className="flex items-center gap-3">
          {isPremium ? (
            <span className="bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 px-3 py-1 rounded-full text-xs font-bold">PREMIUM</span>
          ) : (
            <a href="/pricing" className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-indigo-700 transition">Upgrade</a>
          )}
          <button onClick={async () => { await supabase.auth.signOut(); router.push("/"); }} className="text-sm text-gray-500 hover:text-gray-700">Sign out</button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white dark:bg-gray-800 rounded-xl border p-4">
          <p className="text-2xl font-bold">{items.length}</p>
          <p className="text-sm text-gray-500">Total Items</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl border p-4">
          <p className="text-2xl font-bold">{items.filter(i => {const d = new Date(i.created_at); const now = new Date(); return d.toDateString() === now.toDateString();}).length}</p>
          <p className="text-sm text-gray-500">Added Today</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl border p-4">
          <p className="text-2xl font-bold">{new Set(items.map(i => i.type)).size}</p>
          <p className="text-sm text-gray-500">Categories</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl border p-4">
          <p className="text-2xl font-bold">{isPremium ? "Pro" : "Free"}</p>
          <p className="text-sm text-gray-500">Plan</p>
        </div>
      </div>

      {/* Upgrade Banner */}
      {!isPremium && (
        <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl p-4 mb-8 flex items-center justify-between text-white">
          <div>
            <p className="font-semibold">Unlock all features</p>
            <p className="text-sm opacity-90">7-day free trial, cancel anytime</p>
          </div>
          <a href="/pricing" className="bg-white text-indigo-600 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-gray-100 transition">Start Trial</a>
        </div>
      )}

      {/* Feature Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
            <button key="529_savings_tracking" onClick={() => setActiveTab("529_savings_tracking")} className={`px-4 py-2 rounded-lg text-sm font-medium transition ${activeTab === "529_savings_tracking" ? "bg-indigo-600 text-white" : "bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700"}`}>529 savings tracking and management</button>
            <button key="investment_advice_an" onClick={() => setActiveTab("investment_advice_an")} className={`px-4 py-2 rounded-lg text-sm font-medium transition ${activeTab === "investment_advice_an" ? "bg-indigo-600 text-white" : "bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700"}`}>investment advice and guidance</button>
            <button key="tax_optimization_and" onClick={() => setActiveTab("tax_optimization_and")} className={`px-4 py-2 rounded-lg text-sm font-medium transition ${activeTab === "tax_optimization_and" ? "bg-indigo-600 text-white" : "bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700"}`}>tax optimization and penalty avoidance</button>
            <button key="long_term_savings_pl" onClick={() => setActiveTab("long_term_savings_pl")} className={`px-4 py-2 rounded-lg text-sm font-medium transition ${activeTab === "long_term_savings_pl" ? "bg-indigo-600 text-white" : "bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700"}`}>long-term savings planning and goal setting</button>
      </div>

      {/* Feature Panels */}
      <div className="min-h-[300px]">
          {activeTab === "529_savings_tracking" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold">529 savings tracking and management</h2>
                <button onClick={() => handleAdd("529_savings_tracking")} className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-indigo-700 transition">+ Add New</button>
              </div>
              {items.filter(i => i.type === "529_savings_tracking").length === 0 && (
                <div className="text-center py-12 text-gray-400">
                  <p className="text-lg mb-2">No items yet</p>
                  <p className="text-sm">Click "+ Add New" to create your first entry.</p>
                </div>
              )}
              <div className="grid gap-4">
                {items.filter(i => i.type === "529_savings_tracking").map(item => (
                  <div key={item.id} className="bg-white dark:bg-gray-800 rounded-xl border p-4 flex items-center justify-between">
                    <div>
                      <h3 className="font-medium">{item.title || "Untitled"}</h3>
                      <p className="text-sm text-gray-500">{item.content?.description || "No description"}</p>
                      <p className="text-xs text-gray-400 mt-1">{new Date(item.created_at).toLocaleDateString()}</p>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => handleDelete(item.id)} className="text-red-500 hover:text-red-600 text-sm">Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          {activeTab === "investment_advice_an" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold">investment advice and guidance</h2>
                <button onClick={() => handleAdd("investment_advice_an")} className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-indigo-700 transition">+ Add New</button>
              </div>
              {items.filter(i => i.type === "investment_advice_an").length === 0 && (
                <div className="text-center py-12 text-gray-400">
                  <p className="text-lg mb-2">No items yet</p>
                  <p className="text-sm">Click "+ Add New" to create your first entry.</p>
                </div>
              )}
              <div className="grid gap-4">
                {items.filter(i => i.type === "investment_advice_an").map(item => (
                  <div key={item.id} className="bg-white dark:bg-gray-800 rounded-xl border p-4 flex items-center justify-between">
                    <div>
                      <h3 className="font-medium">{item.title || "Untitled"}</h3>
                      <p className="text-sm text-gray-500">{item.content?.description || "No description"}</p>
                      <p className="text-xs text-gray-400 mt-1">{new Date(item.created_at).toLocaleDateString()}</p>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => handleDelete(item.id)} className="text-red-500 hover:text-red-600 text-sm">Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          {activeTab === "tax_optimization_and" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold">tax optimization and penalty avoidance</h2>
                <button onClick={() => handleAdd("tax_optimization_and")} className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-indigo-700 transition">+ Add New</button>
              </div>
              {items.filter(i => i.type === "tax_optimization_and").length === 0 && (
                <div className="text-center py-12 text-gray-400">
                  <p className="text-lg mb-2">No items yet</p>
                  <p className="text-sm">Click "+ Add New" to create your first entry.</p>
                </div>
              )}
              <div className="grid gap-4">
                {items.filter(i => i.type === "tax_optimization_and").map(item => (
                  <div key={item.id} className="bg-white dark:bg-gray-800 rounded-xl border p-4 flex items-center justify-between">
                    <div>
                      <h3 className="font-medium">{item.title || "Untitled"}</h3>
                      <p className="text-sm text-gray-500">{item.content?.description || "No description"}</p>
                      <p className="text-xs text-gray-400 mt-1">{new Date(item.created_at).toLocaleDateString()}</p>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => handleDelete(item.id)} className="text-red-500 hover:text-red-600 text-sm">Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          {activeTab === "long_term_savings_pl" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold">long-term savings planning and goal setting</h2>
                <button onClick={() => handleAdd("long_term_savings_pl")} className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-indigo-700 transition">+ Add New</button>
              </div>
              {items.filter(i => i.type === "long_term_savings_pl").length === 0 && (
                <div className="text-center py-12 text-gray-400">
                  <p className="text-lg mb-2">No items yet</p>
                  <p className="text-sm">Click "+ Add New" to create your first entry.</p>
                </div>
              )}
              <div className="grid gap-4">
                {items.filter(i => i.type === "long_term_savings_pl").map(item => (
                  <div key={item.id} className="bg-white dark:bg-gray-800 rounded-xl border p-4 flex items-center justify-between">
                    <div>
                      <h3 className="font-medium">{item.title || "Untitled"}</h3>
                      <p className="text-sm text-gray-500">{item.content?.description || "No description"}</p>
                      <p className="text-xs text-gray-400 mt-1">{new Date(item.created_at).toLocaleDateString()}</p>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => handleDelete(item.id)} className="text-red-500 hover:text-red-600 text-sm">Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
      </div>
    </div>
  );
}
