import Link from "next/link";

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="bg-gradient-to-br from-indigo-600 to-purple-700 text-white py-24 px-6 text-center">
        <h1 className="text-5xl font-extrabold tracking-tight mb-4">529 Manager</h1>
        <p className="text-xl max-w-2xl mx-auto mb-8 opacity-90">Maximize your 529 savings, minimize the stress</p>
        <div className="flex gap-4 justify-center">
          <Link href="/auth" className="bg-white text-indigo-700 font-semibold px-8 py-3 rounded-lg hover:bg-gray-100 transition">
            Get Started Free
          </Link>
          <Link href="/pricing" className="border border-white/50 text-white font-semibold px-8 py-3 rounded-lg hover:bg-white/10 transition">
            View Pricing
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-5xl mx-auto py-20 px-6">
        <h2 className="text-3xl font-bold text-center mb-12">Everything you need</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div key="0" className="bg-white dark:bg-gray-800 rounded-xl border p-6">
            <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900 rounded-lg flex items-center justify-center mb-4">
              <span className="text-indigo-600 dark:text-indigo-400 font-bold">1</span>
            </div>
            <h3 className="font-semibold mb-2">529 savings tracking and management</h3>
            <p className="text-sm text-gray-500">Fully functional and ready to use.</p>
          </div>
          <div key="1" className="bg-white dark:bg-gray-800 rounded-xl border p-6">
            <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900 rounded-lg flex items-center justify-center mb-4">
              <span className="text-indigo-600 dark:text-indigo-400 font-bold">2</span>
            </div>
            <h3 className="font-semibold mb-2">investment advice and guidance</h3>
            <p className="text-sm text-gray-500">Fully functional and ready to use.</p>
          </div>
          <div key="2" className="bg-white dark:bg-gray-800 rounded-xl border p-6">
            <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900 rounded-lg flex items-center justify-center mb-4">
              <span className="text-indigo-600 dark:text-indigo-400 font-bold">3</span>
            </div>
            <h3 className="font-semibold mb-2">tax optimization and penalty avoidance</h3>
            <p className="text-sm text-gray-500">Fully functional and ready to use.</p>
          </div>
          <div key="3" className="bg-white dark:bg-gray-800 rounded-xl border p-6">
            <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900 rounded-lg flex items-center justify-center mb-4">
              <span className="text-indigo-600 dark:text-indigo-400 font-bold">4</span>
            </div>
            <h3 className="font-semibold mb-2">long-term savings planning and goal setting</h3>
            <p className="text-sm text-gray-500">Fully functional and ready to use.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gray-50 dark:bg-gray-900 py-16 text-center px-6">
        <h2 className="text-3xl font-bold mb-4">Ready to start?</h2>
        <p className="text-gray-500 mb-8 max-w-xl mx-auto">
          Join recent college graduates with 529 savings already using 529 Manager.
        </p>
        <Link href="/auth" className="bg-indigo-600 text-white font-semibold px-10 py-3 rounded-lg hover:bg-indigo-700 transition">
          Create Free Account
        </Link>
      </section>
    </div>
  );
}
