// QuakeAid - Synthetic Earthquake Scenario Data

const EARTHQUAKE_DATA = {
  // 6 Damage Zones (A-F) with coordinates, severity, and characteristics
  zones: [
    {
      id: 'A',
      name: 'Downtown Commercial District',
      severity: 'critical',
      x: 100,
      y: 100,
      width: 150,
      height: 120,
      damagePercent: 87,
      populationEstimate: 15000,
      structureType: 'High-rise office buildings',
      estimatedCasualties: 450,
      accessibilityScore: 0.3,
      dataSourcesDetected: ['Drone Video', 'Satellite Imagery', '911 Calls'],
      infrastructureDamage: ['Water mains', 'Gas lines', 'Electrical grid']
    },
    {
      id: 'B',
      name: 'Residential North',
      severity: 'high',
      x: 350,
      y: 80,
      width: 130,
      height: 140,
      damagePercent: 62,
      populationEstimate: 28000,
      structureType: 'Mid-rise residential & apartments',
      estimatedCasualties: 320,
      accessibilityScore: 0.45,
      dataSourcesDetected: ['Social Media', '311 Reports', 'Drone Feed'],
      infrastructureDamage: ['Gas valves', 'Water distribution']
    },
    {
      id: 'C',
      name: 'Industrial Waterfront',
      severity: 'high',
      x: 120,
      y: 300,
      width: 140,
      height: 130,
      damagePercent: 71,
      populationEstimate: 2000,
      structureType: 'Warehouses, factories, port facilities',
      estimatedCasualties: 45,
      accessibilityScore: 0.55,
      dataSourcesDetected: ['Structural Sensors', 'Drone Feed'],
      infrastructureDamage: ['Dock infrastructure', 'Loading equipment']
    },
    {
      id: 'D',
      name: 'Medical District',
      severity: 'medium',
      x: 350,
      y: 300,
      width: 110,
      height: 110,
      damagePercent: 28,
      populationEstimate: 8000,
      structureType: 'Hospitals, clinics, research facilities',
      estimatedCasualties: 85,
      accessibilityScore: 0.8,
      dataSourcesDetected: ['Hospital Sensors', '911 Calls', 'Satellite'],
      infrastructureDamage: ['Non-critical systems']
    },
    {
      id: 'E',
      name: 'Suburban Residential East',
      severity: 'low',
      x: 550,
      y: 200,
      width: 120,
      height: 150,
      damagePercent: 18,
      populationEstimate: 32000,
      structureType: 'Single/double-family homes',
      estimatedCasualties: 95,
      accessibilityScore: 0.65,
      dataSourcesDetected: ['Social Media', 'Weather Station'],
      infrastructureDamage: ['Minor utility damage']
    },
    {
      id: 'F',
      name: 'University Campus',
      severity: 'low',
      x: 550,
      y: 380,
      width: 130,
      height: 100,
      damagePercent: 12,
      populationEstimate: 18000,
      structureType: 'Academic & student housing',
      estimatedCasualties: 40,
      accessibilityScore: 0.75,
      dataSourcesDetected: ['Campus Sensors', 'Social Media'],
      infrastructureDamage: ['Minor structural cracks']
    }
  ],

  // Synthetic Incidents (detected by various data streams)
  incidents: [
    { id: 1, zone: 'A', type: 'rubble_detected', severity: 'critical', confidence: 0.94, message: 'Rubble collapse at Main St & 5th Ave', time: '14:23', dataSource: 'Drone Video' },
    { id: 2, zone: 'A', type: 'gas_leak', severity: 'critical', confidence: 0.87, message: 'Strong gas odor detected in 3-block radius', time: '14:35', dataSource: 'Sensor Network' },
    { id: 3, zone: 'B', type: 'missing_persons', severity: 'high', confidence: 0.72, message: '12 people reported missing from apartment complex', time: '14:41', dataSource: '911 Calls + Social Media' },
    { id: 4, zone: 'B', type: 'medical_emergency', severity: 'high', confidence: 0.91, message: 'Multiple crushed limbs, need surgical teams', time: '14:44', dataSource: 'NLP: 911 Transcripts' },
    { id: 5, zone: 'C', type: 'infrastructure_damage', severity: 'high', confidence: 0.88, message: 'Port crane toppled, blocking emergency access', time: '14:38', dataSource: 'Satellite Imagery' },
    { id: 6, zone: 'D', type: 'power_outage', severity: 'medium', confidence: 0.93, message: 'Hospital backup generators activated, 2 hours fuel', time: '14:25', dataSource: 'Hospital System' },
    { id: 7, zone: 'E', type: 'road_damage', severity: 'low', confidence: 0.65, message: 'Minor cracks on Highway 101, passable', time: '14:52', dataSource: 'Traffic Sensors' },
    { id: 8, zone: 'A', type: 'missing_persons', severity: 'high', confidence: 0.68, message: 'Potential survivors under 50 tons of concrete', time: '14:50', dataSource: 'Social Media Reports' }
  ],

  // Available Resources
  resources: [
    { id: 'R1', name: 'Urban Search & Rescue Team 1', type: 'rescue', zone: 'A', available: true, capacity: 15 },
    { id: 'R2', name: 'Urban Search & Rescue Team 2', type: 'rescue', zone: 'B', available: true, capacity: 15 },
    { id: 'R3', name: 'Medical Response Unit - Critical Care', type: 'medical', zone: 'D', available: true, capacity: 8 },
    { id: 'R4', name: 'Ambulance Fleet (12 units)', type: 'medical', zone: 'D', available: true, capacity: 12 },
    { id: 'R5', name: 'Heavy Equipment (Cranes, Loaders)', type: 'equipment', zone: 'C', available: false, capacity: 3 },
    { id: 'R6', name: 'Helicopter (Air Evac)', type: 'air', zone: 'A', available: true, capacity: 4 },
    { id: 'R7', name: 'Supply Depot (Water, Food, Blankets)', type: 'supply', zone: 'E', available: true, capacity: 500 },
    { id: 'R8', name: 'Portable Hospital Unit', type: 'medical', zone: 'D', available: true, capacity: 20 }
  ],

  // AI Recommendations (with confidence, sources, and rationale)
  recommendations: [
    {
      id: 'REC1',
      priority: 1,
      action: 'DEPLOY Urban Search & Rescue Team 1 to Zone A Downtown',
      severity: 'critical',
      confidence: 0.92,
      rationale: 'Highest casualty concentration (450 est.), multiple rubble collapse incidents detected, gas leak risk to rescuers',
      dataSources: ['Drone Video Analysis', 'Satellite Imagery', 'Sensor Data', '911 Call Transcripts'],
      estimatedImpact: '~280 survivors potentially reached within critical window',
      risks: ['Gas hazard requires HAZMAT pre-check', 'Structural instability may occur']
    },
    {
      id: 'REC2',
      priority: 2,
      action: 'DISPATCH Critical Care Medical Team to Zone B Residential North',
      severity: 'critical',
      confidence: 0.88,
      rationale: 'High incidence of crush injuries reported, limited local medical capacity, 320 estimated casualties',
      dataSources: ['NLP Analysis: 911 Transcripts', 'Drone Damage Assessment', 'Population Model'],
      estimatedImpact: 'Reduce mortality by ~15% among crush injury cases',
      risks: ['Route accessibility limited', 'May need police escort']
    },
    {
      id: 'REC3',
      priority: 3,
      action: 'ALLOCATE Air Evac Helicopter to Medical District (Zone D) as Staging Point',
      severity: 'high',
      confidence: 0.85,
      rationale: 'Zone D has operational hospital, helicopter can serve multi-zone evacuation hub, reduces transport time by 60%',
      dataSources: ['Geographic Analytics', 'Hospital System Data', 'Air Traffic Model'],
      estimatedImpact: 'Evacuate critical patients 40 min faster than ground transport',
      risks: ['Weather conditions must remain stable', 'Fuel management critical']
    },
    {
      id: 'REC4',
      priority: 4,
      action: 'CLEAR Port Access: Deploy Heavy Equipment to Industrial Zone C',
      severity: 'high',
      confidence: 0.79,
      rationale: 'Toppled crane blocking emergency route; clearing enables supply trucks to reach residential zones; equipment currently only partially available',
      dataSources: ['Satellite Imagery', 'Structural Sensors', 'Traffic Model'],
      estimatedImpact: 'Restore supply route within 90 min, reduce resource delivery time by 50%',
      risks: ['Operation requires trained crane operators', 'May destabilize adjacent structures']
    },
    {
      id: 'REC5',
      priority: 5,
      action: 'ESTABLISH Supply Depot (Zone E) as Primary Distribution Hub for North & East Zones',
      severity: 'medium',
      confidence: 0.82,
      rationale: 'Geographically optimal, less damaged (18%), can handle 500+ supplies, reduces distance to Zones B & E by 40%',
      dataSources: ['Geospatial Analytics', 'Damage Assessment', 'Population Distribution'],
      estimatedImpact: 'Reach 60,000+ residents with basic supplies within 6 hours',
      risks: ['Limited water availability nearby', 'May need security detail']
    }
  ],

  // Responder Roster with Roles
  responders: [
    { id: 'P1', name: 'Sarah Chen', role: 'Incident Commander', team: 'Command', status: 'active', approvalCount: 42 },
    { id: 'P2', name: 'Marcus Johnson', role: 'Operations Chief (SAR)', team: 'Search & Rescue', status: 'active', approvalCount: 28 },
    { id: 'P3', name: 'Dr. Priya Patel', role: 'Medical Lead', team: 'Medical Response', status: 'active', approvalCount: 35 },
    { id: 'P4', name: 'James Liu', role: 'Logistics Lead', team: 'Supply & Routing', status: 'active', approvalCount: 19 },
    { id: 'P5', name: 'Dr. Amara Okonkwo', role: 'AI Governance Officer', team: 'Ethics & Compliance', status: 'active', approvalCount: 8 }
  ],

  // Audit Log (records of human decisions on AI recommendations)
  auditLog: []
};

// Helper function to add audit log entry
function logAuditEntry(recId, decision, responderRole, explanation = '') {
  const timestamp = new Date().toLocaleTimeString('en-US', { hour12: true });
  EARTHQUAKE_DATA.auditLog.push({
    timestamp,
    recommendationId: recId,
    decision, // 'APPROVED' or 'REJECTED'
    responderRole,
    explanation
  });
}

// Helper function to get zone by ID
function getZone(zoneId) {
  return EARTHQUAKE_DATA.zones.find(z => z.id === zoneId);
}

// Helper function to get recommendation by ID
function getRecommendation(recId) {
  return EARTHQUAKE_DATA.recommendations.find(r => r.id === recId);
}

// Helper function to get incidents by zone
function getIncidentsByZone(zoneId) {
  return EARTHQUAKE_DATA.incidents.filter(i => i.zone === zoneId);
}

// Helper function to get resource status summary
function getResourceSummary() {
  const available = EARTHQUAKE_DATA.resources.filter(r => r.available).length;
  const total = EARTHQUAKE_DATA.resources.length;
  return { available, total };
}
