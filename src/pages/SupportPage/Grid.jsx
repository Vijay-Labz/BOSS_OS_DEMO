const flexData = [
  {"text1": "Free community support through Telegram and Discord"},
  {"text1": "Documentation and guides"},
  {"text1": "GitHub issue tracking"},
  {"text1": "Community-driven support"},
  {"text1": "Basic troubleshooting guides"},
];

function Flex({ text1 }) {
  return (
    <li className="flex items-start text-gray-300" data-oid="yle:m87">
      <div
        className="w-4 h-4 bg-cyan-500 rounded-full flex items-center justify-center mt-1 flex-shrink-0 mr-3"
        data-oid="8:8uc89"
      >
        <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20" data-oid="syx53s_">
          <path
            fillRule="evenodd"
            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
            clipRule="evenodd"
            data-oid="pog7r5u"
           />
        </svg>
      </div>
      {text1}
    </li>
  );
}

const flex2Data = [
  {"text1": "Priority email support"},
  {"text1": "Custom configuration assistance"},
  {"text1": "Monthly consultation calls"},
  {"text1": "Advanced troubleshooting"},
  {"text1": "Custom build requests"},
  {"text1": "SLA: 48-hour response time"},
];

function Flex2({ text1 }) {
  return (
    <li className="flex items-start text-gray-300" data-oid="yle:m87">
      <div
        className="w-4 h-4 bg-cyan-500 rounded-full flex items-center justify-center mt-1 flex-shrink-0 mr-3"
        data-oid="8:8uc89"
      >
        <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20" data-oid="syx53s_">
          <path
            fillRule="evenodd"
            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
            clipRule="evenodd"
            data-oid="pog7r5u"
           />
        </svg>
      </div>
      {text1}
    </li>
  );
}

const flex3Data = [
  {"text1": "Dedicated support engineer"},
  {"text1": "Custom development services"},
  {"text1": "On-site consultation available"},
  {"text1": "Priority feature requests"},
  {"text1": "Custom licensing options"},
  {"text1": "SLA: 24-hour response time"},
  {"text1": "Phone and video support"},
];

function Flex3({ text1 }) {
  return (
    <li className="flex items-start text-gray-300" data-oid="yle:m87">
      <div
        className="w-4 h-4 bg-cyan-500 rounded-full flex items-center justify-center mt-1 flex-shrink-0 mr-3"
        data-oid="8:8uc89"
      >
        <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20" data-oid="syx53s_">
          <path
            fillRule="evenodd"
            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
            clipRule="evenodd"
            data-oid="pog7r5u"
           />
        </svg>
      </div>
      {text1}
    </li>
  );
}

export default function Grid() {
  return (
    <div className="grid md:grid-cols-3 gap-8 mb-16" data-oid="b8_vwmp">
      <div className="relative bg-gray-800 p-8 rounded-lg border border-gray-700" data-oid="79ggrn1">
        <div className="text-center mb-6" data-oid=".qvkedh">
          <h3 className="text-2xl font-semibold mb-2 text-white" data-oid="e3-blp8">
            Community
          </h3>
          <div className="mb-4" data-oid="lsfrgm4">
            <span
              className="text-lg font-medium text-cyan-400 bg-cyan-900/30 px-3 py-1 rounded-full"
              data-oid="bzi6f9d"
            >
              Self-Service
            </span>
          </div>
          <p className="text-gray-300 text-sm" data-oid="hyflp:t">
            Perfect for hobbyists and small projects
          </p>
        </div>
        <ul className="space-y-3 mb-8" data-oid="-6rmgam">
          {flexData.map((item, index) => (
            <Flex key={index} {...item} />
          ))}
        </ul>
        <a
          href="https://github.com/BlissRoms"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-3 px-6 rounded-lg font-medium transition-colors bg-gray-700 text-white hover:bg-gray-600 text-center block"
          data-oid="86fpmrl"
        >
          Get Started
        </a>
      </div>
      <div
        className="relative bg-gray-800 p-8 rounded-lg border border-cyan-500 ring-2 ring-cyan-500/20"
        data-oid="79ggrn1"
      >
        <div
          className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-cyan-500 text-white px-4 py-1 rounded-full text-sm font-medium"
          data-oid="lo664wp"
        >
          Most Popular
        </div>
        <div className="text-center mb-6" data-oid=".qvkedh">
          <h3 className="text-2xl font-semibold mb-2 text-white" data-oid="e3-blp8">
            Professional
          </h3>
          <div className="mb-4" data-oid="lsfrgm4">
            <span
              className="text-lg font-medium text-cyan-400 bg-cyan-900/30 px-3 py-1 rounded-full"
              data-oid="bzi6f9d"
            >
              Consultation + Support
            </span>
          </div>
          <p className="text-gray-300 text-sm" data-oid="hyflp:t">
            Ideal for businesses and commercial projects
          </p>
        </div>
        <ul className="space-y-3 mb-8" data-oid="-6rmgam">
          {flex2Data.map((item, index) => (
            <Flex2 key={index} {...item} />
          ))}
        </ul>
        <button
          className="w-full py-3 px-6 rounded-lg font-medium transition-colors bg-cyan-500 text-white hover:bg-cyan-600"
          data-oid="6j4ghk:"
        >
          Schedule Consultation
        </button>
      </div>
      <div className="relative bg-gray-800 p-8 rounded-lg border border-gray-700" data-oid="79ggrn1">
        <div className="text-center mb-6" data-oid=".qvkedh">
          <h3 className="text-2xl font-semibold mb-2 text-white" data-oid="e3-blp8">
            Enterprise
          </h3>
          <div className="mb-4" data-oid="lsfrgm4">
            <span
              className="text-lg font-medium text-cyan-400 bg-cyan-900/30 px-3 py-1 rounded-full"
              data-oid="bzi6f9d"
            >
              Full-Service Partnership
            </span>
          </div>
          <p className="text-gray-300 text-sm" data-oid="hyflp:t">
            Comprehensive support for large deployments
          </p>
        </div>
        <ul className="space-y-3 mb-8" data-oid="-6rmgam">
          {flex3Data.map((item, index) => (
            <Flex3 key={index} {...item} />
          ))}
        </ul>
        <button
          className="w-full py-3 px-6 rounded-lg font-medium transition-colors bg-cyan-600 text-white hover:bg-cyan-700"
          data-oid="6j4ghk:"
        >
          Request Enterprise Consultation
        </button>
      </div>
    </div>
  );
}
