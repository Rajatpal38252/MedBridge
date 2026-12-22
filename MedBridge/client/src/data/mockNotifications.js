export const mockNotifications = [
  {
    id: 1,
    title: "New request received",
    message: "A nearby user requested Paracetamol 500mg in Ghaziabad.",
    timestamp: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
    isRead: false,
    type: "request",
  },
  {
    id: 2,
    title: "Donation accepted",
    message: "Your donation for Vitamin D3 was accepted by a requester.",
    timestamp: new Date(Date.now() - 65 * 60 * 1000).toISOString(),
    isRead: true,
    type: "approval",
  },
  {
    id: 3,
    title: "Pickup reminder",
    message: "Please confirm the pickup for your Amoxicillin donation.",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    isRead: false,
    type: "verification",
  },
  {
    id: 4,
    title: "Verification complete",
    message: "Your latest donation has been verified and is now visible to nearby requesters.",
    timestamp: new Date(Date.now() - 25 * 60 * 60 * 1000).toISOString(),
    isRead: false,
    type: "donation",
  },
];
