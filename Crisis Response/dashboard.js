// QuakeAid Dashboard - Operator Interface Logic

let selectedZoneId = null;
let selectedRecommendationId = null;
let currentRole = 'Incident Commander';

// Initialize dashboard when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  initializeDashboard();
  setupEventListeners();
  renderZoneOverview();
  renderAlertFeed();
  renderRecommendations();
  renderAuditLog();
});

// Initialize dashboard state
function initializeDashboard() {
  console.log('QuakeAid Dashboard Initialized');
  document.title = 'QuakeAid - Operator Dashboard';
}

// Setup event listeners for interactive elements
function setupEventListeners() {
  // Role toggle buttons
  document.querySelectorAll('[data-role-btn]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      currentRole = e.target.dataset.roleBtn;
      updateRoleUI();
      renderRecommendations();
    });
  });

  // Approve/Reject buttons (delegated)
  document.addEventListener('click', (e) => {
    if (e.target.classList.contains('btn-approve')) {
      const recId = e.target.dataset.recId;
      handleApproveRecommendation(recId);
    }
    if (e.target.classList.contains('btn-reject')) {
      const recId = e.target.dataset.recId;
      handleRejectRecommendation(recId);
    }
  });

  // Zone selection (delegated)
  document.addEventListener('click', (e) => {
    if (e.target.classList.contains('zone-rect') || e.target.classList.contains('zone-label')) {
      const zoneId = e.target.dataset.zoneId || e.target.parentElement.dataset.zoneId;
      selectZone(zoneId);
    }
  });
}

// Update role indicator UI
function updateRoleUI() {
  document.querySelectorAll('[data-role-btn]').forEach(btn => {
    btn.style.opacity = btn.dataset.roleBtn === currentRole ? '1' : '0.5';
  });
}

// Select and display zone details
function selectZone(zoneId) {
  selectedZoneId = zoneId;
  const zone = getZone(zoneId);
  const panel = document.getElementById('zone-details-panel');

  const incidentsInZone = getIncidentsByZone(zoneId);

  const severityColor = {
    'critical': '#ef4444',
    'high': '#f97316',
    'medium': '#f59e0b',
    'low': '#84cc16'
  }[zone.severity];

  panel.innerHTML = `
    <div class="card-header">Zone ${zone.id}: ${zone.name}</div>
    <div class="p-2 gap-2 col">
      <div class="row gap-2">
        <span class="badge badge-${zone.severity}">${zone.severity} SEVERITY</span>
        <span class="badge badge-ai">${zone.damagePercent}% DAMAGE</span>
      </div>

      <div class="border-top p-2">
        <div class="text-tiny text-muted">POPULATION AT RISK</div>
        <div class="font-bold" style="font-size: 16px;">${zone.populationEstimate.toLocaleString()}</div>
      </div>

      <div class="border-top p-2">
        <div class="text-tiny text-muted">ESTIMATED CASUALTIES</div>
        <div class="font-bold" style="font-size: 16px; color: ${severityColor};">${zone.estimatedCasualties}</div>
      </div>

      <div class="border-top p-2">
        <div class="text-tiny text-muted">INFRASTRUCTURE DAMAGE</div>
        <div class="text-small">${zone.infrastructureDamage.join(', ')}</div>
      </div>

      <div class="border-top p-2">
        <div class="text-tiny text-muted">ACCESSIBILITY SCORE</div>
        <div class="row gap-2 align-items-center">
          <div class="flex-1">
            <div class="confidence-meter">
              <div class="confidence-meter-fill" style="width: ${zone.accessibilityScore * 100}%"></div>
            </div>
          </div>
          <div class="font-mono">${(zone.accessibilityScore * 100).toFixed(0)}%</div>
        </div>
      </div>

      <div class="border-top p-2">
        <div class="text-tiny text-muted">DATA SOURCES DETECTED</div>
        <div class="text-small">${zone.dataSourcesDetected.join(' • ')}</div>
      </div>

      ${incidentsInZone.length > 0 ? `
        <div class="border-top p-2">
          <div class="text-tiny text-muted">ACTIVE INCIDENTS (${incidentsInZone.length})</div>
          ${incidentsInZone.map(inc => `
            <div class="feed-item" style="margin-top: 8px;">
              <div class="feed-item-time">${inc.time}</div>
              <div class="feed-item-content">${inc.message}</div>
              <div class="row gap-1 p-1" style="margin-top: 4px;">
                <span class="badge badge-${inc.severity}" style="font-size: 10px;">${inc.type.replace(/_/g, ' ')}</span>
                <span class="badge badge-ai" style="font-size: 10px; background-color: rgba(96, 165, 250, 0.1);">${(inc.confidence * 100).toFixed(0)}% conf</span>
              </div>
            </div>
          `).join('')}
        </div>
      ` : ''}
    </div>
  `;
}

// Render zone overview map
function renderZoneOverview() {
  const mapContainer = document.getElementById('zone-map');
  const svgWidth = mapContainer.clientWidth;
  const svgHeight = mapContainer.clientHeight;

  // Create SVG
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', `0 0 800 500`);
  svg.setAttribute('preserveAspectRatio', 'xMidYMid slice');
  svg.style.width = '100%';
  svg.style.height = '100%';

  // Add grid background
  for (let i = 0; i <= 800; i += 50) {
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', i);
    line.setAttribute('y1', 0);
    line.setAttribute('x2', i);
    line.setAttribute('y2', 500);
    line.setAttribute('stroke', '#21262d');
    line.setAttribute('stroke-width', 0.5);
    svg.appendChild(line);
  }
  for (let i = 0; i <= 500; i += 50) {
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', 0);
    line.setAttribute('y1', i);
    line.setAttribute('x2', 800);
    line.setAttribute('y2', i);
    line.setAttribute('stroke', '#21262d');
    line.setAttribute('stroke-width', 0.5);
    svg.appendChild(line);
  }

  // Draw zones
  EARTHQUAKE_DATA.zones.forEach(zone => {
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.dataset.zoneId = zone.id;

    const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    rect.setAttribute('x', zone.x);
    rect.setAttribute('y', zone.y);
    rect.setAttribute('width', zone.width);
    rect.setAttribute('height', zone.height);
    rect.setAttribute('class', `zone-rect zone-rect-${zone.severity}`);
    rect.dataset.zoneId = zone.id;
    g.appendChild(rect);

    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    text.setAttribute('x', zone.x + zone.width / 2);
    text.setAttribute('y', zone.y + zone.height / 2 + 5);
    text.setAttribute('class', 'zone-label');
    text.setAttribute('data-zone-id', zone.id);
    text.textContent = `${zone.id} (${zone.damagePercent}%)`;
    g.appendChild(text);

    svg.appendChild(g);
  });

  mapContainer.innerHTML = '';
  mapContainer.appendChild(svg);
}

// Render alert feed
function renderAlertFeed() {
  const feedContainer = document.getElementById('alert-feed');
  const recentIncidents = EARTHQUAKE_DATA.incidents.slice(0, 8);

  feedContainer.innerHTML = recentIncidents.map((incident, idx) => `
    <div class="feed-item">
      <div class="feed-item-dot" style="background-color: ${
        incident.severity === 'critical' ? '#ef4444' :
        incident.severity === 'high' ? '#f97316' :
        '#f59e0b'
      };"></div>
      <div class="feed-item-time">${incident.time}</div>
      <div class="feed-item-content">
        <strong>Zone ${incident.zone}</strong>: ${incident.message}
      </div>
      <div class="row gap-1 p-1" style="margin-top: 4px;">
        <span class="badge badge-${incident.severity}" style="font-size: 10px;">${incident.type.replace(/_/g, ' ').toUpperCase()}</span>
        <span class="badge badge-ai" style="font-size: 10px; background-color: rgba(96, 165, 250, 0.1);">${(incident.confidence * 100).toFixed(0)}%</span>
        <span class="badge" style="font-size: 10px; background-color: rgba(139, 148, 158, 0.2); border: 1px solid #8b949e; color: #8b949e;">${incident.dataSource}</span>
      </div>
    </div>
  `).join('');
}

// Render AI recommendations with HITL controls
function renderRecommendations() {
  const container = document.getElementById('recommendations-container');
  const roleRelevantRecs = EARTHQUAKE_DATA.recommendations;

  container.innerHTML = roleRelevantRecs.map(rec => `
    <div class="card" style="margin-bottom: 12px; border-left: 3px solid ${
      rec.severity === 'critical' ? '#ef4444' :
      rec.severity === 'high' ? '#f97316' :
      '#f59e0b'
    };">
      <div style="display: flex; justify-content: space-between; align-items: start; gap: 12px;">
        <div style="flex: 1;">
          <div class="font-bold" style="margin-bottom: 4px;">${rec.action}</div>
          <div class="text-small text-muted" style="margin-bottom: 8px;">${rec.rationale}</div>

          <div class="row gap-1 p-1" style="margin-bottom: 8px;">
            <span class="badge badge-${rec.severity}">Priority ${rec.priority}</span>
            <span class="badge badge-ai">AI Score</span>
          </div>

          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 8px; font-size: 11px;">
            <div>
              <div class="text-muted">Confidence</div>
              <div class="row gap-2 align-items-center">
                <div style="flex: 1;">
                  <div class="confidence-meter">
                    <div class="confidence-meter-fill" style="width: ${rec.confidence * 100}%"></div>
                  </div>
                </div>
                <div class="font-mono">${(rec.confidence * 100).toFixed(0)}%</div>
              </div>
            </div>
            <div>
              <div class="text-muted">Expected Impact</div>
              <div style="color: #22c55e; font-weight: 600;">${rec.estimatedImpact}</div>
            </div>
          </div>

          <div style="margin-bottom: 8px;">
            <div class="text-tiny text-muted">DATA SOURCES</div>
            <div class="text-small">${rec.dataSources.join(' • ')}</div>
          </div>

          <details style="font-size: 11px;">
            <summary style="cursor: pointer; color: #60a5fa; margin-bottom: 4px;">View Risks & Rationale</summary>
            <div style="padding: 8px; background-color: rgba(96, 165, 250, 0.05); border-radius: 3px; margin-top: 4px;">
              <div class="text-tiny text-muted" style="margin-bottom: 4px;">RISKS TO CONSIDER</div>
              <ul style="margin-left: 16px; font-size: 11px;">
                ${rec.risks.map(r => `<li style="margin-bottom: 2px;">${r}</li>`).join('')}
              </ul>
            </div>
          </details>
        </div>

        <div class="col gap-2">
          <button class="btn-approve" data-rec-id="${rec.id}">
            ✓ APPROVE
          </button>
          <button class="btn-reject" data-rec-id="${rec.id}">
            ✗ REJECT
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

// Handle recommendation approval
function handleApproveRecommendation(recId) {
  const rec = getRecommendation(recId);
  logAuditEntry(recId, 'APPROVED', currentRole, `Authorized by ${currentRole}`);

  // Visual feedback
  alert(`✓ APPROVED: ${rec.action}\n\nLogged by: ${currentRole}`);
  renderAuditLog();

  // Re-render recommendations with updated state
  renderRecommendations();
}

// Handle recommendation rejection
function handleRejectRecommendation(recId) {
  const rec = getRecommendation(recId);
  const explanation = prompt(`Reject: ${rec.action}\n\nProvide brief reason (optional):`);
  logAuditEntry(recId, 'REJECTED', currentRole, explanation || 'No reason provided');

  alert(`✗ REJECTED: ${rec.action}\n\nLogged by: ${currentRole}`);
  renderAuditLog();

  // Re-render recommendations
  renderRecommendations();
}

// Render audit log (decision trail)
function renderAuditLog() {
  const container = document.getElementById('audit-log');
  const recentDecisions = EARTHQUAKE_DATA.auditLog.slice(-8).reverse();

  if (recentDecisions.length === 0) {
    container.innerHTML = '<div class="text-muted p-2 text-center">No decisions logged yet</div>';
    return;
  }

  container.innerHTML = recentDecisions.map(entry => `
    <div class="feed-item">
      <div class="feed-item-dot" style="background-color: ${
        entry.decision === 'APPROVED' ? '#22c55e' : '#ef4444'
      };"></div>
      <div class="feed-item-time">${entry.timestamp}</div>
      <div class="feed-item-content" style="font-size: 12px;">
        <strong style="color: ${entry.decision === 'APPROVED' ? '#22c55e' : '#ef4444'}">${entry.decision}</strong>
        <div class="text-muted" style="font-size: 11px;">by ${entry.responderRole}</div>
        ${entry.explanation ? `<div class="text-small" style="margin-top: 4px;">"${entry.explanation}"</div>` : ''}
      </div>
    </div>
  `).join('');
}

// Render resource status
function renderResourceStatus() {
  const container = document.getElementById('resource-status');

  container.innerHTML = EARTHQUAKE_DATA.resources.map(res => `
    <div style="display: flex; justify-content: space-between; align-items: center; padding: 8px; border-bottom: 1px solid var(--border-color);">
      <div style="flex: 1;">
        <div class="font-small font-bold">${res.name}</div>
        <div class="text-tiny text-muted">Zone ${res.zone}</div>
      </div>
      <div style="text-align: right;">
        <div class="badge ${res.available ? 'badge-clear' : 'badge-medium'}" style="font-size: 10px;">
          ${res.available ? 'AVAILABLE' : 'DEPLOYED'}
        </div>
        <div class="text-tiny text-muted" style="margin-top: 2px;">Cap: ${res.capacity}</div>
      </div>
    </div>
  `).join('');
}

// Refresh dashboard data (simulate real-time updates)
function refreshDashboard() {
  // In a real system, this would fetch from a backend API
  console.log('Dashboard refresh - checking for new incidents...');
  // For now, data is static from data.js
}

// Initialize on page load
window.addEventListener('load', () => {
  renderResourceStatus();
  selectZone('A'); // Select Zone A by default
});
