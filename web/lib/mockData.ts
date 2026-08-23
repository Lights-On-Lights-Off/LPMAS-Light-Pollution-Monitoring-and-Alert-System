export const mockKPIs = {
  greenhousesActive: 1,
  sensorsOnline: 3,
  openIncidents: 1,
  currentPhase: "Illumination — Day 12 of 30"
};

export const mockActivityLog = [
  { time: "9:15 PM", text: "Sensor 2 lux dropped below minimum" },
  { time: "8:40 PM", text: "Technician acknowledged incident #4" },
  { time: "6:30 PM", text: "Illumination window started" }
];

export const mockGreenhouses = [
  { id: 1, name: "Greenhouse 3", crop: "Chrysanthemum", phase: "Illumination", startedOn: "2026-08-11", status: "active" }
];

export const mockRecycleBin = [
  { id: 1, type: "Greenhouse entry", name: "Greenhouse 1 — trial batch", deletedOn: "2026-08-02", deletedBy: "R. Bernales" }
];

export const mockTeam = [
  { id: 1, name: "RJ Bernales", email: "rj@lpmas.local", role: "admin" },
  { id: 2, name: "Sam Cruz", email: "sam@lpmas.local", role: "manager" },
  { id: 3, name: "Dee Alba", email: "dee@lpmas.local", role: "technician" }
];