import { j as jsxRuntimeExports } from "./index-B5OdbEmV.js";
function SkeletonCard() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "product-card", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "skeleton-pulse h-40 w-full mb-3" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "skeleton-pulse h-3 w-3/4 mb-2" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "skeleton-pulse h-3 w-1/2 mb-3" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "skeleton-pulse h-4 w-1/3 mb-2" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "skeleton-pulse h-6 w-2/3 rounded-full" })
  ] });
}
function LoadingGrid({ count = 6 }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "card-grid", "data-ocid": "loading-grid", children: Array.from({ length: count }, (_, i) => `sk-${i}`).map((id) => /* @__PURE__ */ jsxRuntimeExports.jsx(SkeletonCard, {}, id)) });
}
export {
  LoadingGrid as L
};
