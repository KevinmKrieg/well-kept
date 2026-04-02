import { defineCliConfig } from "sanity/cli";
import { sanityEnv } from "./src/sanity/env";

export default defineCliConfig({
  api: {
    dataset: sanityEnv.dataset,
    projectId: sanityEnv.projectId || "placeholder-project-id",
  },
});
