// QuakeAid Field Responder App - Mobile Interface Logic

let offlineMode = false;
let completedTasks = [];
let fieldReports = [];

// Initialize field app
document.addEventListener('DOMContentLoaded', () => {
  initializeFieldApp();
  setupFieldEventListeners();
  renderTaskList();
  checkOfflineStatus();
});

function initializeFieldApp() {
  console.log('QuakeAid Field App Initialized');
  document.title = 'QuakeAid - Field Responder';

  // Set responder name from UI or use default
  const responderSelect = document.getElementById('responder-select');
  if (responderSelect) {
    responderSelect.innerHTML = EARTHQUAKE_DATA.responders
      .filter(r => r.role.includes('Rescue') || r.role.includes('Medical'))
      .map(r => `<option value="${r.name}">${r.name} (${r.role})</option>`)
      .join('');
  }
}

function setupFieldEventListeners() {
  // Task completion checkboxes
  document.addEventListener('change', (e) => {
    if (e.target.classList.contains('task-checkbox')) {
      const taskId = e.target.dataset.taskId;
      toggleTaskCompletion(taskId);
    }
  });

  // Quick report submission
  const reportForm = document.getElementById('quick-report-form');
  if (reportForm) {
    reportForm.addEventListener('submit', (e) => {
      e.preventDefault();
      submitQuickReport();
    });
  }

  // Resource request
  const resourceBtn = document.getElementById('request-resource-btn');
  if (resourceBtn) {
    resourceBtn.addEventListener('click', requestResource);
  }

  // Check offline button
  const offlineBtn = document.getElementById('toggle-offline-btn');
  if (offlineBtn) {
    offlineBtn.addEventListener('click', toggleOfflineMode);
  }

  // Sync button
  const syncBtn = document.getElementById('sync-btn');
  if (syncBtn) {
    syncBtn.addEventListener('click', syncData);
  }
}

// Task management
function renderTaskList() {
  const taskContainer = document.getElementById('task-list');

  const tasks = [
    { id: 'T1', zone: 'A', priority: 'CRITICAL', task: 'Mark primary search area (blocks 1-4) as searched', subtasks: ['Structural assessment', 'Casualty count', 'Resource needs'], status: 'pending' },
    { id: 'T2', zone: 'A', priority: 'CRITICAL', task: 'Check for gas leaks in 3-block radius', subtasks: ['Odor detection', 'Document with photos', 'Mark hazard zones'], status: 'pending' },
    { id: 'T3', zone: 'B', priority: 'HIGH', task: 'Assist medical team: triage reporting at casualty collection point', subtasks: ['Vital signs assist', 'ID documentation', 'Transport coordination'], status: 'pending' },
    { id: 'T4', zone: 'A', priority: 'HIGH', task: 'Confirm survivor location: Main St & 5th Ave - possible victims under rubble', subtasks: ['Acoustic search', 'Visual inspection', 'Coordinate with SAR team'], status: 'pending' },
    { id: 'T5', zone: 'E', priority: 'MEDIUM', task: 'Distribute supplies to affected residents (warehouse supplies)', subtasks: ['Inventory check', 'Route planning', 'Community feedback'], status: 'pending' }
  ];

  taskContainer.innerHTML = tasks.map(task => `
    <div class="card" style="margin-bottom: 12px;">
      <div style="display: flex; gap: 12px;">
        <input type="checkbox" class="task-checkbox" data-task-id="${task.id}" style="margin-top: 4px;">
        <div style="flex: 1;">
          <div style="display: flex; gap: 8px; margin-bottom: 4px;">
            <span class="badge badge-${task.priority === 'CRITICAL' ? 'critical' : task.priority === 'HIGH' ? 'high' : 'medium'}">Zone ${task.zone}</span>
            <span class="badge badge-ai">${task.priority}</span>
          </div>
          <div class="font-bold" style="margin-bottom: 4px;">${task.task}</div>
          <div class="text-small text-muted">
            <ul style="margin-left: 16px; font-size: 12px;">
              ${task.subtasks.map(sub => `<li style="margin-bottom: 2px;">☐ ${sub}</li>`).join('')}
            </ul>
          </div>
        </div>
      </div>
    </div>
  `).join('');
}

function toggleTaskCompletion(taskId) {
  if (!completedTasks.includes(taskId)) {
    completedTasks.push(taskId);
    alert(`✓ Task marked complete: ${taskId}`);
  } else {
    completedTasks = completedTasks.filter(t => t !== taskId);
  }
  console.log('Completed tasks:', completedTasks);
}

// Quick report form
function submitQuickReport() {
  const form = document.getElementById('quick-report-form');
  const areaInput = form.querySelector('input[name="area"]');
  const hazardSelect = form.querySelector('select[name="hazard"]');
  const casualtyInput = form.querySelector('input[name="casualty-count"]');
  const notesInput = form.querySelector('textarea[name="notes"]');

  const report = {
    id: `RPT${Date.now()}`,
    timestamp: new Date().toLocaleTimeString('en-US', { hour12: true }),
    area: areaInput.value || 'Unspecified',
    hazardType: hazardSelect.value,
    casualtyCount: parseInt(casualtyInput.value) || 0,
    notes: notesInput.value || 'None',
    offlineSynced: offlineMode
  };

  fieldReports.push(report);
  console.log('Field report submitted:', report);

  alert(`✓ Report submitted: ${report.casualtyCount} casualties, ${report.hazardType} hazard detected`);

  // Clear form
  form.reset();
  renderReportLog();
}

function renderReportLog() {
  const logContainer = document.getElementById('report-log');

  if (fieldReports.length === 0) {
    logContainer.innerHTML = '<div class="text-muted p-2 text-center">No reports submitted yet</div>';
    return;
  }

  logContainer.innerHTML = `<div class="card-header">Recent Reports (${fieldReports.length})</div>` +
    fieldReports.slice(-5).reverse().map(report => `
      <div class="feed-item">
        <div class="feed-item-dot" style="background-color: #60a5fa;"></div>
        <div class="feed-item-time">${report.timestamp}</div>
        <div class="feed-item-content" style="font-size: 12px;">
          <strong>${report.area}</strong> - ${report.casualtyCount} casualty${report.casualtyCount !== 1 ? 'ies' : ''} reported
          <div class="text-muted" style="font-size: 11px;">Hazard: ${report.hazardType}</div>
          ${report.notes !== 'None' ? `<div class="text-small" style="margin-top: 4px;">"${report.notes}"</div>` : ''}
        </div>
      </div>
    `).join('');
}

// Resource request
function requestResource() {
  const resourceType = prompt('Request resource type:\n\n1. Rescue Equipment\n2. Medical Supplies\n3. Water & Food\n4. Communication Gear\n\nEnter number:');

  const typeMap = {
    '1': 'Rescue Equipment',
    '2': 'Medical Supplies',
    '3': 'Water & Food',
    '4': 'Communication Gear'
  };

  if (resourceType && typeMap[resourceType]) {
    const urgency = prompt(`Urgency level for ${typeMap[resourceType]}:\n\nCRITICAL / HIGH / MEDIUM`);
    alert(`✓ Resource request submitted:\nType: ${typeMap[resourceType]}\nUrgency: ${urgency || 'MEDIUM'}\n\nEstimated delivery: 15-20 minutes`);
  }
}

// Offline mode
function checkOfflineStatus() {
  const offlineBtn = document.getElementById('toggle-offline-btn');
  const syncBtn = document.getElementById('sync-btn');

  if (navigator.onLine === false) {
    offlineMode = true;
    updateOfflineUI();
  }

  window.addEventListener('online', () => {
    offlineMode = false;
    updateOfflineUI();
  });

  window.addEventListener('offline', () => {
    offlineMode = true;
    updateOfflineUI();
  });
}

function toggleOfflineMode() {
  // In a real app, this would toggle network mode
  // For demo, just toggle the flag
  alert('In field conditions, offline mode enables:\n✓ Checklist tracking\n✓ Local report caching\n✓ Offline map access\n✓ Auto-sync when reconnected');
}

function updateOfflineUI() {
  const statusBadge = document.getElementById('offline-status');
  if (statusBadge) {
    if (offlineMode) {
      statusBadge.textContent = '🔴 OFFLINE MODE';
      statusBadge.style.color = '#f59e0b';
    } else {
      statusBadge.textContent = '🟢 ONLINE';
      statusBadge.style.color = '#22c55e';
    }
  }

  const dataLabel = document.getElementById('unsync-data');
  if (dataLabel) {
    const unsynced = fieldReports.filter(r => r.offlineSynced).length;
    dataLabel.textContent = unsynced > 0 ? `${unsynced} pending sync` : 'All synced';
  }
}

function syncData() {
  if (offlineMode) {
    alert('Cannot sync: You are offline.\nData will sync automatically when connectivity is restored.');
    return;
  }

  // Simulate sync
  fieldReports.forEach(r => r.offlineSynced = false);
  alert(`✓ Synced ${fieldReports.length} reports and ${completedTasks.length} task completions to command center`);
  updateOfflineUI();
}

// Initialize on page load
window.addEventListener('load', () => {
  renderReportLog();
  updateOfflineUI();
});
