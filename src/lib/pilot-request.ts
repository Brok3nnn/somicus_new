export interface PilotRequest {
  name: string;
  email: string;
  software: string;
  task: string;
}

/** Longest accepted input per field, used by the form and the server. */
export const PILOT_LIMITS: Record<keyof PilotRequest, number> = { name: 100, email: 200, software: 200, task: 3000 };

/** Returns the cleaned request, or null when something required is missing or wrong. */
export function parsePilotRequest(input: unknown): PilotRequest | null {
  if (typeof input !== "object" || input === null) return null;
  const source = input as Record<string, unknown>;
  const read = (key: keyof PilotRequest) => {
    const value = source[key];
    if (typeof value !== "string") return "";
    // Line breaks only make sense in the description
    return (key === "task" ? value : value.replace(/\s+/g, " ")).trim();
  };
  const data: PilotRequest = { name: read("name"), email: read("email"), software: read("software"), task: read("task") };
  const tooLong = (Object.keys(PILOT_LIMITS) as (keyof PilotRequest)[]).some((key) => data[key].length > PILOT_LIMITS[key]);
  if (tooLong || !data.name || !data.task || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(data.email)) return null;
  return data;
}
