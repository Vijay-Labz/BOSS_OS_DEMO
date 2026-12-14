import { Link, PageFrame, ShadowHost, ShadowTree } from "../../router.jsx";
import Grid from "./Grid.jsx";
import Grid2 from "./Grid2.jsx";
import Grid3 from "./Grid3.jsx";
import StickyNav from "../../components/StickyNav.jsx";

const meta = {
  "title": "Add-ons & Extensions | Bass OS",
  "html": {
    "lang": "en",
    "class": "overflow-x-hidden",
    "data-oid": "n0zy916"
  },
  "body": {
    "class": "overflow-x-hidden",
    "data-oid": "_9t0dnn"
  },
  "styles": [
    {
      "href": "/css/e17d5bea5128d09b.css",
      "media": ""
    },
    {
      "href": "/css/6edcfad6413c65cd.css",
      "media": ""
    }
  ]
};

const textGray400Data = [
  {"href1": "http://www.youtube.com/@NavotpalaTech", "title1": "YouTube", "oid1": "hcbyb2y", "oid2": "xtd9072", "d1": "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z", "oid3": "w24aiq6"},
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

export default function AddonsPage() {
  return (
    <PageFrame meta={meta}>
      <div hidden />
      <div className="min-h-screen bg-gray-900 text-white flex flex-col" data-oid="jko:etx">
        <StickyNav />
        <main className="flex-1" data-oid="kp:-rvk">
          <section
            className="py-16 px-4 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900"
            data-oid="e.ln.og"
          >
            <div className="max-w-6xl mx-auto text-center" data-oid="rx08inj">
              <h1 className="text-4xl md:text-5xl font-light mb-6" data-oid="t7cdwd.">
                Bass Addons
              </h1>
              <p className="text-xl text-gray-300 mb-6 max-w-4xl mx-auto" data-oid=":o5j6j7">
                {" Bass OS offers a growing library of add-ons for both the x86-64 & arm/arm64 versions, making it easy to tailor your Android-based OS to any hardware or use case. With lots of add-ons to choose from, and more added regularly, you can enhance security, add branding, enable hardware support, and boost productivity effortlessly. "}
              </p>
              <p className="text-lg text-gray-400 mb-6 max-w-3xl mx-auto" data-oid="2ftydv1">
                {" Explore the ever-expanding add-on library below and build the perfect OS for your needs. "}
              </p>
              <div
                className="bg-cyan-900/30 border border-cyan-500/30 rounded-lg p-6 max-w-4xl mx-auto"
                data-oid="g5dkbud"
              >
                <div className="flex items-center justify-center mb-2" data-oid="5mru8-.">
                  <div className="w-6 h-6 text-cyan-400 mr-3 relative" data-oid="m2scuoc">
                    <svg viewBox="0 0 64 64" className="w-full h-full" data-oid="wgfihra">
                      <g data-oid=".j2ok0h">
                        <path
                          d="M20 12 L28 20 L26 22 L18 14 L16 16 L24 24 L22 26 L14 18 L12 20 L20 28 L18 30 L8 20 L10 18 L12 16 L14 14 L16 12 L18 10 L20 12 Z"
                          fill="currentColor"
                          opacity="0.8"
                          data-oid="m3095:p"
                        >
                          <animateTransform
                            attributeName="transform"
                            type="rotate"
                            values="0 20 20;15 20 20;0 20 20"
                            dur="3s"
                            repeatCount="indefinite"
                            data-oid="mzp63c."
                           />
                        </path>
                      </g>
                      <g data-oid="kju_h0o">
                        <rect
                          x="38"
                          y="10"
                          width="3"
                          height="20"
                          fill="currentColor"
                          opacity="0.7"
                          rx="1.5"
                          data-oid="z7gia7z"
                         />
                        <rect
                          x="36"
                          y="30"
                          width="7"
                          height="8"
                          fill="currentColor"
                          opacity="0.9"
                          rx="2"
                          data-oid="hj_bi94"
                         />
                        <animateTransform
                          attributeName="transform"
                          type="translate"
                          values="0 0;0 -2;0 0"
                          dur="2s"
                          repeatCount="indefinite"
                          data-oid="ot04z.0"
                         />
                      </g>
                      <g data-oid="2za3dp6">
                        <circle
                          cx="48"
                          cy="48"
                          r="8"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          opacity="0.6"
                          data-oid="3xmijmq"
                         />
                        <rect
                          x="47"
                          y="38"
                          width="2"
                          height="4"
                          fill="currentColor"
                          opacity="0.6"
                          transform="rotate(0 48 48)"
                          data-oid="0k4bqbz"
                         />
                        <rect
                          x="47"
                          y="38"
                          width="2"
                          height="4"
                          fill="currentColor"
                          opacity="0.6"
                          transform="rotate(45 48 48)"
                          data-oid="0k4bqbz"
                         />
                        <rect
                          x="47"
                          y="38"
                          width="2"
                          height="4"
                          fill="currentColor"
                          opacity="0.6"
                          transform="rotate(90 48 48)"
                          data-oid="0k4bqbz"
                         />
                        <rect
                          x="47"
                          y="38"
                          width="2"
                          height="4"
                          fill="currentColor"
                          opacity="0.6"
                          transform="rotate(135 48 48)"
                          data-oid="0k4bqbz"
                         />
                        <rect
                          x="47"
                          y="38"
                          width="2"
                          height="4"
                          fill="currentColor"
                          opacity="0.6"
                          transform="rotate(180 48 48)"
                          data-oid="0k4bqbz"
                         />
                        <rect
                          x="47"
                          y="38"
                          width="2"
                          height="4"
                          fill="currentColor"
                          opacity="0.6"
                          transform="rotate(225 48 48)"
                          data-oid="0k4bqbz"
                         />
                        <rect
                          x="47"
                          y="38"
                          width="2"
                          height="4"
                          fill="currentColor"
                          opacity="0.6"
                          transform="rotate(270 48 48)"
                          data-oid="0k4bqbz"
                         />
                        <rect
                          x="47"
                          y="38"
                          width="2"
                          height="4"
                          fill="currentColor"
                          opacity="0.6"
                          transform="rotate(315 48 48)"
                          data-oid="0k4bqbz"
                         />
                        <circle cx="48" cy="48" r="3" fill="currentColor" opacity="0.8" data-oid="i0uk5fb" />
                        <animateTransform
                          attributeName="transform"
                          type="rotate"
                          values="0 48 48;360 48 48"
                          dur="4s"
                          repeatCount="indefinite"
                          data-oid="4u9kdxg"
                         />
                      </g>
                      <g data-oid="8fwkjim">
                        <circle
                          cx="16"
                          cy="48"
                          r="5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          opacity="0.5"
                          data-oid="7f501wz"
                         />
                        <rect
                          x="15.5"
                          y="42"
                          width="1"
                          height="2"
                          fill="currentColor"
                          opacity="0.5"
                          transform="rotate(0 16 48)"
                          data-oid="k-55ytl"
                         />
                        <rect
                          x="15.5"
                          y="42"
                          width="1"
                          height="2"
                          fill="currentColor"
                          opacity="0.5"
                          transform="rotate(60 16 48)"
                          data-oid="k-55ytl"
                         />
                        <rect
                          x="15.5"
                          y="42"
                          width="1"
                          height="2"
                          fill="currentColor"
                          opacity="0.5"
                          transform="rotate(120 16 48)"
                          data-oid="k-55ytl"
                         />
                        <rect
                          x="15.5"
                          y="42"
                          width="1"
                          height="2"
                          fill="currentColor"
                          opacity="0.5"
                          transform="rotate(180 16 48)"
                          data-oid="k-55ytl"
                         />
                        <rect
                          x="15.5"
                          y="42"
                          width="1"
                          height="2"
                          fill="currentColor"
                          opacity="0.5"
                          transform="rotate(240 16 48)"
                          data-oid="k-55ytl"
                         />
                        <rect
                          x="15.5"
                          y="42"
                          width="1"
                          height="2"
                          fill="currentColor"
                          opacity="0.5"
                          transform="rotate(300 16 48)"
                          data-oid="k-55ytl"
                         />
                        <circle cx="16" cy="48" r="2" fill="currentColor" opacity="0.7" data-oid=".r-9hmn" />
                        <animateTransform
                          attributeName="transform"
                          type="rotate"
                          values="360 16 48;0 16 48"
                          dur="3s"
                          repeatCount="indefinite"
                          data-oid="w56gxi1"
                         />
                      </g>
                      <g opacity="0.4" data-oid="frjl5pm">
                        <circle cx="52" cy="16" r="1" fill="currentColor" data-oid="pfw65ae">
                          <animate
                            attributeName="opacity"
                            values="0;1;0"
                            dur="1.5s"
                            repeatCount="indefinite"
                            begin="0s"
                            data-oid="ta.c--1"
                           />
                        </circle>
                        <circle cx="12" cy="32" r="1" fill="currentColor" data-oid="n355rci">
                          <animate
                            attributeName="opacity"
                            values="0;1;0"
                            dur="1.5s"
                            repeatCount="indefinite"
                            begin="0.5s"
                            data-oid="2kk1vvb"
                           />
                        </circle>
                        <circle cx="32" cy="52" r="1" fill="currentColor" data-oid="soudi:1">
                          <animate
                            attributeName="opacity"
                            values="0;1;0"
                            dur="1.5s"
                            repeatCount="indefinite"
                            begin="1s"
                            data-oid=":q3dl03"
                           />
                        </circle>
                      </g>
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-cyan-400" data-oid="i.vd250">
                    {" Custom Build Services Required "}
                  </h3>
                </div>
                <p className="text-gray-300 text-sm" data-oid="uvy89jh">
                  {" All Bass Addons require our exclusive custom build services. These specialized features are integrated directly into your Bass OS build, providing enterprise-grade functionality that's not available anywhere else. "}
                </p>
              </div>
            </div>
          </section>
          <section className="py-16 px-4 bg-gray-800/50" data-oid="featured-addons-section">
            <div className="max-w-7xl mx-auto" data-oid="featured-addons-container">
              <div className="text-center mb-12" data-oid="featured-addons-header">
                <div className="inline-flex items-center justify-center mb-4" data-oid="rnofwso">
                  <svg
                    className="w-6 h-6 text-yellow-400 mr-2"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    data-oid="0m12un8"
                  >
                    <path
                      d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
                      data-oid="ubso1yw"
                     />
                  </svg>
                  <h2 className="text-3xl font-light text-white" data-oid="s3z-o1o">
                    Featured Addons
                  </h2>
                </div>
                <p className="text-xl text-gray-300 max-w-3xl mx-auto" data-oid=".02-y5c">
                  Hand-picked addons that deliver the most value for your Bass OS build. These popular choices are trusted by our customers.
                </p>
              </div>
              <Grid />
            </div>
          </section>
          <section className="py-16 px-4 bg-gray-800" data-oid="odb1kdk">
            <div className="max-w-7xl mx-auto" data-oid="87sdq-a">
              <div className="text-center mb-12" data-oid="ame1v0n">
                <h2 className="text-3xl font-light mb-4" data-oid="xgg7_9i">
                  Addon Bundles
                </h2>
                <p className="text-xl text-gray-300 max-w-3xl mx-auto" data-oid="enjbstn">
                  Save time and money with our curated addon bundles. Each bundle is designed for specific use cases and includes complementary addons that work together seamlessly.
                </p>
              </div>
              <Grid2 />
            </div>
          </section>
          <section className="py-16 px-4" data-oid="3tlf2ge">
            <div className="max-w-6xl mx-auto" data-oid=".el5rwj">
              <h2 className="text-3xl font-light text-center mb-6" data-oid="p4bvbic">
                Bass Addon Library
              </h2>
              <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto" data-oid="z44eq1.">
                Browse our complete collection of addons. Each addon is custom-integrated into your Bass OS build by our expert team.
              </p>
              <div className="max-w-md mx-auto mb-8" data-oid="m2-kubn">
                <div className="relative" data-oid="aawioxq">
                  <div
                    className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"
                    data-oid="1w59jk1"
                  >
                    <svg
                      className="h-5 w-5 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      data-oid="82mj:8i"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                        data-oid="ziqx3sq"
                       />
                    </svg>
                  </div>
                  <input
                    placeholder="Search addons..."
                    className="block w-full pl-10 pr-3 py-3 border border-gray-600 rounded-lg bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                    data-oid="7zl2-t5"
                    type="text"
                    defaultValue=""
                   />
                </div>
              </div>
              <div className="flex flex-wrap justify-center gap-2 mb-4" data-oid="_2up_:x">
                <button
                  className="px-4 py-2 rounded-lg transition-colors bg-cyan-500 text-white"
                  data-oid="d.8fxqr"
                >
                  All
                </button>
                <button
                  className="px-4 py-2 rounded-lg transition-colors bg-gray-700 text-gray-300 hover:bg-gray-600"
                  data-oid="d.8fxqr"
                >
                  Customization
                </button>
                <button
                  className="px-4 py-2 rounded-lg transition-colors bg-gray-700 text-gray-300 hover:bg-gray-600"
                  data-oid="d.8fxqr"
                >
                  Integration
                </button>
                <button
                  className="px-4 py-2 rounded-lg transition-colors bg-gray-700 text-gray-300 hover:bg-gray-600"
                  data-oid="d.8fxqr"
                >
                  Interface
                </button>
                <button
                  className="px-4 py-2 rounded-lg transition-colors bg-gray-700 text-gray-300 hover:bg-gray-600"
                  data-oid="d.8fxqr"
                >
                  Management
                </button>
                <button
                  className="px-4 py-2 rounded-lg transition-colors bg-gray-700 text-gray-300 hover:bg-gray-600"
                  data-oid="d.8fxqr"
                >
                  Network
                </button>
                <button
                  className="px-4 py-2 rounded-lg transition-colors bg-gray-700 text-gray-300 hover:bg-gray-600"
                  data-oid="d.8fxqr"
                >
                  Remote Access
                </button>
                <button
                  className="px-4 py-2 rounded-lg transition-colors bg-gray-700 text-gray-300 hover:bg-gray-600"
                  data-oid="d.8fxqr"
                >
                  Security
                </button>
                <button
                  className="px-4 py-2 rounded-lg transition-colors bg-gray-700 text-gray-300 hover:bg-gray-600"
                  data-oid="d.8fxqr"
                >
                  System
                </button>
                <button
                  className="px-4 py-2 rounded-lg transition-colors bg-gray-700 text-gray-300 hover:bg-gray-600"
                  data-oid="d.8fxqr"
                >
                  Updates
                </button>
              </div>
              <div className="text-center text-gray-400 text-sm mb-4" data-oid="6uixjml">
                <p data-oid="38f2t3l">
                  Showing all 78 addons
                </p>
              </div>
            </div>
          </section>
          <section className="py-16 px-4" data-oid="7:s.91s">
            <div className="max-w-7xl mx-auto" data-oid=".ryd74t">
              <Grid3 />
            </div>
          </section>
          <section className="py-16 px-4 bg-gray-900" data-oid="e63f448">
            <div className="max-w-4xl mx-auto text-center" data-oid="vv7rpsi">
              <h2 className="text-3xl font-light mb-6" data-oid="ux7wn1t">
                Looking For More?
              </h2>
              <p className="text-xl text-gray-300 mb-8" data-oid="qlgd2:n">
                We love a good challenge, so if you have a need for something you haven't found out there yet, let us know and we can help.
              </p>
              <Link
                className="inline-block px-8 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors font-medium shadow-lg"
                data-oid="mkp8iaq"
                href="/support"
              >
                Contact Us
              </Link>
            </div>
          </section>
          <section className="py-16 px-4 bg-gray-800" data-oid="_5l.yvf">
            <div className="max-w-6xl mx-auto" data-oid="tlto-oc">
              <div className="text-center mb-12" data-oid="eaz9p6r">
                <h2 className="text-3xl font-light mb-4" data-oid="gbyp.z5">
                  Implementation Timeline
                </h2>
                <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-6" data-oid="o25vuh8">
                  See how your custom Bass OS build comes together from consultation to delivery
                </p>
                <button
                  className="px-6 py-3 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600 transition-colors font-medium"
                  data-oid="achs60a"
                >
                  View Implementation Timeline
                </button>
              </div>
            </div>
          </section>
          <section className="py-16 px-4" data-oid="skewlhk">
            <div className="max-w-6xl mx-auto" data-oid="suens2i">
              <div
                className="bg-gradient-to-r from-yellow-900/50 to-orange-900/50 p-8 rounded-lg border border-yellow-500/30"
                data-oid="n3rji7l"
              >
                <h3 className="text-2xl font-light mb-6" data-oid="fb5p0mp">
                  Bass Customization Service
                </h3>
                <div className="grid md:grid-cols-2 gap-6 mb-8" data-oid="n8zq-9m">
                  <div data-oid="rvet28h">
                    <h4 className="font-semibold mb-3" data-oid="hg3pe61">
                      What's Included:
                    </h4>
                    <ul className="space-y-2 text-gray-300 text-sm mb-4" data-oid="s9hoc_p">
                      <li data-oid="cf9us7n">
                        • Source code cloning and setup
                      </li>
                      <li data-oid="g.7r4:8">
                        • Signature generation and compilation
                      </li>
                      <li data-oid="de1m4_8">
                        • Secure storage and version control
                      </li>
                      <li data-oid="vvh0wyd">
                        • Access to free Bass Addons
                      </li>
                      <li data-oid="dml.jo-">
                        • Basic customization support
                      </li>
                    </ul>
                  </div>
                  <div data-oid="_qpg3rb">
                    <h4 className="font-semibold mb-3" data-oid="rcg:lkg">
                      Requirements:
                    </h4>
                    <ul className="space-y-2 text-gray-300 text-sm" data-oid="n4h8oat">
                      <li data-oid="5n1uln8">
                        • SSH public key for secure access
                      </li>
                      <li data-oid="im8zjup">
                        • Valid commercial licensing agreement
                      </li>
                      <li data-oid="g.d4ro:">
                        • Additional addon fees may apply
                      </li>
                      <li data-oid="-jcpu-g">
                        • Annual renewable licensing
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="text-center" data-oid="_s5:-qg">
                  <p className="text-gray-300 mb-6" data-oid="rp_ls:m">
                    Ready to get started with Bass Customization Service? Contact our team for pricing and setup details.
                  </p>
                  <Link
                    className="inline-block px-8 py-3 bg-yellow-500 text-gray-900 rounded-lg hover:bg-yellow-400 transition-colors font-medium"
                    data-oid="b3gll1a"
                    href="/support"
                  >
                    Get Customization Quote
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </main>
        <footer className="bg-gray-800 py-12 px-4 overflow-hidden" data-oid="8_rwmqo">
          <div className="max-w-6xl mx-auto" data-oid="cmbxl:7">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8" data-oid="yde4vxr">
              <div data-oid="sgi:_tg">
                <h3 className="text-lg font-semibold mb-4" data-oid="hds_s74">
                  Main
                </h3>
                <ul className="space-y-2 text-gray-400" data-oid="tcp0u5l">
                  <li data-oid="zc6l61u">
                    <Link
                      className="hover:text-cyan-400 transition-colors"
                      data-oid="eop122d"
                      href="/#features"
                    >
                      Features
                    </Link>
                  </li>
                  <li data-oid="_95vmx_">
                    <Link
                      className="hover:text-cyan-400 transition-colors"
                      data-oid="3vnvsdw"
                      href="/#downloads"
                    >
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
                    <Link
                      className="hover:text-cyan-400 transition-colors"
                      data-oid="xbb:w:a"
                      href="/#downloads"
                    >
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
                    alt="Bass OS Logo"
                    className="w-6 h-6"
                    data-oid="8psqjlx"
                    src="/site-assets/5eebbe1223d3cdc0742c.svg"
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
      </div>
      {" "}
      <div
        style={{"position": "absolute", "top": "0px", "left": "0px", "borderWidth": "medium", "borderStyle": "none", "borderColor": "currentcolor", "borderImage": "none", "visibility": "hidden"}}
        data-removed-frame="https://bassos.navotpala.tech/addons"
       />
      <ShadowHost as="next-route-announcer" shadowCss="" style={{"position": "absolute"}}>
        <ShadowTree>
          <div
            aria-live="assertive"
            id="__next-route-announcer__"
            role="alert"
            style={{"position": "absolute", "border": "0px", "height": "1px", "margin": "-1px", "padding": "0px", "width": "1px", "clip": "rect(0px, 0px, 0px, 0px)", "overflow": "hidden", "whiteSpace": "nowrap", "overflowWrap": "normal"}}
           />
        </ShadowTree>
      </ShadowHost>
      <div
        className="fixed inset-0 z-50 flex items-end justify-center p-4 pointer-events-none transition-opacity duration-300 opacity-100"
        data-oid="sknina8"
      >
        <div
          className="bg-gray-800 border border-gray-700 rounded-lg shadow-2xl max-w-2xl w-full pointer-events-auto transform transition-transform duration-300 translate-y-0"
          data-oid="9sio-m8"
        >
          <div className="p-6" data-oid="1n38h-4">
            <div className="flex items-start space-x-3 mb-4" data-oid="rxb3kvj">
              <div className="flex-shrink-0" data-oid="j8-n0-a">
                <svg
                  className="w-6 h-6 text-yellow-400"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  data-oid="x7xtjij"
                >
                  <path
                    fillRule="evenodd"
                    d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                    clipRule="evenodd"
                    data-oid="b91f4iy"
                   />
                </svg>
              </div>
              <div className="flex-1" data-oid=":c::lnh">
                <h3 className="text-lg font-semibold text-white mb-2" data-oid="zoxxo0b">
                  Cookie Consent
                </h3>
                <p className="text-sm text-gray-300 leading-relaxed" data-oid="988::yk">
                  {"We use cookies to enhance your browsing experience, provide personalized content, and analyze our traffic. You can choose which types of cookies to accept. "}
                  <a
                    href="https://docs.blisscolabs.dev/legal/privacy_policy_for_bass_os_website/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyan-400 hover:text-cyan-300 underline"
                    data-oid="v4sm94o"
                  >
                    Learn more in our Privacy Policy
                  </a>
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-3" data-oid="8ch55zb">
              <div className="flex flex-col sm:flex-row gap-3" data-oid="-6ih9w1">
                <button
                  className="flex-1 bg-cyan-500 hover:bg-cyan-600 text-white px-4 py-2 rounded-md font-medium transition-colors duration-200"
                  data-oid=":93gbne"
                >
                  Accept All
                </button>
                <button
                  className="flex-1 bg-gray-700 hover:bg-gray-600 text-gray-300 hover:text-white px-4 py-2 rounded-md font-medium transition-colors duration-200 border border-gray-600"
                  data-oid=":-6t4v1"
                >
                  Decline All
                </button>
              </div>
              <button
                className="w-full text-cyan-400 hover:text-cyan-300 px-4 py-2 text-sm font-medium transition-colors duration-200 underline"
                data-oid="sownlra"
              >
                Customize Preferences
              </button>
            </div>
          </div>
        </div>
      </div>
      <div
        style={{"borderWidth": "medium", "borderStyle": "none", "borderColor": "currentcolor", "borderImage": "none", "margin": "0px", "padding": "0px", "width": "1px", "minWidth": "100%", "overflow": "hidden", "display": "block", "visibility": "hidden", "position": "fixed", "height": "1px", "pointerEvents": "none", "userSelect": "none"}}
        data-removed-frame={"https://js.stripe.com/v3/controller-with-preconnect-c1445cf4d5346d488b1934f01880553c.html#__shared_params__[version]=v3&__shared_params__[light_experiment_assignments]=%7B%22token%22%3A%22d60557a1-b146-4fe3-bf8c-b9076be93f25%22%2C%22assignments%22%3A%7B%7D%2C%22unqualifiedExperiments%22%3A%7B%7D%7D&apiKey=pk_live_51QHt7bKzRROKxBnWG0ImXTqJdzs2FbNz9dMKszOuT4ROVvmTZxUmeVca6wG2dx2T4PuSi6bBjnUwMZA9IH99hzJv001JNsJCJ8&stripeJsId=d60557a1-b146-4fe3-bf8c-b9076be93f25&stripeObjId=sobj-22e925ec-5afb-4038-a"}
       />
      <div
        style={{"borderWidth": "medium", "borderStyle": "none", "borderColor": "currentcolor", "borderImage": "none", "margin": "0px", "padding": "0px", "width": "1px", "minWidth": "100%", "overflow": "hidden", "display": "block", "visibility": "hidden", "position": "fixed", "height": "1px", "pointerEvents": "none", "userSelect": "none"}}
        data-removed-frame={"https://js.stripe.com/v3/m-outer-0edadf75b42c6ef7240c043f3272f3f9.html#url=https%3A%2F%2Fbassos.navotpala.tech%2Faddons&title=Add-ons%20%26%20Extensions%20%7C%20Bass%20OS&referrer=&muid=NA&sid=NA&version=6&preview=false&__shared_params__[version]=v3"}
       />
    </PageFrame>
  );
}
