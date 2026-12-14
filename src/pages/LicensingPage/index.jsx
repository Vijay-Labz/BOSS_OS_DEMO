import { PageFrame, preventSubmit } from "../../router.jsx";
import BgGray800Footer from "../../components/BgGray800Footer.jsx";
import Grid from "./Grid.jsx";
import Prose from "./Prose.jsx";
import StickyNav from "../../components/StickyNav.jsx";

const meta = {
  "title": "Licensing | Bass OS",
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

const bgGray700Data = [
  {"text1": "What is Bass OS's ethical approach to licensing?"},
  {"text1": "Does Bass OS include proprietary software?"},
  {"text1": "Why doesn't Bass OS include Google Play Store or Google Mobile Services?"},
  {"text1": "Can my company use Bass OS in a product?"},
  {"text1": "What about Native-Bridge, ARM translation, or Widevine support?"},
  {"text1": "Does my company have to release changes made to Bass OS source code?"},
  {"text1": "Is Bass OS suitable for individuals?"},
  {"text1": "Is Bass OS suitable for companies?"},
  {"text1": "How do Bass builds work with existing installers?"},
  {"text1": "What makes Bass OS's licensing approach different?"},
  {"text1": "How does Bliss OS relate to Bass OS as the Community Edition?"},
];

function BgGray700({ text1 }) {
  return (
    <div className="bg-gray-700 rounded-lg border border-gray-600" data-oid="e77x_-v">
      <button
        className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-600 transition-colors rounded-lg"
        data-oid="w.bvixg"
      >
        <span className="font-semibold text-white" data-oid="-30rx6a">
          {text1}
        </span>
        <svg
          className="w-5 h-5 transition-transform "
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          data-oid="b6fxamg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M19 9l-7 7-7-7"
            data-oid="6q40ypu"
           />
        </svg>
      </button>
    </div>
  );
}

export default function LicensingPage() {
  return (
    <PageFrame meta={meta}>
      <div hidden />
      <div className="min-h-screen bg-gray-900 text-white flex flex-col" data-oid="iiupqzi">
        <StickyNav />
        <main className="flex-1" data-oid="6v8_d-t">
          <section
            className="py-16 px-4 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900"
            data-oid="x:5k_6v"
          >
            {" "}
            <div className="max-w-6xl mx-auto text-center" data-oid="aiivrq-">
              {" "}
              <h1 className="text-4xl md:text-5xl font-light mb-6" data-oid="vp-g8go">
                {" Dual Licensing for Commercial Android OS "}
              </h1>
              {" "}
              <p className="text-xl text-gray-300 mb-8 max-w-4xl mx-auto" data-oid=".8nkv88">
                {" Understanding your obligations and options when using BASS OS for commercial deployments. Choose between GPL compliance or commercial licensing based on your project needs. "}
              </p>
              {" "}
              <Grid />
              {" "}
              <div
                className="bg-red-900/30 border border-red-500/50 p-4 rounded-lg mb-8 max-w-4xl mx-auto"
                data-oid="-w0nk_n"
              >
                {" "}
                <div className="flex items-start space-x-3" data-oid="slk-_lf">
                  {" "}
                  <div className="w-6 h-6 text-red-400 mt-0.5 flex-shrink-0 relative" data-oid="uu.z0-s">
                    <svg viewBox="0 0 64 64" className="w-full h-full" data-oid="xddjgiz">
                      <path d="M32 8 L56 52 L8 52 Z" fill="currentColor" opacity="0.1" data-oid="9o:x3b0">
                        <animate
                          attributeName="opacity"
                          values="0.1;0.2;0.1"
                          dur="2s"
                          repeatCount="indefinite"
                          data-oid="qtfh81_"
                         />
                      </path>
                      <path
                        d="M32 8 L56 52 L8 52 Z"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        opacity="0.8"
                        strokeLinejoin="round"
                        data-oid="3lp4y.j"
                       />
                      <rect
                        x="30"
                        y="20"
                        width="4"
                        height="20"
                        fill="currentColor"
                        opacity="0.9"
                        rx="2"
                        data-oid="3o1byf8"
                      >
                        <animate
                          attributeName="opacity"
                          values="0.6;1;0.6"
                          dur="1.5s"
                          repeatCount="indefinite"
                          data-oid="z3ioced"
                         />
                      </rect>
                      <circle cx="32" cy="46" r="3" fill="currentColor" opacity="0.9" data-oid="-e-g3fv">
                        <animate
                          attributeName="opacity"
                          values="0.6;1;0.6"
                          dur="1.5s"
                          repeatCount="indefinite"
                          begin="0.2s"
                          data-oid="uo22:45"
                         />
                      </circle>
                      <g opacity="0.3" data-oid="sfpdjel">
                        <path
                          d="M32 12 L52 48 L12 48 Z"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1"
                          strokeDasharray="3,3"
                          data-oid="s_c9:vx"
                        >
                          <animate
                            attributeName="opacity"
                            values="0;0.5;0"
                            dur="3s"
                            repeatCount="indefinite"
                            begin="0s"
                            data-oid="2p1x7ck"
                           />
                        </path>
                        <path
                          d="M32 16 L48 44 L16 44 Z"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1"
                          strokeDasharray="3,3"
                          data-oid=":aj71.e"
                        >
                          <animate
                            attributeName="opacity"
                            values="0;0.5;0"
                            dur="3s"
                            repeatCount="indefinite"
                            begin="0.5s"
                            data-oid="9kuc8d."
                           />
                        </path>
                      </g>
                      <g opacity="0.4" data-oid="uy2pc7e">
                        <path
                          d="M28 12 L32 8 L36 12"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          data-oid="02ajwum"
                        >
                          <animate
                            attributeName="opacity"
                            values="0.2;0.6;0.2"
                            dur="2s"
                            repeatCount="indefinite"
                            begin="0s"
                            data-oid="x:jg_th"
                           />
                        </path>
                        <path
                          d="M52 48 L56 52 L52 56"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          data-oid="g4d2wxt"
                        >
                          <animate
                            attributeName="opacity"
                            values="0.2;0.6;0.2"
                            dur="2s"
                            repeatCount="indefinite"
                            begin="0.7s"
                            data-oid="r-cduyj"
                           />
                        </path>
                        <path
                          d="M12 48 L8 52 L12 56"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          data-oid="l599ewq"
                        >
                          <animate
                            attributeName="opacity"
                            values="0.2;0.6;0.2"
                            dur="2s"
                            repeatCount="indefinite"
                            begin="1.4s"
                            data-oid="nbwiav_"
                           />
                        </path>
                      </g>
                      <g opacity="0.5" data-oid="s2wd0vw">
                        <circle cx="20" cy="24" r="1" fill="currentColor" data-oid="q9m7x8u">
                          <animate
                            attributeName="opacity"
                            values="0;1;0"
                            dur="1s"
                            repeatCount="indefinite"
                            begin="0s"
                            data-oid="1b.-olx"
                           />
                        </circle>
                        <circle cx="44" cy="28" r="1" fill="currentColor" data-oid="wo3pblz">
                          <animate
                            attributeName="opacity"
                            values="0;1;0"
                            dur="1s"
                            repeatCount="indefinite"
                            begin="0.3s"
                            data-oid="s_gpxhx"
                           />
                        </circle>
                        <circle cx="24" cy="40" r="1" fill="currentColor" data-oid="qr3suqj">
                          <animate
                            attributeName="opacity"
                            values="0;1;0"
                            dur="1s"
                            repeatCount="indefinite"
                            begin="0.6s"
                            data-oid="t.8rgw9"
                           />
                        </circle>
                        <circle cx="40" cy="36" r="1" fill="currentColor" data-oid="msli0ck">
                          <animate
                            attributeName="opacity"
                            values="0;1;0"
                            dur="1s"
                            repeatCount="indefinite"
                            begin="0.9s"
                            data-oid="bulnal4"
                           />
                        </circle>
                      </g>
                    </svg>
                  </div>
                  {" "}
                  <div data-oid="s-i2mc9">
                    {" "}
                    <h4 className="font-semibold text-red-300 mb-1" data-oid="rgs23km">
                      {" Important Legal Notice "}
                    </h4>
                    {" "}
                    <p className="text-sm text-gray-300" data-oid="itwlp8s">
                      {" Using BASS OS commercially without proper licensing compliance violates copyright law. Contact us for guidance to ensure full compliance. "}
                    </p>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              <div className="flex flex-col sm:flex-row gap-4 justify-center" data-oid="96lb1tp">
                {" "}
                <a
                  href="#licensing-options"
                  className="px-8 py-3 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600 transition-colors font-medium"
                  data-oid="x3aq:ma"
                >
                  {" View Licensing Options "}
                </a>
                {" "}
                <a
                  href="#contact"
                  className="px-8 py-3 border border-cyan-500 text-cyan-400 rounded-lg hover:bg-cyan-500 hover:text-white transition-colors font-medium"
                  data-oid="1qwa780"
                >
                  {" Get Licensing Consultation "}
                </a>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </section>
          <section id="licensing-options" className="pt-16 px-4" data-oid="b97.jz3">
            <div className="max-w-6xl mx-auto" data-oid="h6zwzai">
              <Prose />
            </div>
          </section>
          <section className="py-16 px-4" data-oid="r2zz7fk">
            <div className="max-w-6xl mx-auto" data-oid="o6c2m7-">
              <h2 className="text-3xl font-light mb-8" data-oid="vxelt6x">
                Third-Party Code in Bass OS
              </h2>
              <div className="bg-gray-800 p-6 rounded-lg mb-8" data-oid="o2u56:p">
                <p className="text-gray-300 mb-6" data-oid="p0.b47h">
                  Bass OS core is GPL-3.0 and also inherits the same Apache v2 licensing that AOSP uses for most of the components, while many of the other components like Android-Generic Project use GPL-2.0 license. For product use, we do not include proprietary components like Google Apps, Native-Bridge (Houdini or Libndk-translation), or Widevine. Some features and toolkits like our rebranding toolkit do require additional licensing to be obtained by the customer.
                </p>
                <div className="flex flex-wrap gap-4" data-oid="m611676">
                  <a
                    href="https://source.android.com/docs/setup/about/licenses"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1 bg-blue-600 rounded text-sm hover:bg-blue-700 transition-colors"
                    data-oid="myq7f7n"
                  >
                    AOSP Licenses
                  </a>
                  <a
                    href="https://github.com/BlissRoms-x86/manifest/blob/arcadia-x86/License"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1 bg-green-600 rounded text-sm hover:bg-green-700 transition-colors"
                    data-oid="cmriyz."
                  >
                    Bliss OS License
                  </a>
                  <a
                    href="https://github.com/BlissRoms/platform_manifest/blob/typhoon/LICENSE"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1 bg-purple-600 rounded text-sm hover:bg-purple-700 transition-colors"
                    data-oid="bn7pljy"
                  >
                    Bliss ROM License
                  </a>
                  <a
                    href="https://github.com/android-generic/vendor_ag/blob/unified/LICENSE.md"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1 bg-orange-600 rounded text-sm hover:bg-orange-700 transition-colors"
                    data-oid="1tb5xza"
                  >
                    Android-Generic Project License
                  </a>
                  <a
                    href="https://github.com/boringdroid/boringdroid/blob/master/LICENSE"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1 bg-cyan-600 rounded text-sm hover:bg-cyan-700 transition-colors"
                    data-oid="1uvni97"
                  >
                    Boringdroid License
                  </a>
                  <a
                    href="https://github.com/waydroid/docs/blob/master/licensing/licensing.md"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1 bg-indigo-600 rounded text-sm hover:bg-indigo-700 transition-colors"
                    data-oid="te-1n_u"
                  >
                    Waydroid License
                  </a>
                </div>
              </div>
              <p className="text-gray-300" data-oid="4wtfx6y">
                {"For Bass OS/Bliss OS source, we do catalog all the repos used and their licenses. "}
                <a
                  href="https://github.com/BlissRoms-x86/oss-licenses"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-400 hover:text-cyan-300 transition-colors"
                  data-oid="3p2cdv-"
                >
                  You can view that here.
                </a>
              </p>
            </div>
          </section>
          <section id="device-license" className="py-16 px-4 bg-gray-800" data-oid="fyi6o0o">
            <div className="max-w-4xl mx-auto" data-oid="26cjs7m">
              <div className="text-center mb-12" data-oid="c2-viw6">
                <h2 className="text-3xl font-light mb-4 text-white" data-oid="xf_ksmk">
                  Single Device Licensing
                </h2>
                <p className="text-xl text-gray-300 max-w-2xl mx-auto" data-oid=":5opzba">
                  Purchase a license for a specific device. Validate your device serial number and complete your purchase securely.
                </p>
              </div>
              <div
                className="bg-gray-700 p-4 sm:p-8 rounded-lg border border-gray-600 overflow-hidden"
                data-oid="1ca_nu_"
              >
                <div className="text-center mb-6" data-oid="u.ht._p">
                  {" "}
                  <div className="bg-gray-800 p-6 rounded-lg border border-gray-600" data-oid="9y8uhzn">
                    {" "}
                    <h4 className="text-lg font-semibold text-white mb-4" data-oid="fqvaty6">
                      Yearly License
                    </h4>
                    {" "}
                    <div className="flex items-center justify-center space-x-4" data-oid=":z::nmh">
                      {" "}
                      <div data-oid="nq.07-p">
                        {" "}
                        <div className="text-3xl font-bold text-cyan-400" data-oid="t:1q1iv">
                          {" Loading... "}
                        </div>
                        {" "}
                        <div className="text-sm text-gray-400" data-oid="o_.00en">
                          per year
                        </div>
                        {" "}
                      </div>
                      {" "}
                      <div
                        className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium"
                        data-oid="ogdby8n"
                      >
                        {" Save 20% "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                    <div className="mt-4 text-left" data-oid="9l:-j:y">
                      {" "}
                      <h4 className="text-sm font-semibold text-white mb-2" data-oid="sa:hcm.">
                        {" Yearly License includes: "}
                      </h4>
                      {" "}
                      <ul className="text-sm text-gray-300 space-y-1" data-oid="6e49zjd">
                        {" "}
                        <li data-oid="i7vr8r.">
                          • Valid for 1 year from purchase date
                        </li>
                        {" "}
                        <li data-oid="j99omry">
                          • Covers specific device and OS configuration
                        </li>
                        {" "}
                        <li data-oid="df7nkui">
                          {" • Includes all future updates within the same Android major version * "}
                        </li>
                        {" "}
                        <li data-oid="601:xva">
                          • Activation within 24 hours of payment
                        </li>
                        {" "}
                        <li className="text-green-400" data-oid="ciw0u_6">
                          {" • Annual licensing with full year coverage "}
                        </li>
                        {" "}
                      </ul>
                      {" "}
                    </div>
                    {" "}
                    <div
                      className="mt-4 p-3 bg-blue-900/20 border border-blue-500/30 rounded-lg"
                      data-oid="f9nswz:"
                    >
                      {" "}
                      <div className="text-xs text-blue-300" data-oid="nq38l96">
                        {" "}
                        <p className="font-medium mb-2" data-oid="pm496ps">
                          * Version Update Coverage:
                        </p>
                        {" "}
                        <div className="space-y-2 text-gray-300" data-oid="4rd9fe-">
                          {" "}
                          <div data-oid="u6:5y.3">
                            {" "}
                            <p className="font-medium text-green-400" data-oid="etj5l2n">
                              ✓ Yearly Subscription Benefits:
                            </p>
                            {" "}
                            <p data-oid=".bq3g.4">
                              • All updates within the same major version (e.g., Bass 12.1.v15.9.0 → 12.1.v15.X.X)
                            </p>
                            {" "}
                            <p data-oid="uuapkaw">
                              • Automatic access to new major versions while subscription is active
                            </p>
                            {" "}
                            <p data-oid="s:ecs._">
                              • Full year of continuous updates with 20% savings
                            </p>
                            {" "}
                          </div>
                          {" "}
                          <div className="pt-1 border-t border-gray-600" data-oid="8uhomwy">
                            {" "}
                            <p className="text-xs text-gray-400" data-oid="2plukqv">
                              {" Examples: Bass 12.1.v15.9.0 → 12.1.v15.X.X, Bass 15.0.v18.0 → 15.0.v18.X.X, and major upgrades like Bass 12 → Bass 15 (while subscribed) "}
                            </p>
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
                </div>
                <form className="space-y-6" data-oid="q4dk:gx" onSubmit={preventSubmit}>
                  <div className="grid md:grid-cols-2 gap-6" data-oid="8bif2zv">
                    <div data-oid="jyx4-0s">
                      <label className="block text-sm font-medium text-gray-300 mb-2" data-oid="xm14ni-">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        placeholder="your.email@company.com"
                        required
                        className="w-full px-4 py-3 border border-gray-600 rounded-lg bg-gray-800 text-white placeholder-gray-400 focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                        data-oid="3p8v-3n"
                        defaultValue=""
                       />
                    </div>
                    <div data-oid="fkt_hh1">
                      <label className="block text-sm font-medium text-gray-300 mb-2" data-oid=".h-0xw-">
                        Company/Organization (Optional)
                      </label>
                      <input
                        type="text"
                        placeholder="Your Company Name"
                        className="w-full px-4 py-3 border border-gray-600 rounded-lg bg-gray-800 text-white placeholder-gray-400 focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                        data-oid="nje4xr1"
                        defaultValue=""
                       />
                    </div>
                  </div>
                  <div data-oid="ium_ayv">
                    <label className="block text-sm font-medium text-gray-300 mb-2" data-oid="70-:klb">
                      Device Serial Number *
                    </label>
                    <div
                      className="mb-3 p-3 bg-blue-900/20 border border-blue-500/30 rounded-lg"
                      data-oid="e:9p88q"
                    >
                      <p className="text-xs text-blue-300 mb-1" data-oid="qob4:27">
                        <strong data-oid="rkx3rn_">
                          Where to find your device serial:
                        </strong>
                      </p>
                      <p className="text-xs text-gray-300 break-words" data-oid="56d-yp6">
                        {"Navigate to "}
                        <strong data-oid="7062dt_">
                          Settings → Device Status
                        </strong>
                        {" or use "}
                        <strong className="break-all" data-oid="9omgffo">
                          adb shell getprop ro.bliss.serialnumber
                        </strong>
                      </p>
                      <p className="text-xs text-gray-400 mt-1" data-oid="7_76l0a">
                        {"For detailed instructions: "}
                        <a
                          href="https://docs.blisscolabs.dev/setup_and_configuration/license-activation/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-400 hover:text-blue-300 underline"
                          data-oid="soccc3y"
                        >
                          License Activation Guide
                        </a>
                      </p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3" data-oid="n5.eujk">
                      <input
                        type="text"
                        placeholder="Enter your device serial number"
                        required
                        className="min-w-0 w-full flex-1 px-4 py-3 border border-gray-600 rounded-lg bg-gray-800 text-white placeholder-gray-400 focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                        data-oid="3ax8bj."
                        defaultValue=""
                       />
                      <button
                        type="button"
                        disabled
                        className="w-full sm:w-auto shrink-0 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium"
                        data-oid="tkm9exj"
                      >
                        Validate
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center" data-oid="10enl6w">
                    <button
                      type="submit"
                      disabled
                      className="w-full sm:w-auto px-6 sm:px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg hover:from-cyan-600 hover:to-blue-700 transition-all duration-300 font-semibold disabled:opacity-50 disabled:cursor-not-allowed text-center text-sm sm:text-base whitespace-normal break-words"
                      data-oid="mj-hc6h"
                    >
                      Validate Serial Number First
                    </button>
                  </div>
                  <div className="text-center" data-oid="bp:z0__">
                    <p className="text-xs text-gray-400" data-oid="_2jsr-_">
                      🔒 Secure payment processing via Stripe • 30-day money-back guarantee • License activation within 24 hours • 20% savings with yearly plan
                    </p>
                  </div>
                </form>
              </div>
              <div className="mt-8 grid md:grid-cols-2 gap-6" data-oid="oveb-97">
                <div className="bg-blue-900/20 border border-blue-500/30 p-6 rounded-lg" data-oid="hh.2_t5">
                  <h4 className="font-semibold text-blue-400 mb-3" data-oid="e6vi9:i">
                    Serial Number Validation
                  </h4>
                  <p className="text-sm text-gray-300" data-oid="0uip_1i">
                    We validate your device serial number against our licensing database to ensure compatibility and prevent duplicate licenses.
                  </p>
                </div>
                <div className="bg-green-900/20 border border-green-500/30 p-6 rounded-lg" data-oid="oubwnnc">
                  <h4 className="font-semibold text-green-400 mb-3" data-oid="nnxk3ou">
                    License Support
                  </h4>
                  <p className="text-sm text-gray-300" data-oid="8f:enf7">
                    Need help with licensing? Our support team is available to assist with validation, installation, and any questions you may have.
                  </p>
                </div>
              </div>
            </div>
          </section>
          <section className="py-16 px-4 bg-gray-900" data-oid="ein1dhh">
            <div className="max-w-6xl mx-auto" data-oid="hjrj:z5">
              <h2 className="text-3xl font-light mb-8 text-center" data-oid="ntaezex">
                Frequently Asked Questions
              </h2>
              <p className="text-center text-gray-300 mb-12 max-w-3xl mx-auto" data-oid="utlmtkz">
                Our commitment to ethical open-source development means transparency in all licensing matters. Here are answers to common questions about our approach.
              </p>
              <div className="space-y-4" data-oid="c6tv6on">
                {bgGray700Data.map((item, index) => (
                  <BgGray700 key={index} {...item} />
                ))}
              </div>
            </div>
          </section>
          <section
            id="licensing-contact"
            className="py-16 px-4 bg-gradient-to-br from-purple-600 to-blue-600"
            data-oid="r9vogvp"
          >
            <div className="max-w-4xl mx-auto text-center" data-oid="x16dp8i">
              <h2 className="text-3xl font-light mb-6 text-white" data-oid="s37do3a">
                Ready to License Bass OS?
              </h2>
              <p className="text-xl text-purple-100 mb-8" data-oid="p13:1:2">
                Get in touch with our licensing team to discuss your project requirements and receive a custom quote.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8" data-oid="5zhxxr-">
                <a
                  href="https://docs.blisscolabs.dev/setup_and_configuration/license-activation/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-3 rounded-lg transition-all duration-200 font-medium bg-white text-purple-600 hover:bg-gray-100 text-center"
                  data-oid="nzeafvh"
                >
                  Licensing Activation
                </a>
                <button
                  className="px-8 py-3 rounded-lg transition-all duration-200 font-medium border border-white text-white hover:bg-white hover:text-purple-600"
                  data-oid="_hb2-xa"
                >
                  Get Licensing Quote
                </button>
              </div>
              <div
                className="transition-all duration-500 ease-in-out overflow-hidden max-h-0 opacity-0"
                data-oid="csg8oy9"
               />
            </div>
          </section>
          <section className="py-8 px-4" data-oid="licensing-contact-info">
            <div className="max-w-6xl mx-auto" data-oid="licensing-contact-container">
              <div
                id="contact"
                className="bg-gradient-to-r from-gray-800 to-gray-900 p-8 rounded-lg border border-gray-600"
                data-oid="contact-section"
              >
                <h3 className="text-2xl font-bold text-white mb-6 text-center" data-oid="contact-title">
                  📞 Need Help Choosing? Let's Talk!
                </h3>
                <div className="grid md:grid-cols-2 gap-8" data-oid="contact-grid">
                  <div data-oid="contact-left">
                    <h4 className="text-lg font-semibold text-cyan-400 mb-4" data-oid="contact-subtitle">
                      Get in Touch
                    </h4>
                    <div className="space-y-3" data-oid="contact-methods">
                      <div className="flex items-center" data-oid="contact-email">
                        <span className="text-cyan-400 mr-3" data-oid="email-icon">
                          📧
                        </span>
                        <div data-oid="email-content">
                          <p className="text-white font-medium" data-oid="email-label">
                            Email Sales Team
                          </p>
                          <a
                            href="https://bassos.navotpala.tech/cdn-cgi/l/email-protection#6e070008012e000f18011a1e0f020f401a0b0d06"
                            className="text-cyan-300 hover:text-cyan-200 transition-colors text-sm"
                            data-oid="email-link"
                          >
                            <span
                              className="__cf_email__"
                              data-cfemail="7b12151d143b151a0d140f0b1a171a550f1e1813"
                            >
                              [email protected]
                            </span>
                          </a>
                        </div>
                      </div>
                      <div className="flex items-center" data-oid="contact-telegram">
                        <span className="text-purple-400 mr-3" data-oid="telegram-icon">
                          💬
                        </span>
                        <div data-oid="telegram-content">
                          <p className="text-white font-medium" data-oid="telegram-label">
                            Join Our Community
                          </p>
                          <a
                            href="https://t.me/navotpala"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-purple-300 hover:text-purple-200 transition-colors text-sm"
                            data-oid="telegram-link"
                          >
                            Telegram Server
                          </a>
                        </div>
                      </div>
                      <div className="flex items-center" data-oid="contact-github">
                        <span className="text-green-400 mr-3" data-oid="github-icon">
                          🐙
                        </span>
                        <div data-oid="github-content">
                          <p className="text-white font-medium" data-oid="github-label">
                            Open Source Code
                          </p>
                          <a
                            href="https://github.com/Bliss-Bass"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-green-300 hover:text-green-200 transition-colors text-sm"
                            data-oid="github-link"
                          >
                            GitHub Organization
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div data-oid="contact-right">
                    <h4 className="text-lg font-semibold text-cyan-400 mb-4" data-oid="response-title">
                      What to Expect
                    </h4>
                    <div className="space-y-3" data-oid="response-info">
                      <div className="flex items-start" data-oid="response-time">
                        <span className="text-green-400 mr-3 mt-0.5" data-oid="response-time-icon">
                          ⚡
                        </span>
                        <div data-oid="response-time-content">
                          <p className="text-white font-medium text-sm" data-oid="response-time-label">
                            Quick Response
                          </p>
                          <p className="text-gray-300 text-xs" data-oid="response-time-desc">
                            We typically respond within 24 hours on business days
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start" data-oid="custom-quote">
                        <span className="text-blue-400 mr-3 mt-0.5" data-oid="custom-quote-icon">
                          💰
                        </span>
                        <div data-oid="custom-quote-content">
                          <p className="text-white font-medium text-sm" data-oid="custom-quote-label">
                            Custom Quotes
                          </p>
                          <p className="text-gray-300 text-xs" data-oid="custom-quote-desc">
                            Pricing tailored to your specific deployment needs
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start" data-oid="technical-support">
                        <span className="text-purple-400 mr-3 mt-0.5" data-oid="technical-support-icon">
                          🛠️
                        </span>
                        <div data-oid="technical-support-content">
                          <p className="text-white font-medium text-sm" data-oid="technical-support-label">
                            Technical Consultation
                          </p>
                          <p className="text-gray-300 text-xs" data-oid="technical-support-desc">
                            Help with architecture planning and implementation
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="mt-6 p-4 bg-blue-900/20 border border-blue-500/30 rounded-lg"
                  data-oid="contact-note"
                >
                  <p className="text-sm text-blue-300 text-center" data-oid="contact-note-text">
                    <strong data-oid="contact-note-bold">
                      💡 Pro Tip:
                    </strong>
                    {" Include details about your project, expected device count, and timeline for the most accurate quote and recommendations."}
                  </p>
                </div>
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
