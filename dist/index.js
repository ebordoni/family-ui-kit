import { ActionIcon as e, Alert as t, Badge as n, Button as r, Checkbox as i, FileInput as a, Group as o, Loader as s, MantineProvider as c, Menu as l, Modal as u, MultiSelect as d, NumberInput as f, Pagination as p, Paper as m, PasswordInput as h, Progress as g, Select as _, Stack as v, Switch as y, Tabs as b, Text as x, TextInput as S, Textarea as ee, createTheme as te, useComputedColorScheme as C, useMantineColorScheme as w } from "@mantine/core";
import { jsx as T, jsxs as E } from "react/jsx-runtime";
import { useMediaQuery as ne } from "@mantine/hooks";
import { DatePickerInput as re, MonthPickerInput as ie, TimePicker as D } from "@mantine/dates";
import { createContext as O, createElement as k, forwardRef as A, useContext as ae } from "react";
// src/theme.tsx
var j = te({
	primaryColor: "brand",
	primaryShade: 6,
	black: "#17110b",
	defaultRadius: "md",
	fontFamily: "Outfit Variable, system-ui, sans-serif",
	headings: { fontFamily: "Outfit Variable, system-ui, sans-serif" },
	colors: {
		brand: [
			"#fffbf4",
			"#fff0d9",
			"#ffe1b9",
			"#ffc48a",
			"#ffa654",
			"#fc902c",
			"#f07f13",
			"#ca6306",
			"#a34804",
			"#783403"
		],
		dark: [
			"#f3e9db",
			"#d2c5b4",
			"#bcae9b",
			"#a09383",
			"#8d7b69",
			"#69584a",
			"#4f4033",
			"#3a3027",
			"#221b15",
			"#14100c"
		]
	},
	components: {
		Button: { defaultProps: {
			size: "md",
			autoContrast: !0
		} },
		Modal: { defaultProps: { closeButtonProps: { "aria-label": "Chiudi finestra" } } },
		TextInput: { defaultProps: { size: "md" } },
		Textarea: { defaultProps: { size: "md" } },
		NumberInput: { defaultProps: { size: "md" } },
		Select: { defaultProps: { size: "md" } },
		PasswordInput: { defaultProps: {
			size: "md",
			visibilityToggleButtonProps: { "aria-label": "Mostra o nascondi il valore" }
		} },
		Menu: l.extend({ classNames: {
			dropdown: "family-menu-dropdown",
			item: "family-menu-item"
		} }),
		Tabs: b.extend({ classNames: { tab: "family-tab" } })
	}
}), M = () => ({
	variables: {},
	light: {
		"--mantine-color-brand-light-color": "var(--mantine-color-brand-8)",
		"--mantine-color-dimmed": "#5a4f44",
		"--mantine-color-red-filled": "var(--mantine-color-red-8)",
		"--mantine-color-red-filled-hover": "var(--mantine-color-red-9)"
	},
	dark: {
		"--mantine-color-body": "var(--family-paper)",
		"--mantine-color-default": "var(--family-surface)",
		"--mantine-color-default-hover": "var(--family-neutral)",
		"--mantine-color-default-color": "var(--family-ink)",
		"--mantine-color-default-border": "var(--family-frame)",
		"--mantine-color-dimmed": "var(--family-muted)",
		"--mantine-color-anchor": "var(--family-accent-text)",
		"--mantine-color-brand-light-color": "var(--mantine-color-brand-3)",
		"--mantine-color-error": "var(--family-danger)",
		"--mantine-color-red-filled": "var(--mantine-color-red-8)",
		"--mantine-color-red-filled-hover": "var(--mantine-color-red-9)"
	}
});
function oe(e) {
	return /* @__PURE__ */ T(c, {
		...e,
		theme: j,
		cssVariablesResolver: M
	});
}
// src/components/FamilyButton.tsx
function N(e) {
	let t = ["family-button", e.className].filter(Boolean).join(" ");
	return e.component, /* @__PURE__ */ T(r, {
		...e,
		className: t
	});
}
// src/components/FamilyCard.tsx
function se({ className: e, ...t }) {
	return /* @__PURE__ */ T(m, {
		...t,
		className: ["family-card", e].filter(Boolean).join(" ")
	});
}
// src/components/FamilyDialog.tsx
function ce({ closeLabel: e, presentation: t = "detail", fullScreen: n, classNames: r, closeButtonProps: i, ...a }) {
	let o = ne("(max-width: 720px)", !1, { getInitialValueInEffect: !1 });
	return t === "standard" ? /* @__PURE__ */ T(u, {
		...a,
		fullScreen: n,
		classNames: r,
		closeButtonProps: {
			...i,
			"aria-label": e
		}
	}) : /* @__PURE__ */ T(u, {
		...a,
		fullScreen: n ?? o,
		classNames: (e, t, n) => {
			let i = typeof r == "function" ? r(e, t, n) : r;
			return {
				...i,
				content: ["family-dialog-content", i?.content].filter(Boolean).join(" "),
				header: ["family-dialog-header", i?.header].filter(Boolean).join(" "),
				title: ["family-dialog-title", i?.title].filter(Boolean).join(" "),
				close: ["family-dialog-close", i?.close].filter(Boolean).join(" ")
			};
		},
		closeButtonProps: {
			...i,
			"aria-label": e
		}
	});
}
// src/components/FamilyActionIcon.tsx
function P({ className: t, ...n }) {
	return /* @__PURE__ */ T(e, {
		...n,
		className: ["family-action-icon", t].filter(Boolean).join(" ")
	});
}
// src/components/FamilyStatusBadge.tsx
function F({ tone: e = "neutral", familyStyle: t = !0, className: r, ...i }) {
	return t ? /* @__PURE__ */ T(n, {
		...i,
		"data-tone": e,
		className: ["family-status-badge", r].filter(Boolean).join(" ")
	}) : /* @__PURE__ */ T(n, {
		...i,
		className: r
	});
}
// src/components/FamilyInitials.tsx
function I({ name: e, large: t, locale: n, className: r, ...i }) {
	let a = e.trim().split(/\s+/u).slice(0, 2).map((e) => Array.from(e)[0] ?? "").join("").toLocaleUpperCase(n);
	return /* @__PURE__ */ T("span", {
		...i,
		"aria-hidden": "true",
		"data-large": t || void 0,
		className: ["family-initials", r].filter(Boolean).join(" "),
		children: a
	});
}
// src/components/FamilyEmptyState.tsx
function L({ title: e, icon: t, children: n, className: r, ...i }) {
	return /* @__PURE__ */ E("div", {
		...i,
		className: ["family-empty", r].filter(Boolean).join(" "),
		children: [
			t && /* @__PURE__ */ T("span", {
				className: "family-empty-icon",
				"aria-hidden": "true",
				children: t
			}),
			/* @__PURE__ */ T(x, {
				fw: 700,
				size: "lg",
				children: e
			}),
			n && /* @__PURE__ */ T(x, {
				c: "dimmed",
				mt: 4,
				children: n
			})
		]
	});
}
// src/components/FamilyAlert.tsx
function R({ className: e, overflowVisible: n = !0, ...r }) {
	return /* @__PURE__ */ T(t, {
		...r,
		className: [n && "family-alert", e].filter(Boolean).join(" ")
	});
}
// src/components/FamilyState.tsx
function z({ loading: e, loadingLabel: t, error: n, retryLabel: r, onRetry: i }) {
	return e ? /* @__PURE__ */ E(o, {
		justify: "center",
		className: "family-loading",
		role: "status",
		children: [/* @__PURE__ */ T(s, { size: "sm" }), t]
	}) : n ? /* @__PURE__ */ T(R, {
		color: "red",
		role: "alert",
		children: /* @__PURE__ */ E(v, {
			align: "start",
			gap: "xs",
			children: [n, i && r && /* @__PURE__ */ T(N, {
				onClick: i,
				variant: "light",
				color: "red",
				children: r
			})]
		})
	}) : null;
}
// src/components/FamilyThemeControl.tsx
function B({ darkLabel: e, lightLabel: t, darkIcon: n, lightIcon: r, inMenu: i }) {
	let { setColorScheme: a } = w(), o = C("light") === "dark", s = o ? t : e, c = () => a(o ? "light" : "dark"), u = o ? r : n;
	return i ? /* @__PURE__ */ T(l.Item, {
		leftSection: u,
		onClick: c,
		children: s
	}) : /* @__PURE__ */ T(P, {
		variant: "default",
		"aria-label": s,
		"aria-pressed": o,
		title: s,
		onClick: c,
		children: u
	});
}
// src/components/FamilyThemeSwitch.tsx
function V({ label: e }) {
	let { setColorScheme: t } = w(), n = C("light");
	return /* @__PURE__ */ T(y, {
		label: e,
		className: "family-switch",
		checked: n === "dark",
		onChange: (e) => t(e.currentTarget.checked ? "dark" : "light")
	});
}
// src/components/FamilyHeader.tsx
function H({ title: e, subtitle: t, logo: n, href: r = "/", actions: i, below: a, tone: s, lead: c }) {
	return /* @__PURE__ */ E("header", {
		className: "family-header",
		"data-tone": s,
		children: [/* @__PURE__ */ E("div", {
			className: "family-page-width family-header-inner",
			children: [c ?? /* @__PURE__ */ E("a", {
				className: "family-brand",
				href: r,
				children: [n && /* @__PURE__ */ T("span", {
					className: "family-brand-icon",
					children: n
				}), /* @__PURE__ */ E("span", { children: [/* @__PURE__ */ T("strong", { children: e }), t && /* @__PURE__ */ T("small", { children: t })] })]
			}), /* @__PURE__ */ T(o, {
				gap: 8,
				wrap: "nowrap",
				className: "family-header-actions",
				children: i
			})]
		}), a && /* @__PURE__ */ T("div", {
			className: "family-page-width family-header-below",
			children: a
		})]
	});
}
// src/components/FamilyDateTile.tsx
function U({ day: e, label: t, weekday: n, className: r, ...i }) {
	return /* @__PURE__ */ E("div", {
		...i,
		className: ["family-date-tile", r].filter(Boolean).join(" "),
		children: [
			n && /* @__PURE__ */ T("span", { children: n }),
			/* @__PURE__ */ T("strong", { children: e }),
			/* @__PURE__ */ T("span", { children: t })
		]
	});
}
// src/components/FamilyFilterTile.tsx
function W({ selected: e, value: t, children: n, className: r, type: i = "button", ...a }) {
	return /* @__PURE__ */ E("button", {
		...a,
		type: i,
		"aria-pressed": e,
		className: ["family-filter-tile", r].filter(Boolean).join(" "),
		children: [
			/* @__PURE__ */ T("strong", { children: t }),
			" ",
			n
		]
	});
}
// src/components/FamilyMonthNav.tsx
function G({ label: e, previousLabel: t, nextLabel: n, onPrevious: r, onNext: i, previousDisabled: a, nextDisabled: s, previousIcon: c, nextIcon: l }) {
	return /* @__PURE__ */ E(o, {
		justify: "space-between",
		gap: 8,
		wrap: "nowrap",
		className: "family-month-nav",
		children: [
			/* @__PURE__ */ T(P, {
				variant: "default",
				"aria-label": t,
				disabled: a,
				onClick: r,
				children: c
			}),
			/* @__PURE__ */ T(x, {
				fw: 800,
				className: "family-month-label",
				"aria-live": "polite",
				children: e
			}),
			/* @__PURE__ */ T(P, {
				variant: "default",
				"aria-label": n,
				disabled: s,
				onClick: i,
				children: l
			})
		]
	});
}
// src/components/FamilyMonthCalendar.tsx
function le({ month: e, label: t, weekdays: n, days: r = [], selectedDate: i, today: a, onSelect: o, dateLabel: s = (e) => e }) {
	if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(e) || e.startsWith("0000-")) throw RangeError("month must be YYYY-MM, years 0001–9999");
	let [c, l] = e.split("-").map(Number), u = /* @__PURE__ */ new Date(0);
	u.setUTCFullYear(c, l - 1, 1), u.setUTCHours(0, 0, 0, 0);
	let d = (u.getUTCDay() + 6) % 7, f = new Date(u);
	f.setUTCMonth(l, 0);
	let p = f.getUTCDate(), m = Math.ceil((d + p) / 7) * 7, h = new Map(r.map((e) => [e.date, e]));
	return /* @__PURE__ */ E("div", {
		className: "family-month-grid",
		role: "group",
		"aria-label": t,
		children: [n.map((e, t) => /* @__PURE__ */ T("span", {
			className: "family-weekday",
			"aria-hidden": "true",
			children: e
		}, t)), Array.from({ length: m }, (t, n) => {
			let r = n - d + 1;
			if (r < 1 || r > p) return /* @__PURE__ */ T("span", { "aria-hidden": "true" }, n);
			let c = `${e}-${String(r).padStart(2, "0")}`, l = h.get(c);
			return /* @__PURE__ */ E("button", {
				type: "button",
				className: "family-calendar-day",
				"data-tone": l?.tone,
				"data-marked": !!l || void 0,
				"aria-current": c === a ? "date" : void 0,
				"aria-pressed": i === c,
				"aria-label": [s(c), l?.label].filter(Boolean).join(", "),
				disabled: l?.disabled,
				onClick: () => o(c),
				children: [/* @__PURE__ */ T("span", { children: r }), l?.marker && /* @__PURE__ */ T("span", {
					className: "family-calendar-marker",
					"aria-hidden": "true",
					children: l.marker
				})]
			}, n);
		})]
	});
}
// src/components/FamilyTextInput.tsx
function ue({ className: e, ...t }) {
	return /* @__PURE__ */ T(S, {
		...t,
		className: ["family-field", e].filter(Boolean).join(" ")
	});
}
// src/components/FamilyPasswordInput.tsx
function de({ className: e, ...t }) {
	return /* @__PURE__ */ T(h, {
		...t,
		className: ["family-field", e].filter(Boolean).join(" ")
	});
}
// src/components/FamilyTextarea.tsx
function et({ className: e, ...t }) {
	return /* @__PURE__ */ T(ee, {
		...t,
		className: ["family-field", e].filter(Boolean).join(" ")
	});
}
// src/components/FamilyNumberInput.tsx
function tt({ className: e, ...t }) {
	return /* @__PURE__ */ T(f, {
		...t,
		className: ["family-field", e].filter(Boolean).join(" ")
	});
}
// src/components/FamilySelect.tsx
function nt({ className: e, ...t }) {
	return /* @__PURE__ */ T(_, {
		...t,
		className: ["family-field", e].filter(Boolean).join(" ")
	});
}
// src/components/FamilyMultiSelect.tsx
function rt({ className: e, ...t }) {
	return /* @__PURE__ */ T(d, {
		...t,
		className: ["family-field", e].filter(Boolean).join(" ")
	});
}
// src/components/FamilyFileInput.tsx
function it({ className: e, ...t }) {
	return /* @__PURE__ */ T(a, {
		...t,
		className: ["family-field", e].filter(Boolean).join(" ")
	});
}
// src/components/FamilyCheckbox.tsx
function at({ className: e, familyBorder: t = !0, ...n }) {
	return /* @__PURE__ */ T(i, {
		...n,
		className: [t && "family-field", e].filter(Boolean).join(" ")
	});
}
// src/components/FamilySwitch.tsx
function ot({ className: e, ...t }) {
	return /* @__PURE__ */ T(y, {
		...t,
		className: ["family-field", e].filter(Boolean).join(" ")
	});
}
// src/components/FamilyPagination.tsx
function st({ className: e, familyActiveBorder: t = !0, ...n }) {
	return /* @__PURE__ */ T(p, {
		...n,
		className: [t && "family-pagination", e].filter(Boolean).join(" ")
	});
}
// src/components/FamilyProgress.tsx
function ct({ className: e, ...t }) {
	return /* @__PURE__ */ T(g, {
		...t,
		className: ["family-progress", e].filter(Boolean).join(" ")
	});
}
// node_modules/lucide-react/dist/esm/shared/src/utils/toKebabCase.mjs
var lt = (e) => (e.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g) ?? []).join("-").toLowerCase();
// node_modules/lucide-react/dist/esm/shared/src/utils/toLucideIconData.mjs
function ut(e, t, n = []) {
	if (t == null) throw Error("[lucide]: iconNode is required when icon name is used");
	return {
		name: lt(e),
		size: 24,
		node: t,
		...n.length > 0 ? { aliases: n } : {}
	};
}
// node_modules/lucide-react/dist/esm/shared/src/utils/toCamelCase.mjs
var dt = (e) => {
	let t = "", n = !1;
	for (let r of e) r === "-" || r === "_" || r <= " " ? n = t.length > 0 : (t.length === 0 ? t += r.toLowerCase() : t += n ? r.toUpperCase() : r, n = !1);
	return t;
}, en = (e) => {
	let t = dt(e);
	return t.charAt(0).toUpperCase() + t.slice(1);
}, K = (...e) => {
	let t = /* @__PURE__ */ new Set();
	for (let n of e) if (typeof n == "string") for (let e of n.split(/\s+/)) e && t.add(e);
	return [...t].join(" ");
}, q = {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": 2,
	"stroke-linecap": "round",
	"stroke-linejoin": "round"
};
// node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconNode.mjs
function J(e) {
	return e != null;
}
function tn(e, t = {}) {
	let n = t.attributeNames ?? {}, r = (e) => n[e] ?? e, i = e.size ?? e.width ?? q.width, a = e.size ?? e.height ?? q.height, o = e.aliases?.filter((e) => typeof e == "string" && e.trim() !== "").map((e) => `lucide-${e}`) ?? [], s = [...e.name ? [`lucide-${e.name}`] : [], ...o], c = t.className?.split(" ").filter(Boolean) ?? [], l = t.includeDefaultClasses === !1 ? K(...c) : K("lucide", ...s, ...c), u = t.strokeWidth ?? q["stroke-width"];
	if (t.absoluteStrokeWidth) {
		let n = Number(u) * Number(e.size ?? e.width ?? q.width) / Number(t.size ?? t.width ?? q.width);
		Number.isFinite(n) && (u = n);
	}
	return [
		"svg",
		{
			...Object.entries(q).reduce((e, [t, n]) => (e[r(t)] = n, e), {}),
			..."color" in t && t.color && { [r("stroke")]: t.color },
			..."size" in t && J(t.size) && {
				[r("width")]: t.size,
				[r("height")]: t.size
			},
			..."width" in t && J(t.width) && { [r("width")]: t.width },
			..."height" in t && J(t.height) && { [r("height")]: t.height },
			[r("stroke-width")]: u,
			...l && { [r("class")]: l },
			[r("viewBox")]: `0 0 ${i} ${a}`,
			...t.hasA11yProp === !1 ? { [r("aria-hidden")]: "true" } : {},
			..."attributes" in t && t.attributes
		},
		e.node.map((e) => {
			let [n, i, a] = e, o = t.nonScalingStroke ? {
				[r("vector-effect")]: "non-scaling-stroke",
				...i
			} : i;
			return a ? [
				n,
				o,
				a
			] : [n, o];
		})
	];
}
// node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconForReact.mjs
function nn(e, t = {}) {
	return tn(e, {
		...t,
		attributeNames: {
			...t.attributeNames,
			class: "className",
			"stroke-width": "strokeWidth",
			"stroke-linecap": "strokeLinecap",
			"stroke-linejoin": "strokeLinejoin",
			"vector-effect": "vectorEffect"
		}
	});
}
// node_modules/lucide-react/dist/esm/shared/src/utils/hasA11yProp.mjs
var rn = (e) => {
	if (typeof e != "object" || !e) return !1;
	for (let t in e) if (Object.prototype.hasOwnProperty.call(e, t) && (t.startsWith("aria-") || t === "role" || t === "title") && e[t] != null) return !0;
	return !1;
}, an = O({}), on = () => ae(an), sn = A(({ color: e, size: t, width: n, height: r, strokeWidth: i, absoluteStrokeWidth: a, nonScalingStroke: o, className: s = "", children: c, iconNode: l = [], icon: u = {
	node: l,
	aliases: [],
	size: 24
}, ...d }, f) => {
	let { size: p = 24, strokeWidth: m = 2, absoluteStrokeWidth: h = !1, nonScalingStroke: g = !1, color: _ = "currentColor", className: v = "" } = on() ?? {}, y = rn(d), [b, x, S = []] = nn(u, {
		color: e ?? _,
		width: n ?? t ?? p,
		height: r ?? t ?? p,
		strokeWidth: i ?? m,
		absoluteStrokeWidth: a ?? h,
		nonScalingStroke: o ?? g,
		className: K(v, s),
		hasA11yProp: y,
		attributes: d
	});
	return k(b, {
		ref: f,
		...x
	}, [...S.map(([e, t]) => k(e, t)), ...Array.isArray(c) ? c : [c]]);
});
// node_modules/lucide-react/dist/esm/createLucideIcon.mjs
function Y(e, t = [], n = []) {
	let r = typeof e == "string" ? ut(e, t, n) : e, i = A(({ className: e, ...t }, n) => k(sn, {
		ref: n,
		icon: r,
		className: e,
		...t
	}));
	return r.name && (i.displayName = en(r.name)), i;
}
// node_modules/lucide-react/dist/esm/icons/calendar-days.mjs
var X = {
	name: "calendar-days",
	size: 24,
	node: [
		["path", {
			d: "M8 2v3",
			key: "1ioesn"
		}],
		["path", {
			d: "M16 2v3",
			key: "otl347"
		}],
		["rect", {
			x: "3",
			y: "3",
			width: "18",
			height: "18",
			rx: "2",
			key: "h1oib"
		}],
		["path", {
			d: "M3 9h18",
			key: "1pudct"
		}],
		["path", {
			d: "M8 13h.01",
			key: "1sbv64"
		}],
		["path", {
			d: "M12 13h.01",
			key: "y0uutt"
		}],
		["path", {
			d: "M16 13h.01",
			key: "wip0gl"
		}],
		["path", {
			d: "M8 17h.01",
			key: "p3bg7i"
		}],
		["path", {
			d: "M12 17h.01",
			key: "p32p05"
		}],
		["path", {
			d: "M16 17h.01",
			key: "ql8jdd"
		}]
	]
};
X.node;
var Z = Y(X), Q = {
	name: "clock",
	size: 24,
	node: [["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}], ["path", {
		d: "M12 6v6l4 2",
		key: "mmk7yg"
	}]]
};
Q.node;
var $ = Y(Q);
// src/components/FamilyDatePickerInput.tsx
function cn({ className: e, ...t }) {
	return /* @__PURE__ */ T(re, {
		rightSection: /* @__PURE__ */ T(Z, {
			size: 18,
			"aria-hidden": "true"
		}),
		rightSectionPointerEvents: t.rightSection || t.clearable ? void 0 : "none",
		...t,
		className: ["family-field", e].filter(Boolean).join(" ")
	});
}
// src/components/FamilyMonthPickerInput.tsx
function ln({ className: e, ...t }) {
	return /* @__PURE__ */ T(ie, {
		rightSection: /* @__PURE__ */ T(Z, {
			size: 18,
			"aria-hidden": "true"
		}),
		rightSectionPointerEvents: t.rightSection || t.clearable ? void 0 : "none",
		...t,
		className: ["family-field", e].filter(Boolean).join(" ")
	});
}
// src/components/FamilyMenu.tsx
var un = l, dn = b;
// src/components/FamilyBottomNavigation.tsx
function er({ label: e, items: t, value: n, onChange: r, action: i }) {
	return /* @__PURE__ */ E("div", {
		className: "family-bottom-navigation-shell",
		children: [/* @__PURE__ */ T("nav", {
			className: "family-bottom-navigation",
			"aria-label": e,
			children: t.map((e) => /* @__PURE__ */ E("button", {
				type: "button",
				className: "family-bottom-navigation-item",
				disabled: e.disabled,
				"aria-label": e.label,
				"aria-current": e.value === n ? "page" : void 0,
				onClick: () => r(e.value),
				children: [/* @__PURE__ */ T("span", {
					"aria-hidden": "true",
					children: e.icon
				}), /* @__PURE__ */ T("span", {
					className: "family-bottom-navigation-label",
					children: e.label
				})]
			}, e.value))
		}), i]
	});
}
// src/components/FamilyFilterChip.tsx
function tr({ selected: e, className: t, ...n }) {
	return /* @__PURE__ */ T(N, {
		...n,
		"aria-pressed": e,
		className: ["family-filter-chip", t].filter(Boolean).join(" ")
	});
}
// src/components/FamilyOption.tsx
function nr({ className: e, type: t = "button", ...n }) {
	return /* @__PURE__ */ T("button", {
		...n,
		type: t,
		className: ["family-option", e].filter(Boolean).join(" ")
	});
}
// src/components/FamilyTimePicker.tsx
function rr({ className: e, ...t }) {
	return /* @__PURE__ */ T(D, {
		withDropdown: !0,
		hoursInputLabel: "Ore",
		minutesInputLabel: "Minuti",
		secondsInputLabel: "Secondi",
		rightSection: /* @__PURE__ */ T($, {
			size: 18,
			"aria-hidden": "true"
		}),
		rightSectionPointerEvents: t.rightSection || t.clearable ? void 0 : "none",
		...t,
		className: ["family-field", e].filter(Boolean).join(" ")
	});
}
export { P as FamilyActionIcon, R as FamilyAlert, er as FamilyBottomNavigation, N as FamilyButton, se as FamilyCard, at as FamilyCheckbox, cn as FamilyDatePickerInput, U as FamilyDateTile, ce as FamilyDialog, L as FamilyEmptyState, it as FamilyFileInput, tr as FamilyFilterChip, W as FamilyFilterTile, H as FamilyHeader, I as FamilyInitials, un as FamilyMenu, le as FamilyMonthCalendar, G as FamilyMonthNav, ln as FamilyMonthPickerInput, rt as FamilyMultiSelect, tt as FamilyNumberInput, nr as FamilyOption, st as FamilyPagination, de as FamilyPasswordInput, ct as FamilyProgress, oe as FamilyProvider, nt as FamilySelect, z as FamilyState, F as FamilyStatusBadge, ot as FamilySwitch, dn as FamilyTabs, ue as FamilyTextInput, et as FamilyTextarea, B as FamilyThemeControl, V as FamilyThemeSwitch, rr as FamilyTimePicker, M as familyCssVariablesResolver, j as familyTheme };
