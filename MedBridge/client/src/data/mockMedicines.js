const svgToDataUrl = (svg) => `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;

export const defaultMedicineImage = svgToDataUrl(`
  <svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
    <rect width="100%" height="100%" fill="#eff6ff"/>
    <rect x="80" y="90" width="640" height="320" rx="24" fill="white" stroke="#bfdbfe" stroke-width="4"/>
    <rect x="140" y="155" width="220" height="24" rx="12" fill="#3b82f6"/>
    <rect x="140" y="205" width="320" height="20" rx="10" fill="#93c5fd"/>
    <rect x="140" y="245" width="260" height="20" rx="10" fill="#93c5fd"/>
    <rect x="140" y="285" width="180" height="20" rx="10" fill="#93c5fd"/>
    <circle cx="610" cy="220" r="46" fill="#dbeafe"/>
    <path d="M590 220h40M610 200v40" stroke="#2563eb" stroke-width="8" stroke-linecap="round"/>
  </svg>
`);

export const mockMedicines = [
  {
    id: 1,
    name: "Paracetamol 500mg",
    category: "Tablet",
    quantity: "10 strips",
    expiry: "2026-10-20",
    location: "Ghaziabad, Uttar Pradesh",
    genericName: "Acetaminophen",
    manufacturer: "MediCare Pharma",
    batchNumber: "BCH-1045",
    storageInstructions: "Store in a cool, dry place away from direct sunlight.",
    description: "Used for relieving mild pain and reducing fever. Sealed and unopened.",
    donorName: "Asha Kumar",
    donorCity: "Ghaziabad",
    donorState: "Uttar Pradesh",
    status: "Verified",
    condition: "Sealed / Unopened",
    image: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
        <rect width="100%" height="100%" fill="#f8fbff"/>
        <rect x="180" y="110" width="440" height="280" rx="26" fill="#ffffff" stroke="#c7d2fe" stroke-width="6"/>
        <rect x="240" y="170" width="180" height="160" rx="18" fill="#e0f2fe"/>
        <rect x="445" y="155" width="110" height="190" rx="16" fill="#bfdbfe"/>
        <rect x="260" y="192" width="140" height="24" rx="10" fill="#2563eb"/>
        <rect x="260" y="228" width="120" height="18" rx="9" fill="#93c5fd"/>
        <rect x="260" y="256" width="95" height="18" rx="9" fill="#93c5fd"/>
        <rect x="460" y="180" width="80" height="60" rx="12" fill="#1d4ed8"/>
        <text x="400" y="390" text-anchor="middle" font-family="Arial, sans-serif" font-size="28" fill="#1e3a8a">Paracetamol 500mg</text>
      </svg>
    `),
  },
  {
    id: 2,
    name: "Amoxicillin 250mg",
    category: "Capsule",
    quantity: "5 boxes",
    expiry: "2026-09-15",
    location: "Noida, Uttar Pradesh",
    genericName: "Amoxicillin",
    manufacturer: "LifeHeal Labs",
    batchNumber: "BCH-2048",
    storageInstructions: "Keep refrigerated if required and store in a dry place.",
    description: "Capsule pack for bacterial infection treatment. Box is intact and sealed.",
    donorName: "Neha Singh",
    donorCity: "Noida",
    donorState: "Uttar Pradesh",
    status: "Verified",
    condition: "Sealed / Unopened",
    image: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
        <rect width="100%" height="100%" fill="#f8fffb"/>
        <rect x="190" y="120" width="420" height="260" rx="28" fill="#ffffff" stroke="#bbf7d0" stroke-width="6"/>
        <rect x="250" y="170" width="140" height="160" rx="22" fill="#dcfce7"/>
        <rect x="420" y="165" width="120" height="170" rx="20" fill="#86efac"/>
        <rect x="275" y="195" width="90" height="16" rx="8" fill="#16a34a"/>
        <rect x="275" y="224" width="70" height="14" rx="7" fill="#4ade80"/>
        <circle cx="480" cy="245" r="38" fill="#15803d"/>
        <text x="400" y="390" text-anchor="middle" font-family="Arial, sans-serif" font-size="28" fill="#166534">Amoxicillin 250mg</text>
      </svg>
    `),
  },
  {
    id: 3,
    name: "Cough Syrup",
    category: "Syrup",
    quantity: "2 bottles",
    expiry: "2026-08-30",
    location: "Delhi, Delhi",
    genericName: "Dextromethorphan",
    manufacturer: "WellCare Pharma",
    batchNumber: "BCH-3121",
    storageInstructions: "Store below 25°C and keep the bottle tightly closed.",
    description: "Cough syrup bottle with clear labeling and secure cap.",
    donorName: "Ravi Mehta",
    donorCity: "Delhi",
    donorState: "Delhi",
    status: "Verified",
    condition: "Sealed / Unopened",
    image: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
        <rect width="100%" height="100%" fill="#fdf7ff"/>
        <rect x="225" y="120" width="350" height="260" rx="28" fill="#ffffff" stroke="#e9d5ff" stroke-width="6"/>
        <rect x="325" y="150" width="120" height="200" rx="18" fill="#ddd6fe"/>
        <rect x="350" y="175" width="70" height="18" rx="9" fill="#7c3aed"/>
        <rect x="345" y="208" width="80" height="14" rx="7" fill="#a78bfa"/>
        <rect x="342" y="302" width="86" height="18" rx="9" fill="#c4b5fd"/>
        <rect x="300" y="325" width="170" height="22" rx="11" fill="#8b5cf6"/>
        <text x="400" y="390" text-anchor="middle" font-family="Arial, sans-serif" font-size="28" fill="#6d28d9">Cough Syrup</text>
      </svg>
    `),
  },
  {
    id: 4,
    name: "Insulin",
    category: "Injection",
    quantity: "3 pens",
    expiry: "2026-11-10",
    location: "Mumbai, Maharashtra",
    genericName: "Insulin Glargine",
    manufacturer: "NovoCare",
    batchNumber: "BCH-4410",
    storageInstructions: "Store refrigerated and avoid freezing.",
    description: "Insulin pen in its original packaging, ready for medical use.",
    donorName: "Kiran Rao",
    donorCity: "Mumbai",
    donorState: "Maharashtra",
    status: "Verified",
    condition: "Sealed / Unopened",
    image: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
        <rect width="100%" height="100%" fill="#f8fbff"/>
        <rect x="220" y="120" width="360" height="260" rx="28" fill="#ffffff" stroke="#bfdbfe" stroke-width="6"/>
        <rect x="320" y="180" width="90" height="150" rx="24" fill="#dbeafe"/>
        <rect x="340" y="155" width="50" height="38" rx="10" fill="#2563eb"/>
        <rect x="332" y="212" width="66" height="16" rx="8" fill="#1d4ed8"/>
        <rect x="332" y="242" width="48" height="14" rx="7" fill="#60a5fa"/>
        <rect x="300" y="340" width="140" height="20" rx="10" fill="#3b82f6"/>
        <text x="400" y="390" text-anchor="middle" font-family="Arial, sans-serif" font-size="28" fill="#1e3a8a">Insulin Pen</text>
      </svg>
    `),
  },
  {
    id: 5,
    name: "Vitamin D3",
    category: "Tablet",
    quantity: "8 strips",
    expiry: "2026-12-01",
    location: "Pune, Maharashtra",
    genericName: "Cholecalciferol",
    manufacturer: "BrightHealth",
    batchNumber: "BCH-5532",
    storageInstructions: "Store at room temperature in a dry place.",
    description: "Vitamin D3 supplement with child-safe packaging and intact seal.",
    donorName: "Sonal Joshi",
    donorCity: "Pune",
    donorState: "Maharashtra",
    status: "Verified",
    condition: "Sealed / Unopened",
    image: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
        <rect width="100%" height="100%" fill="#fffdf5"/>
        <rect x="220" y="120" width="360" height="260" rx="28" fill="#ffffff" stroke="#fde68a" stroke-width="6"/>
        <rect x="300" y="170" width="128" height="170" rx="20" fill="#fef3c7"/>
        <rect x="320" y="195" width="88" height="16" rx="8" fill="#f59e0b"/>
        <rect x="320" y="224" width="70" height="14" rx="7" fill="#fbbf24"/>
        <rect x="320" y="250" width="55" height="14" rx="7" fill="#fde68a"/>
        <text x="400" y="390" text-anchor="middle" font-family="Arial, sans-serif" font-size="28" fill="#92400e">Vitamin D3</text>
      </svg>
    `),
  },
  {
    id: 6,
    name: "Asthma Inhaler",
    category: "Inhaler",
    quantity: "1 device",
    expiry: "2026-07-25",
    location: "Bangalore, Karnataka",
    genericName: "Salbutamol",
    manufacturer: "RespiraCare",
    batchNumber: "BCH-6654",
    storageInstructions: "Keep at room temperature and protect from moisture.",
    description: "Portable asthma inhaler with original packaging and intact safety seal.",
    donorName: "Mohan Das",
    donorCity: "Bangalore",
    donorState: "Karnataka",
    status: "Verified",
    condition: "Sealed / Unopened",
    image: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
        <rect width="100%" height="100%" fill="#f7fef9"/>
        <rect x="210" y="120" width="380" height="260" rx="28" fill="#ffffff" stroke="#bbf7d0" stroke-width="6"/>
        <rect x="295" y="175" width="140" height="140" rx="24" fill="#dcfce7"/>
        <rect x="320" y="205" width="90" height="16" rx="8" fill="#22c55e"/>
        <rect x="320" y="232" width="72" height="14" rx="7" fill="#86efac"/>
        <rect x="315" y="318" width="115" height="20" rx="10" fill="#16a34a"/>
        <text x="400" y="390" text-anchor="middle" font-family="Arial, sans-serif" font-size="28" fill="#166534">Asthma Inhaler</text>
      </svg>
    `),
  },
];

export function buildMedicine(medicine = {}) {
  return {
    ...mockMedicines[0],
    ...medicine,
    image: medicine?.image || defaultMedicineImage,
  };
}
