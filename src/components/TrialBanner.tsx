export default function TrialBanner() {
  return (
    <div className="bg-brand-bg border border-brand/30 rounded-xl p-4 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-4 sm:gap-6">
        <span className="border border-brand text-brand font-semibold text-xs uppercase tracking-wider px-4 py-2 rounded-full whitespace-nowrap">
          Free Trial
        </span>
        <div>
          <p className="text-gray-800 font-medium text-sm sm:text-base">
            Your free access expires on April 28, 2026
          </p>
          <p className="text-brand text-sm">30 days remaining</p>
        </div>
      </div>
      <a
        href="#"
        className="bg-brand hover:bg-brand-dark text-white font-semibold px-6 py-3 rounded-lg text-sm no-underline whitespace-nowrap transition-colors"
      >
        Upgrade to Keep Access
      </a>
    </div>
  );
}
