let maintenanceMode = false;
let settings: Record<string, unknown> = {};

export function setMaintenanceMode(value: boolean) {
  maintenanceMode = value;
}

export function getMaintenanceMode() {
  return maintenanceMode;
}

export function updateSettings(newSettings: Record<string, unknown>) {
  settings = { ...settings, ...newSettings };
  return settings;
}

export function getSettings() {
  return settings;
}
