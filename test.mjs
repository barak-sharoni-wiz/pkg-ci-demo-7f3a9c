import { execSync } from "node:child_process";
console.log("OIDC URL present:", Boolean(process.env.ACTIONS_ID_TOKEN_REQUEST_URL));
execSync("npm publish --access public", { stdio: "inherit" });
