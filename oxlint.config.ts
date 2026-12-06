import { defineConfig } from "oxlint";

export default defineConfig({
    plugins: ["typescript", "eslint", "unicorn", "oxc", "vue", "import", "node", "promise"],
    categories: {
        correctness: "warn",
    },
    rules: {},
    env: {
        builtin: true,
    },
});
