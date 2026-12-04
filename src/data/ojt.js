// OJT data — edit text here, no need to touch the component.
// To add a real photo: put the image in /public/ojt/ and set src: "/ojt/photo-1.jpg"

export const ojtInfo = {
  company: "POLYFOAM RGC-INTERNATIONAL CORPORATION",
  location: "Lawang Bato, Valenzuela City",
  department: "MIS Department",
  role: "MIS Intern",
  period: "June 29 – October 1, 2026",
  weeks: 14,
  intro:
    "For my On-the-Job Training I joined the MIS Department of a manufacturing company, where I handled day-to-day IT support: network and firewall monitoring, hardware repair, printer servicing, CCTV and access point installation, workstation deployments, and technical report writing.",
};

export const ojtStats = [
  { value: "14", label: "Weeks of training" },
  { value: "3×", label: "Daily network checks" },
  { value: "MIS", label: "Department" },
  { value: "6", label: "Skill areas" },
];

export const ojtSkills = [
  {
    title: "Network & Security Monitoring",
    items: ["ISP speed checks", "Site-to-site VPN & branch connectivity", "Firewall logs & attack tracking", "Bandwidth & active user checks"],
  },
  {
    title: "Cabling & Wireless",
    items: ["Cat 6 crimping & termination", "Access point installation", "UniFi Controller setup", "Cable tracing & management"],
  },
  {
    title: "CCTV Systems",
    items: ["Camera configuration & bench testing", "IP address conflict resolution", "Line tracing & fault finding", "Camera mounting & enclosures"],
  },
  {
    title: "Hardware Troubleshooting",
    items: ["CMOS battery & RAM servicing", "PSU, CPU fan & drive replacement", "UPS battery replacement", "Tablet & laptop repair"],
  },
  {
    title: "Printers & Peripherals",
    items: ["Epson, HP & Brother servicing", "Printhead, drum kit & ink pad resets", "Driver & network printer setup", "Dot matrix printer repair"],
  },
  {
    title: "Deployments & Documentation",
    items: ["Workstation setup & OS cloning", "Windows 10 → 11 upgrades", "IT asset inventory audits", "Technical reports & procurement requests"],
  },
];

export const ojtWeeks = [
  {
    week: 1,
    range: "Jun 29 – Jul 3",
    title: "Orientation & First Tickets",
    highlights: [
      "Completed HR orientation and was endorsed to the MIS Department.",
      "Trained on ISP speed checks, branch monitoring, and the firewall interface.",
      "Resolved first tickets: CMOS battery replacement, printer drum kit and printhead cleaning, loose UPS plug.",
      "Deployed a workstation for the Omniskill Department and wrote two technical reports independently.",
    ],
  },
  {
    week: 2,
    range: "Jul 6 – Jul 10",
    title: "CCTV & Access Point Deployment",
    highlights: [
      "Fixed CCTV latency in the Monoblock Laboratory by cycling LAN cables between server and switch.",
      "Surveyed the warehouse to plan access point locations.",
      "Deployed 4 access points, crimping Cat 6 lines and patching them back to the server.",
    ],
  },
  {
    week: 3,
    range: "Jul 13 – Jul 17",
    title: "Hardware Repairs & Cabling",
    highlights: [
      "Fixed laptops by cleaning RAM and slots; traced one failure to a faulty RAM slot and relocated the module.",
      "Soldered an unstable Cat 6 connection that kept dropping.",
      "Set up the operating system for 3 drives and ran backups.",
    ],
  },
  {
    week: 4,
    range: "Jul 20 – Jul 24",
    title: "Gate CCTV, UPS & Shipments",
    highlights: [
      "Dismantled and bench-tested the Gate 1 CCTV camera; escalated damaged cabling to EMD.",
      "Prepared PC sets for shipment to branches and logged specs in the inventory sheet.",
      "Replaced depleted batteries on 2 UPS units and redeployed one.",
    ],
  },
  {
    week: 5,
    range: "Jul 27 – Jul 30",
    title: "Network Configuration",
    highlights: [
      "Installed the Epson L6460 and deployed drivers across Customer Service PCs.",
      "Re-adjusted the CCTV IP addressing scheme to resolve conflicts.",
      "Configured an access point via the UniFi Controller and installed the Staging Area CCTV.",
      "Drafted technical reports for a Wi-Fi adapter and UPS batteries.",
    ],
  },
  {
    week: 6,
    range: "Aug 3 – Aug 6",
    title: "Inventory & Power Diagnostics",
    highlights: [
      "Completed IT inventory audits for 3 departments in one day.",
      "Traced a PC bootloop to a failing UPS and bypassed it for stable power.",
      "Configured two CCTV cameras and assigned a new IP to the barcode scanner.",
    ],
  },
  {
    week: 7,
    range: "Aug 10 – Aug 15",
    title: "Connectivity Recovery",
    highlights: [
      "Restored office Wi-Fi by securing a loose power plug on the core switch.",
      "Replaced a dust-damaged access point and bridged a damaged cable run.",
      "Repaired a company tablet and reformatted a PC with a cloned OS drive.",
    ],
  },
  {
    week: 8,
    range: "Aug 17 – Aug 22",
    title: "Data Recovery & Asset Audit",
    highlights: [
      "Cloned a system installation and recovered legacy files over remote desktop.",
      "Converted an internal drive to external with an HDD enclosure for file transfer.",
      "Audited IT assets across 25% of the plant complex.",
    ],
  },
  {
    week: 9,
    range: "Aug 24 – Aug 29",
    title: "Meetings & User Support",
    highlights: [
      "Prepared conference room audio-visual and network setups for company meetings.",
      "Connected company phones to the local Wi-Fi and set up AutoCAD trial accounts.",
      "Updated departmental hardware inventory records.",
    ],
  },
  {
    week: 10,
    range: "Sep 1 – Sep 4",
    title: "Drive Cloning & Maintenance",
    highlights: [
      "Tested three hard drives, picked the healthy one, and cloned the OS onto it.",
      "Replaced a printer drum kit and a CMOS battery, and cleaned RAM contacts.",
      "Advanced the inventory check to 75% completion.",
    ],
  },
  {
    week: 11,
    range: "Sep 7 – Sep 12",
    title: "Upgrades & Guest Wi-Fi",
    highlights: [
      "Upgraded a PC from Windows 10 to Windows 11 with a full backup and restore.",
      "Printed guest Wi-Fi vouchers from Ruijie Cloud.",
      "Fixed an HP printhead alignment error and installed the repaired Epson L6460.",
      "Replaced an APC UPS battery and wrote the technical report.",
    ],
  },
  {
    week: 12,
    range: "Sep 14 – Sep 19",
    title: "Recovery & Automation",
    highlights: [
      "Repaired a PC after a power surge: replaced the CPU fan and fixed the damaged Windows image.",
      "Tested PowerShell commands to disable the Microsoft Store on work PCs.",
      "Set up laptops for a 3-day seminar, a meeting room, and a new company tablet.",
    ],
  },
  {
    week: 13,
    range: "Sep 21 – Sep 26",
    title: "Deep Diagnostics",
    highlights: [
      "Diagnosed a building telephone with broken RJ11 pins and escalated the repair to EMD.",
      "Identified a dot matrix printer head fault and filed a technical report for the part.",
      "Swapped a shorted mainboard and kept a temporary printer running.",
    ],
  },
  {
    week: 14,
    range: "Sep 28 – Oct 1",
    title: "Servers & Final Fixes",
    highlights: [
      "Set up 2 server PCs for backup and troubleshooting with other branches.",
      "Deep cleaned and restored a dot matrix printer.",
      "Fixed a Chrome yellow-tint issue across 5 end-user PCs.",
    ],
  },
];

// 10 photo-documentation placeholders. Replace src: null with an image path.
export const ojtPhotos = [
  { src: null, caption: "Daily network monitoring" },
  { src: null, caption: "Access point installation" },
  { src: null, caption: "CCTV setup and testing" },
  { src: null, caption: "Cat 6 cable crimping" },
  { src: null, caption: "Printer servicing" },
  { src: null, caption: "Workstation deployment" },
  { src: null, caption: "UPS battery replacement" },
  { src: null, caption: "Conference room setup" },
  { src: null, caption: "IT asset inventory" },
  { src: null, caption: "With the MIS team" },
];
