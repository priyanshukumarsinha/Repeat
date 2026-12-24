import { defineConfig } from "vitest/config";

// Without this file, the settings of the site in the folder above would be used
export default defineConfig({ test: { dir: "test", environment: "node" } });
