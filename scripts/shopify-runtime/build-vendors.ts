import fs from "node:fs";
import path from "node:path";
import * as esbuild from "esbuild";

export const VENDOR_CHUNKS = {
  host: "ol-vendor-host-v1.js",
  react: "ol-vendor-react-19.js",
  three: "ol-vendor-three-186.js",
  r3f: "ol-vendor-r3f-9.js",
  gsap: "ol-vendor-gsap-315.js",
  motion: "ol-vendor-motion-14.js",
  lenis: "ol-vendor-lenis-13.js",
} as const;

export type VendorKey = keyof typeof VENDOR_CHUNKS;

export interface VendorBuildMeta {
  fileName: string;
  bytes: number;
}

/**
 * Rewrite bare vendor imports inside compiled chunks to sibling relative `./ol-vendor-*.js` URLs
 * so Shopify's CDN resolves them without a second `<script type="importmap">`.
 */
function vendorExternalPlugin(
  externals: Record<string, string>
): esbuild.Plugin {
  const keys = Object.keys(externals).sort((a, b) => b.length - a.length);
  return {
    name: "shopify-vendor-external",
    setup(build) {
      build.onResolve({ filter: /^[^./]/ }, (args) => {
        for (const pkg of keys) {
          if (args.path === pkg || args.path.startsWith(`${pkg}/`)) {
            const target = externals[pkg];
            // For CJS require("react") inside libraries like react-reconciler, wrap in an ESM proxy
            // so esbuild emits static ESM imports instead of unsupported dynamic __require().
            if (args.kind === "require-call") {
              return { path: target, namespace: "shopify-cjs-esm-bridge" };
            }
            return { path: target, external: true };
          }
        }
        return null;
      });
      build.onLoad({ filter: /.*/, namespace: "shopify-cjs-esm-bridge" }, (args) => ({
        contents: `import * as ns from ${JSON.stringify(args.path)}; export default ns.default || ns; export * from ${JSON.stringify(args.path)};`,
        loader: "js",
      }));
      build.onResolve({ filter: /^\.\/ol-vendor-/, namespace: "shopify-cjs-esm-bridge" }, (args) => ({
        path: args.path,
        external: true,
      }));
    },
  };
}

export async function buildShopifyVendorChunks(
  outDir: string
): Promise<Record<VendorKey, VendorBuildMeta>> {
  fs.mkdirSync(outDir, { recursive: true });
  const result = {} as Record<VendorKey, VendorBuildMeta>;

  const common: esbuild.BuildOptions = {
    bundle: true,
    format: "esm",
    target: "es2020",
    minify: true,
    platform: "browser",
    define: {
      "process.env.NODE_ENV": '"production"',
    },
  };

  // 1. ol-vendor-react-19.js (single shared React 19 + ReactDOM + jsx-runtime with explicit ESM named exports)
  await esbuild.build({
    ...common,
    stdin: {
      contents: `
        import React from "react";
        import ReactDOM from "react-dom";
        import ReactDOMClient from "react-dom/client";
        import JsxRuntime from "react/jsx-runtime";
        export default React;
        export const {
          Children, Component, Fragment, Profiler, PureComponent, StrictMode, Suspense,
          act, cache, cloneElement, createContext, createElement, createRef, forwardRef,
          isValidElement, lazy, memo, startTransition, use, useActionState, useCallback,
          useContext, useDebugValue, useDeferredValue, useEffect, useId, useImperativeHandle,
          useInsertionEffect, useLayoutEffect, useMemo, useOptimistic, useReducer, useRef,
          useState, useSyncExternalStore, useTransition, version,
          __CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
        } = React;
        export { ReactDOM, ReactDOMClient, JsxRuntime };
        export const createPortal = ReactDOM.createPortal;
        export const flushSync = ReactDOM.flushSync;
        export const preconnect = ReactDOM.preconnect;
        export const prefetchDNS = ReactDOM.prefetchDNS;
        export const preinit = ReactDOM.preinit;
        export const preload = ReactDOM.preload;
        export const createRoot = ReactDOMClient.createRoot;
        export const hydrateRoot = ReactDOMClient.hydrateRoot;
        export const jsx = JsxRuntime.jsx;
        export const jsxs = JsxRuntime.jsxs;
      `,
      resolveDir: process.cwd(),
      loader: "js",
    },
    outfile: path.join(outDir, VENDOR_CHUNKS.react),
  });

  // 2. ol-vendor-host-v1.js (imports ./ol-vendor-react-19.js)
  await esbuild.build({
    ...common,
    entryPoints: [path.resolve(process.cwd(), "src/lib/shopify/runtime-shim.ts")],
    outfile: path.join(outDir, VENDOR_CHUNKS.host),
    plugins: [
      vendorExternalPlugin({
        react: `./${VENDOR_CHUNKS.react}`,
        "react-dom/client": `./${VENDOR_CHUNKS.react}`,
        "react-dom": `./${VENDOR_CHUNKS.react}`,
        "react/jsx-runtime": `./${VENDOR_CHUNKS.react}`,
      }),
    ],
  });

  // 3. ol-vendor-three-186.js (single shared Three.js core)
  await esbuild.build({
    ...common,
    stdin: {
      contents: `export * from "three";`,
      resolveDir: process.cwd(),
      loader: "js",
    },
    outfile: path.join(outDir, VENDOR_CHUNKS.three),
  });

  // 4. ol-vendor-r3f-9.js (@react-three/fiber + @react-three/drei, importing ./ol-vendor-react-19.js & ./ol-vendor-three-186.js)
  await esbuild.build({
    ...common,
    stdin: {
      contents: `
        export * from "@react-three/fiber";
        export * from "@react-three/drei";
      `,
      resolveDir: process.cwd(),
      loader: "js",
    },
    outfile: path.join(outDir, VENDOR_CHUNKS.r3f),
    plugins: [
      vendorExternalPlugin({
        react: `./${VENDOR_CHUNKS.react}`,
        "react-dom": `./${VENDOR_CHUNKS.react}`,
        "react-dom/client": `./${VENDOR_CHUNKS.react}`,
        "react/jsx-runtime": `./${VENDOR_CHUNKS.react}`,
        three: `./${VENDOR_CHUNKS.three}`,
      }),
    ],
  });

  // 5. ol-vendor-gsap-315.js (gsap + ScrollTrigger auto-synced to Horizon .page-wrapper + @gsap/react)
  await esbuild.build({
    ...common,
    stdin: {
      contents: `
        import gsap from "gsap";
        import { ScrollTrigger } from "gsap/ScrollTrigger";
        import { useGSAP } from "@gsap/react";
        import { registerScrollTriggerHostSync } from "./${VENDOR_CHUNKS.host}";
        gsap.registerPlugin(ScrollTrigger);
        if (typeof window !== "undefined") {
          registerScrollTriggerHostSync(ScrollTrigger);
        }
        export { gsap, ScrollTrigger, useGSAP };
        export default gsap;
      `,
      resolveDir: process.cwd(),
      loader: "js",
    },
    outfile: path.join(outDir, VENDOR_CHUNKS.gsap),
    plugins: [
      {
        name: "external-host",
        setup(b) {
          b.onResolve({ filter: /^\.\/ol-vendor-host-v1\.js$/ }, (a) => ({
            path: a.path,
            external: true,
          }));
        },
      },
      vendorExternalPlugin({
        react: `./${VENDOR_CHUNKS.react}`,
        "react-dom": `./${VENDOR_CHUNKS.react}`,
        "react/jsx-runtime": `./${VENDOR_CHUNKS.react}`,
      }),
    ],
  });

  // 6. ol-vendor-motion-14.js (motion/react + @animate-ui/react)
  await esbuild.build({
    ...common,
    stdin: {
      contents: `
        export * from "motion/react";
      `,
      resolveDir: process.cwd(),
      loader: "js",
    },
    outfile: path.join(outDir, VENDOR_CHUNKS.motion),
    plugins: [
      vendorExternalPlugin({
        react: `./${VENDOR_CHUNKS.react}`,
        "react-dom": `./${VENDOR_CHUNKS.react}`,
        "react/jsx-runtime": `./${VENDOR_CHUNKS.react}`,
      }),
    ],
  });

  // 7. ol-vendor-lenis-13.js (Horizon-safe Lenis wrapper)
  await esbuild.build({
    ...common,
    stdin: {
      contents: `
        import RawLenis from "lenis";
        import { getHostScroller } from "./${VENDOR_CHUNKS.host}";
        export default class Lenis extends RawLenis {
          constructor(options = {}) {
            const scroller = typeof window !== "undefined" ? getHostScroller() : undefined;
            const wrapper = scroller && scroller !== window ? scroller : undefined;
            super(wrapper ? { wrapper, content: wrapper.firstElementChild || undefined, ...options } : options);
          }
        }
      `,
      resolveDir: process.cwd(),
      loader: "js",
    },
    outfile: path.join(outDir, VENDOR_CHUNKS.lenis),
    plugins: [
      {
        name: "external-host",
        setup(b) {
          b.onResolve({ filter: /^\.\/ol-vendor-host-v1\.js$/ }, (a) => ({
            path: a.path,
            external: true,
          }));
        },
      },
    ],
  });

  for (const [key, fileName] of Object.entries(VENDOR_CHUNKS) as Array<[VendorKey, string]>) {
    const stat = fs.statSync(path.join(outDir, fileName));
    result[key] = { fileName, bytes: stat.size };
  }

  return result;
}
