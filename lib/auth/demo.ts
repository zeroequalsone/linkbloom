const DEMO_USER_ID = process.env.DEMO_USER_ID;

export const DEMO_LOCKED_MESSAGE = "Das Demo-Konto ist schreibgeschützt.";

export const demoLockMessage = (userId: string): string | null => {
  if (!DEMO_USER_ID) return "Schreibzugriff deaktiviert: Demo-Konfiguration fehlt.";
  return userId === DEMO_USER_ID ? DEMO_LOCKED_MESSAGE : null;
};