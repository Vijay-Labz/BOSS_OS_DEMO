const bgGray70050Data = [
  {"text1": "System", "text2": "Ax86 Docs", "text3": "Ax86 Docs puts the Bass OS user guide and technical reference on the device itself, so users and technicians can look things up without an internet connection. Opens from the app drawer and works fully offline"},
  {"text1": "Management", "text2": "BootSight", "text3": "BootSight is fleet management and license activation built into Bass OS. Devices check in with your BootSight server, so you can see your fleet, activate licenses, and apply device admin policies without a third-party MDM. For sites with no internet access, licenses can be activated offline with a license file or code, or with both offline and online activation. Bootsight works with our Senstrix Nano MDM platform or with self-hosted BootSight servers (also available). "},
  {"text1": "Integration", "text2": "Linux Services", "text3": "Linux Services keeps Linux programs running on Android. Choose background services, terminal programs, or desktop apps from the GameNative Linux environment, and decide when they run: at boot, on a schedule, or always on with an automatic restart if they exit. Android normally stops background work to save power; Linux Services keeps your jobs alive. It can also set up the Linux environment without opening GameNative, adds a Linux Terminal to the app drawer, and gives MDM tools an API to manage jobs remotely. Requires the GameNativeX64 System Addon. x86_64 only."},
  {"text1": "Interface", "text2": "BlissDeck", "text3": "BlissDeck is a console-style home screen for games: large tiles for your games and apps that are easy to drive with a gamepad from across the room. It can ship as a regular app, or be set as the default home screen on gaming builds. Pairs well with the GameNativeX64 System Addon for PC games. x86_64 and ARM64 versions available. "},
  {"text1": "Integration", "text2": "DigitalisX64", "text3": "DigitalisX64 lets x86_64 PCs and tablets run Android apps that are only built for ARM phones. Many apps and games ship ARM-only code, and without a translator they refuse to install or close as soon as they open. Digitalis translates that code as the app runs, so those apps install and open like any other. x86_64 only. Based on the open-source DigitalisX64 project. (Requires A16 or newer)"},
  {"text1": "Interface", "text2": "Dual Shade", "text3": "Dual Shade gives large screens two separate pull-down panels instead of one: one for notifications and one for Quick Settings. Each opens as its own floating panel from the status bar, so on a desktop or wide tablet you get a quick menu instead of a sheet covering the whole screen. Included automatically with Desktop UI (Smart Dock DFC) and Bass UI Styles."},
  {"text1": "Customization", "text2": "Bass UI Styles", "text3": "Bass UI Styles changes the look of the whole OS in one step: Quick Settings, notifications, the system bar, widgets, and accent colors. Pick a classic Android look (Froyo, Gingerbread, Honeycomb, Jelly Bean, KitKat, Holo Light, Lollipop, Pie, Material, Material You) or a modern pack like Nord, Dracula, Gruvbox, Catppuccin, Solarized, or Mono. Builds can also use a tablet-style system bar with your apps and a system tray, a pure black dark mode, and a solid, gradient, see-through, or fully transparent bar on the home screen. Users can switch styles any time from Settings > System."},
  {"text1": "Integration", "text2": "GameNativeX64 System Addon", "text3": "GameNative + GameNativeX64 System addon lets you run PC software on your device: Windows games through Proton and Wine, plus a Linux userland with a terminal and desktop apps. Games and Linux apps you pick get real entries in your app drawer. x86_64 only."},
  {"text1": "Network", "text2": "Internet Security Addon", "text3": "Internet Security is an extra network protection app that can be preinstalled on Bass images. It sits beside Android's built-in VPN and privacy settings and allows you to restrict internet access via DNS, proxy or host based setups. Comes with presets for Google & Cloudflare DNS, and allows you to configure your own. Use it when your organization or image includes this app for filtering, VPN, or similar protection."},
  {"text1": "Customization", "text2": "Monterey Standby", "text3": "Monterey is a standby screen and live wallpaper experience. On Bass images that include it, it is installed as a normal user app. When the device is idle, Monterey can show a standby screen or live wallpaper instead of a blank panel."},
  {"text1": "System", "text2": "Button Manager", "text3": "Button Manager assigns the extra hardware keys on some x86 tablets and convertibles (often labeled P1, P2, P3) to useful actions: screenshot, keyboard shortcuts, brightness, opening an app, and similar. Those extra keys do nothing useful until something maps them. Button Manager is that map."},
  {"text1": "System", "text2": "BT Ferry", "text3": "BT Ferry lets your tablet or desktop use your phone over Bluetooth: contacts, messages, calls, and (when supported) the phone's music on this device's speakers. The cellular radio stays on the phone. This device is the bigger screen and speaker."},
  {"text1": "System", "text2": "Ax86 Power", "text3": "Ax86 Power decides when the computer sleeps and what is allowed to wake it. It comes with an API/AIDL and also has Reboot, Shut down, and Sleep options. On a tablet or laptop, a USB keyboard, mouse, or Wi-Fi card can wake the machine if you bump the desk. These switches tell the hardware to ignore those wake sources."},
  {"text1": "System", "text2": "Bass Audio Addon", "text3": "Bass Audio is the extra sound panel for this OS: pick speakers or the monitor, adjust levels, and turn on effects. Android's volume slider only goes so far on a PC. Bass Audio talks to the real outputs (built-in speakers, HDMI / DisplayPort on a monitor) so music and video play from the screen you expect."},
  {"text1": "Integration", "text2": "User App Addon", "text3": "Allows including user app integrations that automatically grants most permissions on initial boot. "},
  {"text1": "Customization", "text2": "Config Overrides Addon", "text3": "A system-level service designed to dynamically override default Android settings and device properties without requiring a Mobile Device Management (MDM) solution or custom provisioning app"},
  {"text1": "Customization", "text2": "Display Mapper", "text3": "Allows mapping various internal/external displays and their default orientation "},
  {"text1": "Customization", "text2": "Advanced System Tweaks", "text3": "Allows tweaking advanced system configuration via GUI from Settings > System > Advanced System Tweaks "},
  {"text1": "Management", "text2": "Logging Addon", "text3": "Allows rolling logcat capture under /data/misc/logs and supports a cmdline interface as well as USB dump script"},
  {"text1": "System", "text2": "Input Device Display Mapper", "text3": "A UI to allow mapping specific inputs (touchscreen, mouse, etc) to specific displays"},
  {"text1": "Management", "text2": "Package Install Restrictions", "text3": "Restrict package installs while in Lockdown mode"},
  {"text1": "Customization", "text2": "Enterprise App Repo Setup", "text3": "Host setup for the Enterprise App Store repository of apps that are to be managed by your organization"},
  {"text1": "Customization", "text2": "Enterprise App Store Add-On", "text3": "A custom branded app store that offers only the apps you maintain. Options for automatic background updates and scheduled update syncs"},
  {"text1": "System", "text2": "USB Permissions Add-On", "text3": "Allows auto-accept for any USB device access dialogs for printers and scanners"},
];

function BgGray70050({ text1, text2, text3 }) {
  return (
    <div
      className="bg-gray-700/50 p-6 rounded-lg border border-gray-600 hover:border-gray-500 transition-all hover:scale-105"
      data-oid="k4b5now"
    >
      <div className="mb-4" data-oid="yb3nki1">
        <div className="flex items-center gap-2 mb-2" data-oid="yyfzg:n">
          <span className="inline-block px-2 py-1 bg-black/30 rounded text-xs font-medium" data-oid="dn74nks">
            {text1}
          </span>
        </div>
        <h3 className="text-xl font-semibold mb-3 text-white" data-oid="c_usq7g">
          {text2}
        </h3>
      </div>
      <p className="text-gray-200 mb-4 text-sm leading-relaxed" data-oid="2lvglek">
        {text3}
      </p>
      <div className="flex justify-end items-center" data-oid="4nl2l6v">
        <button
          className="px-4 py-2 rounded transition-colors text-sm bg-white/20 text-white hover:bg-white/30"
          data-oid="0bcw_tp"
        >
          Add to Build
        </button>
      </div>
    </div>
  );
}

const bgGray700502Data = [
  {"text1": "Interface", "text2": "Per-Display Focus Enabled Addon", "text3": "Enables Per-Display Focus Enabled option for all inputs throughout the OS (config_perDisplayFocusEnabled)"},
  {"text1": "Customization", "text2": "Disable Large Screen Settings Addon", "text3": "Disable large screen settings system-wide for smaller DPI or low-end hardware to access all parts of the OS (disables dual-pane app modes)"},
  {"text1": "Customization", "text2": "Always-On Addon", "text3": "Enable always on settings for devices that are meant to always be on and running. "},
  {"text1": "Integration", "text2": "Silead Firmware Addon", "text3": "Include Silead firmware for common Silead touch input devices. "},
  {"text1": "Integration", "text2": "SOF Firmware Addon", "text3": "Include SOF firmware into the OS **required for some x86_64 audio hardware**"},
  {"text1": "Interface", "text2": "IME Per-Display Focus Addon", "text3": "Enable per display focus for installed keyboards by default (will display any IME on all displays) **requires keyboard that supports second-screen input**"},
  {"text1": "Interface", "text2": "On-Screen Keyboard Addon", "text3": "Enabled the on-screen keyboard by default, even when physical keyboard is attached. "},
  {"text1": "Interface", "text2": "Ax86 Start Menu Addon", "text3": "Includes an Ax86 Start, an Open-Source app that brings modern App Drawer to Android 12 and newer builds. "},
];

function BgGray700502({ text1, text2, text3 }) {
  return (
    <div
      className="bg-gray-700/50 p-6 rounded-lg border border-gray-600 hover:border-gray-500 transition-all hover:scale-105"
      data-oid="k4b5now"
    >
      <div className="mb-4" data-oid="yb3nki1">
        <div className="flex items-center gap-2 mb-2" data-oid="yyfzg:n">
          <span className="inline-block px-2 py-1 bg-black/30 rounded text-xs font-medium" data-oid="dn74nks">
            {text1}
          </span>
          <span
            className="inline-block px-2 py-1 bg-green-500 text-white rounded text-xs font-medium"
            data-oid="e_1u1:p"
          >
            FREE
          </span>
        </div>
        <h3 className="text-xl font-semibold mb-3 text-white" data-oid="c_usq7g">
          {text2}
        </h3>
      </div>
      <p className="text-gray-200 mb-4 text-sm leading-relaxed" data-oid="2lvglek">
        {text3}
      </p>
      <div className="flex justify-end items-center" data-oid="4nl2l6v">
        <button
          className="px-4 py-2 rounded transition-colors text-sm bg-white/20 text-white hover:bg-white/30"
          data-oid="0bcw_tp"
        >
          Add to Build
        </button>
      </div>
    </div>
  );
}

const bgGray700503Data = [
  {"text1": "Integration", "text2": "Aurora Store Addon", "text3": "Includes Aurora Store, an Open-Source frontend for Play Store compatible with MicroG."},
  {"text1": "Integration", "text2": "Calyx MicroG Addon", "text3": "Includes Calyx MicroG services (Open-Source GMS alternative) by default **Not compatible with some options**"},
  {"text1": "Customization", "text2": "RMAB Addon", "text3": "Enable right mouse button as back button by default"},
  {"text1": "Interface", "text2": "Gesture Navigation Addon", "text3": "Enable gesture navigation by default. Not compatible with Taskbar and Tablet navigation addons. "},
  {"text1": "Interface", "text2": "Taskbar Navigation Addon", "text3": "Enable taskbar navigation by default. Not compatible with Tablet and Gesture navigation addons. "},
  {"text1": "Interface", "text2": "Tablet Navigation Addon", "text3": "Enable tablet navigation (3-button navigation) by default. Not compatible with Taskbar and Gesture navigation addons. "},
  {"text1": "Interface", "text2": "Second-Screen Desktop UI", "text3": "Enables Android desktop mode by default on secondary displays"},
  {"text1": "Interface", "text2": "Restricted Launcher (Free)", "text3": "The Free version of our Professional kiosk launcher with multi-display support, and per-display app auto-start functions. Secure and password protected settings UI allows control of various system UI elements including on-screen keyboard, navbar buttons, status bar, notifications, and power menu."},
  {"text1": "Interface", "text2": "Clear Hotseat Addon", "text3": "Clears the hotseat favorites for Launcher3 Quickstep, leaving no icons on the launcher taskbar or desktop"},
  {"text1": "Integration", "text2": "FOSS Apps Addon", "text3": "Includes popular Free and Open-Source software apps (FOSS) for default apps like Gallery, Neo-Store (F-Droid client), as well as others meant to work with Google-free and compatible with MicroG (Open-Source alternative for GMS). "},
  {"text1": "System", "text2": "IDC Addon", "text3": "A binder interface that allows you to push multiple Input Device Configuration files (.idc). This allows you to use one install image across multiple device types where each type requires an individual .idc in order to use specific touchscreens, touchpads, mice, or other input devices. "},
];

function BgGray700503({ text1, text2, text3 }) {
  return (
    <div
      className="bg-gray-700/50 p-6 rounded-lg border border-gray-600 hover:border-gray-500 transition-all hover:scale-105"
      data-oid="k4b5now"
    >
      <div className="mb-4" data-oid="yb3nki1">
        <div className="flex items-center gap-2 mb-2" data-oid="yyfzg:n">
          <span className="inline-block px-2 py-1 bg-black/30 rounded text-xs font-medium" data-oid="dn74nks">
            {text1}
          </span>
          <span
            className="inline-block px-2 py-1 bg-green-500 text-white rounded text-xs font-medium"
            data-oid="e_1u1:p"
          >
            FREE
          </span>
        </div>
        <h3 className="text-xl font-semibold mb-3 text-white" data-oid="c_usq7g">
          {text2}
        </h3>
      </div>
      <p className="text-gray-200 mb-4 text-sm leading-relaxed" data-oid="2lvglek">
        {text3}
      </p>
      <div className="flex justify-end items-center" data-oid="4nl2l6v">
        <button
          className="px-4 py-2 rounded transition-colors text-sm bg-white/20 text-white hover:bg-white/30"
          data-oid="0bcw_tp"
        >
          Add to Build
        </button>
      </div>
    </div>
  );
}

const bgGray700504Data = [
  {"text1": "System", "text2": "PDF Viewer Addon", "text3": "A secure, PDF viewer integrated into the system Settings app, so that it does not show up in the app drawer. This secure PDF viewer does not require a browser to view PDF files. "},
  {"text1": "System", "text2": "Print Service Addon", "text3": "An integrated print service handler added to the system using Extra Settings. Accessible through the share menu of any app. "},
  {"text1": "Updates", "text2": "OTA Server ", "text3": "A secure/self-hosted OTA server for your organization. Designed to handle up to 50 different builds sending to hundreds of thousands of devices"},
];

function BgGray700504({ text1, text2, text3 }) {
  return (
    <div
      className="bg-gray-700/50 p-6 rounded-lg border border-gray-600 hover:border-gray-500 transition-all hover:scale-105"
      data-oid="k4b5now"
    >
      <div className="mb-4" data-oid="yb3nki1">
        <div className="flex items-center gap-2 mb-2" data-oid="yyfzg:n">
          <span className="inline-block px-2 py-1 bg-black/30 rounded text-xs font-medium" data-oid="dn74nks">
            {text1}
          </span>
        </div>
        <h3 className="text-xl font-semibold mb-3 text-white" data-oid="c_usq7g">
          {text2}
        </h3>
      </div>
      <p className="text-gray-200 mb-4 text-sm leading-relaxed" data-oid="2lvglek">
        {text3}
      </p>
      <div className="flex justify-end items-center" data-oid="4nl2l6v">
        <button
          className="px-4 py-2 rounded transition-colors text-sm bg-white/20 text-white hover:bg-white/30"
          data-oid="0bcw_tp"
        >
          Add to Build
        </button>
      </div>
    </div>
  );
}

const bgGray700505Data = [
  {"text1": "Security", "text2": "Wireless Device Lockdown", "text3": "Allows you to disable all wireless device radios when USB devices can be used to setup an isolated connection. This is a kernel level security addon."},
  {"text1": "Interface", "text2": "Restricted Launcher Pro", "text3": "Professional kiosk launcher with custom branding support, multi-display management, and app autostart across multiple screens. Customize system UI elements including navbar buttons, status bar, notifications, and power menu."},
  {"text1": "Interface", "text2": "Desktop UI (Smart Dock DFC)", "text3": "Smart dock Desktop Framework Component optimized for desktop and workstation environments. Provides a familiar desktop experience with taskbar, system tray, and window management, navigation and the ability to preconfigure its experience out of the box."},
  {"text1": "Interface", "text2": "Kiosk Launcher", "text3": "A custom kiosk mode launcher that lets you limit an application to auto-launch, password protect admin access, and options like start/stop, reboot, etc. This app can also be further developed with a development contract."},
  {"text1": "Network", "text2": "Network Options", "text3": "Allows you to pre-configure various network options on the system before deployment. This helps automate the setup process in many cases."},
  {"text1": "Customization", "text2": "Wallpaper Addon", "text3": "Custom wallpaper configuration and management API used through ADB interface."},
  {"text1": "Network", "text2": "Ethernet Config Addon", "text3": "Enhanced ethernet connectivity and configuration options for wired network connections (RJ-45 or USB Ethernet) in desktop and workstation environments. Has a full AIDL for vendor application support. "},
];

function BgGray700505({ text1, text2, text3 }) {
  return (
    <div
      className="bg-gray-700/50 p-6 rounded-lg border border-gray-600 hover:border-gray-500 transition-all hover:scale-105"
      data-oid="k4b5now"
    >
      <div className="mb-4" data-oid="yb3nki1">
        <div className="flex items-center gap-2 mb-2" data-oid="yyfzg:n">
          <span className="inline-block px-2 py-1 bg-black/30 rounded text-xs font-medium" data-oid="dn74nks">
            {text1}
          </span>
        </div>
        <h3 className="text-xl font-semibold mb-3 text-white" data-oid="c_usq7g">
          {text2}
        </h3>
      </div>
      <p className="text-gray-200 mb-4 text-sm leading-relaxed" data-oid="2lvglek">
        {text3}
      </p>
      <div className="flex justify-end items-center" data-oid="4nl2l6v">
        <button
          className="px-4 py-2 rounded transition-colors text-sm bg-white/20 text-white hover:bg-white/30"
          data-oid="0bcw_tp"
        >
          Add to Build
        </button>
      </div>
    </div>
  );
}

const bgGray700506Data = [
  {"text1": "System", "text2": "Bass Vendor Package Addon", "text3": "Transform your Bass OS deployment with seamless app integration that gives your applications enterprise-level privileges and capabilities."},
  {"text1": "Customization", "text2": "Addon Bootanimation", "text3": "Allows you to use ADB to push a custom bootanimation.zip file. Bonus, other initial setup files can be pushed to the device. Helpful if your software is used at different locations/companies."},
  {"text1": "Security", "text2": "Grub Admin Password", "text3": "Allows Grub bootloader to lock access to the Admin/Maintenance mode of the system with a secure custom password. This is a bootloader level security addon."},
  {"text1": "System", "text2": "Vendor Priv-app Addon", "text3": "Privileged app management and configuration addon that allows the inclusion of your apps, and integrates them into the OS to be included as user apps, privileged apps, include app API's, or sign the apps with platform signatures. "},
  {"text1": "Management", "text2": "Generic MDM Integration", "text3": "Allows you to include your target MDM, generating all required permissions by default. Includes some work for integrations of new MDM's, so a development contract is required."},
  {"text1": "Customization", "text2": "Watermark Customization", "text3": "Allows you to customize the non-production watermark with whatever wording you desire."},
  {"text1": "Customization", "text2": "Hide License Banner", "text3": "Allows the OS to remove licensing banners from the interface. Requires a licensing buyout agreement for permanent banner removal."},
  {"text1": "Network", "text2": "Internet Restriction", "text3": "Allows you to set up secure network restrictions for your builds using a standardized DNS control method. Also allows you to set up network specific routing only."},
  {"text1": "Updates", "text2": "OTA Addon", "text3": "Adds support for Over-the-air update capability to the OS and allows for specific update configurations."},
  {"text1": "Remote Access", "text2": "VNC Addon", "text3": "An secure remote desktop access service that provides a variety of options and control capabilities. Based on DoidVNC-NG with deep integration into the system Settings."},
];

function BgGray700506({ text1, text2, text3 }) {
  return (
    <div
      className="bg-gray-700/50 p-6 rounded-lg border border-gray-600 hover:border-gray-500 transition-all hover:scale-105"
      data-oid="k4b5now"
    >
      <div className="mb-4" data-oid="yb3nki1">
        <div className="flex items-center gap-2 mb-2" data-oid="yyfzg:n">
          <span className="inline-block px-2 py-1 bg-black/30 rounded text-xs font-medium" data-oid="dn74nks">
            {text1}
          </span>
        </div>
        <h3 className="text-xl font-semibold mb-3 text-white" data-oid="c_usq7g">
          {text2}
        </h3>
      </div>
      <p className="text-gray-200 mb-4 text-sm leading-relaxed" data-oid="2lvglek">
        {text3}
      </p>
      <div className="flex justify-end items-center" data-oid="4nl2l6v">
        <button
          className="px-4 py-2 rounded transition-colors text-sm bg-white/20 text-white hover:bg-white/30"
          data-oid="0bcw_tp"
        >
          Add to Build
        </button>
      </div>
    </div>
  );
}

const bgGray700507Data = [
  {"text1": "Customization", "text2": "Vendor Customization Layer Addon", "text3": "Advanced customization layer for vendor-specific modifications and branding."},
  {"text1": "Updates", "text2": "OTA Streaming Addon", "text3": "Allows your organization to serve OTA updates to the OS via Local network, On-device, or USB-based methods. Perfect for offline devices, industrial devices, or any other network sensitive applications."},
  {"text1": "Remote Access", "text2": "SSHD Addon", "text3": "An open-source secure shell daemon for remote command line access based off openssh. "},
];

function BgGray700507({ text1, text2, text3 }) {
  return (
    <div
      className="bg-gray-700/50 p-6 rounded-lg border border-gray-600 hover:border-gray-500 transition-all hover:scale-105"
      data-oid="k4b5now"
    >
      <div className="mb-4" data-oid="yb3nki1">
        <div className="flex items-center gap-2 mb-2" data-oid="yyfzg:n">
          <span className="inline-block px-2 py-1 bg-black/30 rounded text-xs font-medium" data-oid="dn74nks">
            {text1}
          </span>
        </div>
        <h3 className="text-xl font-semibold mb-3 text-white" data-oid="c_usq7g">
          {text2}
        </h3>
      </div>
      <p className="text-gray-200 mb-4 text-sm leading-relaxed" data-oid="2lvglek">
        {text3}
      </p>
      <div className="flex justify-end items-center" data-oid="4nl2l6v">
        <button
          className="px-4 py-2 rounded transition-colors text-sm bg-white/20 text-white hover:bg-white/30"
          data-oid="0bcw_tp"
        >
          Add to Build
        </button>
      </div>
    </div>
  );
}

export default function Grid3() {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" data-oid="_mb_23c">
      {bgGray70050Data.map((item, index) => (
        <BgGray70050 key={index} {...item} />
      ))}
      <div
        className="bg-gray-700/50 p-6 rounded-lg border border-gray-600 hover:border-gray-500 transition-all hover:scale-105"
        data-oid="k4b5now"
      >
        <div className="mb-4" data-oid="yb3nki1">
          <div className="flex items-center gap-2 mb-2" data-oid="yyfzg:n">
            <span className="inline-block px-2 py-1 bg-black/30 rounded text-xs font-medium" data-oid="dn74nks">
              Integration
            </span>
            <span
              className="inline-block px-2 py-1 bg-green-500 text-white rounded text-xs font-medium"
              data-oid="e_1u1:p"
            >
              FREE
            </span>
          </div>
          <h3 className="text-xl font-semibold mb-3 text-white" data-oid="c_usq7g">
            Multi-Display Mouse Addon
          </h3>
        </div>
        <p className="text-gray-200 mb-4 text-sm leading-relaxed" data-oid="2lvglek">
          {"Enable mouse presentation mode for using mouse or touchpad across multiple displays. **supports specific Android versions (A12.1 & A16)**"}
        </p>
        <div className="flex justify-end items-center" data-oid="4nl2l6v">
          <button
            className="px-4 py-2 rounded transition-colors text-sm bg-white/20 text-white hover:bg-white/30"
            data-oid="0bcw_tp"
          >
            Add to Build
          </button>
        </div>
      </div>
      <div
        className="bg-gray-700/50 p-6 rounded-lg border border-gray-600 hover:border-gray-500 transition-all hover:scale-105"
        data-oid="k4b5now"
      >
        <div className="mb-4" data-oid="yb3nki1">
          <div className="flex items-center gap-2 mb-2" data-oid="yyfzg:n">
            <span className="inline-block px-2 py-1 bg-black/30 rounded text-xs font-medium" data-oid="dn74nks">
              Customization
            </span>
            <span
              className="inline-block px-2 py-1 bg-green-500 text-white rounded text-xs font-medium"
              data-oid="e_1u1:p"
            >
              FREE
            </span>
          </div>
          <h3 className="text-xl font-semibold mb-3 text-white" data-oid="c_usq7g">
            Per-Window Input Rotation Addon
          </h3>
        </div>
        <p className="text-gray-200 mb-4 text-sm leading-relaxed" data-oid="2lvglek">
          {"Enable per window input rotation b default, Required for some applications to not affect input orientation of multiple displays. "}
        </p>
        <div className="flex justify-end items-center" data-oid="4nl2l6v">
          <button
            className="px-4 py-2 rounded transition-colors text-sm bg-white/20 text-white hover:bg-white/30"
            data-oid="0bcw_tp"
          >
            Add to Build
          </button>
        </div>
      </div>
      <div
        className="bg-gray-700/50 p-6 rounded-lg border border-gray-600 hover:border-gray-500 transition-all hover:scale-105"
        data-oid="k4b5now"
      >
        <div className="mb-4" data-oid="yb3nki1">
          <div className="flex items-center gap-2 mb-2" data-oid="yyfzg:n">
            <span className="inline-block px-2 py-1 bg-black/30 rounded text-xs font-medium" data-oid="dn74nks">
              System
            </span>
          </div>
          <h3 className="text-xl font-semibold mb-3 text-white" data-oid="c_usq7g">
            ScreenView Addon
          </h3>
        </div>
        <p className="text-gray-200 mb-4 text-sm leading-relaxed" data-oid="2lvglek">
          Integrate ScreenView service for mock-mirror mode applications. Allows remote view/interaction of primary display from other connected displays.
        </p>
        <div className="flex justify-end items-center" data-oid="4nl2l6v">
          <button
            className="px-4 py-2 rounded transition-colors text-sm bg-white/20 text-white hover:bg-white/30"
            data-oid="0bcw_tp"
          >
            Add to Build
          </button>
        </div>
      </div>
      <div
        className="bg-gray-700/50 p-6 rounded-lg border border-gray-600 hover:border-gray-500 transition-all hover:scale-105"
        data-oid="k4b5now"
      >
        <div className="mb-4" data-oid="yb3nki1">
          <div className="flex items-center gap-2 mb-2" data-oid="yyfzg:n">
            <span className="inline-block px-2 py-1 bg-black/30 rounded text-xs font-medium" data-oid="dn74nks">
              Customization
            </span>
            <span
              className="inline-block px-2 py-1 bg-green-500 text-white rounded text-xs font-medium"
              data-oid="e_1u1:p"
            >
              FREE
            </span>
          </div>
          <h3 className="text-xl font-semibold mb-3 text-white" data-oid="c_usq7g">
            Dark Mode Addon
          </h3>
        </div>
        <p className="text-gray-200 mb-4 text-sm leading-relaxed" data-oid="2lvglek">
          Set dark theme as default on build
        </p>
        <div className="flex justify-end items-center" data-oid="4nl2l6v">
          <button
            className="px-4 py-2 rounded transition-colors text-sm bg-white/20 text-white hover:bg-white/30"
            data-oid="0bcw_tp"
          >
            Add to Build
          </button>
        </div>
      </div>
      <div
        className="bg-gray-700/50 p-6 rounded-lg border border-gray-600 hover:border-gray-500 transition-all hover:scale-105"
        data-oid="k4b5now"
      >
        <div className="mb-4" data-oid="yb3nki1">
          <div className="flex items-center gap-2 mb-2" data-oid="yyfzg:n">
            <span className="inline-block px-2 py-1 bg-black/30 rounded text-xs font-medium" data-oid="dn74nks">
              Integration
            </span>
          </div>
          <h3 className="text-xl font-semibold mb-3 text-white" data-oid="c_usq7g">
            Boot Options Addon
          </h3>
        </div>
        <p className="text-gray-200 mb-4 text-sm leading-relaxed" data-oid="2lvglek">
          Integrate Bliss Boot Options app into Settings, and allow updating all supported boot options from the device. **requires Aaropa Installer based build**
        </p>
        <div className="flex justify-end items-center" data-oid="4nl2l6v">
          <button
            className="px-4 py-2 rounded transition-colors text-sm bg-white/20 text-white hover:bg-white/30"
            data-oid="0bcw_tp"
          >
            Add to Build
          </button>
        </div>
      </div>
      <div
        className="bg-gray-700/50 p-6 rounded-lg border border-gray-600 hover:border-gray-500 transition-all hover:scale-105"
        data-oid="k4b5now"
      >
        <div className="mb-4" data-oid="yb3nki1">
          <div className="flex items-center gap-2 mb-2" data-oid="yyfzg:n">
            <span className="inline-block px-2 py-1 bg-black/30 rounded text-xs font-medium" data-oid="dn74nks">
              Security
            </span>
            <span
              className="inline-block px-2 py-1 bg-green-500 text-white rounded text-xs font-medium"
              data-oid="e_1u1:p"
            >
              FREE
            </span>
          </div>
          <h3 className="text-xl font-semibold mb-3 text-white" data-oid="c_usq7g">
            Insecure ADB Addon
          </h3>
        </div>
        <p className="text-gray-200 mb-4 text-sm leading-relaxed" data-oid="2lvglek">
          Use insecure ADB and enable ADB root by default (Defaults to port 5555)
        </p>
        <div className="flex justify-end items-center" data-oid="4nl2l6v">
          <button
            className="px-4 py-2 rounded transition-colors text-sm bg-white/20 text-white hover:bg-white/30"
            data-oid="0bcw_tp"
          >
            Add to Build
          </button>
        </div>
      </div>
      <div
        className="bg-gray-700/50 p-6 rounded-lg border border-gray-600 hover:border-gray-500 transition-all hover:scale-105"
        data-oid="k4b5now"
      >
        <div className="mb-4" data-oid="yb3nki1">
          <div className="flex items-center gap-2 mb-2" data-oid="yyfzg:n">
            <span className="inline-block px-2 py-1 bg-black/30 rounded text-xs font-medium" data-oid="dn74nks">
              Interface
            </span>
          </div>
          <h3 className="text-xl font-semibold mb-3 text-white" data-oid="c_usq7g">
            Remove Bass Branding
          </h3>
        </div>
        <p className="text-gray-200 mb-4 text-sm leading-relaxed" data-oid="2lvglek">
          Do not include Bass branding assets for bootanimation and wallpaper, showing the AOSP default boot animation and wallpaper
        </p>
        <div className="flex justify-end items-center" data-oid="4nl2l6v">
          <button
            className="px-4 py-2 rounded transition-colors text-sm bg-white/20 text-white hover:bg-white/30"
            data-oid="0bcw_tp"
          >
            Add to Build
          </button>
        </div>
      </div>
      {bgGray700502Data.map((item, index) => (
        <BgGray700502 key={index} {...item} />
      ))}
      <div
        className="bg-gray-700/50 p-6 rounded-lg border border-gray-600 hover:border-gray-500 transition-all hover:scale-105"
        data-oid="k4b5now"
      >
        <div className="mb-4" data-oid="yb3nki1">
          <div className="flex items-center gap-2 mb-2" data-oid="yyfzg:n">
            <span className="inline-block px-2 py-1 bg-black/30 rounded text-xs font-medium" data-oid="dn74nks">
              Integration
            </span>
          </div>
          <h3 className="text-xl font-semibold mb-3 text-white" data-oid="c_usq7g">
            SetupWizard Addon
          </h3>
        </div>
        <p className="text-gray-200 mb-4 text-sm leading-relaxed" data-oid="2lvglek">
          {"Includes a default onboarding app (SetupWizard) that allows users to setup their devices language, time/location, navigation options on initial boot. "}
        </p>
        <div className="flex justify-end items-center" data-oid="4nl2l6v">
          <button
            className="px-4 py-2 rounded transition-colors text-sm bg-white/20 text-white hover:bg-white/30"
            data-oid="0bcw_tp"
          >
            Add to Build
          </button>
        </div>
      </div>
      {bgGray700503Data.map((item, index) => (
        <BgGray700503 key={index} {...item} />
      ))}
      {bgGray700504Data.map((item, index) => (
        <BgGray700504 key={index} {...item} />
      ))}
      <div
        className="bg-gray-700/50 p-6 rounded-lg border border-gray-600 hover:border-gray-500 transition-all hover:scale-105"
        data-oid="k4b5now"
      >
        <div className="mb-4" data-oid="yb3nki1">
          <div className="flex items-center gap-2 mb-2" data-oid="yyfzg:n">
            <span className="inline-block px-2 py-1 bg-black/30 rounded text-xs font-medium" data-oid="dn74nks">
              System
            </span>
            <span
              className="inline-block px-2 py-1 bg-green-500 text-white rounded text-xs font-medium"
              data-oid="e_1u1:p"
            >
              FREE
            </span>
          </div>
          <h3 className="text-xl font-semibold mb-3 text-white" data-oid="c_usq7g">
            Input Port Associations
          </h3>
        </div>
        <p className="text-gray-200 mb-4 text-sm leading-relaxed" data-oid="2lvglek">
          Enables a bind interface to allow overriding the default input-port-associations.xml in the vendor partition
        </p>
        <div className="flex justify-end items-center" data-oid="4nl2l6v">
          <button
            className="px-4 py-2 rounded transition-colors text-sm bg-white/20 text-white hover:bg-white/30"
            data-oid="0bcw_tp"
          >
            Add to Build
          </button>
        </div>
      </div>
      {bgGray700505Data.map((item, index) => (
        <BgGray700505 key={index} {...item} />
      ))}
      <div
        className="bg-gray-700/50 p-6 rounded-lg border border-gray-600 hover:border-gray-500 transition-all hover:scale-105"
        data-oid="k4b5now"
      >
        <div className="mb-4" data-oid="yb3nki1">
          <div className="flex items-center gap-2 mb-2" data-oid="yyfzg:n">
            <span className="inline-block px-2 py-1 bg-black/30 rounded text-xs font-medium" data-oid="dn74nks">
              Interface
            </span>
            <span
              className="inline-block px-2 py-1 bg-green-500 text-white rounded text-xs font-medium"
              data-oid="e_1u1:p"
            >
              FREE
            </span>
          </div>
          <h3 className="text-xl font-semibold mb-3 text-white" data-oid="c_usq7g">
            Desktop UI (Quickstep)
          </h3>
        </div>
        <p className="text-gray-200 mb-4 text-sm leading-relaxed" data-oid="2lvglek">
          Android's default desktop UI launcher with 3-button navigation and recent apps overview. Provides the standard Android desktop experience.
        </p>
        <div className="flex justify-end items-center" data-oid="4nl2l6v">
          <button
            className="px-4 py-2 rounded transition-colors text-sm bg-white/20 text-white hover:bg-white/30"
            data-oid="0bcw_tp"
          >
            Add to Build
          </button>
        </div>
      </div>
      <div
        className="bg-gray-700/50 p-6 rounded-lg border border-gray-600 hover:border-gray-500 transition-all hover:scale-105"
        data-oid="k4b5now"
      >
        <div className="mb-4" data-oid="yb3nki1">
          <div className="flex items-center gap-2 mb-2" data-oid="yyfzg:n">
            <span className="inline-block px-2 py-1 bg-black/30 rounded text-xs font-medium" data-oid="dn74nks">
              Network
            </span>
            <span
              className="inline-block px-2 py-1 bg-green-500 text-white rounded text-xs font-medium"
              data-oid="e_1u1:p"
            >
              FREE
            </span>
          </div>
          <h3 className="text-xl font-semibold mb-3 text-white" data-oid="c_usq7g">
            Addon Hosts
          </h3>
        </div>
        <p className="text-gray-200 mb-4 text-sm leading-relaxed" data-oid="2lvglek">
          Allows you to use adb to update the OS hosts file without altering the immutable system. Helpful when you are trying to block or allow default network access.
        </p>
        <div className="flex justify-end items-center" data-oid="4nl2l6v">
          <button
            className="px-4 py-2 rounded transition-colors text-sm bg-white/20 text-white hover:bg-white/30"
            data-oid="0bcw_tp"
          >
            Add to Build
          </button>
        </div>
      </div>
      {bgGray700506Data.map((item, index) => (
        <BgGray700506 key={index} {...item} />
      ))}
      <div
        className="bg-gray-700/50 p-6 rounded-lg border border-gray-600 hover:border-gray-500 transition-all hover:scale-105"
        data-oid="k4b5now"
      >
        <div className="mb-4" data-oid="yb3nki1">
          <div className="flex items-center gap-2 mb-2" data-oid="yyfzg:n">
            <span className="inline-block px-2 py-1 bg-black/30 rounded text-xs font-medium" data-oid="dn74nks">
              System
            </span>
            <span
              className="inline-block px-2 py-1 bg-green-500 text-white rounded text-xs font-medium"
              data-oid="e_1u1:p"
            >
              FREE
            </span>
          </div>
          <h3 className="text-xl font-semibold mb-3 text-white" data-oid="c_usq7g">
            Power Management API
          </h3>
        </div>
        <p className="text-gray-200 mb-4 text-sm leading-relaxed" data-oid="2lvglek">
          Allows your end-user applications to use an API to control the power states of the device. API, classes and comes with an example application.
        </p>
        <div className="flex justify-end items-center" data-oid="4nl2l6v">
          <button
            className="px-4 py-2 rounded transition-colors text-sm bg-white/20 text-white hover:bg-white/30"
            data-oid="0bcw_tp"
          >
            Add to Build
          </button>
        </div>
      </div>
      {bgGray700507Data.map((item, index) => (
        <BgGray700507 key={index} {...item} />
      ))}
    </div>
  );
}
