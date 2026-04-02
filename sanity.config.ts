import { defineConfig } from "sanity";
import { sanityEnv } from "./src/sanity/env";
import { schemaTypes } from "./src/sanity/schemaTypes";

export default defineConfig({
  projectId: sanityEnv.projectId || "placeholder-project-id",
  dataset: sanityEnv.dataset,
  title: "Well Kept Studio",
  basePath: "/studio",
  schema: {
    types: schemaTypes,
  },
});
