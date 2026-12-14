import { Fragment } from "react";
import Flex from "./Flex.jsx";
import Grid2 from "./Grid2.jsx";

const flex2Data = [
  {"oid1": "benefit-1", "oid2": "g3apsbj", "oid3": "z7jvuwl", "oid4": "w4hnoi3", "oid5": "benefit-text-1", "oid6": "bold-1", "text1": "Continuous updates:", "text2": " All minor and major version updates while subscribed "},
  {"oid1": "benefit-2", "oid2": "s1cxk.m", "oid3": "neyxyln", "oid4": ":siwwp4", "oid5": "benefit-text-2", "oid6": "bold-2", "text1": "Major upgrades included:", "text2": " Bass 12 → Bass 15 (while active) "},
  {"oid1": "benefit-3", "oid2": "j84lnjz", "oid3": "m_0aiv9", "oid4": "7:ojmwl", "oid5": "benefit-text-3", "oid6": "bold-3", "text1": "Flexible billing:", "text2": " Monthly or yearly options "},
  {"oid1": "benefit-4", "oid2": "xa8h08o", "oid3": "klu_ig.", "oid4": "jp26pcq", "oid5": "benefit-text-4", "oid6": "bold-4", "text1": "20% savings:", "text2": " With yearly subscription "},
];

function Flex2({ oid1, oid2, oid3, oid4, oid5, oid6, text1, text2 }) {
  return (
    <li className="flex items-start" data-oid={oid1}>
      {" "}
      <div
        className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center mt-1 flex-shrink-0 mr-2"
        data-oid={oid2}
      >
        {" "}
        <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20" data-oid={oid3}>
          <path
            fillRule="evenodd"
            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
            clipRule="evenodd"
            data-oid={oid4}
           />
        </svg>
        {" "}
      </div>
      {" "}
      <span data-oid={oid5}>
        {" "}
        <strong data-oid={oid6}>
          {text1}
        </strong>
        {text2}
      </span>
      {" "}
    </li>
  );
}

export default function Prose() {
  return (
    <div className="prose prose-invert max-w-none" data-oid="jsjyuz7">
      <div className="text-center mb-8" data-oid="3q9aep4">
        <h3 className="text-2xl font-semibold text-white mb-3" data-oid="-po8fs9">
          Choose Your Licensing Path
        </h3>
        <p className="text-lg text-gray-300 max-w-3xl mx-auto" data-oid="6maw4e1">
          Select the licensing option that best fits your project needs, compliance requirements, and business goals.
        </p>
      </div>
      <Flex />
      <Grid2 />
      <div className="bg-gray-700/30 border border-gray-600 rounded-lg p-6 mb-8" data-oid="8ycz5ah">
        <h4 className="text-lg font-semibold text-white mb-4 text-center" data-oid="1raslvm">
          Quick License Comparison
        </h4>
        <div className="overflow-x-auto" data-oid="1vmlph1">
          <table className="w-full text-sm" data-oid="sqg0r8t">
            <thead data-oid="3j_i1iy">
              <tr className="border-b border-gray-600" data-oid="3e8ag_h">
                <th className="text-left py-2 text-gray-300" data-oid="m2o6y4p">
                  Feature
                </th>
                <th className="text-center py-2 text-cyan-400" data-oid="5piun0z">
                  Commercial
                </th>
                <th className="text-center py-2 text-green-400" data-oid="4av797g">
                  GPL v3
                </th>
                <th className="text-center py-2 text-purple-400" data-oid=".x9nw4c">
                  Community
                </th>
              </tr>
            </thead>
            <tbody className="text-gray-300" data-oid="gnze7-5">
              <tr className="border-b border-gray-700/50" data-oid="y:spn7t">
                <td className="py-2" data-oid="r-qsgby">
                  Keep source private
                </td>
                <td className="text-center py-2 text-green-400" data-oid="340koh4">
                  ✓
                </td>
                <td className="text-center py-2 text-red-400" data-oid="7c-i2lp">
                  ✗
                </td>
                <td className="text-center py-2 text-red-400" data-oid="63etqlm">
                  ✗
                </td>
              </tr>
              <tr className="border-b border-gray-700/50" data-oid="n_kzmr:">
                <td className="py-2" data-oid="soe1moc">
                  Commercial use
                </td>
                <td className="text-center py-2 text-green-400" data-oid="l7t46.2">
                  ✓
                </td>
                <td className="text-center py-2 text-amber-400" data-oid="zo3gr__">
                  ⚠*
                </td>
                <td className="text-center py-2 text-amber-400" data-oid="zsss7gn">
                  ⚠*
                </td>
              </tr>
              <tr className="border-b border-gray-700/50" data-oid="st2p_e.">
                <td className="py-2" data-oid="egad_6m">
                  Priority support
                </td>
                <td className="text-center py-2 text-green-400" data-oid="l-7gikj">
                  ✓
                </td>
                <td className="text-center py-2 text-gray-500" data-oid=":bxjf37">
                  ✗
                </td>
                <td className="text-center py-2 text-gray-500" data-oid="31976xu">
                  ✗
                </td>
              </tr>
              <tr className="border-b border-gray-700/50" data-oid="z6v_3o0">
                <td className="py-2" data-oid="_vz8d6i">
                  Enterprise features
                </td>
                <td className="text-center py-2 text-green-400" data-oid="qxj-5ty">
                  ✓
                </td>
                <td className="text-center py-2 text-green-400" data-oid="l8eqlv_">
                  ✓
                </td>
                <td className="text-center py-2 text-amber-400" data-oid="qxi-yq1">
                  Basic
                </td>
              </tr>
              <tr className="border-b border-gray-700/50" data-oid="h-uqz.w">
                <td className="py-2" data-oid="5e_da4-">
                  Latest version access
                </td>
                <td className="text-center py-2 text-green-400" data-oid="j:_d6bx">
                  ✓
                </td>
                <td className="text-center py-2 text-amber-400" data-oid="ya8l.aj">
                  Delayed
                </td>
                <td className="text-center py-2 text-amber-400" data-oid="re.yccp">
                  Delayed
                </td>
              </tr>
              <tr data-oid="a1rx4t-">
                <td className="py-2" data-oid="2lda-z8">
                  Cost
                </td>
                <td className="text-center py-2 text-cyan-400" data-oid="6okw4b0">
                  Custom
                </td>
                <td className="text-center py-2 text-green-400" data-oid="2515lvr">
                  FREE
                </td>
                <td className="text-center py-2 text-green-400" data-oid="w07dc40">
                  FREE
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="text-xs text-amber-300 mt-3 text-center space-y-1" data-oid=".8ac341">
          <p data-oid="pfw_f7a">
            * Commercial use requires GPL compliance or commercial license
          </p>
          <p data-oid=":94pvu5">
            ** GPL source released with delay (current: v12.1, latest binary: v15)
          </p>
        </div>
      </div>
      <div
        className="bg-gradient-to-r from-cyan-900/20 to-blue-900/20 border border-cyan-500/30 rounded-lg p-6 mb-6"
        data-oid="subscription-benefits"
      >
        {" "}
        <h4 className="text-lg font-semibold text-white mb-4 text-center" data-oid="subscription-title">
          {" Commercial License Subscription Benefits "}
        </h4>
        {" "}
        <div className="grid md:grid-cols-2 gap-6" data-oid="subscription-grid">
          {" "}
          <div className="bg-gray-800/50 p-4 rounded-lg" data-oid="subscription-left">
            {" "}
            <h5 className="font-semibold text-cyan-400 mb-3" data-oid="sub-model-title">
              {" Subscription Model (Recommended) "}
            </h5>
            {" "}
            <ul className="text-sm text-gray-300 space-y-2" data-oid="sub-benefits-list">
              {" "}
              {flex2Data.map((item, index) => (
                <Fragment key={index}>
                  <Flex2 {...item} />
                  {index < flex2Data.length - 1 ? " " : null}
                </Fragment>
              ))}
              {" "}
            </ul>
            {" "}
          </div>
          {" "}
          <div className="bg-gray-800/50 p-4 rounded-lg" data-oid="onetime-right">
            {" "}
            <h5 className="font-semibold text-amber-400 mb-3" data-oid="onetime-title">
              {" One-time Purchase (Traditional) "}
            </h5>
            {" "}
            <ul className="text-sm text-gray-300 space-y-2" data-oid="onetime-list">
              {" "}
              <li className="flex items-start" data-oid="onetime-1">
                {" "}
                <div className="w-2 h-2 bg-amber-400 rounded-full mt-2 flex-shrink-0 mr-3" data-oid="nrazr1t" />
                {" "}
                <span data-oid="onetime-text-1">
                  {" "}
                  <strong data-oid="onetime-bold-1">
                    Limited updates:
                  </strong>
                  {" Only within same major version "}
                </span>
                {" "}
              </li>
              {" "}
              <li className="flex items-start" data-oid="onetime-2">
                {" "}
                <div
                  className="w-4 h-4 bg-red-500 rounded-full flex items-center justify-center mt-1 flex-shrink-0 mr-2"
                  data-oid="ic_167l"
                >
                  {" "}
                  <svg
                    className="w-2.5 h-2.5 text-white"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    data-oid="uc116.9"
                  >
                    <path
                      fillRule="evenodd"
                      d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                      clipRule="evenodd"
                      data-oid="btgwnfl"
                     />
                  </svg>
                  {" "}
                </div>
                {" "}
                <span data-oid="onetime-text-2">
                  {" "}
                  <strong data-oid="onetime-bold-2">
                    Major upgrades:
                  </strong>
                  {" Require new license (Bass 12 → Bass 15) "}
                </span>
                {" "}
              </li>
              {" "}
              <li className="flex items-start" data-oid="onetime-3">
                {" "}
                <div className="w-2 h-2 bg-amber-400 rounded-full mt-2 flex-shrink-0 mr-3" data-oid="_7u9ir." />
                {" "}
                <span data-oid="onetime-text-3">
                  {" "}
                  <strong data-oid="onetime-bold-3">
                    Single payment:
                  </strong>
                  {" No recurring charges "}
                </span>
                {" "}
              </li>
              {" "}
              <li className="flex items-start" data-oid="onetime-4">
                {" "}
                <div className="w-2 h-2 bg-amber-400 rounded-full mt-2 flex-shrink-0 mr-3" data-oid="4yl.afw" />
                {" "}
                <span data-oid="onetime-text-4">
                  {" "}
                  <strong data-oid="onetime-bold-4">
                    Higher upfront cost:
                  </strong>
                  {" For equivalent coverage period "}
                </span>
                {" "}
              </li>
              {" "}
            </ul>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        <div
          className="mt-4 p-3 bg-blue-900/20 border border-blue-500/30 rounded-lg"
          data-oid="subscription-note"
        >
          {" "}
          <p className="text-xs text-blue-300 text-center" data-oid="recommendation">
            {" "}
            <strong data-oid="rec-bold">
              Recommendation:
            </strong>
            {" Subscription model provides better value and ensures you always have access to the latest features and security updates. "}
          </p>
          {" "}
        </div>
        {" "}
      </div>
      <div
        className="bg-gradient-to-r from-blue-900/20 to-purple-900/20 border border-blue-500/30 rounded-lg p-6 mb-6"
        data-oid="dwonumj"
      >
        <h4 className="text-lg font-semibold text-white mb-4 text-center" data-oid="7q6oj_y">
          Not Sure Which License You Need?
        </h4>
        <div className="grid md:grid-cols-3 gap-4 text-center" data-oid="cv18b31">
          <div className="bg-gray-800/50 p-4 rounded-lg" data-oid="tw7qacf">
            <div
              className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-3"
              data-oid="2xyj8u5"
            >
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                data-oid="p3ekohw"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                  data-oid="tl9fnzq"
                 />
              </svg>
            </div>
            <h5 className="font-semibold text-white mb-2" data-oid="n6kslju">
              For Business
            </h5>
            <p className="text-xs text-gray-300 mb-3" data-oid="ql3u5-c">
              Need to keep source private or can't meet GPL requirements?
            </p>
            <div className="text-cyan-400 font-medium" data-oid="3u98e17">
              → Commercial License
            </div>
          </div>
          <div className="bg-gray-800/50 p-4 rounded-lg" data-oid="cwjnhq-">
            <div
              className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-3"
              data-oid="c61nag8"
            >
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                data-oid="69vxmyo"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  data-oid="-0b5.pj"
                 />
              </svg>
            </div>
            <h5 className="font-semibold text-white mb-2" data-oid="jzmsa_o">
              For Learning
            </h5>
            <p className="text-xs text-gray-300 mb-3" data-oid="9f66:2.">
              Open source project, education, or research?
            </p>
            <div className="text-green-400 font-medium" data-oid="xx2go-p">
              → GPL v3 License
            </div>
          </div>
          <div className="bg-gray-800/50 p-4 rounded-lg" data-oid="611su3j">
            <div
              className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-3"
              data-oid="mk-kivk"
            >
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                data-oid="j6_.evl"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                  data-oid=".qsh-xi"
                 />
              </svg>
            </div>
            <h5 className="font-semibold text-white mb-2" data-oid="i_9dhzv">
              Getting Started
            </h5>
            <p className="text-xs text-gray-300 mb-3" data-oid="aw9nl2p">
              Want to try the foundation platform first?
            </p>
            <div className="text-purple-400 font-medium" data-oid="rhi:yn0">
              → Community Edition
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
