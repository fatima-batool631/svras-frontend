export const isAdmin = (user) => user?.role === 'admin';
export const isAnalyst = (user) => user?.role === 'analyst';
export const isDeveloper = (user) => user?.role === 'developer';

export const canCreateProject = (user) => isAdmin(user) || isDeveloper(user);
export const canRunScans = (user) => isAdmin(user) || isAnalyst(user);
export const canGenerateReports = (user) => isAdmin(user) || isAnalyst(user);
export const canUseAdminArea = (user) => isAdmin(user);
