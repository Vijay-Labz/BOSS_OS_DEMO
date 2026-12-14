import { Link, PageFrame, preventSubmit } from "../../router.jsx";
import BgGray800 from "./BgGray800.jsx";
import BgGray800Footer from "../../components/BgGray800Footer.jsx";
import Grid from "./Grid.jsx";
import JsxAa37e53895ee74c9Section from "./JsxAa37e53895ee74c9Section.jsx";
import SpaceY2 from "./SpaceY2.jsx";
import StickyNav from "../../components/StickyNav.jsx";

const meta = {
  "title": "Bass OS - Android x86_64, Raspberry Pi & VirtIO Kiosk OS",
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
    }
  ]
};

const bgGray70050Data = [
  {"text1": "Retail & POS Systems", "text2": "Android OS for kiosks, checkouts, and terminals."},
  {"text1": "Gaming Devices", "text2": "High-performance Android for immersive gaming hardware."},
  {"text1": "Industrial IoT & Automation", "text2": "Reliable OS for connected industrial machines."},
  {"text1": "Kiosks & Digital Signage", "text2": "Secure, modular Android for public displays."},
  {"text1": "Education & Thin Clients", "text2": "Affordable, secure Android for classrooms and labs."},
  {"text1": "Desktops & Workstations", "text2": "Optimized Android for x86-64 and ARM desktops."},
  {"text1": "Custom Hardware", "text2": "Fast BSP bring-up and full rebranding for unique designs."},
];

function BgGray70050({ text1, text2 }) {
  return (
    <div className="bg-gray-700/50 p-6 rounded-lg border border-gray-600" data-oid="20r0b32">
      <div className="mb-3" data-oid="-apxq1c">
        <h3 className="text-lg font-semibold text-white" data-oid="jqv8r94">
          {text1}
        </h3>
      </div>
      <p className="text-gray-300" data-oid="5xcy_ty">
        {text2}
      </p>
    </div>
  );
}

export default function Home() {
  return (
    <PageFrame meta={meta}>
      <div hidden />
      <div className="min-h-screen bg-gray-900 text-white flex flex-col" data-oid="_tto78_">
        <StickyNav />
        <main className="flex-1" data-oid="qpi.eb7">
          <JsxAa37e53895ee74c9Section />
          <section className="py-16 px-4 bg-gray-800" data-oid="a5jpfq_">
            <div className="max-w-6xl mx-auto" data-oid="wqi20bo">
              <div className="text-center mb-12" data-oid="yaqx1gi">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4" data-oid="4oskwaf">
                  Bass OS Use Cases
                </h2>
                <p className="text-lg text-gray-300 max-w-3xl mx-auto" data-oid="ds7plru">
                  Bass OS powers devices across industries:
                </p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" data-oid="jl9p6x5">
                {bgGray70050Data.map((item, index) => (
                  <BgGray70050 key={index} {...item} />
                ))}
              </div>
              <div className="mt-16 text-center" data-oid="8w7z2da">
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-6" data-oid="7xfaddp">
                  {"Built for Security & Privacy"}
                </h3>
                <p className="text-lg text-gray-300 max-w-4xl mx-auto mb-8" data-oid=":p8nn7q">
                  Bass OS includes only proprietary drivers, firmware, and codecs, with no Google services by default, safeguarding your data and independence. Optional MicroG support is available for apps that require GMS.
                </p>
                <div
                  className="bg-gradient-to-r from-cyan-900/30 to-blue-900/30 p-8 rounded-lg border border-cyan-500/30 max-w-4xl mx-auto"
                  data-oid=".0ngj_p"
                >
                  <h4 className="text-xl md:text-2xl font-bold text-white mb-4" data-oid="6-15ah4">
                    Power your hardware with Bass OS
                  </h4>
                  <p className="text-lg text-gray-300 mb-6" data-oid="r1bt65w">
                    {"The Android-based OS for x86-64 & ARM that's modular, secure, brandable, and cost-effective."}
                  </p>
                  <a
                    href="#downloads"
                    className="inline-flex items-center px-8 py-4 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600 transition-colors font-semibold text-lg"
                    data-oid="kvyz10n"
                  >
                    Get Started Today
                  </a>
                </div>
              </div>
            </div>
          </section>
          <section className="py-16 px-4 bg-gray-900" data-oid="-hlj36r">
            <div className="max-w-6xl mx-auto" data-oid="-n-voqa">
              <div className="text-center mb-12" data-oid="-3bor8i">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 text-center" data-oid="plwnckc">
                  Supporting the Open Source Community
                </h2>
                <p className="text-lg text-gray-300 max-w-4xl mx-auto" data-oid="f8_ahff">
                  At Navotpala Tech, we believe in giving back to the open-source community that makes our work possible. Here's how we actively support and contribute to the BlissLabs ecosystem and beyond.
                </p>
              </div>
              <Grid />
              <div
                className="bg-gradient-to-r from-cyan-900/30 to-blue-900/30 p-8 rounded-lg border border-cyan-500/30 text-center"
                data-oid=".:x8ww8"
              >
                <h3 className="text-2xl font-bold text-white mb-4" data-oid="v5zppcc">
                  Join Our Community Mission
                </h3>
                <p className="text-lg text-gray-300 mb-6 max-w-3xl mx-auto" data-oid="vu:y_bj">
                  Whether you're a developer looking to contribute, a company seeking to support open-source initiatives, or an organization interested in collaboration, we'd love to work with you to strengthen the Android-x86 and open-source ecosystem.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center" data-oid="nwef_1t">
                  <a
                    href="https://t.me/navotpala"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-8 py-3 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600 transition-colors font-semibold"
                    data-oid="o4kixma"
                  >
                    Join our Telegram
                  </a>
                  <a
                    href="#contact"
                    className="px-8 py-3 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600 transition-colors font-semibold"
                    data-oid="dzqbjll"
                  >
                    Get Involved
                  </a>
                  <a
                    href="https://github.com/Bliss-Bass"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-8 py-3 border border-cyan-500 text-cyan-400 rounded-lg hover:bg-cyan-500 hover:text-white transition-colors font-semibold"
                    data-oid="lhjwa:w"
                  >
                    View Our GitHub
                  </a>
                </div>
              </div>
            </div>
          </section>
          <section id="features" className="py-16 px-4" data-oid="hs42vo1">
            <div className="max-w-6xl mx-auto" data-oid="tejc2h-">
              <h2 className="text-3xl font-light text-center mb-4" data-oid="hcbni.t">
                Features
              </h2>
              <p className="text-gray-300 text-center mb-12 max-w-4xl mx-auto" data-oid="177fnlc">
                We created Bass OS to allow a variety of features to be included and configuration options to be tuned out-of-the-box, letting one source cover a variety of different devices.
              </p>
              <div className="flex flex-col lg:flex-row gap-8" data-oid="oa_xbp-">
                <div className="lg:w-1/4" data-oid="rfkpenp">
                  <div className="bg-gray-700 rounded-lg p-4" data-oid="0.9ud6q">
                    <h3 className="text-lg font-semibold text-white mb-4" data-oid="keel.ow">
                      Feature Categories
                    </h3>
                    <div className="text-center py-4" data-oid=":sxbv8g">
                      <div className="text-gray-400" data-oid="qjqccm6">
                        Loading features...
                      </div>
                    </div>
                  </div>
                </div>
                <div className="lg:w-3/4" data-oid="9hj34jt">
                  <div className="bg-gray-700 rounded-lg p-6 min-h-[400px]" data-oid="9.akjfn">
                    <div className="text-center py-8" data-oid="i7i7xz4">
                      <div className="text-gray-400" data-oid="bt12223">
                        Loading feature content...
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section id="sources" className="py-16 px-4 bg-gray-800" data-oid="lswno07">
            {" "}
            <div className="max-w-6xl mx-auto" data-oid="-028jnb">
              {" "}
              <div className="text-center mb-12" data-oid="joykxv:">
                {" "}
                <h2 className="text-3xl font-light mb-4" data-oid="l3hp4jg">
                  {" Licensing & Distribution "}
                </h2>
                {" "}
                <p className="text-gray-300 max-w-4xl mx-auto" data-oid=":i4yt83">
                  {" Bass OS offers flexible licensing options to meet your project needs. From free demo builds for evaluation to full commercial licensing for production deployments. "}
                </p>
                {" "}
              </div>
              {" "}
              <div className="mb-16" data-oid="-_y.ky1">
                {" "}
                <div
                  className="sticky top-16 z-30 mb-12 bg-gray-800/80 backdrop-blur-md border-b border-gray-700/50"
                  data-oid=":c5_zal"
                >
                  {" "}
                  <div className="flex justify-center py-4" data-oid="26br28w">
                    {" "}
                    <BgGray800 />
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
                <div
                  className="min-h-[400px] relative overflow-hidden bg-gray-700 rounded-lg p-6"
                  data-oid="9apb6aa"
                >
                  {" "}
                  <div className="max-w-4xl mx-auto" data-oid="b_o2ixa">
                    {" "}
                    <div className="bg-gray-800 p-8 rounded-lg" data-oid="0hcx296">
                      {" "}
                      <div className="text-center mb-6" data-oid="_msc.11">
                        {" "}
                        <div className="flex justify-center mb-4" data-oid="hv6m-6-">
                          <svg
                            className="w-16 h-16 text-cyan-400"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            data-oid="9rsd9x_"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="1.5"
                              d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
                              data-oid="7s8afiv"
                             />
                          </svg>
                        </div>
                        {" "}
                        <h3 className="text-3xl font-semibold mb-3 text-white" data-oid="yoo.9jy">
                          {" Demo Builds "}
                        </h3>
                        {" "}
                        <p className="text-gray-300 mb-6 text-lg" data-oid="-am2b.o">
                          {" Full-featured Bass OS builds available for evaluation and testing "}
                        </p>
                        {" "}
                      </div>
                      {" "}
                      <div className="grid md:grid-cols-2 gap-6 mb-8" data-oid="dgpe-zk">
                        {" "}
                        <div className="bg-gray-700/50 p-6 rounded-lg" data-oid="2amku7p">
                          {" "}
                          <h4 className="text-lg font-semibold text-white mb-3" data-oid="cikxk9v">
                            {" What's Included "}
                          </h4>
                          {" "}
                          <ul className="space-y-2 text-gray-300" data-oid="vp_fd:v">
                            {" "}
                            <li className="flex items-center" data-oid="5i6dywm">
                              {" "}
                              <span className="text-green-400 mr-2" data-oid="zl3q0nu">
                                {" ✓ "}
                              </span>
                              {" Latest Stable builds (Bass OS 12.1) "}
                            </li>
                            {" "}
                            <li className="flex items-center" data-oid="l6fmo50">
                              {" "}
                              <span className="text-green-400 mr-2" data-oid="p3e135r">
                                {" ✓ "}
                              </span>
                              {" Latest Beta builds (Bass OS 15.0) "}
                            </li>
                            {" "}
                            <li className="flex items-center" data-oid="0zrgawz">
                              {" "}
                              <span className="text-green-400 mr-2" data-oid="plapg63">
                                {" ✓ "}
                              </span>
                              {" Full functionality for evaluation "}
                            </li>
                            {" "}
                            <li className="flex items-center" data-oid="j3o-ldt">
                              {" "}
                              <span className="text-green-400 mr-2" data-oid="her0bav">
                                {" ✓ "}
                              </span>
                              {" Multiple platform support "}
                            </li>
                            {" "}
                          </ul>
                          {" "}
                        </div>
                        {" "}
                        <div className="bg-gray-700/50 p-6 rounded-lg" data-oid="k:g:j_a">
                          {" "}
                          <h4 className="text-lg font-semibold text-white mb-3" data-oid="qqfwui9">
                            {" Licensing Requirements "}
                          </h4>
                          {" "}
                          <SpaceY2 />
                          {" "}
                        </div>
                        {" "}
                      </div>
                      {" "}
                      <div className="text-center" data-oid=".3eo2kp">
                        {" "}
                        <a
                          href="#downloads"
                          className="inline-block px-8 py-4 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600 transition-colors font-medium text-lg"
                          data-oid="x8wfdsf"
                        >
                          {" View Demo Downloads "}
                        </a>
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              <div className="text-center" data-oid="oy.vajw">
                {" "}
                <button
                  className="inline-flex items-center px-6 py-3 bg-gray-700 hover:bg-gray-600 text-gray-300 hover:text-white rounded-lg transition-colors font-medium"
                  data-oid="zf0xvtm"
                >
                  {" "}
                  <div className="w-5 h-5 mr-2 relative" data-oid="m2scuoc">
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
                  {" "}
                  <span data-oid=":9ofc0u">
                    Need specific features for your project?
                  </span>
                  {" "}
                  <svg
                    className="ml-2 w-4 h-4 transition-transform duration-200 "
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    data-oid="efvxpri"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M19 9l-7 7-7-7"
                      data-oid="-pqnwly"
                     />
                  </svg>
                  {" "}
                </button>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </section>
          {" "}
          <section id="downloads-section" className="py-8 px-4" data-oid="id8.j-z">
            {" "}
            <div className="max-w-6xl mx-auto" data-oid="le63n_w">
              {" "}
              <div className="text-center mb-16" data-oid="u_7ec80">
                {" "}
                <h2 className="text-3xl font-light mb-4" data-oid="hhai1fm">
                  {" Downloads "}
                </h2>
                {" "}
                <p className="text-gray-300 max-w-4xl mx-auto" data-oid="6vt_qjr">
                  {" Enter your email to download the latest Bass OS releases and tools. We'll send you the download links and keep you updated on new releases. "}
                </p>
                {" "}
                <div
                  className="bg-purple-900/30 border border-purple-700/50 rounded-lg p-4 max-w-4xl mx-auto mt-4"
                  data-oid="licensing-notification"
                >
                  <div className="flex items-start space-x-3" data-oid="licensing-content">
                    <div className="flex-shrink-0" data-oid="licensing-icon">
                      <svg
                        className="w-5 h-5 text-purple-400 mt-0.5"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                        data-oid="licensing-svg"
                      >
                        <path
                          fillRule="evenodd"
                          d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zM12 2a1 1 0 01.967.744L14.146 7.2 17.5 9.134a1 1 0 010 1.732L14.146 12.8l-1.179 4.456a1 1 0 01-1.934 0L9.854 12.8 6.5 10.866a1 1 0 010-1.732L9.854 7.2l1.179-4.456A1 1 0 0112 2z"
                          clipRule="evenodd"
                          data-oid="licensing-path"
                         />
                      </svg>
                    </div>
                    <div className="flex-1" data-oid="licensing-text">
                      <p className="text-sm text-purple-200" data-oid="licensing-paragraph">
                        <strong data-oid="licensing-strong">
                          Single Device License Available:
                        </strong>
                        {" Some downloads are available with licensing options for individual users. "}
                        <Link
                          className="text-purple-300 hover:text-purple-100 underline transition-colors duration-200"
                          data-oid="licensing-link"
                          href="/licensing#device-license"
                        >
                          View licensing options and purchase single device licenses here
                        </Link>
                      </p>
                    </div>
                  </div>
                </div>
                <div
                  className="bg-blue-900/30 border border-blue-700/50 rounded-lg p-4 max-w-4xl mx-auto mt-6"
                  data-oid="privacy-notification"
                >
                  <div className="flex items-start space-x-3" data-oid="wak3trj">
                    <div className="flex-shrink-0" data-oid="qljih88">
                      <svg
                        className="w-5 h-5 text-blue-400 mt-0.5"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                        data-oid="dgwd-_w"
                      >
                        <path
                          fillRule="evenodd"
                          d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                          clipRule="evenodd"
                          data-oid="a:g9-.a"
                         />
                      </svg>
                    </div>
                    <div className="flex-1" data-oid="n99241j">
                      <p className="text-sm text-blue-200" data-oid="qtk9h4x">
                        <strong data-oid="zsa5dsa">
                          Privacy Notice:
                        </strong>
                        {" We will not sell the data you share with us. Your information is used solely to provide download links and updates about Bass OS releases. "}
                        <a
                          href="https://docs.blisscolabs.dev/legal/privacy_policy_for_bass_os_website/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-300 hover:text-blue-100 underline transition-colors duration-200"
                          data-oid="c7wd7zc"
                        >
                          Read our full privacy policy
                        </a>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              {" "}
              <div className="mb-16" data-oid="gu_ql.f">
                {" "}
                <div
                  className="sticky top-16 z-30 bg-gray-700/80 backdrop-blur-md border-b border-gray-700/50"
                  data-oid="fxngnc."
                >
                  {" "}
                  <div className="flex justify-center py-4" data-oid=".jvg9wl">
                    {" "}
                    <div
                      className="bg-gray-800 rounded-lg p-1 flex border border-gray-700 shadow-lg max-w-full overflow-x-auto"
                      data-oid="bhoan0c"
                    >
                      {" "}
                      <div className="px-6 py-3 text-gray-400" data-oid=".pno09l">
                        {" Loading categories... "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
                <div
                  className="min-h-[600px] relative overflow-hidden bg-gray-700 rounded-lg p-6"
                  data-oid="2x0uiku"
                >
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </section>
          {" "}
          <section className="py-16 px-4 bg-gray-800" data-oid="d9hm:l:">
            <div className="max-w-6xl mx-auto text-center" data-oid="8h:z3n1">
              <h2 className="text-3xl font-light mb-6 text-white" data-oid="u:qr468">
                Ready to Get Started?
              </h2>
              <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto" data-oid="y0p01im">
                Join thousands of developers and businesses who trust Bass OS for their projects. Download now and experience the power of a truly configurable Android-based operating system.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center" data-oid="2hgglu2">
                <a
                  href="#downloads"
                  className="px-8 py-3 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600 transition-colors font-medium"
                  data-oid="kcjd_-w"
                >
                  Download Bass OS
                </a>
                <a
                  href="#contact"
                  className="px-8 py-3 border border-cyan-500 text-cyan-400 rounded-lg hover:bg-cyan-500 hover:text-white transition-colors font-medium"
                  data-oid=".d52mf_"
                >
                  Contact Us
                </a>
              </div>
            </div>
          </section>
          <section id="contact" className="py-16 px-4 bg-cyan-500" data-oid="fl9w:44">
            <div className="max-w-4xl mx-auto" data-oid="62_y9zg">
              <div className="text-center mb-12" data-oid="eiurkn:">
                <h2 className="text-3xl font-light mb-6 text-white" data-oid="a.dv-j7">
                  Get in Touch
                </h2>
                <p className="text-xl text-cyan-100 max-w-2xl mx-auto" data-oid="0gtyqml">
                  Have questions about Bass OS? Need custom solutions for your business? We'd love to hear from you.
                </p>
              </div>
              <div className="bg-gray-800 rounded-lg p-8 shadow-lg border border-gray-700" data-oid="r1rvl27">
                <form className="space-y-6" data-oid="6p:6hfi" onSubmit={preventSubmit}>
                  <div className="grid md:grid-cols-2 gap-6" data-oid="bkr:k0b">
                    <div data-oid="gl6-o3l">
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-gray-300 mb-2"
                        data-oid="5y59fye"
                      >
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        className="w-full px-4 py-3 border rounded-lg bg-gray-700 text-white placeholder-gray-400 focus:ring-2 focus:ring-cyan-500 focus:border-transparent border-gray-600"
                        placeholder="your.email@example.com"
                        required
                        data-oid="r4g6opj"
                        name="email"
                        defaultValue=""
                       />
                    </div>
                    <div data-oid="gxehbko">
                      <label
                        htmlFor="subject"
                        className="block text-sm font-medium text-gray-300 mb-2"
                        data-oid="glz:41x"
                      >
                        Subject *
                      </label>
                      <div className="relative" data-oid="l7bq0r:">
                        <button
                          type="button"
                          className="w-full px-4 py-3 border rounded-lg bg-gray-700 text-white focus:ring-2 focus:ring-cyan-500 focus:border-transparent text-left flex justify-between items-center border-gray-600"
                          data-oid="6_vnd.3"
                        >
                          <span className="text-gray-400" data-oid="t9o.e.j">
                            Select a topic
                          </span>
                          <svg
                            className="w-5 h-5 transition-transform "
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            data-oid="ipsm52:"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M19 9l-7 7-7-7"
                              data-oid="08sl.ku"
                             />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                  <div data-oid="bmbv.n4">
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-gray-300 mb-2"
                      data-oid="6ennu7u"
                    >
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows="6"
                      className="w-full px-4 py-3 border rounded-lg bg-gray-700 text-white placeholder-gray-400 focus:ring-2 focus:ring-cyan-500 focus:border-transparent border-gray-600"
                      placeholder="Tell us about your project or question..."
                      required
                      data-oid="9yp5kht"
                      defaultValue=""
                     />
                  </div>
                  <div style={{"display": "none"}} aria-hidden="true" data-oid="97a:tw.">
                    <label htmlFor="website" data-oid="lvdvbwe">
                      Website (leave blank)
                    </label>
                    <input
                      type="text"
                      id="website"
                      tabIndex="-1"
                      autoComplete="off"
                      data-oid="zatn-v:"
                      name="website"
                      defaultValue=""
                     />
                  </div>
                  <div className="space-y-2" data-oid="bgzu_7h">
                    <label
                      htmlFor="mathAnswer"
                      className="block text-sm font-medium text-gray-300 mb-2"
                      data-oid=".n14:rq"
                    >
                      Security Question: What is 5 × 2? *
                    </label>
                    <input
                      type="text"
                      id="mathAnswer"
                      className="w-full px-4 py-3 border rounded-lg bg-gray-700 text-white placeholder-gray-400 focus:ring-2 focus:ring-cyan-500 focus:border-transparent border-gray-600"
                      placeholder="Enter the answer"
                      required
                      autoComplete="off"
                      data-oid="tbyqbo-"
                      name="mathAnswer"
                      defaultValue=""
                     />
                    <p className="text-xs text-gray-400" data-oid="rbc5rja">
                      This helps us prevent spam submissions
                    </p>
                  </div>
                  <div className="text-center" data-oid="c2okeoo">
                    <button
                      type="submit"
                      disabled
                      className="px-8 py-3 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                      data-oid="64nxskp"
                    >
                      Send Message
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </section>
        </main>
        <BgGray800Footer />
      </div>
      {" "}
    </PageFrame>
  );
}
