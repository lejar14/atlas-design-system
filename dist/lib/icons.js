import { Fragment, jsx, jsxs } from "react/jsx-runtime";
function icon(children) {
  return function Icon({ size = 24, strokeWidth = 2, className, ...rest }) {
    return /* @__PURE__ */ jsx(
      "svg",
      {
        xmlns: "http://www.w3.org/2000/svg",
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        className,
        ...rest,
        children
      }
    );
  };
}
const CalendarDays = icon(/* @__PURE__ */ jsxs(Fragment, { children: [
  /* @__PURE__ */ jsx("path", { d: "M8 2v4" }),
  /* @__PURE__ */ jsx("path", { d: "M16 2v4" }),
  /* @__PURE__ */ jsx("rect", { width: "18", height: "18", x: "3", y: "4", rx: "2" }),
  /* @__PURE__ */ jsx("path", { d: "M3 10h18" }),
  /* @__PURE__ */ jsx("path", { d: "M8 14h.01" }),
  /* @__PURE__ */ jsx("path", { d: "M12 14h.01" }),
  /* @__PURE__ */ jsx("path", { d: "M16 14h.01" }),
  /* @__PURE__ */ jsx("path", { d: "M8 18h.01" }),
  /* @__PURE__ */ jsx("path", { d: "M12 18h.01" }),
  /* @__PURE__ */ jsx("path", { d: "M16 18h.01" })
] }));
const ChevronLeft = icon(/* @__PURE__ */ jsx("path", { d: "m15 18-6-6 6-6" }));
const ChevronRight = icon(/* @__PURE__ */ jsx("path", { d: "m9 18 6-6-6-6" }));
const X = icon(/* @__PURE__ */ jsxs(Fragment, { children: [
  /* @__PURE__ */ jsx("path", { d: "M18 6 6 18" }),
  /* @__PURE__ */ jsx("path", { d: "m6 6 12 12" })
] }));
const Check = icon(/* @__PURE__ */ jsx("path", { d: "M20 6 9 17l-5-5" }));
const Minus = icon(/* @__PURE__ */ jsx("path", { d: "M5 12h14" }));
const Upload = icon(/* @__PURE__ */ jsxs(Fragment, { children: [
  /* @__PURE__ */ jsx("path", { d: "M12 3v12" }),
  /* @__PURE__ */ jsx("path", { d: "m17 8-5-5-5 5" }),
  /* @__PURE__ */ jsx("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" })
] }));
const Info = icon(/* @__PURE__ */ jsxs(Fragment, { children: [
  /* @__PURE__ */ jsx("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ jsx("path", { d: "M12 16v-4" }),
  /* @__PURE__ */ jsx("path", { d: "M12 8h.01" })
] }));
const CheckCircle2 = icon(/* @__PURE__ */ jsxs(Fragment, { children: [
  /* @__PURE__ */ jsx("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ jsx("path", { d: "m9 12 2 2 4-4" })
] }));
const XCircle = icon(/* @__PURE__ */ jsxs(Fragment, { children: [
  /* @__PURE__ */ jsx("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ jsx("path", { d: "m15 9-6 6" }),
  /* @__PURE__ */ jsx("path", { d: "m9 9 6 6" })
] }));
const AlertCircle = icon(/* @__PURE__ */ jsxs(Fragment, { children: [
  /* @__PURE__ */ jsx("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ jsx("line", { x1: "12", x2: "12", y1: "8", y2: "12" }),
  /* @__PURE__ */ jsx("line", { x1: "12", x2: "12.01", y1: "16", y2: "16" })
] }));
const AlertTriangle = icon(/* @__PURE__ */ jsxs(Fragment, { children: [
  /* @__PURE__ */ jsx("path", { d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" }),
  /* @__PURE__ */ jsx("path", { d: "M12 9v4" }),
  /* @__PURE__ */ jsx("path", { d: "M12 17h.01" })
] }));
export {
  AlertCircle,
  AlertTriangle,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Info,
  Minus,
  Upload,
  X,
  XCircle
};
