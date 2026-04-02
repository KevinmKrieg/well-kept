import { createClient } from "next-sanity";
import { isSanityConfigured, sanityEnv } from "../env";

export const sanityClient = isSanityConfigured
  ? createClient({
      apiVersion: sanityEnv.apiVersion,
      dataset: sanityEnv.dataset,
      projectId: sanityEnv.projectId,
      useCdn: false,
    })
  : null;
