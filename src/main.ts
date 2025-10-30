import { createResolver } from "dts-resolver";
import OxcResolver from "oxc-resolver";

function usingDtsResolver() {
    const resolver = createResolver({ resolveNodeModules: true });
    const result = resolver("fs");
    console.log(result);
}

function raw() {
    const tsconfig = "tsconfig.json"
    
    const resolver = new OxcResolver.ResolverFactory({
        mainFields: [
            "types",
            "typings",
            "module",
            "main"
        ],
        conditionNames: [
            "types",
            "typings",
            "import",
            "require"
        ],
        extensions: [
            ".d.ts",
            ".d.mts",
            ".d.cts",
            ".ts",
            ".mts",
            ".cts",
            ".tsx",
            ".js",
            ".mjs",
            ".cjs",
            ".jsx"
        ],
        extensionAlias: {
            ".js": [
                ".d.ts",
                ".ts",
                ".tsx",
                ".js",
                ".jsx"
            ],
            ".jsx": [
                ".d.ts",
                ".ts",
                ".tsx",
                ".jsx",
                ".js"
            ],
            ".mjs": [
                ".d.mts",
                ".mts",
                ".mjs"
            ],
            ".cjs": [
                ".d.cts",
                ".cts",
                ".cjs"
            ],
            ".ts": [
                ".d.ts",
                ".ts",
                ".tsx",
                ".js",
                ".jsx"
            ],
            ".tsx": [
                ".d.ts",
                ".tsx",
                ".ts",
                ".js",
                ".jsx"
            ],
            ".mts": [
                ".d.mts",
                ".mts",
                ".mjs"
            ],
            ".cts": [
                ".d.cts",
                ".cts",
                ".cjs"
            ]
        },
        modules: ["node_modules", "node_modules/@types", "node_modules/@types/node"],
        tsconfig: {
            configFile: tsconfig,
            references: "auto"
        }
    });
    const cwd = process.cwd();

    function resolve(id: string) {
        id = id.replace(/^node:/, "");
        const resolution = resolver.sync(cwd, id);
        console.log(id, resolution)
    }
    resolve("fs");
    resolve("node:fs");
    resolve("node:fs/promises");
    resolve("node/fs");
    resolve("@types/node/fs");
    resolve("@types/node/fs.d.ts");
    resolve("node_modules/@types/node/fs.d.ts");
}

raw()