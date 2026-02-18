export const mockShipments = [
  {
    trackingNumber: "GRX-128394",
    status: "In Transit",
    origin: "Bamenda",
    destination: "Douala",
    currentLocation: "Bafoussam",
    eta: "2026-02-18",
    lastUpdated: "2026-02-10 10:12",
    timeline: [
      { status: "Pending", location: "Bamenda", time: "2026-02-08 09:20" },
      { status: "Processing", location: "Bamenda", time: "2026-02-08 14:05" },
      { status: "In Transit", location: "Bafoussam", time: "2026-02-10 10:12" },
    ],
  },
  {
    trackingNumber: "GRX-992140",
    status: "Delivered",
    origin: "Yaoundé",
    destination: "Douala",
    currentLocation: "Douala",
    eta: "2026-02-09",
    lastUpdated: "2026-02-09 16:30",
    timeline: [
      { status: "Pending", location: "Yaoundé", time: "2026-02-06 08:50" },
      { status: "In Transit", location: "Edéa", time: "2026-02-08 11:40" },
      { status: "Delivered", location: "Douala", time: "2026-02-09 16:30" },
    ],
  },
];
