const textXsData = [
  {"text1": "Restricted Launcher Pro"},
  {"text1": "Grub Admin Password"},
  {"text1": "Wireless Device Lockdown"},
  {"text1": "Power Management API"},
  {"text1": "Hide License Banner"},
];

function TextXs({ text1 }) {
  return (
    <li className="text-xs text-gray-300 flex items-center" data-oid="7.c2wdi">
      <span className="w-1 h-1 bg-cyan-400 rounded-full mr-2 flex-shrink-0" data-oid="ffl84nf" />
      <button className="text-left hover:text-cyan-400 transition-colors cursor-pointer" data-oid="fe0nn3v">
        {text1}
      </button>
    </li>
  );
}

const textXs2Data = [
  {"text1": "Internet Restriction"},
  {"text1": "Grub Admin Password"},
  {"text1": "Network Options"},
  {"text1": "Power Management API"},
];

function TextXs2({ text1 }) {
  return (
    <li className="text-xs text-gray-300 flex items-center" data-oid="7.c2wdi">
      <span className="w-1 h-1 bg-cyan-400 rounded-full mr-2 flex-shrink-0" data-oid="ffl84nf" />
      <button className="text-left hover:text-cyan-400 transition-colors cursor-pointer" data-oid="fe0nn3v">
        {text1}
      </button>
    </li>
  );
}

const textXs3Data = [
  {"text1": "Restricted Launcher Pro"},
  {"text1": "Generic MDM Integration"},
  {"text1": "Internet Restriction"},
  {"text1": "Hide License Banner"},
  {"text1": "Wallpaper Addon"},
];

function TextXs3({ text1 }) {
  return (
    <li className="text-xs text-gray-300 flex items-center" data-oid="7.c2wdi">
      <span className="w-1 h-1 bg-cyan-400 rounded-full mr-2 flex-shrink-0" data-oid="ffl84nf" />
      <button className="text-left hover:text-cyan-400 transition-colors cursor-pointer" data-oid="fe0nn3v">
        {text1}
      </button>
    </li>
  );
}

const textXs4Data = [
  {"text1": "Kiosk Launcher"},
  {"text1": "Addon Bootanimation"},
  {"text1": "Wallpaper Addon"},
  {"text1": "Watermark Customization"},
  {"text1": "Power Management API"},
];

function TextXs4({ text1 }) {
  return (
    <li className="text-xs text-gray-300 flex items-center" data-oid="7.c2wdi">
      <span className="w-1 h-1 bg-cyan-400 rounded-full mr-2 flex-shrink-0" data-oid="ffl84nf" />
      <button className="text-left hover:text-cyan-400 transition-colors cursor-pointer" data-oid="fe0nn3v">
        {text1}
      </button>
    </li>
  );
}

const textXs5Data = [
  {"text1": "Bass Vendor Package Addon"},
  {"text1": "Addon Bootanimation"},
  {"text1": "Wallpaper Addon"},
  {"text1": "Desktop UI (Quickstep)"},
  {"text1": "Taskbar Navigation Addon"},
];

function TextXs5({ text1 }) {
  return (
    <li className="text-xs text-gray-300 flex items-center" data-oid="7.c2wdi">
      <span className="w-1 h-1 bg-cyan-400 rounded-full mr-2 flex-shrink-0" data-oid="ffl84nf" />
      <button className="text-left hover:text-cyan-400 transition-colors cursor-pointer" data-oid="fe0nn3v">
        {text1}
      </button>
    </li>
  );
}

export default function Grid2() {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 mb-16" data-oid="ruzv.gn">
      <div
        className="relative bg-gray-700/50 p-6 rounded-lg border border-gray-600 hover:border-gray-500 transition-all hover:scale-105"
        data-oid="6fbi-wi"
      >
        <div className="mb-4" data-oid="34nk8zp">
          <div className="flex justify-between items-start mb-2" data-oid="d3b0a57">
            <span className="inline-block px-2 py-1 bg-black/30 rounded text-xs font-medium" data-oid="dok.5lw" />
            <span
              className="bg-green-500/20 text-green-400 px-2 py-1 rounded text-xs font-bold"
              data-oid="n5otl8s"
            >
              Save 20%
            </span>
          </div>
          <h3 className="text-xl font-semibold mb-3 text-white" data-oid="t-o.ope">
            {"Retail & POS Bundle"}
          </h3>
        </div>
        <p className="text-gray-200 mb-4 text-sm leading-relaxed" data-oid="wvasz7e">
          Android add-ons for kiosks, self-checkouts, and POS terminals. Perfect for retail environments requiring secure, reliable point-of-sale systems.
        </p>
        <div className="mb-4" data-oid="zrkhd7a">
          <h4 className="text-sm font-medium text-gray-300 mb-2" data-oid="-v_ht5v">
            Included Addons:
          </h4>
          <ul className="space-y-1" data-oid="q-25y96">
            {textXsData.map((item, index) => (
              <TextXs key={index} {...item} />
            ))}
          </ul>
        </div>
        <div className="flex justify-between items-center" data-oid="nbo0iy_">
          <span className="text-xs text-gray-400" data-oid="o9qun7_">
            5 addons
          </span>
          <button
            className="px-4 py-2 rounded transition-colors text-sm font-medium bg-white/20 text-white hover:bg-white/30"
            data-oid="cviwz8u"
          >
            Select Bundle
          </button>
        </div>
      </div>
      <div
        className="relative bg-gray-700/50 p-6 rounded-lg border border-gray-600 hover:border-gray-500 transition-all hover:scale-105"
        data-oid="6fbi-wi"
      >
        <div className="mb-4" data-oid="34nk8zp">
          <div className="flex justify-between items-start mb-2" data-oid="d3b0a57">
            <span className="inline-block px-2 py-1 bg-black/30 rounded text-xs font-medium" data-oid="dok.5lw" />
            <span
              className="bg-green-500/20 text-green-400 px-2 py-1 rounded text-xs font-bold"
              data-oid="n5otl8s"
            >
              Save 18%
            </span>
          </div>
          <h3 className="text-xl font-semibold mb-3 text-white" data-oid="t-o.ope">
            Industrial IoT Bundle
          </h3>
        </div>
        <p className="text-gray-200 mb-4 text-sm leading-relaxed" data-oid="wvasz7e">
          Secure and reliable Android for connected industrial hardware. Optimized for manufacturing, automation, and industrial control systems.
        </p>
        <div className="mb-4" data-oid="zrkhd7a">
          <h4 className="text-sm font-medium text-gray-300 mb-2" data-oid="-v_ht5v">
            Included Addons:
          </h4>
          <ul className="space-y-1" data-oid="q-25y96">
            {textXs2Data.map((item, index) => (
              <TextXs2 key={index} {...item} />
            ))}
          </ul>
        </div>
        <div className="flex justify-between items-center" data-oid="nbo0iy_">
          <span className="text-xs text-gray-400" data-oid="o9qun7_">
            4 addons
          </span>
          <button
            className="px-4 py-2 rounded transition-colors text-sm font-medium bg-white/20 text-white hover:bg-white/30"
            data-oid="cviwz8u"
          >
            Select Bundle
          </button>
        </div>
      </div>
      <div
        className="relative bg-gray-700/50 p-6 rounded-lg border border-gray-600 hover:border-gray-500 transition-all hover:scale-105"
        data-oid="6fbi-wi"
      >
        <div className="mb-4" data-oid="34nk8zp">
          <div className="flex justify-between items-start mb-2" data-oid="d3b0a57">
            <span className="inline-block px-2 py-1 bg-black/30 rounded text-xs font-medium" data-oid="dok.5lw" />
            <span
              className="bg-green-500/20 text-green-400 px-2 py-1 rounded text-xs font-bold"
              data-oid="n5otl8s"
            >
              Save 15%
            </span>
          </div>
          <h3 className="text-xl font-semibold mb-3 text-white" data-oid="t-o.ope">
            {"Education & Thin Client Bundle"}
          </h3>
        </div>
        <p className="text-gray-200 mb-4 text-sm leading-relaxed" data-oid="wvasz7e">
          {"Affordable, manageable Android for classrooms & labs. Streamlined for educational institutions and computer labs."}
        </p>
        <div className="mb-4" data-oid="zrkhd7a">
          <h4 className="text-sm font-medium text-gray-300 mb-2" data-oid="-v_ht5v">
            Included Addons:
          </h4>
          <ul className="space-y-1" data-oid="q-25y96">
            {textXs3Data.map((item, index) => (
              <TextXs3 key={index} {...item} />
            ))}
          </ul>
        </div>
        <div className="flex justify-between items-center" data-oid="nbo0iy_">
          <span className="text-xs text-gray-400" data-oid="o9qun7_">
            5 addons
          </span>
          <button
            className="px-4 py-2 rounded transition-colors text-sm font-medium bg-white/20 text-white hover:bg-white/30"
            data-oid="cviwz8u"
          >
            Select Bundle
          </button>
        </div>
      </div>
      <div
        className="relative bg-gray-700/50 p-6 rounded-lg border border-gray-600 hover:border-gray-500 transition-all hover:scale-105"
        data-oid="6fbi-wi"
      >
        <div className="mb-4" data-oid="34nk8zp">
          <div className="flex justify-between items-start mb-2" data-oid="d3b0a57">
            <span className="inline-block px-2 py-1 bg-black/30 rounded text-xs font-medium" data-oid="dok.5lw" />
            <span
              className="bg-green-500/20 text-green-400 px-2 py-1 rounded text-xs font-bold"
              data-oid="n5otl8s"
            >
              Save 16%
            </span>
          </div>
          <h3 className="text-xl font-semibold mb-3 text-white" data-oid="t-o.ope">
            {"Kiosk & Digital Signage Bundle"}
          </h3>
        </div>
        <p className="text-gray-200 mb-4 text-sm leading-relaxed" data-oid="wvasz7e">
          Modular Android setup for public-facing displays. Ideal for digital signage, information kiosks, and interactive displays.
        </p>
        <div className="mb-4" data-oid="zrkhd7a">
          <h4 className="text-sm font-medium text-gray-300 mb-2" data-oid="-v_ht5v">
            Included Addons:
          </h4>
          <ul className="space-y-1" data-oid="q-25y96">
            {textXs4Data.map((item, index) => (
              <TextXs4 key={index} {...item} />
            ))}
          </ul>
        </div>
        <div className="flex justify-between items-center" data-oid="nbo0iy_">
          <span className="text-xs text-gray-400" data-oid="o9qun7_">
            5 addons
          </span>
          <button
            className="px-4 py-2 rounded transition-colors text-sm font-medium bg-white/20 text-white hover:bg-white/30"
            data-oid="cviwz8u"
          >
            Select Bundle
          </button>
        </div>
      </div>
      <div
        className="relative bg-gray-700/50 p-6 rounded-lg border border-gray-600 hover:border-gray-500 transition-all hover:scale-105"
        data-oid="6fbi-wi"
      >
        <div className="mb-4" data-oid="34nk8zp">
          <div className="flex justify-between items-start mb-2" data-oid="d3b0a57">
            <span className="inline-block px-2 py-1 bg-black/30 rounded text-xs font-medium" data-oid="dok.5lw" />
            <span
              className="bg-green-500/20 text-green-400 px-2 py-1 rounded text-xs font-bold"
              data-oid="n5otl8s"
            >
              Save 14%
            </span>
          </div>
          <h3 className="text-xl font-semibold mb-3 text-white" data-oid="t-o.ope">
            {"Desktop & Workstation Bundle"}
          </h3>
        </div>
        <p className="text-gray-200 mb-4 text-sm leading-relaxed" data-oid="wvasz7e">
          {"Android for x86-64 & ARM desktops and workstations. Full-featured Android desktop experience for productivity environments."}
        </p>
        <div className="mb-4" data-oid="zrkhd7a">
          <h4 className="text-sm font-medium text-gray-300 mb-2" data-oid="-v_ht5v">
            Included Addons:
          </h4>
          <ul className="space-y-1" data-oid="q-25y96">
            <li className="text-xs text-gray-300 flex items-center" data-oid="7.c2wdi">
              <span className="w-1 h-1 bg-cyan-400 rounded-full mr-2 flex-shrink-0" data-oid="ffl84nf" />
              <button
                className="text-left hover:text-cyan-400 transition-colors cursor-pointer"
                data-oid="fe0nn3v"
              >
                Desktop UI (Smart Dock DFC)
              </button>
            </li>
            <li className="text-xs text-gray-300 flex items-center" data-oid="7.c2wdi">
              <span className="w-1 h-1 bg-cyan-400 rounded-full mr-2 flex-shrink-0" data-oid="ffl84nf" />
              <button
                className="text-left hover:text-cyan-400 transition-colors cursor-pointer"
                data-oid="fe0nn3v"
              >
                Power Management API
              </button>
            </li>
          </ul>
        </div>
        <div className="flex justify-between items-center" data-oid="nbo0iy_">
          <span className="text-xs text-gray-400" data-oid="o9qun7_">
            2 addons
          </span>
          <button
            className="px-4 py-2 rounded transition-colors text-sm font-medium bg-white/20 text-white hover:bg-white/30"
            data-oid="cviwz8u"
          >
            Select Bundle
          </button>
        </div>
      </div>
      <div
        className="relative bg-gray-700/50 p-6 rounded-lg border border-gray-600 hover:border-gray-500 transition-all hover:scale-105"
        data-oid="6fbi-wi"
      >
        <div className="mb-4" data-oid="34nk8zp">
          <div className="flex justify-between items-start mb-2" data-oid="d3b0a57">
            <span className="inline-block px-2 py-1 bg-black/30 rounded text-xs font-medium" data-oid="dok.5lw" />
            <span
              className="bg-green-500/20 text-green-400 px-2 py-1 rounded text-xs font-bold"
              data-oid="n5otl8s"
            >
              Save 25%
            </span>
          </div>
          <h3 className="text-xl font-semibold mb-3 text-white" data-oid="t-o.ope">
            Custom Bundle
          </h3>
        </div>
        <p className="text-gray-200 mb-4 text-sm leading-relaxed" data-oid="wvasz7e">
          {"Branded Android OS with Apps for x86-64 & ARM. Complete customization solution with your branding and pre-installed applications."}
        </p>
        <div className="mb-4" data-oid="zrkhd7a">
          <h4 className="text-sm font-medium text-gray-300 mb-2" data-oid="-v_ht5v">
            Included Addons:
          </h4>
          <ul className="space-y-1" data-oid="q-25y96">
            {textXs5Data.map((item, index) => (
              <TextXs5 key={index} {...item} />
            ))}
          </ul>
        </div>
        <div className="flex justify-between items-center" data-oid="nbo0iy_">
          <span className="text-xs text-gray-400" data-oid="o9qun7_">
            5 addons
          </span>
          <button
            className="px-4 py-2 rounded transition-colors text-sm font-medium bg-white/20 text-white hover:bg-white/30"
            data-oid="cviwz8u"
          >
            Select Bundle
          </button>
        </div>
      </div>
    </div>
  );
}
