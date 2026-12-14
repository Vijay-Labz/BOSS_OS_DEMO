import { Link } from "../router.jsx";

const textGray400Data = [
  {"href1": "https://www.youtube.com/@NavotpalaTech", "title1": "YouTube", "oid1": "hcbyb2y", "oid2": "xtd9072", "d1": "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z", "oid3": "w24aiq6"},
  {"href1": "https://x.com/NavotpalaTech", "title1": "X (Twitter)", "oid1": "w6t84us", "oid2": "wggmn:d", "d1": "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z", "oid3": "dyw:7h8"},
  {"href1": "https://t.me/navotpala", "title1": "Telegram", "oid1": "tg_link_01", "oid2": "tg_icon_01", "d1": "M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z", "oid3": "tg_path_01"},
];

function TextGray400({ href1, title1, oid1, oid2, d1, oid3 }) {
  return (
    <a
      href={href1}
      target="_blank"
      rel="noopener noreferrer"
      className="text-gray-400 hover:text-cyan-400 transition-colors"
      title={title1}
      data-oid={oid1}
    >
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true" data-oid={oid2}>
        <path d={d1} data-oid={oid3} />
      </svg>
    </a>
  );
}

export default function BgGray800Footer() {
  return (
    <footer className="bg-gray-800 py-12 px-4 overflow-hidden" data-oid="8_rwmqo">
      <div className="max-w-6xl mx-auto" data-oid="cmbxl:7">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8" data-oid="yde4vxr">
          <div data-oid="sgi:_tg">
            <h3 className="text-lg font-semibold mb-4" data-oid="hds_s74">
              Main
            </h3>
            <ul className="space-y-2 text-gray-400" data-oid="tcp0u5l">
              <li data-oid="zc6l61u">
                <Link className="hover:text-cyan-400 transition-colors" data-oid="eop122d" href="/#features">
                  Features
                </Link>
              </li>
              <li data-oid="_95vmx_">
                <Link className="hover:text-cyan-400 transition-colors" data-oid="3vnvsdw" href="/#downloads">
                  Downloads
                </Link>
              </li>
              <li data-oid="g47ye0s">
                <Link
                  className="hover:text-cyan-400 transition-colors"
                  data-oid="_fdbrvd"
                  href="/support#contact"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div data-oid="4qxdmuz">
            <h3 className="text-lg font-semibold mb-4" data-oid="hm6n4rt">
              Builds
            </h3>
            <ul className="space-y-2 text-gray-400" data-oid="p99rs3x">
              <li data-oid="v9vxyja">
                <Link className="hover:text-cyan-400 transition-colors" data-oid="xbb:w:a" href="/#downloads">
                  OS
                </Link>
              </li>
              <li data-oid="nk1nb11">
                <Link className="hover:text-cyan-400 transition-colors" data-oid="i3eb6as" href="/addons">
                  Addons
                </Link>
              </li>
            </ul>
          </div>
          <div data-oid="47::-ht">
            <div className="flex items-center space-x-2 mb-4" data-oid="dgh1u2q">
              <img
                src="/site-assets/5eebbe1223d3cdc0742c.svg"
                alt="Bass OS Logo"
                className="w-6 h-6"
                data-oid="8psqjlx"
               />
              <h3 className="text-lg font-semibold" data-oid="z78-_wf">
                Bass OS
              </h3>
            </div>
            <p className="text-gray-400 text-sm break-words" data-oid="yslqk6t">
              Bass (Bass OS / Bass Toolkit and the Bass Toolkit Addons listed on this site) are all products of Navotpala Tech.
            </p>
          </div>
          <div data-oid="axk40ov">
            <h3 className="text-lg font-semibold mb-4" data-oid="p5w1xy:">
              Follow us
            </h3>
            <div className="flex flex-wrap gap-4" data-oid="u5xe0wo">
              <a
                href="https://www.linkedin.com/company/navotpala-tech/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-cyan-400 transition-colors"
                title="LinkedIn"
                data-oid=".icfa-q"
              >
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  data-oid="6lr3lcf"
                >
                  <path
                    d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
                    data-oid="547wqrb"
                   />
                </svg>
              </a>
              <a
                href={"https://www.facebook.com/profile.php?id=61565088901532&mibextid=ZbWKwL"}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-cyan-400 transition-colors"
                title="Facebook"
                data-oid="gjk5btb"
              >
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  data-oid="5r.l9rz"
                >
                  <path
                    fillRule="evenodd"
                    d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
                    clipRule="evenodd"
                    data-oid="8901.p:"
                   />
                </svg>
              </a>
              <a
                href="https://github.com/Bliss-Bass"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-cyan-400 transition-colors"
                title="GitHub"
                data-oid=".ts4hbw"
              >
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  data-oid="1.fu63b"
                >
                  <path
                    fillRule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                    clipRule="evenodd"
                    data-oid="wpxhnvg"
                   />
                </svg>
              </a>
              {textGray400Data.map((item, index) => (
                <TextGray400 key={index} {...item} />
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400" data-oid="qjfmfig">
          <p data-oid="t66ahkl">
            © Copyright 2025 Navotpala Tech - All rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
