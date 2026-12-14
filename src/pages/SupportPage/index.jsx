import { Fragment } from "react";
import { Link, PageFrame } from "../../router.jsx";
import BgGray800Footer from "../../components/BgGray800Footer.jsx";
import Grid from "./Grid.jsx";
import SpaceY4 from "./SpaceY4.jsx";
import StickyNav from "../../components/StickyNav.jsx";

const meta = {
  "title": "Support | Bass OS",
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

const flexData = [
  {"oid1": "czu4lxv", "oid2": "up4ve5d", "text1": " 1 ", "oid3": "m4fu3wv", "oid4": "i0st2yp", "text2": " Consultation & Planning ", "oid5": "r0cd:ti", "text3": " Discuss your requirements and select the perfect addons for your use case "},
  {"oid1": "e5sh.9b", "oid2": "pev_o_m", "text1": " 2 ", "oid3": "cbnucfb", "oid4": "ks0.ez0", "text2": " Browse & Select Addons ", "oid5": "o8enwfd", "text3": " Explore our comprehensive addon library and choose the features you need "},
  {"oid1": "mb1m-20", "oid2": "oodxt8u", "text1": " 3 ", "oid3": "bmwlwr5", "oid4": "vg46tf6", "text2": " Custom Build & Integration ", "oid5": "v0avuw-", "text3": " Our team builds and integrates your custom Bass OS with selected addons "},
  {"oid1": "h6rj-4l", "oid2": "28yiog.", "text1": " 4 ", "oid3": "07zmxfd", "oid4": "x_ctbt7", "text2": " Delivery & Support ", "oid5": "5:.rhvx", "text3": " Receive your production-ready build with documentation and ongoing support "},
];

function Flex({ oid1, oid2, text1, oid3, oid4, text2, oid5, text3 }) {
  return (
    <div className="flex items-start" data-oid={oid1}>
      {" "}
      <div
        className="bg-cyan-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-4 mt-1"
        data-oid={oid2}
      >
        {text1}
      </div>
      {" "}
      <div data-oid={oid3}>
        {" "}
        <h4 className="text-white font-semibold" data-oid={oid4}>
          {text2}
        </h4>
        {" "}
        <p className="text-gray-300 text-sm" data-oid={oid5}>
          {text3}
        </p>
        {" "}
      </div>
      {" "}
    </div>
  );
}

const relativeData = [
  {"oid1": "yj7htit", "oid2": "gofxip-", "oid3": "pt6led5", "text1": "1", "oid4": "2-daelv", "text2": "Consultation & Scoping", "oid5": "1qg113y", "text3": "We listen to your needs and define the project requirements."},
  {"oid1": "w:9xpf9", "oid2": "7uudlzs", "oid3": "f4qh0bl", "text1": "2", "oid4": "ksw6rfb", "text2": "Technical Deep Dive & Estimate", "oid5": "mb0qpmi", "text3": "Our engineers analyze the source code, identify exact files and modules to be changed, and estimate development time."},
  {"oid1": "m57skm3", "oid2": "_j86i9d", "oid3": "1kt9dow", "text1": "3", "oid4": "lxjdh9j", "text2": "Development & Implementation", "oid5": "-ao3miw", "text3": "We perform the coding work, whether it's an app update or a low-level OS modification."},
  {"oid1": "kk5h0l6", "oid2": "g.h2-u6", "oid3": "jgp_wj.", "text1": "4", "oid4": "oz1:0fn", "text2": "Compilation & Testing", "oid5": "2jj0vev", "text3": "The \"heavy lifting\" phase. We recompile the entire OS, create a new system image, and rigorously test for stability."},
  {"oid1": "jzp1ds7", "oid2": "cym3m99", "oid3": "t0p8sww", "text1": "5", "oid4": "us8m.1_", "text2": "Delivery & Review", "oid5": "hnjaz:n", "text3": "We deliver the finalized build to you for approval and feedback."},
];

function Relative({ oid1, oid2, oid3, text1, oid4, text2, oid5, text3 }) {
  return (
    <div className="relative" data-oid={oid1}>
      <div
        className="bg-gray-900 border border-gray-700 rounded-lg p-6 text-center relative z-10"
        data-oid={oid2}
      >
        <div
          className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl"
          data-oid={oid3}
        >
          {text1}
        </div>
        <h3 className="text-lg font-semibold text-white mb-2" data-oid={oid4}>
          {text2}
        </h3>
        <p className="text-gray-300 text-sm" data-oid={oid5}>
          {text3}
        </p>
      </div>
    </div>
  );
}

const bgGray700Data = [
  {"text1": "Why does it take several hours to change a few words of text?"},
  {"text1": "Can I just get the source code and do it myself?"},
  {"text1": "What are the typical hardware requirements to compile Android?"},
];

function BgGray700({ text1 }) {
  return (
    <div className="bg-gray-700 rounded-lg border border-gray-600" data-oid=".o:_2gx">
      <button
        className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-600 transition-colors rounded-lg"
        data-oid="rvbtj3f"
      >
        <span className="font-semibold text-white" data-oid="dz:pgp1">
          {text1}
        </span>
        <svg
          className="w-5 h-5 transition-transform "
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          data-oid="nmle7v4"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M19 9l-7 7-7-7"
            data-oid="h:7a8h_"
           />
        </svg>
      </button>
    </div>
  );
}

const flex2Data = [
  {"oid1": "ti7t.31", "oid2": "z_b06o6", "oid3": "d1qw0dq", "oid4": "j.:bjun", "oid5": "zpngfyn", "text1": "Are developing hardware products that need custom Android builds"},
  {"oid1": "1j:::an", "oid2": "351n7xk", "oid3": "8d86q:8", "oid4": "-z8nk3e", "oid5": "psh9.7d", "text1": "Value technical expertise and collaborative partnerships"},
  {"oid1": "2kfych2", "oid2": "-45cgpq", "oid3": "iy4iv9m", "oid4": "43g49sg", "oid5": "qze3w3t", "text1": "Need ongoing support and maintenance for your embedded systems"},
  {"oid1": "q5b-dxt", "oid2": "i-yvc91", "oid3": "w7b.bf4", "oid4": "7nlqcg1", "oid5": "pbejg43", "text1": "Understand the complexity of Android Open Source Project development"},
  {"oid1": "m:lkils", "oid2": ".tr.xqm", "oid3": "gqt..cz", "oid4": "7hwpt.r", "oid5": "0hv87a.", "text1": "Are planning for production volumes that justify custom development"},
];

function Flex2({ oid1, oid2, oid3, oid4, oid5, text1 }) {
  return (
    <li className="flex items-start" data-oid={oid1}>
      <div
        className="w-4 h-4 bg-cyan-500 rounded-full flex items-center justify-center mt-1 flex-shrink-0 mr-3"
        data-oid={oid2}
      >
        <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20" data-oid={oid3}>
          <path
            fillRule="evenodd"
            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
            clipRule="evenodd"
            data-oid={oid4}
           />
        </svg>
      </div>
      <span data-oid={oid5}>
        {text1}
      </span>
    </li>
  );
}

const flex3Data = [
  {"oid1": "k40.du7", "oid2": "213q56g", "oid3": ":mww9om", "oid4": "exq5fso", "oid5": "v_p0r3z", "text1": "You're looking for consumer ROM modifications or personal device customization"},
  {"oid1": "wn5vomg", "oid2": "hj_w4yc", "oid3": ".eze:fo", "oid4": "ihq5jep", "oid5": "ox-n5wi", "text1": "You need immediate fixes without proper planning and testing phases"},
  {"oid1": "b:fi1v:", "oid2": "0p6x_ch", "oid3": "siag:rz", "oid4": "szozx0i", "oid5": "5y-qzqs", "text1": "Your project timeline doesn't allow for our comprehensive development process"},
  {"oid1": "pej1ha2", "oid2": "qtkkh_a", "oid3": "ox:cala", "oid4": "hs7x_rv", "oid5": "_co6nwp", "text1": "You're seeking the lowest-cost option rather than quality engineering"},
  {"oid1": "hlq3vls", "oid2": "we5zl51", "oid3": "g0kouoj", "oid4": "u9byzw4", "oid5": "sz797w-", "text1": "You expect one-time fixes without ongoing support relationships"},
];

function Flex3({ oid1, oid2, oid3, oid4, oid5, text1 }) {
  return (
    <li className="flex items-start" data-oid={oid1}>
      <div
        className="w-4 h-4 bg-orange-500 rounded-full flex items-center justify-center mt-1 flex-shrink-0 mr-3"
        data-oid={oid2}
      >
        <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20" data-oid={oid3}>
          <path
            fillRule="evenodd"
            d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
            clipRule="evenodd"
            data-oid={oid4}
           />
        </svg>
      </div>
      <span data-oid={oid5}>
        {text1}
      </span>
    </li>
  );
}

export default function SupportPage() {
  return (
    <PageFrame meta={meta}>
      <div hidden />
      <div className="min-h-screen bg-gray-900 text-white flex flex-col" data-oid="hfe5:gp">
        <StickyNav />
        <main className="flex-1" data-oid="y5j.-6n">
          <section
            className="py-16 px-4 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900"
            data-oid="ddjdyj4"
          >
            <div className="max-w-6xl mx-auto text-center" data-oid="pcew.b6">
              <h1 className="text-4xl md:text-5xl font-light mb-6" data-oid="l0j:vzl">
                {"Support & Services"}
              </h1>
              <p className="text-xl text-gray-300 mb-6 max-w-3xl mx-auto" data-oid="7kn0uon">
                Get the support you need to succeed with Bass OS. We offer flexible consultation-based services tailored to your specific requirements.
              </p>
              <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto" data-oid="oxk7m9a">
                All Support and Services provided are part of Navotpala Tech's comprehensive Products and Services portfolio.
              </p>
              <div
                className="bg-cyan-900/30 border border-cyan-500/30 rounded-lg p-6 max-w-2xl mx-auto"
                data-oid="mp9dwj0"
              >
                <div className="flex items-center justify-center mb-2" data-oid="j3rbgrx">
                  <div className="w-6 h-6 text-cyan-400 mr-3 relative" data-oid="u-fr2y6">
                    <svg viewBox="0 0 64 64" className="w-full h-full" data-oid="7:t2m7r">
                      <circle
                        cx="32"
                        cy="32"
                        r="28"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        opacity="0.3"
                        className="animate-pulse"
                        data-oid="i.ypmag"
                       />
                      <circle
                        cx="32"
                        cy="32"
                        r="20"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        opacity="0.5"
                        data-oid="w69dv-_"
                      >
                        <animate
                          attributeName="r"
                          values="18;22;18"
                          dur="2s"
                          repeatCount="indefinite"
                          data-oid="ycyraow"
                         />
                      </circle>
                      <circle
                        cx="32"
                        cy="32"
                        r="12"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        opacity="0.7"
                        data-oid="njm3h3m"
                      >
                        <animate
                          attributeName="r"
                          values="10;14;10"
                          dur="1.5s"
                          repeatCount="indefinite"
                          data-oid="0ruy1f9"
                         />
                      </circle>
                      <circle
                        cx="32"
                        cy="32"
                        r="4"
                        fill="currentColor"
                        className="animate-pulse"
                        data-oid="wq5:02q"
                      >
                        <animate
                          attributeName="r"
                          values="3;5;3"
                          dur="1s"
                          repeatCount="indefinite"
                          data-oid="3:cgmmy"
                         />
                      </circle>
                      <line
                        x1="32"
                        y1="8"
                        x2="32"
                        y2="20"
                        stroke="currentColor"
                        strokeWidth="2"
                        opacity="0.6"
                        data-oid="f1zsxa8"
                       />
                      <line
                        x1="32"
                        y1="44"
                        x2="32"
                        y2="56"
                        stroke="currentColor"
                        strokeWidth="2"
                        opacity="0.6"
                        data-oid="e7x-7to"
                       />
                      <line
                        x1="8"
                        y1="32"
                        x2="20"
                        y2="32"
                        stroke="currentColor"
                        strokeWidth="2"
                        opacity="0.6"
                        data-oid="ip_yf56"
                       />
                      <line
                        x1="44"
                        y1="32"
                        x2="56"
                        y2="32"
                        stroke="currentColor"
                        strokeWidth="2"
                        opacity="0.6"
                        data-oid="d7dqdzj"
                       />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-cyan-400" data-oid="neeveqs">
                    Free Initial Consultation
                  </h3>
                </div>
                <p className="text-gray-300 text-sm" data-oid="k90vc.2">
                  Schedule a free 30-minute consultation to discuss your project needs and get personalized recommendations.
                </p>
              </div>
            </div>
          </section>
          <section className="py-16 px-4" data-oid="9jmb8qx">
            <div className="max-w-7xl mx-auto" data-oid="txd4khz">
              <h2 className="text-3xl font-light text-center mb-12" data-oid="ui2rac9">
                Service Levels
              </h2>
              <Grid />
            </div>
          </section>
          <section className="py-16 px-4 bg-gray-800" data-oid="32o26sc">
            {" "}
            <div className="max-w-6xl mx-auto" data-oid="t3ig53_">
              {" "}
              <div className="text-center mb-12" data-oid="xleiscf">
                {" "}
                <h2 className="text-3xl font-light mb-4" data-oid="i3wxv1y">
                  {" Bass OS Custom Build Service "}
                </h2>
                {" "}
                <p className="text-xl text-gray-300 max-w-3xl mx-auto" data-oid=".wk.4ve">
                  {" Transform your vision into reality with our comprehensive custom build service. We handle everything from source setup to addon integration, delivering a production-ready Bass OS build tailored to your exact specifications. "}
                </p>
                {" "}
              </div>
              {" "}
              <div className="grid md:grid-cols-2 gap-8 mb-12" data-oid="rn9nkdg">
                {" "}
                <div className="bg-gray-900 p-8 rounded-lg border border-gray-700" data-oid="gc:kqjy">
                  {" "}
                  <h3 className="text-2xl font-semibold mb-6 text-cyan-400" data-oid="po28j1i">
                    {" What's Included "}
                  </h3>
                  {" "}
                  <SpaceY4 />
                  {" "}
                </div>
                {" "}
                <div className="bg-gray-900 p-8 rounded-lg border border-gray-700" data-oid="4n2p71j">
                  {" "}
                  <h3 className="text-2xl font-semibold mb-6 text-cyan-400" data-oid="29.jkrn">
                    {" How It Works "}
                  </h3>
                  {" "}
                  <div className="space-y-6" data-oid="bmav_sp">
                    {" "}
                    {flexData.map((item, index) => (
                      <Fragment key={index}>
                        <Flex {...item} />
                        {index < flexData.length - 1 ? " " : null}
                      </Fragment>
                    ))}
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              <div className="text-center" data-oid=".ee_i3t">
                {" "}
                <div
                  className="bg-gradient-to-r from-cyan-900/50 to-blue-900/50 p-8 rounded-lg border border-cyan-500/30 max-w-4xl mx-auto"
                  data-oid="b08mijg"
                >
                  {" "}
                  <h3 className="text-2xl font-semibold mb-4 text-white" data-oid="fvsdtpc">
                    {" Build Your Custom Bass OS Today "}
                  </h3>
                  {" "}
                  <p className="text-gray-300 mb-6" data-oid="tk7fsrk">
                    {" Start by exploring our addon library to see what's possible, then contact us for a custom quote. "}
                  </p>
                  {" "}
                  <div className="flex flex-col sm:flex-row gap-4 justify-center" data-oid="2u_l8r1">
                    {" "}
                    <Link
                      className="px-8 py-3 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600 transition-colors font-medium"
                      data-oid="67wib-j"
                      href="/addons"
                    >
                      {" Explore Addons & Bundles "}
                    </Link>
                    {" "}
                    <button
                      className="px-8 py-3 border border-cyan-500 text-cyan-400 rounded-lg hover:bg-cyan-500 hover:text-white transition-colors font-medium"
                      data-oid="i824nqc"
                    >
                      {" Get Custom Build Quote "}
                    </button>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </section>
          <section className="py-16 px-4 bg-gray-800" data-oid="o62-i-e">
            <div className="max-w-6xl mx-auto" data-oid="ok45ol.">
              <div className="text-center mb-12" data-oid="ngyjl4o">
                <h2 className="text-3xl font-light mb-4" data-oid="4-:dqy:">
                  Our Process
                </h2>
                <p className="text-xl text-gray-300 max-w-3xl mx-auto" data-oid="ii9u:55">
                  From initial consultation to final delivery, we follow a proven 5-step process that ensures quality, stability, and professional results for every project.
                </p>
              </div>
              <div className="relative" data-oid="reblk_w">
                <div
                  className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-500 via-cyan-400 to-cyan-500 transform -translate-y-1/2"
                  data-oid="bm0k4fz"
                 />
                <div
                  className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-4"
                  data-oid="00i-irp"
                >
                  {relativeData.map((item, index) => (
                    <Relative key={index} {...item} />
                  ))}
                </div>
              </div>
              <div className="mt-16 max-w-4xl mx-auto" data-oid="f25h8.q">
                <div
                  className="bg-gradient-to-r from-orange-900/30 to-red-900/30 border border-orange-500/30 rounded-lg p-8"
                  data-oid="0zv:c05"
                >
                  <h3 className="text-2xl font-semibold text-orange-400 mb-4 text-center" data-oid="0uzr2p1">
                    Why Even "Simple" Changes Require This Professional Workflow
                  </h3>
                  <p className="text-gray-300 text-lg leading-relaxed text-center" data-oid="vudv4ok">
                    Even a seemingly simple text change in Bass OS requires this entire professional workflow to guarantee a stable, production-ready product. Operating system modifications involve complex dependencies, security considerations, and extensive testing to ensure no new bugs are introduced. Our rigorous process protects your investment and ensures reliable results that meet enterprise standards.
                  </p>
                </div>
              </div>
            </div>
          </section>
          <section className="py-16 px-4 bg-gray-800" data-oid="3h19hmm">
            <div className="max-w-4xl mx-auto" data-oid="mafag9d">
              <div className="text-center mb-12" data-oid="o3r5slk">
                <h2 className="text-3xl font-light mb-4 text-white" data-oid="5mwltlj">
                  Frequently Asked Questions
                </h2>
                <p className="text-xl text-gray-300 max-w-3xl mx-auto" data-oid="pxptrgq">
                  Common questions about our Bass OS development process and services
                </p>
              </div>
              <div className="space-y-4" data-oid="q340tn:">
                {bgGray700Data.map((item, index) => (
                  <BgGray700 key={index} {...item} />
                ))}
              </div>
              <div className="mt-12 text-center" data-oid="r9vyenn">
                <div
                  className="bg-gradient-to-r from-cyan-900/50 to-blue-900/50 p-8 rounded-lg border border-cyan-500/30"
                  data-oid="ehgpxt."
                >
                  <h3 className="text-xl font-semibold mb-4 text-white" data-oid="lgv.q9q">
                    Have More Questions?
                  </h3>
                  <p className="text-gray-300 mb-6" data-oid="fjrqft7">
                    Our team is here to help. Schedule a consultation or contact us directly for personalized answers.
                  </p>
                </div>
              </div>
            </div>
          </section>
          <section className="py-16 px-4 bg-gray-900" data-oid="d.bghk4">
            <div className="max-w-6xl mx-auto" data-oid="w.b4980">
              <div className="text-center mb-12" data-oid="p943meu">
                <h2 className="text-3xl font-light mb-4" data-oid="irv1rm5">
                  Is Our Service Right for You?
                </h2>
                <p className="text-xl text-gray-300 max-w-3xl mx-auto" data-oid="zij1mzv">
                  We Partner Best With Forward-Thinking Organizations
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-12" data-oid="_-yiax-">
                <div className="bg-gray-800 p-8 rounded-lg border border-gray-700" data-oid="41d2.cd">
                  <h3 className="text-2xl font-semibold mb-6 text-cyan-400" data-oid="k4trlsu">
                    Our Ideal Partners
                  </h3>
                  <div className="space-y-4 text-gray-300" data-oid="314o__2">
                    <p data-oid="xrlwr5y">
                      We provide specialized engineering services for businesses developing dedicated hardware products. Our ideal partners understand that embedded software development is a collaborative and technical process.
                    </p>
                    <p data-oid="ei9yki6">
                      We are a great fit for companies looking for a long-term engineering partner to handle the complexities of the Android Open Source Project, from initial bring-up to ongoing maintenance.
                    </p>
                    <div className="mt-6" data-oid="mc.h876">
                      <h4 className="text-lg font-semibold text-white mb-3" data-oid="iq-zlnk">
                        You're a perfect fit if you:
                      </h4>
                      <ul className="space-y-2" data-oid="hucs5jo">
                        {flex2Data.map((item, index) => (
                          <Flex2 key={index} {...item} />
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="bg-gray-800 p-8 rounded-lg border border-gray-700" data-oid="x3vlxoi">
                  <h3 className="text-2xl font-semibold mb-6 text-orange-400" data-oid="tb426yi">
                    We May Not Be the Right Fit If...
                  </h3>
                  <div className="space-y-4 text-gray-300" data-oid="-9uxbvx">
                    <p data-oid="v78alac">
                      To ensure we can provide the best service to our clients, we focus on specific types of projects and partnerships.
                    </p>
                    <div className="mt-6" data-oid="919z.xa">
                      <ul className="space-y-2" data-oid="2vbcubw">
                        {flex3Data.map((item, index) => (
                          <Flex3 key={index} {...item} />
                        ))}
                      </ul>
                    </div>
                    <div
                      className="mt-6 p-4 bg-orange-900/20 border border-orange-500/30 rounded-lg"
                      data-oid="y7hj1h."
                    >
                      <h4 className="text-lg font-semibold text-orange-400 mb-2" data-oid="a9i9y8b">
                        Looking for Something Different?
                      </h4>
                      <p className="text-sm text-gray-300" data-oid="b1e0r9n">
                        If you're looking for consumer ROM modifications or hobbyist support, we recommend checking out the community resources and forums available for popular custom ROMs.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="text-center mt-12" data-oid="yadp8ps">
                <div
                  className="bg-gradient-to-r from-cyan-900/50 to-blue-900/50 p-8 rounded-lg border border-cyan-500/30 max-w-4xl mx-auto"
                  data-oid="1nohcp6"
                >
                  <h3 className="text-2xl font-semibold mb-4 text-white" data-oid="ri4r72s">
                    Ready to Partner With Us?
                  </h3>
                  <p className="text-gray-300 mb-6" data-oid="r3gwzto">
                    If this sounds like your project and organization, we'd love to discuss how we can help bring your hardware vision to life with custom Bass OS solutions.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center" data-oid="px9885j">
                    <button
                      className="px-8 py-3 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600 transition-colors font-medium"
                      data-oid="n_nqbgb"
                    >
                      Schedule a Consultation
                    </button>
                    <button
                      className="px-8 py-3 border border-cyan-500 text-cyan-400 rounded-lg hover:bg-cyan-500 hover:text-white transition-colors font-medium"
                      data-oid=".c04dqs"
                    >
                      Tell Us About Your Project
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section id="contact" className="py-16 px-4 bg-cyan-500" data-oid="rsu6z6p">
            <div className="max-w-4xl mx-auto text-center" data-oid="739gf1v">
              <h2 className="text-3xl font-light mb-6 text-white" data-oid="h8wtm_r">
                Ready to Get Started?
              </h2>
              <p className="text-xl text-cyan-100 mb-8" data-oid="6lwtger">
                Contact our team to discuss your specific requirements and get a custom quote.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8" data-oid="29zbq_m">
                <a
                  href="https://docs.blisscolabs.dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-3 rounded-lg transition-all duration-200 font-medium bg-white text-cyan-600 hover:bg-gray-100 text-center"
                  data-oid="-cq.doo"
                >
                  View Documentation
                </a>
                <button
                  className="px-8 py-3 rounded-lg transition-all duration-200 font-medium border border-white text-white hover:bg-white hover:text-cyan-600"
                  data-oid="x7g9g:u"
                >
                  Schedule Consultation
                </button>
                <button
                  className="px-8 py-3 rounded-lg transition-all duration-200 font-medium border border-white text-white hover:bg-white hover:text-cyan-600"
                  data-oid="hem:wn8"
                >
                  Contact Sales
                </button>
              </div>
              <div
                className="transition-all duration-500 ease-in-out overflow-hidden max-h-0 opacity-0"
                data-oid="w304dy8"
               />
            </div>
          </section>
        </main>
        <BgGray800Footer />
      </div>
      {" "}
    </PageFrame>
  );
}
