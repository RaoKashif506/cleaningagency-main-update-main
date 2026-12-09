import { n as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { n as cn, t as Button } from "./button-DRsC1qZi.mjs";
import { t as supabase } from "./client-SAOWSTXM.mjs";
import { a as Menu, c as LoaderCircle, d as Check, f as Building2, g as ArrowDown, h as ArrowRight, i as Phone, l as House, m as ArrowUpRight, n as SprayCan, o as MapPin, p as BadgeCheck, r as Sparkles, s as Mail, t as X, u as CircleCheck } from "../_libs/lucide-react.mjs";
import { n as objectType, r as stringType, t as enumType } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-1oWUC2-g.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Input = import_react.forwardRef(({ className, type, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
		type,
		className: cn("flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", className),
		ref,
		...props
	});
});
Input.displayName = "Input";
var Textarea = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
		className: cn("flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", className),
		ref,
		...props
	});
});
Textarea.displayName = "Textarea";
var cleaningServices = [
	"Residential Cleaning",
	"Commercial Cleaning",
	"Office Cleaning",
	"Deep Cleaning",
	"Kitchen & Bathroom Cleaning",
	"General Cleaning"
];
var propertyTypes = [
	"Residential",
	"Commercial",
	"Office",
	"Other"
];
var quoteRequestSchema = objectType({
	full_name: stringType().trim().min(2, "Please enter your full name.").max(120),
	email: stringType().trim().email("Please enter a valid email address.").max(254),
	phone: stringType().trim().min(6, "Please enter a valid phone number.").max(40),
	service_required: enumType(cleaningServices),
	property_type: enumType(propertyTypes),
	address: stringType().trim().min(5, "Please enter the property address.").max(300),
	message: stringType().trim().max(2e3)
});
function QuoteForm() {
	const [form, setForm] = (0, import_react.useState)({
		full_name: "",
		email: "",
		phone: "",
		service_required: "Residential Cleaning",
		property_type: "Residential",
		address: "",
		message: ""
	});
	const [errors, setErrors] = (0, import_react.useState)({});
	const [status, setStatus] = (0, import_react.useState)("idle");
	function update(key, value) {
		setForm((current) => ({
			...current,
			[key]: value
		}));
		setErrors((current) => ({
			...current,
			[key]: void 0
		}));
		setStatus("idle");
	}
	async function handleSubmit(event) {
		event.preventDefault();
		const validated = quoteRequestSchema.safeParse(form);
		if (!validated.success) {
			const fieldErrors = {};
			validated.error.issues.forEach((issue) => {
				const key = issue.path[0];
				if (typeof key === "string" && key in form && !fieldErrors[key]) fieldErrors[key] = issue.message;
			});
			setErrors(fieldErrors);
			return;
		}
		setStatus("sending");
		const { error } = await supabase.from("quote_requests").insert(validated.data);
		if (error) {
			setStatus("error");
			return;
		}
		setStatus("sent");
		setForm({
			full_name: "",
			email: "",
			phone: "",
			service_required: "Residential Cleaning",
			property_type: "Residential",
			address: "",
			message: ""
		});
	}
	const fieldClass = "h-12 rounded-sm border-border bg-background px-4 text-foreground shadow-none placeholder:text-muted-foreground focus-visible:ring-primary";
	const labelClass = "mb-2 block text-sm font-semibold text-foreground";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit: handleSubmit,
		noValidate: true,
		className: "grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block",
				htmlFor: "quote-name",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: labelClass,
						children: "Full name"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "quote-name",
						name: "full_name",
						autoComplete: "name",
						maxLength: 120,
						required: true,
						className: fieldClass,
						placeholder: "Your name",
						value: form.full_name,
						onChange: (event) => update("full_name", event.target.value),
						"aria-invalid": Boolean(errors.full_name)
					}),
					errors.full_name && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-1 block text-sm text-destructive",
						children: errors.full_name
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block",
				htmlFor: "quote-email",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: labelClass,
						children: "Email address"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "quote-email",
						name: "email",
						type: "email",
						autoComplete: "email",
						maxLength: 254,
						required: true,
						className: fieldClass,
						placeholder: "you@example.com",
						value: form.email,
						onChange: (event) => update("email", event.target.value),
						"aria-invalid": Boolean(errors.email)
					}),
					errors.email && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-1 block text-sm text-destructive",
						children: errors.email
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block",
				htmlFor: "quote-phone",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: labelClass,
						children: "Phone number"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "quote-phone",
						name: "phone",
						type: "tel",
						autoComplete: "tel",
						maxLength: 40,
						required: true,
						className: fieldClass,
						placeholder: "04xx xxx xxx",
						value: form.phone,
						onChange: (event) => update("phone", event.target.value),
						"aria-invalid": Boolean(errors.phone)
					}),
					errors.phone && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-1 block text-sm text-destructive",
						children: errors.phone
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block",
				htmlFor: "quote-service",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: labelClass,
					children: "Service required"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
					id: "quote-service",
					name: "service_required",
					className: "h-12 rounded-sm border-border bg-background px-4 text-foreground shadow-none placeholder:text-muted-foreground focus-visible:ring-primary w-full",
					value: form.service_required,
					onChange: (event) => update("service_required", event.target.value),
					children: cleaningServices.map((service) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: service }, service))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block",
				htmlFor: "quote-property",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: labelClass,
					children: "Property type"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
					id: "quote-property",
					name: "property_type",
					className: "h-12 rounded-sm border-border bg-background px-4 text-foreground shadow-none placeholder:text-muted-foreground focus-visible:ring-primary w-full",
					value: form.property_type,
					onChange: (event) => update("property_type", event.target.value),
					children: propertyTypes.map((type) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: type }, type))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block sm:col-span-2",
				htmlFor: "quote-address",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: labelClass,
						children: "Property address"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "quote-address",
						name: "address",
						autoComplete: "street-address",
						maxLength: 300,
						required: true,
						className: fieldClass,
						placeholder: "Street, suburb and postcode",
						value: form.address,
						onChange: (event) => update("address", event.target.value),
						"aria-invalid": Boolean(errors.address)
					}),
					errors.address && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-1 block text-sm text-destructive",
						children: errors.address
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block sm:col-span-2",
				htmlFor: "quote-message",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: labelClass,
					children: ["Additional message ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-normal text-muted-foreground",
						children: "(optional)"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
					id: "quote-message",
					name: "message",
					maxLength: 2e3,
					rows: 4,
					className: "min-h-28 resize-y rounded-sm border-border bg-background px-4 py-3 text-foreground shadow-none placeholder:text-muted-foreground focus-visible:ring-primary",
					placeholder: "Anything you would like us to know?",
					value: form.message,
					onChange: (event) => update("message", event.target.value)
				})]
			}),
			status === "sent" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				role: "status",
				className: "flex items-start gap-3 border border-accent bg-secondary px-4 py-3 text-sm text-secondary-foreground sm:col-span-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
					className: "mt-0.5 size-5 shrink-0",
					"aria-hidden": "true"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Request received." }), " Your details have been sent to MAW SERVICES PTY LTD."] })]
			}),
			status === "error" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				role: "alert",
				className: "border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive sm:col-span-2",
				children: [
					"We couldn’t send your request just now. Please try again or call ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						className: "font-semibold underline",
						href: "tel:0414076006",
						children: "0414 076 006"
					}),
					"."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col items-start gap-4 pt-1 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "max-w-sm text-xs leading-relaxed text-muted-foreground",
					children: "Your details are used only to respond to this cleaning enquiry."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					type: "submit",
					disabled: status === "sending",
					className: "h-12 min-w-48 rounded-sm px-6",
					children: [status === "sending" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
						className: "animate-spin",
						"aria-hidden": "true"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { "aria-hidden": "true" }), status === "sending" ? "Sending request" : "Submit request"]
				})]
			})
		]
	});
}
var maw_cleaning_hero_default = "/assets/maw-cleaning-hero-5D3cqH2V.jpg";
var maw_cleaning_office_default = "/assets/maw-cleaning-office-Cg8XVR8Q.jpg";
var maw_cleaning_kitchen_default = "/assets/maw-cleaning-kitchen-AuFyo-z0.jpg";
var navItems = [
	{
		label: "About us",
		href: "#about"
	},
	{
		label: "Services",
		href: "#services"
	},
	{
		label: "Why MAW",
		href: "#why-maw"
	},
	{
		label: "Contact",
		href: "#contact"
	}
];
var services = [
	{
		name: "Residential cleaning",
		icon: House,
		description: "A considered clean for living spaces, bedrooms and the everyday places that make a house feel like home.",
		image: maw_cleaning_kitchen_default,
		imageAlt: "Bright, freshly cleaned kitchen with stone counters and soft daylight",
		imageSize: "landscape"
	},
	{
		name: "Commercial cleaning",
		icon: Building2,
		description: "Fresh, welcoming environments for businesses and shared commercial spaces.",
		image: maw_cleaning_office_default,
		imageAlt: "Clean contemporary commercial office with glass meeting rooms",
		imageSize: "landscape"
	},
	{
		name: "Office cleaning",
		icon: Sparkles,
		description: "Thoughtful cleaning for desks, meeting rooms and the spaces where work happens.",
		image: maw_cleaning_office_default,
		imageAlt: "Sunlit office meeting room prepared for the working day",
		imageSize: "portrait"
	},
	{
		name: "Deep cleaning",
		icon: SprayCan,
		description: "A detailed clean for when your space needs extra care, from top to bottom.",
		image: maw_cleaning_kitchen_default,
		imageAlt: "Detailed kitchen surfaces and fixtures after a clean",
		imageSize: "portrait"
	},
	{
		name: "Kitchen & bathroom",
		icon: Sparkles,
		description: "Focused attention for the rooms that benefit most from a fresh, hygienic feel.",
		image: maw_cleaning_kitchen_default,
		imageAlt: "Spotless modern kitchen, tap and clean surfaces",
		imageSize: "landscape"
	},
	{
		name: "General cleaning",
		icon: BadgeCheck,
		description: "Flexible cleaning support shaped around the needs of your property.",
		image: maw_cleaning_hero_default,
		imageAlt: "Professional cleaner caring for a bright modern Australian home",
		imageSize: "landscape"
	}
];
var values = [
	["Professional service", "A respectful, attentive approach to every property and every request."],
	["Attention to detail", "Careful cleaning with an eye for the small things that make a space feel fresh."],
	["Reliable communication", "Clear, friendly communication from your first enquiry through to your clean."],
	["Customer satisfaction", "Your needs guide the conversation, so the service can suit your space."]
];
function BrandMark({ light = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
		href: "#home",
		className: "inline-flex items-center gap-3",
		"aria-label": "MAW SERVICES home",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: `grid size-11 place-items-center rounded-full ${light ? "bg-primary-foreground/10 text-brand-aqua" : "bg-secondary text-primary"}`,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
				size: 22,
				strokeWidth: 1.8,
				"aria-hidden": "true"
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "leading-tight",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: `block text-[0.95rem] font-bold tracking-[0.08em] ${light ? "text-primary-foreground" : "text-foreground"}`,
				children: "MAW"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: `block text-[0.65rem] font-semibold tracking-[0.13em] ${light ? "text-primary-foreground/70" : "text-muted-foreground"}`,
				children: "SERVICES PTY LTD"
			})]
		})]
	});
}
function HomePage() {
	const [menuOpen, setMenuOpen] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		id: "home",
		className: "overflow-hidden bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "border-b border-border bg-brand-deep text-primary-foreground",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "maw-container flex min-h-9 items-center justify-between gap-3 py-2 text-xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "tracking-wide text-primary-foreground/80",
						children: "A cleaner space. A better day."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						className: "inline-flex items-center gap-2 font-semibold",
						href: "tel:0414076006",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, {
							size: 13,
							"aria-hidden": "true"
						}), " 0414 076 006"]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "sticky top-0 z-40 border-b border-border/70 bg-background/95 backdrop-blur-md",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "maw-container flex h-[4.75rem] items-center justify-between",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandMark, {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
							className: "hidden items-center gap-8 lg:flex",
							"aria-label": "Main navigation",
							children: navItems.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: item.href,
								className: "text-sm font-medium text-muted-foreground transition-colors hover:text-primary",
								children: item.label
							}, item.href))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "hidden items-center gap-5 lg:flex",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "tel:0414076006",
								className: "text-sm font-semibold text-foreground",
								children: "0414 076 006"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								className: "h-10 rounded-sm px-5",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: "#quote",
									children: ["Get a quote ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { "aria-hidden": "true" })]
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 lg:hidden",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								size: "sm",
								className: "rounded-sm",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "#quote",
									children: "Get a quote"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "ghost",
								size: "icon",
								"aria-label": menuOpen ? "Close menu" : "Open menu",
								"aria-expanded": menuOpen,
								onClick: () => setMenuOpen(!menuOpen),
								children: menuOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { "aria-hidden": "true" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { "aria-hidden": "true" })
							})]
						})
					]
				}), menuOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "border-t border-border bg-background px-5 py-4 lg:hidden",
					"aria-label": "Mobile navigation",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "maw-container flex flex-col gap-1",
						children: [navItems.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: item.href,
							onClick: () => setMenuOpen(false),
							className: "py-3 text-sm font-semibold text-foreground",
							children: item.label
						}, item.href)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "tel:0414076006",
							className: "flex items-center gap-2 py-3 text-sm font-semibold text-primary",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, {
								size: 16,
								"aria-hidden": "true"
							}), " 0414 076 006"]
						})]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "relative isolate flex min-h-[620px] items-center md:min-h-[700px]",
				"aria-labelledby": "hero-title",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: maw_cleaning_hero_default,
						alt: "Professional cleaner at work in a bright modern Australian home",
						width: 1536,
						height: 1024,
						fetchPriority: "high",
						className: "absolute inset-0 -z-20 h-full w-full object-cover object-center"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 -z-10 bg-hero-wash" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-y-0 left-0 -z-10 w-full bg-gradient-to-r from-brand-deep/80 via-brand-deep/45 to-transparent" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "maw-container grid items-center gap-10 py-16 lg:grid-cols-[1fr_22rem] lg:py-24",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "max-w-3xl",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mb-6 inline-flex items-center gap-2 border border-primary-foreground/35 bg-primary-foreground/10 px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-primary-foreground backdrop-blur-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2 rounded-full bg-brand-aqua" }), " Broadmeadows, Victoria"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
									id: "hero-title",
									className: "maw-hero-title max-w-3xl text-5xl sm:text-6xl md:text-7xl",
									children: [
										"A cleaner space.",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-brand-aqua",
											children: "A better life."
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-6 max-w-xl text-base leading-relaxed text-hero-text/90 sm:text-lg",
									children: "Professional cleaning services you can trust. We help create cleaner, fresher and more welcoming spaces."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-9 flex flex-wrap gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										asChild: true,
										size: "lg",
										className: "h-12 rounded-sm bg-primary-foreground px-6 text-primary hover:bg-primary-foreground/90",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: "#quote",
											children: ["Get a free quote ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { "aria-hidden": "true" })]
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										asChild: true,
										size: "lg",
										variant: "outline",
										className: "h-12 rounded-sm border-primary-foreground/50 bg-transparent px-6 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: "#services",
											children: ["Explore services ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, { "aria-hidden": "true" })]
										})
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm font-medium text-primary-foreground/90",
									children: [
										["Considered care", Check],
										["Homes & businesses", Check],
										["Local contact", Check]
									].map(([text, Icon]) => {
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
												size: 15,
												className: "text-brand-aqua",
												"aria-hidden": "true"
											}), text]
										}, text);
									})
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
							className: "hidden border border-primary-foreground/25 bg-primary-foreground/10 p-6 text-primary-foreground backdrop-blur-md lg:block",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mb-5 flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-semibold uppercase tracking-[0.12em] text-primary-foreground/80",
										children: "MAW Services"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
										className: "text-brand-aqua",
										size: 18,
										"aria-hidden": "true"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-display text-2xl leading-snug",
									children: "“Make room for what matters.”"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "my-5 h-px bg-primary-foreground/20" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm leading-relaxed text-primary-foreground/75",
									children: "A thoughtful approach to cleaning, shaped around your home or workplace."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: "#about",
									className: "mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-aqua",
									children: ["Meet MAW ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
										size: 16,
										"aria-hidden": "true"
									})]
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "#about",
						"aria-label": "Scroll to about MAW Services",
						className: "absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs font-medium uppercase tracking-[0.1em] text-primary-foreground/80 md:flex",
						children: ["Scroll to discover ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, {
							size: 14,
							"aria-hidden": "true"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				id: "about",
				className: "bg-background py-20 md:py-28",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "maw-container grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-24",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -left-4 -top-5 -z-0 size-24 border-l border-t border-brand-aqua" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: maw_cleaning_kitchen_default,
								alt: "Fresh, sunlit modern kitchen with clean surfaces",
								loading: "lazy",
								width: 1200,
								height: 912,
								className: "relative aspect-[4/3] w-full object-cover"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "absolute -bottom-5 right-4 max-w-[15rem] border border-border bg-background px-5 py-4 shadow-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-display text-xl text-foreground",
									children: "Care in every detail."
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-xs text-muted-foreground",
									children: "MAW SERVICES PTY LTD"
								})]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "pt-3 lg:py-8",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "maw-eyebrow",
								children: "A little about us"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "maw-section-title mt-4 max-w-xl text-4xl sm:text-5xl",
								children: "A fresh perspective on clean."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-6 text-base leading-8 text-muted-foreground",
								children: "MAW SERVICES PTY LTD provides cleaning services for residential and commercial spaces. We believe a clean environment can feel more welcoming, comfortable and ready for the day ahead."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 text-base leading-8 text-muted-foreground",
								children: "From your first enquiry, our focus is understanding your space and giving your request thoughtful attention."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-8 flex items-center gap-4 border-t border-border pt-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "grid size-11 place-items-center rounded-full bg-secondary text-primary",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
										size: 20,
										"aria-hidden": "true"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-semibold text-foreground",
									children: "MAW SERVICES PTY LTD"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-sm text-muted-foreground",
									children: "ABN 16 701 306 747 · Active"
								})] })]
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				id: "services",
				className: "bg-surface-soft py-20 md:py-28",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "maw-container",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "maw-eyebrow",
							children: "What we can help with"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "maw-section-title mt-4 text-4xl sm:text-5xl",
							children: "Cleaning for your kind of space."
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "max-w-md leading-relaxed text-muted-foreground",
							children: "Tell us what your property needs and we’ll discuss a cleaning service that suits your enquiry."
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-5 sm:grid-cols-2 xl:grid-cols-3",
						children: services.map((service, index) => {
							const Icon = service.icon;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "group border border-border bg-card transition-shadow duration-300 hover:shadow-md",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative overflow-hidden",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: service.image,
										alt: service.imageAlt,
										loading: "lazy",
										width: service.image === "/assets/maw-cleaning-hero-5D3cqH2V.jpg" ? 1536 : 1200,
										height: service.image === "/assets/maw-cleaning-hero-5D3cqH2V.jpg" ? 1024 : 912,
										className: `w-full object-cover transition-transform duration-500 group-hover:scale-[1.025] ${service.imageSize === "portrait" ? "aspect-[16/8]" : "aspect-[16/9]"}`
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "absolute left-4 top-4 grid size-10 place-items-center border border-primary-foreground/30 bg-background/90 text-primary",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
											size: 19,
											"aria-hidden": "true"
										})
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-6",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mb-3 flex items-center justify-between gap-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-xs font-semibold uppercase tracking-[0.1em] text-primary",
												children: ["0", index + 1]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px flex-1 bg-border" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-display text-2xl text-foreground",
											children: service.name
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-3 min-h-[3.25rem] text-sm leading-relaxed text-muted-foreground",
											children: service.description
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: "#quote",
											className: "mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-all group-hover:gap-3",
											children: ["Ask about this service ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
												size: 16,
												"aria-hidden": "true"
											})]
										})
									]
								})]
							}, service.name);
						})
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				id: "why-maw",
				className: "bg-background py-20 md:py-28",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "maw-container grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "maw-eyebrow",
							children: "The MAW approach"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "maw-section-title mt-4 text-4xl sm:text-5xl",
							children: "Good cleaning feels like care."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-6 max-w-lg leading-7 text-muted-foreground",
							children: "Every property is different. We listen to what matters to you and bring a professional, detail-minded approach to the conversation."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "outline",
							className: "mt-7 h-11 rounded-sm",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: "#quote",
								children: ["Talk with our team ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { "aria-hidden": "true" })]
							})
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-0 sm:grid-cols-2",
						children: values.map(([title, text], index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `border-border py-6 ${index < 2 ? "sm:border-b" : ""} ${index % 2 === 0 ? "sm:pr-8 sm:border-r" : "sm:pl-8"} ${index >= 2 ? "sm:pt-8" : ""}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mb-5 grid size-10 place-items-center rounded-full bg-secondary text-primary",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
										size: 18,
										"aria-hidden": "true"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-xl text-foreground",
									children: title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm leading-relaxed text-muted-foreground",
									children: text
								})
							]
						}, title))
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				id: "work",
				className: "bg-brand-deep py-20 text-primary-foreground md:py-24",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "maw-container",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-bold uppercase tracking-[0.12em] text-brand-aqua",
							children: "Clean spaces, considered"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-4 font-display text-4xl sm:text-5xl",
							children: "A look at the difference."
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "max-w-sm text-sm leading-relaxed text-primary-foreground/70",
							children: "Bright, cared-for spaces that feel ready to welcome you in."
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-4 md:grid-cols-12",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
							className: "relative overflow-hidden md:col-span-7",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: maw_cleaning_hero_default,
								alt: "Airy living room and kitchen in a modern home",
								loading: "lazy",
								width: 1536,
								height: 1024,
								className: "aspect-[4/3] h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02] md:aspect-[1.35/1]"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", {
								className: "absolute bottom-0 left-0 bg-brand-deep/85 px-4 py-3 text-sm font-medium",
								children: "Home, freshened for the day"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-4 md:col-span-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
								className: "relative overflow-hidden",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: maw_cleaning_office_default,
									alt: "Light-filled, clean commercial office interior",
									loading: "lazy",
									width: 1200,
									height: 912,
									className: "aspect-[16/9] h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", {
									className: "absolute bottom-0 left-0 bg-brand-deep/85 px-4 py-3 text-sm font-medium",
									children: "A clear space to work"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
								className: "relative overflow-hidden",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: maw_cleaning_kitchen_default,
									alt: "Clean kitchen counters, chrome tap, and fresh white towel",
									loading: "lazy",
									width: 1200,
									height: 912,
									className: "aspect-[16/9] h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", {
									className: "absolute bottom-0 left-0 bg-brand-deep/85 px-4 py-3 text-sm font-medium",
									children: "Thoughtful finishing touches"
								})]
							})]
						})]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				id: "quote",
				className: "bg-surface-soft py-20 md:py-28",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "maw-container grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lg:py-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "maw-eyebrow",
								children: "Start a conversation"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "maw-section-title mt-4 text-4xl sm:text-5xl",
								children: "Tell us about your space."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-5 max-w-md leading-relaxed text-muted-foreground",
								children: "Share a few details and your enquiry will be securely sent to MAW SERVICES PTY LTD."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-8 border-t border-border pt-6",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-semibold text-foreground",
										children: "Prefer to get in touch directly?"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: "tel:0414076006",
										className: "mt-4 flex items-center gap-3 text-sm font-semibold text-primary",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "grid size-10 place-items-center rounded-full bg-background",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, {
												size: 18,
												"aria-hidden": "true"
											})
										}), "0414 076 006"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: "mailto:Maw698954@gmail.com",
										className: "mt-3 flex items-center gap-3 text-sm font-semibold text-primary",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "grid size-10 place-items-center rounded-full bg-background",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
												size: 18,
												"aria-hidden": "true"
											})
										}), "Maw698954@gmail.com"]
									})
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "border border-border bg-card p-5 shadow-sm sm:p-8",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuoteForm, {})
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				id: "contact",
				className: "bg-background py-16 md:py-20",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "maw-container grid gap-9 md:grid-cols-[1fr_1fr] md:items-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "maw-eyebrow",
							children: "Find us"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "maw-section-title mt-3 text-3xl sm:text-4xl",
							children: "Based in Broadmeadows."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-4 max-w-xl leading-relaxed text-muted-foreground",
							children: [
								"MAW SERVICES PTY LTD",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								"327 Camp Road, Broadmeadows, VIC 3047, Australia"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm text-muted-foreground",
							children: "ABN 16 701 306 747 · Active"
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "outline",
						className: "h-auto min-h-16 justify-between rounded-sm px-5 py-4 text-left",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "https://www.google.com/maps/search/?api=1&query=327+Camp+Road%2C+Broadmeadows%2C+VIC+3047%2C+Australia",
							target: "_blank",
							rel: "noreferrer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
									className: "text-primary",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block font-semibold",
									children: "Open address in Google Maps"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-1 block text-xs font-normal text-muted-foreground",
									children: "327 Camp Road, Broadmeadows VIC 3047"
								})] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { "aria-hidden": "true" })]
						})
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
				className: "bg-footer-bg text-primary-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "maw-container grid gap-10 py-12 md:grid-cols-[1.2fr_0.8fr_1fr] md:py-16",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandMark, { light: true }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-5 max-w-sm text-sm leading-relaxed text-primary-foreground/65",
							children: "Professional cleaning services for residential and commercial spaces in Broadmeadows, Victoria."
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-bold uppercase tracking-[0.12em] text-brand-aqua",
							children: "Explore"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
							className: "mt-4 flex flex-col items-start gap-3 text-sm text-primary-foreground/75",
							children: [navItems.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: item.href,
								className: "transition-colors hover:text-primary-foreground",
								children: item.label
							}, item.href)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#services",
								className: "transition-colors hover:text-primary-foreground",
								children: "Cleaning services"
							})]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-bold uppercase tracking-[0.12em] text-brand-aqua",
							children: "Contact MAW"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex flex-col gap-3 text-sm text-primary-foreground/75",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									className: "flex items-start gap-2 hover:text-primary-foreground",
									href: "tel:0414076006",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, {
										size: 15,
										className: "mt-0.5 shrink-0",
										"aria-hidden": "true"
									}), "0414 076 006"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									className: "flex items-start gap-2 hover:text-primary-foreground",
									href: "mailto:Maw698954@gmail.com",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
										size: 15,
										className: "mt-0.5 shrink-0",
										"aria-hidden": "true"
									}), "Maw698954@gmail.com"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-start gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
											size: 15,
											className: "mt-0.5 shrink-0",
											"aria-hidden": "true"
										}),
										"327 Camp Road, Broadmeadows,",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
										"VIC 3047, Australia"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ABN 16 701 306 747 · Active" })
							]
						})] })
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "border-t border-primary-foreground/15",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "maw-container flex flex-col gap-2 py-5 text-xs text-primary-foreground/55 sm:flex-row sm:items-center sm:justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"© ",
							(/* @__PURE__ */ new Date()).getFullYear(),
							" MAW SERVICES PTY LTD. All rights reserved."
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							className: "maw-link-underline underline",
							href: "https://www.google.com/maps/search/?api=1&query=327+Camp+Road%2C+Broadmeadows%2C+VIC+3047%2C+Australia",
							target: "_blank",
							rel: "noreferrer",
							children: "Broadmeadows, Victoria"
						})]
					})
				})]
			})
		]
	});
}
//#endregion
export { HomePage as component };
