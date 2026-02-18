export const mockShipments = [
  {
    trackingNumber: "GRX-492183",
    status: "In Transit",
    origin: "Los Angeles, CA",
    destination: "New York, NY",
    eta: "Feb 18, 2026",
    currentLocation: "Denver, CO",
    type: "Air",
    weight: "120kg",
    quantity: 4,
    history: [
      {
        date: "Feb 10, 2026",
        location: "Los Angeles, CA",
        status: "Shipment created",
      },
      {
        date: "Feb 12, 2026",
        location: "Las Vegas, NV",
        status: "Departed hub",
      },
      {
        date: "Feb 14, 2026",
        location: "Denver, CO",
        status: "In transit",
      },
    ],
  },
  {
    trackingNumber: "GRX-901774",
    status: "Pending",
    origin: "Houston, TX",
    destination: "Chicago, IL",
    eta: "Feb 20, 2026",
    currentLocation: "Houston, TX",
    type: "Road",
    weight: "60kg",
    quantity: 2,
    history: [
      {
        date: "Feb 15, 2026",
        location: "Houston, TX",
        status: "Shipment created",
      },
    ],
  },
  {
    trackingNumber: "GRX-228501",
    status: "Delivered",
    origin: "Miami, FL",
    destination: "Atlanta, GA",
    eta: "Feb 10, 2026",
    currentLocation: "Atlanta, GA",
    type: "Road",
    weight: "200kg",
    quantity: 10,
    history: [
      {
        date: "Feb 5, 2026",
        location: "Miami, FL",
        status: "Shipment created",
      },
      {
        date: "Feb 8, 2026",
        location: "Atlanta, GA",
        status: "Delivered",
      },
    ],
  },
];
