import { Link } from "../router.jsx";

export default function StickyNav() {
  return (
    <nav
      className="sticky top-0 z-50 bg-gray-800/80 backdrop-blur-md border-b border-gray-700/50"
      data-oid="lygtyp2"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" data-oid="e563etu">
        <div className="flex justify-between items-center h-16 min-w-0" data-oid="ai4ya-t">
          <Link
            className="flex items-center space-x-2 flex-shrink-0 hover:opacity-80 transition-opacity"
            data-oid="67hyet8"
            href="/"
          >
            <img
              src="/site-assets/5eebbe1223d3cdc0742c.svg"
              alt="Bass OS Logo"
              className="w-8 h-8 flex-shrink-0"
              data-oid="jgviyqv"
             />
            <span className="text-lg xl:text-xl font-semibold text-white whitespace-nowrap" data-oid="xkyno7n">
              Bass OS
            </span>
          </Link>
          <div className="hidden foldable:flex space-x-6 xl:space-x-8" data-oid=".ls6f2t">
            <Link
              className="text-gray-300 hover:text-white transition-colors whitespace-nowrap"
              data-oid="53ykr.u"
              href="/#features"
            >
              Features
            </Link>
            <Link
              className="text-gray-300 hover:text-white transition-colors whitespace-nowrap"
              data-oid="olt59ha"
              href="/support"
            >
              Support
            </Link>
            <Link
              className="text-gray-300 hover:text-white transition-colors whitespace-nowrap"
              data-oid="r.p7d6w"
              href="/addons"
            >
              Addons
            </Link>
            <Link
              className="text-gray-300 hover:text-white transition-colors whitespace-nowrap"
              data-oid="l__.yoo"
              href="/licensing"
            >
              Licensing
            </Link>
            <Link
              className="text-gray-300 hover:text-white transition-colors whitespace-nowrap"
              data-oid="1bwh5mo"
              href="/support#contact"
            >
              Contact
            </Link>
          </div>
          <div className="hidden foldable:flex space-x-3 xl:space-x-4" data-oid="ezerclf">
            <a
              className="px-3 xl:px-4 py-2 border border-gray-600 text-white rounded hover:bg-gray-700 transition-colors text-sm xl:text-base whitespace-nowrap"
              data-oid="u07t979"
              href="https://bassos.navotpala.tech/login"
            >
              My Downloads
            </a>
            <Link
              className="px-3 xl:px-4 py-2 bg-cyan-500 text-white rounded hover:bg-cyan-600 transition-colors text-sm xl:text-base whitespace-nowrap"
              data-oid="79tg.1n"
              href="/#downloads"
            >
              Downloads
            </Link>
          </div>
          <div className="foldable:hidden" data-oid="bqjxtfw">
            <button
              className="text-gray-300 hover:text-white p-2 rounded-md transition-colors"
              aria-label="Toggle mobile menu"
              data-oid="7af7-lt"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-oid="l41vqe3">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                  data-oid="omu07_m"
                 />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
