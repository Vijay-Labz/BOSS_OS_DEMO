import { Fragment } from "react";
import BgGray800 from "./BgGray800.jsx";

const flexData = [
  {"oid1": "_.8f0a3", "oid2": "v4xa39-", "oid3": "l8eieu3", "oid4": "9050qut", "text1": "Open source projects", "text2": " with public repositories"},
  {"oid1": "097w_q1", "oid2": "txh8gtu", "oid3": "8cvecej", "oid4": "nhejwe_", "text1": "Educational use", "text2": " in schools & universities"},
  {"oid1": "9faic_a", "oid2": "mfw1btc", "oid3": "mwt_t-v", "oid4": "a4c1qt4", "text1": "Research & development", "text2": " with open results"},
  {"oid1": "t70kcf5", "oid2": "l_4u30b", "oid3": "cho3fna", "oid4": "bzc33ph", "text1": "Personal projects", "text2": " for learning"},
];

function Flex({ oid1, oid2, oid3, oid4, text1, text2 }) {
  return (
    <div className="flex items-center" data-oid={oid1}>
      <span className="text-green-400 mr-2" data-oid={oid2}>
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
  {"oid1": "ej8ixqz-perfect-for-1", "oid2": "ej8ixqz-perfect-for-1-bullet", "oid3": "ej8ixqz-perfect-for-1-text", "text1": " Evaluation & testing of bleeding-edge features or capabilities "},
  {"oid1": "ej8ixqz-perfect-for-2", "oid2": "ej8ixqz-perfect-for-2-bullet", "oid3": "ej8ixqz-perfect-for-2-text", "text1": " Learning & tutorials for developers "},
  {"oid1": "ej8ixqz-perfect-for-3", "oid2": "ej8ixqz-perfect-for-3-bullet", "oid3": "ej8ixqz-perfect-for-3-text", "text1": " Small hobby projects & prototypes "},
];

function Flex2({ oid1, oid2, oid3, text1 }) {
  return (
    <div className="flex items-center" data-oid={oid1}>
      {" "}
      <span className="text-purple-400 mr-2" data-oid={oid2}>
        {" • "}
      </span>
      {" "}
      <span data-oid={oid3}>
        {text1}
      </span>
      {" "}
    </div>
  );
}

const flex3Data = [
  {"oid1": "ej8ixqz-limitations-1", "oid2": "ej8ixqz-limitations-1-bullet", "oid3": "ej8ixqz-limitations-1-text", "text1": " Experimental features only - No refined functionality "},
  {"oid1": "ej8ixqz-limitations-2", "oid2": "ej8ixqz-limitations-2-bullet", "oid3": "ej8ixqz-limitations-2-text", "text1": " Same licensing as Bass OS - Personal/educational only, no commercial use "},
  {"oid1": "ej8ixqz-limitations-3", "oid2": "ej8ixqz-limitations-3-bullet", "oid3": "ej8ixqz-limitations-3-text", "text1": " Community support only - No priority assistance "},
  {"oid1": "ej8ixqz-limitations-4", "oid2": "ej8ixqz-limitations-4-bullet", "oid3": "ej8ixqz-limitations-4-text", "text1": " Constantly moving source- Not stable versioning "},
];

function Flex3({ oid1, oid2, oid3, text1 }) {
  return (
    <div className="flex items-center" data-oid={oid1}>
      {" "}
      <span className="text-amber-400 mr-2" data-oid={oid2}>
        {" • "}
      </span>
      {" "}
      <span data-oid={oid3}>
        {text1}
      </span>
      {" "}
    </div>
  );
}

export default function Grid2() {
  return (
    <div className="grid md:grid-cols-3 gap-8 mb-12" data-oid="0te.oz0">
      <BgGray800 />
      <div
        className="bg-gray-800 p-6 rounded-lg border border-green-500/50 relative overflow-hidden"
        data-oid="dz2k8y1"
      >
        <div className="absolute top-4 right-4" data-oid="cdbp8e-">
          <span
            className="bg-green-500 text-white text-xs px-2 py-1 rounded-full font-medium"
            data-oid="s2l2x6f"
          >
            OPEN SOURCE
          </span>
        </div>
        <div className="flex items-center mb-4" data-oid="ldj2-:t">
          <div
            className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center mr-3"
            data-oid="6cv75rt"
          >
            <svg
              className="w-5 h-5 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              data-oid="53:bbhr"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                data-oid="3250sur"
               />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-green-400" data-oid="3bxvpf.">
            GNU GPL v3 License
          </h3>
        </div>
        <p className="text-gray-300 mb-4" data-oid="ycvshq9">
          <strong className="text-white" data-oid="n.:nntr">
            Free for compliant use.
          </strong>
          {" Bass OS under GPLv3 is available at no cost for projects that can meet all copyleft requirements. Note: GPL source is released with a delay - current release is Bass OS 12.1."}
        </p>
        <div className="space-y-3" data-oid="fszhb.p">
          <div className="flex justify-between items-center bg-green-900/20 p-3 rounded-lg" data-oid="85f1f:g">
            <span className="text-gray-300 font-medium" data-oid="95w5no8">
              Open Source License
            </span>
            <span className="text-green-400 font-bold text-lg" data-oid="o_fmbo5">
              FREE*
            </span>
          </div>
          <div className="bg-amber-900/20 border border-amber-500/30 p-3 rounded-lg" data-oid="o20b1aq">
            <div className="flex items-start space-x-2" data-oid="ui8:-l-">
              <span className="text-amber-400 text-sm mt-0.5" data-oid="6f:uprs">
                *
              </span>
              <div data-oid="dsewjk0">
                <p className="text-xs font-semibold text-amber-300 mb-1" data-oid="49zw9ix">
                  What "FREE*" means:
                </p>
                <p className="text-xs text-gray-300" data-oid="b3i219w">
                  {"Free to use, but you must comply with GPL v3 requirements: "}
                  <strong className="text-amber-300" data-oid=":vf_h8.">
                    make your source code publicly available
                  </strong>
                  {" and license derivative works under GPL v3. Commercial use allowed with compliance."}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-green-900/20 border border-green-500/30 p-3 rounded-lg" data-oid="k.qnddb">
            <p className="text-sm font-semibold text-green-300 mb-2" data-oid="j86cn.p">
              Perfect for:
            </p>
            <div className="grid grid-cols-1 gap-1 text-xs text-gray-300" data-oid="q4s_m0q">
              {flexData.map((item, index) => (
                <Flex key={index} {...item} />
              ))}
            </div>
          </div>
          <div className="bg-blue-900/20 border border-blue-500/30 p-3 rounded-lg mb-3" data-oid="25vp75a">
            <div className="flex items-start space-x-2" data-oid="79gs8-4">
              <div
                className="w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0"
                data-oid="bbjfjz8"
              >
                <svg
                  className="w-2.5 h-2.5 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  data-oid="tlxhxhp"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    data-oid="jvzt4ss"
                   />
                </svg>
              </div>
              <div data-oid=".ld5orb">
                <p className="text-xs font-semibold text-blue-300 mb-1" data-oid="987hgod">
                  Source Release Timeline:
                </p>
                <p className="text-xs text-gray-300" data-oid="jxp4a-.">
                  {"GPL source is released with a delay. Currently available: "}
                  <strong className="text-blue-300" data-oid="h:kth7:">
                    Bass OS 12.1
                  </strong>
                  {" . Latest binary releases (Bass OS 15) require commercial licensing for immediate access."}
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-2" data-oid="esg:u6m">
            <a
              href="https://github.com/Bliss-Bass/bass-os"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors text-center text-sm font-medium"
              data-oid="h.-u:zp"
            >
              GPL Source v12.1 (AMD64 [Intel/AMD])
            </a>
            <a
              href="https://github.com/Bliss-Bass/Bass-ARM"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors text-center text-sm font-medium"
              data-oid="0iyif2m"
            >
              GPL Source v14.0 (arm64 [Raspberry Pi 4])
            </a>
          </div>
          <div className="text-center" data-oid="w:bl:mi">
            <a
              href="https://www.gnu.org/licenses/gpl-3.0.html"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-green-400 hover:text-green-300 transition-colors font-medium"
              data-oid="0:wirzi"
            >
              Read Full GPLv3 License Terms
            </a>
          </div>
        </div>
      </div>
      <div
        className="bg-gray-800 p-6 rounded-lg border border-purple-500/50 relative overflow-hidden"
        data-oid="ej8ixqz"
      >
        {" "}
        <div className="absolute top-4 right-4" data-oid="ej8ixqz-badge">
          {" "}
          <span
            className="bg-purple-500 text-white text-xs px-2 py-1 rounded-full font-medium"
            data-oid="ej8ixqz-badge-text"
          >
            {" COMMUNITY "}
          </span>
          {" "}
        </div>
        {" "}
        <div className="flex items-center mb-4" data-oid="ej8ixqz-header">
          {" "}
          <div
            className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center mr-3"
            data-oid="ej8ixqz-icon"
          >
            {" "}
            <svg
              className="w-5 h-5 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              data-oid="5zymogg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                data-oid="j2qam6_"
               />
            </svg>
            {" "}
          </div>
          {" "}
          <h3 className="text-xl font-semibold text-purple-400" data-oid="ej8ixqz-title">
            {" Community Edition "}
          </h3>
          {" "}
        </div>
        {" "}
        <p className="text-gray-300 mb-4" data-oid="ej8ixqz-description">
          {" "}
          <strong className="text-white" data-oid="ej8ixqz-description-bold">
            {" Bleeding-edge development focus. "}
          </strong>
          {" Bliss source prioritizes cutting-edge features and experimental development over stability or productization. Bass OS provides the stable, production-ready platform with comprehensive product and configuration features that Bliss source does not offer. "}
        </p>
        {" "}
        <div className="space-y-3" data-oid="ej8ixqz-content">
          {" "}
          <div
            className="flex justify-between items-center bg-purple-900/20 p-3 rounded-lg"
            data-oid="ej8ixqz-price"
          >
            {" "}
            <span className="text-gray-300 font-medium" data-oid="ej8ixqz-price-label">
              {" Community License "}
            </span>
            {" "}
            <span className="text-purple-400 font-bold text-lg" data-oid="ej8ixqz-price-value">
              {" FREE "}
            </span>
            {" "}
          </div>
          {" "}
          <div
            className="bg-purple-900/20 border border-purple-500/30 p-3 rounded-lg"
            data-oid="ej8ixqz-perfect-for"
          >
            {" "}
            <p className="text-sm font-semibold text-purple-300 mb-2" data-oid="ej8ixqz-perfect-for-title">
              {" Perfect for: "}
            </p>
            {" "}
            <div className="grid grid-cols-1 gap-1 text-xs text-gray-300" data-oid="ej8ixqz-perfect-for-list">
              {" "}
              {flex2Data.map((item, index) => (
                <Fragment key={index}>
                  <Flex2 {...item} />
                  {index < flex2Data.length - 1 ? " " : null}
                </Fragment>
              ))}
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <div
            className="bg-amber-900/20 border border-amber-500/30 p-3 rounded-lg"
            data-oid="ej8ixqz-limitations"
          >
            {" "}
            <p className="text-sm font-semibold text-amber-300 mb-2" data-oid="ej8ixqz-limitations-title">
              {" Community Limitations: "}
            </p>
            {" "}
            <div className="grid grid-cols-1 gap-1 text-xs text-gray-300" data-oid="ej8ixqz-limitations-list">
              {" "}
              {flex3Data.map((item, index) => (
                <Fragment key={index}>
                  <Flex3 {...item} />
                  {index < flex3Data.length - 1 ? " " : null}
                </Fragment>
              ))}
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <div className="space-y-3" data-oid="ej8ixqz-downloads">
            {" "}
            <div className="bg-gray-700/30 border border-gray-600 rounded-lg p-3" data-oid="wes_-dm">
              {" "}
              <h4 className="text-sm font-semibold text-purple-300 mb-2" data-oid="fzr-76w">
                {" ARM Devices (Phones, Tablets) "}
              </h4>
              {" "}
              <a
                href="https://github.com/BlissROMs"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full px-3 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors text-center text-sm font-medium"
                data-oid="ej8ixqz-download-arm"
              >
                {" Bliss ROM Source (ARM) "}
              </a>
              {" "}
            </div>
            {" "}
            <div className="bg-gray-700/30 border border-gray-600 rounded-lg p-3" data-oid="sndxzif">
              {" "}
              <h4 className="text-sm font-semibold text-purple-300 mb-2" data-oid="y8fq18v">
                {" x86/Generic Devices (PCs, Laptops, VMs) "}
              </h4>
              {" "}
              <div className="flex flex-col gap-2" data-oid="4klo902">
                {" "}
                <a
                  href="https://github.com/BlissRoms-x86"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full px-3 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors text-center text-sm font-medium"
                  data-oid="ej8ixqz-download-x86-legacy"
                >
                  {" Bliss OS Source (Android 7-12.1) "}
                </a>
                {" "}
                <a
                  href="https://github.com/BlissOS"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full px-3 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors text-center text-sm font-medium"
                  data-oid="ej8ixqz-download-x86-new"
                >
                  {" Bliss OS Source (Android 13++) "}
                </a>
                {" "}
                <a
                  href="https://github.com/android-generic"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full px-3 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors text-center text-sm font-medium"
                  data-oid="ej8ixqz-download-android-generic"
                >
                  {" Android-Generic Project "}
                </a>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <div className="text-center" data-oid="ej8ixqz-upgrade-note">
            {" "}
            <p className="text-xs text-gray-400" data-oid="ej8ixqz-upgrade-note-text">
              {" Ready to upgrade? "}
              <a
                href="#contact"
                className="text-purple-400 hover:text-purple-300 transition-colors font-medium"
                data-oid="ej8ixqz-upgrade-link"
              >
                {" Contact us for commercial licensing "}
              </a>
              {" "}
            </p>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </div>
    </div>
  );
}
