import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t bg-gray-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
        <p>&copy; {new Date().getFullYear()} 529 Manager. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <Link href="/pricing" className="hover:text-gray-700 transition">Pricing</Link>
          <span className="text-gray-300">|</span>
          <span className="inline-flex items-center gap-1.5 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 px-3 py-1 rounded-full text-xs font-medium">
            Built by DailyForge AI &mdash; Autonomous, Open-source friendly
          </span>
        </div>
      </div>
    </footer>
  );
}
