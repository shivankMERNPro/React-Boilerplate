// Central feature flag registry.
// In real enterprise apps, this can be fetched from backend + cached.
const featureFlags = {
  // Example flags
  newDashboard: false,
  enableAdminPanel: true,
};

export const isFeatureEnabled = (flagKey) => Boolean(featureFlags?.[flagKey]);

export const getFeatureFlags = () => featureFlags;
