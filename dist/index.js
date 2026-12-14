import { jsx as e, jsxs as t } from "react/jsx-runtime";
import { useEffect as n, useId as r, useRef as i, useState as a } from "react";
// src/cx.ts
function o(...e) {
	return e.filter(Boolean).join(" ");
}
// src/components/Button/Button.tsx
function s({ children: t, variant: n = "primary", size: r = "md", fullWidth: i = !1, className: a, type: s = "button", ...c }) {
	return /* @__PURE__ */ e("button", {
		type: s,
		className: o("vc-button", `vc-button--${n}`, `vc-button--${r}`, i && "is-full", a),
		...c,
		children: t
	});
}
// src/components/Input/Input.tsx
function c({ label: n, hint: i, error: a, id: s, className: c, ...l }) {
	let u = r(), d = s ?? u, f = `${d}-message`;
	return /* @__PURE__ */ t("div", {
		className: o("vc-field", a && "vc-field--error", c),
		children: [
			n ? /* @__PURE__ */ e("label", {
				htmlFor: d,
				children: n
			}) : null,
			/* @__PURE__ */ e("input", {
				id: d,
				"aria-invalid": a ? !0 : void 0,
				"aria-describedby": a || i ? f : void 0,
				...l
			}),
			a ? /* @__PURE__ */ e("p", {
				id: f,
				className: "vc-field__error",
				children: a
			}) : i ? /* @__PURE__ */ e("p", {
				id: f,
				className: "vc-field__hint",
				children: i
			}) : null
		]
	});
}
// src/components/Switch/Switch.tsx
function l({ label: n, checked: i, onChange: a, disabled: s = !1, error: c }) {
	let l = r();
	return /* @__PURE__ */ t("div", {
		className: o("vc-switch", s && "is-disabled", c && "has-error"),
		children: [/* @__PURE__ */ t("label", {
			htmlFor: l,
			children: [
				/* @__PURE__ */ e("input", {
					id: l,
					type: "checkbox",
					role: "switch",
					checked: i,
					disabled: s,
					onChange: (e) => a?.(e.target.checked)
				}),
				/* @__PURE__ */ e("span", {
					className: "vc-switch__track",
					"aria-hidden": "true",
					children: /* @__PURE__ */ e("span", { className: "vc-switch__thumb" })
				}),
				/* @__PURE__ */ e("span", {
					className: "vc-switch__label",
					children: n
				})
			]
		}), c ? /* @__PURE__ */ e("p", {
			className: "vc-switch__error",
			children: c
		}) : null]
	});
}
// src/components/Accordion/Accordion.tsx
function u({ items: n, allowMultiple: i = !1, defaultOpenIds: s = [] }) {
	let [c, l] = a(s), u = r();
	function d(e) {
		l((t) => {
			let n = t.includes(e);
			return i ? n ? t.filter((t) => t !== e) : [...t, e] : n ? [] : [e];
		});
	}
	return /* @__PURE__ */ e("div", {
		className: "vc-acc",
		children: n.map((n) => {
			let r = c.includes(n.id), i = `${u}-${n.id}-panel`, a = `${u}-${n.id}-button`;
			return /* @__PURE__ */ t("div", {
				className: o("vc-acc__item", r && "is-open"),
				children: [/* @__PURE__ */ e("h3", {
					className: "vc-acc__heading",
					children: /* @__PURE__ */ t("button", {
						id: a,
						type: "button",
						className: "vc-acc__trigger",
						"aria-expanded": r,
						"aria-controls": i,
						onClick: () => d(n.id),
						children: [/* @__PURE__ */ e("span", { children: n.title }), /* @__PURE__ */ e("span", {
							className: "vc-acc__chevron",
							"aria-hidden": "true"
						})]
					})
				}), /* @__PURE__ */ e("div", {
					id: i,
					role: "region",
					"aria-labelledby": a,
					className: "vc-acc__panel",
					children: /* @__PURE__ */ e("div", {
						className: "vc-acc__panel-inner",
						children: /* @__PURE__ */ e("p", { children: n.content })
					})
				})]
			}, n.id);
		})
	});
}
// src/types.ts
var d = {
	common: "Обычный",
	uncommon: "Необычный",
	rare: "Редкий",
	epic: "Эпический",
	legendary: "Легендарный"
}, f = 148, p = 158, m = 8;
function h({ items: r, spinKey: s = 0, winnerIndex: c = 0, duration: l = 4800, onRest: u }) {
	let h = i(null), g = i(u), [_, v] = a(0), [y, b] = a(!1);
	n(() => {
		g.current = u;
	}, [u]);
	let x = r.length ? (c % r.length + r.length) % r.length : 0, S = r.length ? Array.from({ length: 11 }, () => r).flat() : [];
	return n(() => {
		let e = h.current;
		if (!e || r.length === 0) return;
		let t = window.matchMedia("(prefers-reduced-motion: reduce)").matches, n = (t) => e.clientWidth / 2 - f / 2 - t * p, i = m * r.length + x;
		if (s === 0 || t) {
			b(!1), v(n(s === 0 ? Math.min(2, r.length - 1) : i)), s !== 0 && t && g.current?.(r[x]);
			return;
		}
		b(!1), v(n(0));
		let a = 0, o = requestAnimationFrame(() => {
			a = requestAnimationFrame(() => {
				b(!0), v(n(i));
			});
		}), c = window.setTimeout(() => {
			g.current?.(r[x]);
		}, l);
		return () => {
			cancelAnimationFrame(o), cancelAnimationFrame(a), window.clearTimeout(c);
		};
	}, [
		l,
		r,
		x,
		s
	]), /* @__PURE__ */ e("div", {
		className: "vc-reel",
		style: { "--vc-reel-duration": `${l}ms` },
		children: /* @__PURE__ */ t("div", {
			ref: h,
			className: "vc-reel__frame",
			"aria-label": "Лента кейса",
			"aria-busy": y,
			children: [
				/* @__PURE__ */ e("div", {
					className: "vc-reel__fade",
					"aria-hidden": "true"
				}),
				/* @__PURE__ */ e("div", {
					className: "vc-reel__marker",
					"aria-hidden": "true"
				}),
				/* @__PURE__ */ e("div", {
					className: o("vc-reel__track", y && "is-animated"),
					style: { transform: `translate3d(${_}px, 0, 0)` },
					children: S.map((n, r) => /* @__PURE__ */ t("article", {
						className: o("vc-reel__item", `vc-rarity-${n.rarity}`),
						children: [/* @__PURE__ */ e("span", { children: d[n.rarity] }), /* @__PURE__ */ e("strong", { children: n.title })]
					}, `${n.id}-${r}`))
				})
			]
		})
	});
}
// src/components/CaseCard/CaseCard.tsx
function g({ title: n, subtitle: i, price: a, rarity: c = "rare", badge: l, actionLabel: u, onAction: f, actionDisabled: p = !1, highlighted: m = !1 }) {
	let h = `vc-case-${r().replace(/:/g, "")}`;
	return /* @__PURE__ */ t("article", {
		className: o("vc-card", `vc-rarity-${c}`, m && "is-highlighted"),
		children: [/* @__PURE__ */ t("div", {
			className: "vc-card__art",
			children: [/* @__PURE__ */ t("svg", {
				viewBox: "0 0 320 180",
				"aria-hidden": "true",
				children: [
					/* @__PURE__ */ e("defs", { children: /* @__PURE__ */ t("linearGradient", {
						id: h,
						x1: "0",
						y1: "0",
						x2: "1",
						y2: "1",
						children: [/* @__PURE__ */ e("stop", {
							offset: "0",
							stopColor: "var(--rarity)"
						}), /* @__PURE__ */ e("stop", {
							offset: "1",
							stopColor: "var(--vc-bg)"
						})]
					}) }),
					/* @__PURE__ */ e("rect", {
						x: "36",
						y: "34",
						width: "248",
						height: "118",
						rx: "18",
						fill: `url(#${h})`
					}),
					/* @__PURE__ */ e("rect", {
						x: "36",
						y: "78",
						width: "248",
						height: "16",
						fill: "rgba(0,0,0,0.28)"
					}),
					/* @__PURE__ */ e("rect", {
						x: "142",
						y: "68",
						width: "36",
						height: "36",
						rx: "8",
						fill: "#140f0a"
					}),
					/* @__PURE__ */ e("circle", {
						cx: "160",
						cy: "86",
						r: "5",
						fill: "#ff7a1a"
					}),
					/* @__PURE__ */ e("path", {
						d: "M70 52h48M70 64h28",
						stroke: "rgba(255,255,255,0.55)",
						strokeWidth: "4",
						strokeLinecap: "round"
					})
				]
			}), l ? /* @__PURE__ */ e("span", {
				className: "vc-card__badge",
				children: l
			}) : null]
		}), /* @__PURE__ */ t("div", {
			className: "vc-card__body",
			children: [
				/* @__PURE__ */ e("p", {
					className: "vc-card__rarity",
					children: d[c]
				}),
				/* @__PURE__ */ e("h3", { children: n }),
				i ? /* @__PURE__ */ e("p", {
					className: "vc-card__subtitle",
					children: i
				}) : null,
				/* @__PURE__ */ t("div", {
					className: "vc-card__foot",
					children: [/* @__PURE__ */ e("strong", { children: a }), u ? /* @__PURE__ */ e(s, {
						size: "sm",
						onClick: f,
						disabled: p,
						children: u
					}) : null]
				})
			]
		})]
	});
}
// src/components/NavMenu/NavMenu.tsx
function _({ brand: n, items: r, homeHref: i = "#top", actionLabel: c, onAction: l }) {
	let [u, d] = a(!1);
	return /* @__PURE__ */ t("nav", {
		className: o("vc-nav", u && "is-open"),
		"aria-label": "Основная навигация",
		children: [
			/* @__PURE__ */ t("a", {
				className: "vc-nav__brand",
				href: i,
				onClick: () => d(!1),
				children: [/* @__PURE__ */ e("span", {
					className: "vc-nav__mark",
					"aria-hidden": "true"
				}), n]
			}),
			/* @__PURE__ */ t("button", {
				type: "button",
				className: "vc-nav__toggle",
				"aria-expanded": u,
				"aria-label": u ? "Закрыть меню" : "Открыть меню",
				onClick: () => d((e) => !e),
				children: [/* @__PURE__ */ e("span", {}), /* @__PURE__ */ e("span", {})]
			}),
			/* @__PURE__ */ e("div", {
				className: "vc-nav__links",
				children: r.map((t) => /* @__PURE__ */ e("a", {
					href: t.href,
					className: o(t.active && "is-active"),
					"aria-current": t.active ? "page" : void 0,
					onClick: () => d(!1),
					children: t.label
				}, t.href))
			}),
			c ? /* @__PURE__ */ e(s, {
				size: "sm",
				onClick: l,
				children: c
			}) : null
		]
	});
}
export { u as Accordion, s as Button, g as CaseCard, h as CaseReel, c as Input, _ as NavMenu, l as Switch, d as rarityLabel };

//# sourceMappingURL=index.js.map