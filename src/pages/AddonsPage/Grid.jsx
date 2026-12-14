const bgGradientToBrData = [
  {"text1": "Integration", "text2": "SetupWizard Addon", "text3": "Includes a default onboarding app (SetupWizard) that allows users to setup their devices language, time/location, navigation options on initial boot. "},
  {"text1": "Interface", "text2": "Restricted Launcher Pro", "text3": "Professional kiosk launcher with custom branding support, multi-display management, and app autostart across multiple screens. Customize system UI elements including navbar buttons, status bar, notifications, and power menu."},
  {"text1": "Interface", "text2": "Desktop UI (Smart Dock DFC)", "text3": "Smart dock Desktop Framework Component optimized for desktop and workstation environments. Provides a familiar desktop experience with taskbar, system tray, and window management, navigation and the ability to preconfigure its experience out of the box."},
  {"text1": "Network", "text2": "Ethernet Config Addon", "text3": "Enhanced ethernet connectivity and configuration options for wired network connections (RJ-45 or USB Ethernet) in desktop and workstation environments. Has a full AIDL for vendor application support. "},
  {"text1": "Management", "text2": "Generic MDM Integration", "text3": "Allows you to include your target MDM, generating all required permissions by default. Includes some work for integrations of new MDM's, so a development contract is required."},
  {"text1": "Updates", "text2": "OTA Addon", "text3": "Adds support for Over-the-air update capability to the OS and allows for specific update configurations."},
];

function BgGradientToBr({ text1, text2, text3 }) {
  return (
    <div
      className="bg-gradient-to-br from-gray-700 to-gray-800 p-6 pt-8 rounded-lg border-2 border-yellow-500/50 hover:border-yellow-400 transition-all hover:scale-105 shadow-xl relative"
      data-oid="featured-addon-card"
    >
      <div className="absolute -top-2 -right-2" data-oid="03bvsy8">
        <div
          className="bg-yellow-500 text-gray-900 px-3 py-1 text-xs font-bold uppercase shadow-lg rounded"
          data-oid="yeaqktu"
        >
          ⭐ FEATURED
        </div>
      </div>
      <div className="mb-4" data-oid="featured-addon-header">
        <div className="flex items-center gap-2 mb-2" data-oid="featured-addon-badges">
          <span
            className="inline-block px-2 py-1 bg-black/30 rounded text-xs font-medium"
            data-oid="featured-addon-category"
          >
            {text1}
          </span>
        </div>
        <h3 className="text-xl font-semibold mb-3 text-white" data-oid="featured-addon-name">
          {text2}
        </h3>
      </div>
      <p className="text-gray-200 mb-4 text-sm leading-relaxed" data-oid="featured-addon-description">
        {text3}
      </p>
      <div className="flex justify-end items-center" data-oid="featured-addon-actions">
        <button
          className="px-4 py-2 rounded transition-colors text-sm font-medium bg-yellow-500 text-gray-900 hover:bg-yellow-400"
          data-oid="featured-addon-button"
        >
          Add to Build
        </button>
      </div>
    </div>
  );
}

export default function Grid() {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" data-oid="featured-addons-grid">
      {bgGradientToBrData.map((item, index) => (
        <BgGradientToBr key={index} {...item} />
      ))}
    </div>
  );
}
