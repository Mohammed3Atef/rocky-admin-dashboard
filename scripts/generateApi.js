/**
 * API Type Generation Script
 * Fetches OpenAPI spec from Rocky API and generates types + client
 */

const https = require("https");
const http = require("http");
const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

// Configuration
const API_DOCS_URL =
  process.env.NEXT_PUBLIC_API_DOCS_URL ||
  "https://rocky-be-production.up.railway.app/api/docs";
const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE ||
  "https://rocky-be-production.up.railway.app/api";

// Common OpenAPI spec locations (NestJS typically uses -json suffix)
const POSSIBLE_SPEC_URLS = [
  `${API_BASE}/docs-json`,
  `${API_BASE.replace("/api", "")}/api-json`,
  `${API_BASE}/openapi.json`,
  `${API_BASE}/swagger.json`,
  `${API_BASE}/api-docs`,
  `${API_BASE}/docs/json`,
  `${API_DOCS_URL}/openapi.json`,
  `${API_DOCS_URL}/swagger.json`,
  `${API_DOCS_URL}-json`,
];

console.log("🔍 Fetching OpenAPI specification from Rocky API...\n");

/**
 * Fetch JSON from a URL
 */
function fetchJson(url) {
  return new Promise((resolve, reject) => {
    const client = url.startsWith("https") ? https : http;

    client
      .get(
        url,
        {
          headers: {
            Accept: "application/json",
          },
        },
        (res) => {
          let data = "";

          res.on("data", (chunk) => {
            data += chunk;
          });

          res.on("end", () => {
            if (res.statusCode === 200) {
              try {
                const json = JSON.parse(data);
                resolve(json);
              } catch (e) {
                reject(new Error(`Failed to parse JSON: ${e.message}`));
              }
            } else {
              reject(new Error(`HTTP ${res.statusCode}: ${data}`));
            }
          });
        }
      )
      .on("error", (err) => {
        reject(err);
      });
  });
}

/**
 * Try multiple URLs to find the OpenAPI spec
 */
async function findOpenApiSpec() {
  for (const url of POSSIBLE_SPEC_URLS) {
    try {
      console.log(`  Trying: ${url}`);
      const spec = await fetchJson(url);

      // Validate it's an OpenAPI spec
      if (spec.openapi || spec.swagger) {
        console.log(`  ✅ Found OpenAPI spec at: ${url}\n`);
        return { spec, url };
      }
    } catch (err) {
      console.log(`  ❌ Not found: ${err.message}`);
    }
  }

  throw new Error("Could not find OpenAPI spec at any common location");
}

/**
 * Save spec to file
 */
function saveSpec(spec) {
  const specPath = path.join(__dirname, "..", "openapi.json");
  fs.writeFileSync(specPath, JSON.stringify(spec, null, 2));
  console.log(`💾 Saved OpenAPI spec to: openapi.json\n`);
  return specPath;
}

/**
 * Generate types using openapi-typescript
 */
function generateTypes(specPath) {
  console.log("🔨 Generating TypeScript definitions...");

  const outputPath = path.join(__dirname, "..", "types", "openapi.d.ts");

  try {
    execSync(`npx openapi-typescript ${specPath} --output ${outputPath}`, {
      stdio: "inherit",
    });
    console.log(`✅ Generated types at: types/openapi.d.ts\n`);
  } catch (err) {
    console.error("❌ Failed to generate types:", err.message);
    throw err;
  }
}

/**
 * Generate API client using swagger-typescript-api
 */
function generateClient(specPath) {
  console.log("🔨 Generating API client...");

  const outputDir = path.join(__dirname, "..", "lib");

  try {
    execSync(
      `npx swagger-typescript-api generate -p ${specPath} -o ${outputDir} -n apiClientGenerated.js --modular --axios --single-http-client`,
      {
        stdio: "inherit",
      }
    );
    console.log(`✅ Generated API client at: lib/apiClientGenerated.js\n`);
  } catch (err) {
    console.error("❌ Failed to generate client:", err.message);
    throw err;
  }
}

/**
 * Main execution
 */
async function main() {
  try {
    // Step 1: Find and fetch OpenAPI spec
    const { spec, url } = await findOpenApiSpec();

    console.log("📋 API Information:");
    console.log(`  Version: ${spec.info?.version || "unknown"}`);
    console.log(`  Title: ${spec.info?.title || "unknown"}`);
    console.log(`  Description: ${spec.info?.description || "N/A"}`);
    console.log("");

    // Step 2: Save spec to file
    const specPath = saveSpec(spec);

    // Step 3: Generate TypeScript types
    generateTypes(specPath);

    // Step 4: Generate API client
    generateClient(specPath);

    console.log("✨ API generation complete!");
    console.log("\nGenerated files:");
    console.log("  - openapi.json (OpenAPI specification)");
    console.log("  - types/openapi.d.ts (TypeScript definitions)");
    console.log("  - lib/apiClientGenerated.js (API client)");
    console.log("\nYou can now use these in your application.");
  } catch (err) {
    console.error("\n❌ Error:", err.message);
    console.error("\n📝 Manual steps:");
    console.error("1. Visit the API docs at:", API_DOCS_URL);
    console.error(
      "2. Look for a link to download openapi.json or swagger.json"
    );
    console.error("3. Save it as openapi.json in the project root");
    console.error("4. Run this script again\n");
    process.exit(1);
  }
}

main();
