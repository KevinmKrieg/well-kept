const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2026-04-02";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "";

export const sanityEnv = {
  apiVersion,
  dataset,
  projectId,
};

export const isSanityConfigured = Boolean(projectId);
