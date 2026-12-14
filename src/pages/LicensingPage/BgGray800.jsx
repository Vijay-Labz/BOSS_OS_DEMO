const flexData = [
  {"oid1": "1dr8lwg", "oid2": "-nk3khm", "oid3": "s2x:pd3", "oid4": "gbyw5kz", "text1": "OEM Integration:", "text2": " Tablets, kiosks, digital signage"},
  {"oid1": "ax:sthq", "oid2": "cc:7tod", "oid3": "sjp6tuv", "oid4": "h:9bfn0", "text1": "Enterprise Apps:", "text2": " Custom business solutions"},
  {"oid1": "q72wv7h", "oid2": "6y6-k-t", "oid3": "10zb-br", "oid4": "8yefwog", "text1": "SaaS Platforms:", "text2": " Cloud-based services"},
  {"oid1": "nhqwww2", "oid2": "ipb9avo", "oid3": "957p3yg", "oid4": ":2139ii", "text1": "Product Development:", "text2": " When GPL compliance isn't feasible"},
];

function Flex({ oid1, oid2, oid3, oid4, text1, text2 }) {
  return (
    <div className="flex items-center" data-oid={oid1}>
      <span className="text-cyan-400 mr-2" data-oid={oid2}>
        •
      </span>
      <span data-oid={oid3}>
        <strong data-oid={oid4}>
          {text1}
        </strong>
        {text2}
      </span>
    </div>
  );
}

const flex2Data = [
  {"oid1": "_k9ayjb", "oid2": "jffx1fl", "oid3": "1g9pt0w", "oid4": "kayl89m", "oid5": "jnmvc5_", "oid6": "2r1yzrg", "text1": "No GPL obligations", "text2": " - Keep source private"},
  {"oid1": "2p2.7fe", "oid2": "yb6lt32", "oid3": "zagyok3", "oid4": "-4dbego", "oid5": "pcg:9qx", "oid6": "tycoks1", "text1": "Priority support", "text2": " - Direct access to developers"},
  {"oid1": "q2:vgs-", "oid2": "ukmx5_1", "oid3": "ofqqhy:", "oid4": "wo1.xr1", "oid5": "m5e8zhl", "oid6": "gr03n2w", "text1": "Custom branding", "text2": " - White-label solutions"},
  {"oid1": "bb6d69z", "oid2": "bzilpia", "oid3": "6g__0on", "oid4": "3hol7ee", "oid5": "ovde_y9", "oid6": "9o:8dqn", "text1": "Latest releases", "text2": " - Immediate access to newest versions"},
  {"oid1": "dzwls0.", "oid2": "huyq604", "oid3": "c0bigr:", "oid4": "guol3xy", "oid5": "2-pn6as", "oid6": "wevfbuh", "text1": "Flexible terms", "text2": " - Tailored to your needs"},
];

function Flex2({ oid1, oid2, oid3, oid4, oid5, oid6, text1, text2 }) {
  return (
    <div className="flex items-start" data-oid={oid1}>
      <div
        className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0 mr-2"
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
        <strong data-oid={oid6}>
          {text1}
        </strong>
        {text2}
      </span>
    </div>
  );
}

export default function BgGray800() {
  return (
    <div
      className="bg-gray-800 p-6 rounded-lg border border-cyan-500/50 relative overflow-hidden"
      data-oid="qtwstp-"
    >
      <div className="absolute top-4 right-4" data-oid="7w_uw8w">
        <span className="bg-cyan-500 text-white text-xs px-2 py-1 rounded-full font-medium" data-oid="g37bq.w">
          ENTERPRISE
        </span>
      </div>
      <div className="flex items-center mb-4" data-oid="c6wi60-">
        <div
          className="w-8 h-8 bg-cyan-500 rounded-full flex items-center justify-center mr-3"
          data-oid="gbnm431"
        >
          <svg
            className="w-5 h-5 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            data-oid="o_8c1-:"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
              data-oid="mz4_8nz"
             />
          </svg>
        </div>
        <h3 className="text-xl font-semibold text-cyan-400" data-oid="253iu2e">
          Commercial License
        </h3>
      </div>
      <p className="text-gray-300 mb-4" data-oid="piktoxw">
        <strong className="text-white" data-oid="10-_e.3">
          Freedom from GPL obligations.
        </strong>
        {" Develop proprietary applications, keep your source code private, and distribute under your own terms with enterprise-grade support."}
      </p>
      <div className="space-y-4" data-oid="_tt5:41">
        <div className="bg-cyan-900/20 border border-cyan-500/30 p-3 rounded-lg" data-oid="-8udh0x">
          <p className="text-sm font-semibold text-cyan-300 mb-2" data-oid="::hiq9:">
            Perfect for:
          </p>
          <div className="grid grid-cols-1 gap-1 text-xs text-gray-300" data-oid="e9y:gdg">
            {flexData.map((item, index) => (
              <Flex key={index} {...item} />
            ))}
          </div>
        </div>
        <div className="bg-green-900/20 border border-green-500/30 p-3 rounded-lg" data-oid="emusrno">
          <p className="text-sm font-semibold text-green-300 mb-2" data-oid="rck:t_s">
            Key Benefits:
          </p>
          <div className="grid grid-cols-1 gap-1 text-xs text-gray-300" data-oid="g72sfql">
            {flex2Data.map((item, index) => (
              <Flex2 key={index} {...item} />
            ))}
          </div>
        </div>
        <div className="text-center" data-oid="ipt1:4_">
          <div className="bg-gray-700/50 p-4 rounded-lg mb-4" data-oid=".8szs4u">
            <p className="text-sm text-gray-300 font-medium mb-1" data-oid="u52zxag">
              Enterprise Pricing
            </p>
            <p className="text-xs text-gray-400" data-oid="asjq7ks">
              Custom quotes based on deployment scale, device count, and specific requirements. Volume discounts available.
            </p>
          </div>
        </div>
        <a
          href="#contact"
          className="w-full px-4 py-3 bg-gradient-to-r from-cyan-500 to-cyan-600 text-white rounded-lg hover:from-cyan-600 hover:to-cyan-700 transition-all duration-300 text-center block font-semibold shadow-lg hover:shadow-cyan-500/25"
          data-oid="pjeeyvr"
        >
          Get Commercial License Quote
        </a>
      </div>
    </div>
  );
}
