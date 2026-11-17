import { Dialog } from "@base-ui/react/dialog";
import { mergeProps } from "@base-ui/react/merge-props";
import { Tooltip } from "@base-ui/react/tooltip";
import { useRender } from "@base-ui/react/use-render";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createFileRoute, createRootRoute, createRouter, ErrorComponent, HeadContent, Link, lazyRouteComponent, redirect, rootRouteId, Scripts, useMatch, useMatchRoute, useNavigate, useRouter } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import { cva } from "class-variance-authority";
import { FileText, List, LogOut, Upload, X } from "lucide-react";
import * as React$1 from "react";
import { jsx, jsxs } from "react/jsx-runtime";
import { t as createMiddleware, a as getRequestHeaders } from "../server.js";
import { t as Button, n as cn } from "./button-BMlBZOxl.js";
import { t as createDbService } from "./dbService-PjJUjyen.js";
import { t as Route$18 } from "./deferred-HW7Tyq9c.js";
import { t as NotFound } from "./NotFound-BNEcoB1Q.js";
import { t as Route$20 } from "./posts._postId-cwqEIad0.js";
import { t as Route$21 } from "./posts_._postId.deep-Dy-OhVsQ.js";
import { n as getUserServerFn, t as useAuth } from "./use-auth-BueMXN89.js";
import { t as Route$19 } from "./users._userId-B6o4aGiA.js";
import { t as Route$17 } from "./users-BzKuSSWi.js";

//#region src/components/DefaultCatchBoundary.tsx
function DefaultCatchBoundary({ error }) {
	const router = useRouter();
	const isRoot = useMatch({
		strict: false,
		select: (state) => state.id === rootRouteId
	});
	console.error("DefaultCatchBoundary Error:", error);
	return /* @__PURE__ */ jsxs("div", {
		className: "min-w-0 flex-1 p-4 flex flex-col items-center justify-center gap-6",
		children: [/* @__PURE__ */ jsx(ErrorComponent, { error }), /* @__PURE__ */ jsxs("div", {
			className: "flex gap-2 items-center flex-wrap",
			children: [/* @__PURE__ */ jsx("button", {
				type: "button",
				onClick: () => {
					router.invalidate();
				},
				className: "px-2 py-1 bg-gray-600 dark:bg-gray-700 rounded-sm text-white uppercase font-extrabold",
				children: "Try Again"
			}), isRoot ? /* @__PURE__ */ jsx(Link, {
				to: "/messprotokolle/",
				className: "px-2 py-1 bg-gray-600 dark:bg-gray-700 rounded-sm text-white uppercase font-extrabold",
				children: "Home"
			}) : /* @__PURE__ */ jsx(Link, {
				to: "/messprotokolle/",
				className: "px-2 py-1 bg-gray-600 dark:bg-gray-700 rounded-sm text-white uppercase font-extrabold",
				onClick: (e) => {
					e.preventDefault();
					window.history.back();
				},
				children: "Go Back"
			})]
		})]
	});
}
//#endregion
//#region src/assets/logo-rmr-neu.jpg
var logo_rmr_neu_default = "/assets/logo-rmr-neu-mxvYLbeu.jpg";
//#endregion
//#region src/components/ui/sheet.tsx
function Sheet({ ...props }) {
	return /* @__PURE__ */ jsx(Dialog.Root, {
		"data-slot": "sheet",
		...props
	});
}
function SheetPortal({ ...props }) {
	return /* @__PURE__ */ jsx(Dialog.Portal, {
		"data-slot": "sheet-portal",
		...props
	});
}
function SheetOverlay({ className, ...props }) {
	return /* @__PURE__ */ jsx(Dialog.Backdrop, {
		"data-slot": "sheet-overlay",
		className: cn("fixed inset-0 z-50 bg-black/10 transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0 supports-backdrop-filter:backdrop-blur-xs", className),
		...props
	});
}
function SheetContent({ className, children, side = "right", showCloseButton = true, ...props }) {
	return /* @__PURE__ */ jsxs(SheetPortal, { children: [/* @__PURE__ */ jsx(SheetOverlay, {}), /* @__PURE__ */ jsxs(Dialog.Popup, {
		"data-slot": "sheet-content",
		"data-side": side,
		className: cn("fixed z-50 flex flex-col gap-4 bg-popover bg-clip-padding text-sm text-popover-foreground shadow-lg transition duration-200 ease-in-out data-ending-style:opacity-0 data-starting-style:opacity-0 data-[side=bottom]:inset-x-0 data-[side=bottom]:bottom-0 data-[side=bottom]:h-auto data-[side=bottom]:border-t data-[side=bottom]:data-ending-style:translate-y-[2.5rem] data-[side=bottom]:data-starting-style:translate-y-[2.5rem] data-[side=left]:inset-y-0 data-[side=left]:left-0 data-[side=left]:h-full data-[side=left]:w-3/4 data-[side=left]:border-r data-[side=left]:data-ending-style:translate-x-[-2.5rem] data-[side=left]:data-starting-style:translate-x-[-2.5rem] data-[side=right]:inset-y-0 data-[side=right]:right-0 data-[side=right]:h-full data-[side=right]:w-3/4 data-[side=right]:border-l data-[side=right]:data-ending-style:translate-x-[2.5rem] data-[side=right]:data-starting-style:translate-x-[2.5rem] data-[side=top]:inset-x-0 data-[side=top]:top-0 data-[side=top]:h-auto data-[side=top]:border-b data-[side=top]:data-ending-style:translate-y-[-2.5rem] data-[side=top]:data-starting-style:translate-y-[-2.5rem] data-[side=left]:sm:max-w-sm data-[side=right]:sm:max-w-sm", className),
		...props,
		children: [children, showCloseButton && /* @__PURE__ */ jsxs(Dialog.Close, {
			"data-slot": "sheet-close",
			render: /* @__PURE__ */ jsx(Button, {
				variant: "ghost",
				className: "absolute top-3 right-3",
				size: "icon-sm"
			}),
			children: [/* @__PURE__ */ jsx(X, {}), /* @__PURE__ */ jsx("span", {
				className: "sr-only",
				children: "Close"
			})]
		})]
	})] });
}
function SheetHeader({ className, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		"data-slot": "sheet-header",
		className: cn("flex flex-col gap-0.5 p-4", className),
		...props
	});
}
function SheetTitle({ className, ...props }) {
	return /* @__PURE__ */ jsx(Dialog.Title, {
		"data-slot": "sheet-title",
		className: cn("cn-font-heading text-base font-medium text-foreground", className),
		...props
	});
}
function SheetDescription({ className, ...props }) {
	return /* @__PURE__ */ jsx(Dialog.Description, {
		"data-slot": "sheet-description",
		className: cn("text-sm text-muted-foreground", className),
		...props
	});
}
//#endregion
//#region src/components/ui/tooltip.tsx
function TooltipProvider({ delay = 0, ...props }) {
	return /* @__PURE__ */ jsx(Tooltip.Provider, {
		"data-slot": "tooltip-provider",
		delay,
		...props
	});
}
function Tooltip$1({ ...props }) {
	return /* @__PURE__ */ jsx(Tooltip.Root, {
		"data-slot": "tooltip",
		...props
	});
}
function TooltipTrigger({ ...props }) {
	return /* @__PURE__ */ jsx(Tooltip.Trigger, {
		"data-slot": "tooltip-trigger",
		...props
	});
}
function TooltipContent({ className, side = "top", sideOffset = 4, align = "center", alignOffset = 0, children, ...props }) {
	return /* @__PURE__ */ jsx(Tooltip.Portal, { children: /* @__PURE__ */ jsx(Tooltip.Positioner, {
		align,
		alignOffset,
		side,
		sideOffset,
		className: "isolate z-50",
		children: /* @__PURE__ */ jsxs(Tooltip.Popup, {
			"data-slot": "tooltip-content",
			className: cn("z-50 inline-flex w-fit max-w-xs origin-(--transform-origin) items-center gap-1.5 rounded-md bg-foreground px-3 py-1.5 text-xs text-background has-data-[slot=kbd]:pr-1.5 data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 **:data-[slot=kbd]:relative **:data-[slot=kbd]:isolate **:data-[slot=kbd]:z-50 **:data-[slot=kbd]:rounded-sm data-[state=delayed-open]:animate-in data-[state=delayed-open]:fade-in-0 data-[state=delayed-open]:zoom-in-95 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95", className),
			...props,
			children: [children, /* @__PURE__ */ jsx(Tooltip.Arrow, { className: "z-50 size-2.5 translate-y-[calc(-50%-2px)] rotate-45 rounded-[2px] bg-foreground fill-foreground data-[side=bottom]:top-1 data-[side=inline-end]:top-1/2! data-[side=inline-end]:-left-1 data-[side=inline-end]:-translate-y-1/2 data-[side=inline-start]:top-1/2! data-[side=inline-start]:-right-1 data-[side=inline-start]:-translate-y-1/2 data-[side=left]:top-1/2! data-[side=left]:-right-1 data-[side=left]:-translate-y-1/2 data-[side=right]:top-1/2! data-[side=right]:-left-1 data-[side=right]:-translate-y-1/2 data-[side=top]:-bottom-2.5" })]
		})
	}) });
}
//#endregion
//#region src/hooks/use-mobile.ts
var MOBILE_BREAKPOINT = 768;
function useIsMobile() {
	const [isMobile, setIsMobile] = React$1.useState(void 0);
	React$1.useEffect(() => {
		const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);
		const onChange = () => {
			setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
		};
		mql.addEventListener("change", onChange);
		setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
		return () => mql.removeEventListener("change", onChange);
	}, []);
	return !!isMobile;
}
//#endregion
//#region src/components/ui/sidebar.tsx
var SIDEBAR_COOKIE_NAME = "sidebar_state";
var SIDEBAR_COOKIE_MAX_AGE = 3600 * 24 * 7;
var SIDEBAR_WIDTH = "16rem";
var SIDEBAR_WIDTH_MOBILE = "18rem";
var SIDEBAR_WIDTH_ICON = "3rem";
var SIDEBAR_KEYBOARD_SHORTCUT = "b";
var SidebarContext = React$1.createContext(null);
function useSidebar() {
	const context = React$1.useContext(SidebarContext);
	if (!context) throw new Error("useSidebar must be used within a SidebarProvider.");
	return context;
}
function SidebarProvider({ defaultOpen = true, open: openProp, onOpenChange: setOpenProp, className, style, children, ...props }) {
	const isMobile = useIsMobile();
	const [openMobile, setOpenMobile] = React$1.useState(false);
	const [_open, _setOpen] = React$1.useState(defaultOpen);
	const open = openProp ?? _open;
	const setOpen = React$1.useCallback((value) => {
		const openState = typeof value === "function" ? value(open) : value;
		if (setOpenProp) setOpenProp(openState);
		else _setOpen(openState);
		document.cookie = `${SIDEBAR_COOKIE_NAME}=${openState}; path=/; max-age=${SIDEBAR_COOKIE_MAX_AGE}`;
	}, [setOpenProp, open]);
	const toggleSidebar = React$1.useCallback(() => {
		return isMobile ? setOpenMobile((open) => !open) : setOpen((open) => !open);
	}, [isMobile, setOpen]);
	React$1.useEffect(() => {
		const handleKeyDown = (event) => {
			if (event.key === SIDEBAR_KEYBOARD_SHORTCUT && (event.metaKey || event.ctrlKey)) {
				event.preventDefault();
				toggleSidebar();
			}
		};
		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [toggleSidebar]);
	const state = open ? "expanded" : "collapsed";
	const contextValue = React$1.useMemo(() => ({
		state,
		open,
		setOpen,
		isMobile,
		openMobile,
		setOpenMobile,
		toggleSidebar
	}), [
		state,
		open,
		setOpen,
		isMobile,
		openMobile,
		toggleSidebar
	]);
	return /* @__PURE__ */ jsx(SidebarContext.Provider, {
		value: contextValue,
		children: /* @__PURE__ */ jsx("div", {
			"data-slot": "sidebar-wrapper",
			style: {
				"--sidebar-width": SIDEBAR_WIDTH,
				"--sidebar-width-icon": SIDEBAR_WIDTH_ICON,
				...style
			},
			className: cn("group/sidebar-wrapper flex min-h-svh w-full has-data-[variant=inset]:bg-sidebar", className),
			...props,
			children
		})
	});
}
function Sidebar({ side = "left", variant = "sidebar", collapsible = "offcanvas", className, children, dir, ...props }) {
	const { isMobile, state, openMobile, setOpenMobile } = useSidebar();
	if (collapsible === "none") return /* @__PURE__ */ jsx("div", {
		"data-slot": "sidebar",
		className: cn("flex h-full w-(--sidebar-width) flex-col bg-sidebar text-sidebar-foreground text-[17px]", className),
		...props,
		children
	});
	if (isMobile) return /* @__PURE__ */ jsx(Sheet, {
		open: openMobile,
		onOpenChange: setOpenMobile,
		...props,
		children: /* @__PURE__ */ jsxs(SheetContent, {
			dir,
			"data-sidebar": "sidebar",
			"data-slot": "sidebar",
			"data-mobile": "true",
			className: "w-(--sidebar-width) bg-sidebar p-0 text-sidebar-foreground text-[17px] [&>button]:hidden",
			style: { "--sidebar-width": SIDEBAR_WIDTH_MOBILE },
			side,
			children: [/* @__PURE__ */ jsxs(SheetHeader, {
				className: "sr-only",
				children: [/* @__PURE__ */ jsx(SheetTitle, { children: "Sidebar" }), /* @__PURE__ */ jsx(SheetDescription, { children: "Displays the mobile sidebar." })]
			}), /* @__PURE__ */ jsx("div", {
				className: "flex h-full w-full flex-col",
				children
			})]
		})
	});
	return /* @__PURE__ */ jsxs("div", {
		className: "group peer hidden text-sidebar-foreground text-[17px] md:block",
		"data-state": state,
		"data-collapsible": state === "collapsed" ? collapsible : "",
		"data-variant": variant,
		"data-side": side,
		"data-slot": "sidebar",
		children: [/* @__PURE__ */ jsx("div", {
			"data-slot": "sidebar-gap",
			className: cn("relative w-(--sidebar-width) bg-transparent transition-[width] duration-200 ease-linear", "group-data-[collapsible=offcanvas]:w-0", "group-data-[side=right]:rotate-180", variant === "floating" || variant === "inset" ? "group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4)))]" : "group-data-[collapsible=icon]:w-(--sidebar-width-icon)")
		}), /* @__PURE__ */ jsx("div", {
			"data-slot": "sidebar-container",
			"data-side": side,
			className: cn("fixed inset-y-0 z-10 hidden h-svh w-(--sidebar-width) transition-[left,right,width] duration-200 ease-linear data-[side=left]:left-0 data-[side=left]:group-data-[collapsible=offcanvas]:left-[calc(var(--sidebar-width)*-1)] data-[side=right]:right-0 data-[side=right]:group-data-[collapsible=offcanvas]:right-[calc(var(--sidebar-width)*-1)] md:flex", variant === "floating" || variant === "inset" ? "p-2 group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4))+2px)]" : "group-data-[collapsible=icon]:w-(--sidebar-width-icon) group-data-[side=left]:border-r group-data-[side=right]:border-l", className),
			...props,
			children: /* @__PURE__ */ jsx("div", {
				"data-sidebar": "sidebar",
				"data-slot": "sidebar-inner",
				className: "flex size-full flex-col bg-sidebar group-data-[variant=floating]:rounded-lg group-data-[variant=floating]:shadow-sm group-data-[variant=floating]:ring-1 group-data-[variant=floating]:ring-sidebar-border",
				children
			})
		})]
	});
}
function SidebarHeader({ className, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		"data-slot": "sidebar-header",
		"data-sidebar": "header",
		className: cn("flex flex-col gap-2 p-2", className),
		...props
	});
}
function SidebarFooter({ className, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		"data-slot": "sidebar-footer",
		"data-sidebar": "footer",
		className: cn("flex flex-col gap-2 p-2", className),
		...props
	});
}
function SidebarContent({ className, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		"data-slot": "sidebar-content",
		"data-sidebar": "content",
		className: cn("no-scrollbar flex min-h-0 flex-1 flex-col gap-0 overflow-auto group-data-[collapsible=icon]:overflow-hidden", className),
		...props
	});
}
function SidebarGroup({ className, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		"data-slot": "sidebar-group",
		"data-sidebar": "group",
		className: cn("relative flex w-full min-w-0 flex-col p-2", className),
		...props
	});
}
function SidebarGroupLabel({ className, render, ...props }) {
	return useRender({
		defaultTagName: "div",
		props: mergeProps({ className: cn("flex h-8 shrink-0 items-center rounded-md px-2 text-[17px] font-medium text-sidebar-foreground/70 ring-sidebar-ring outline-hidden transition-[margin,opacity] duration-200 ease-linear group-data-[collapsible=icon]:-mt-8 group-data-[collapsible=icon]:opacity-0 focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0", className) }, props),
		render,
		state: {
			slot: "sidebar-group-label",
			sidebar: "group-label"
		}
	});
}
function SidebarGroupContent({ className, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		"data-slot": "sidebar-group-content",
		"data-sidebar": "group-content",
		className: cn("w-full text-[17px]", className),
		...props
	});
}
function SidebarMenu({ className, ...props }) {
	return /* @__PURE__ */ jsx("ul", {
		"data-slot": "sidebar-menu",
		"data-sidebar": "menu",
		className: cn("flex w-full min-w-0 flex-col gap-0", className),
		...props
	});
}
function SidebarMenuItem({ className, ...props }) {
	return /* @__PURE__ */ jsx("li", {
		"data-slot": "sidebar-menu-item",
		"data-sidebar": "menu-item",
		className: cn("group/menu-item relative", className),
		...props
	});
}
var sidebarMenuButtonVariants = cva("peer/menu-button group/menu-button flex w-full items-center gap-2 overflow-hidden rounded-md p-2 text-left text-[17px] whitespace-nowrap ring-sidebar-ring outline-hidden transition-[width,height,padding] group-has-data-[sidebar=menu-action]/menu-item:pr-8 group-data-[collapsible=icon]:size-8! group-data-[collapsible=icon]:p-2! hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-open:hover:bg-sidebar-accent data-open:hover:text-sidebar-accent-foreground data-active:bg-sidebar-accent data-active:font-medium data-active:text-sidebar-accent-foreground [&_svg]:size-4 [&_svg]:shrink-0 [&>span:last-child]:truncate", {
	variants: {
		variant: {
			default: "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
			outline: "bg-background shadow-[0_0_0_1px_hsl(var(--sidebar-border))] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground hover:shadow-[0_0_0_1px_hsl(var(--sidebar-accent))]"
		},
		size: {
			default: "h-8 text-[17px]",
			sm: "h-7 text-[17px]",
			lg: "h-12 text-[17px] group-data-[collapsible=icon]:p-0!"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
function SidebarMenuButton({ render, isActive = false, variant = "default", size = "default", tooltip, className, ...props }) {
	const { isMobile, state } = useSidebar();
	const comp = useRender({
		defaultTagName: "button",
		props: mergeProps({ className: cn(sidebarMenuButtonVariants({
			variant,
			size
		}), className) }, props),
		render: !tooltip ? render : /* @__PURE__ */ jsx(TooltipTrigger, { render }),
		state: {
			slot: "sidebar-menu-button",
			sidebar: "menu-button",
			size,
			active: isActive
		}
	});
	if (!tooltip) return comp;
	if (typeof tooltip === "string") tooltip = { children: tooltip };
	return /* @__PURE__ */ jsxs(Tooltip$1, { children: [comp, /* @__PURE__ */ jsx(TooltipContent, {
		side: "right",
		align: "center",
		hidden: state !== "collapsed" || isMobile,
		...tooltip
	})] });
}
//#endregion
//#region src/components/app-sidebar.tsx
var items = [
	{
		title: "Messprotokolle",
		url: "/messprotokolle/",
		icon: FileText
	},
	{
		title: "Listen Messwerte",
		url: "/listen-messwerte",
		icon: List
	},
	{
		title: "Listen Nullwerte",
		url: "/listen-nullwerte",
		icon: List
	},
	{
		title: "Messkofferdaten",
		url: "/messkoffer",
		icon: Upload
	}
];
function AppSidebar() {
	const logout = useAuth((state) => state.logout);
	const navigate = useNavigate();
	const handleLogout = async () => {
		await logout();
		navigate({ to: "/login" });
	};
	return /* @__PURE__ */ jsxs(Sidebar, {
		className: "font-narrow",
		children: [
			/* @__PURE__ */ jsx(SidebarHeader, { children: /* @__PURE__ */ jsx("div", {
				className: "flex items-center justify-left p-2",
				children: /* @__PURE__ */ jsx("img", {
					src: logo_rmr_neu_default,
					alt: "RMR Logo",
					className: "h-auto w-full"
				})
			}) }),
			/* @__PURE__ */ jsx(SidebarContent, { children: /* @__PURE__ */ jsxs(SidebarGroup, { children: [/* @__PURE__ */ jsx(SidebarGroupLabel, { children: /* @__PURE__ */ jsx("strong", { children: "DMS-SDM-Datenbank" }) }), /* @__PURE__ */ jsx(SidebarGroupContent, { children: /* @__PURE__ */ jsx(SidebarMenu, { children: items.map((item) => /* @__PURE__ */ jsx(SidebarMenuItem, { children: /* @__PURE__ */ jsxs(SidebarMenuButton, {
				render: /* @__PURE__ */ jsx(Link, {
					to: item.url,
					activeProps: { className: "font-bold" }
				}),
				children: [/* @__PURE__ */ jsx(item.icon, {}), /* @__PURE__ */ jsx("span", { children: item.title })]
			}) }, item.title)) }) })] }) }),
			/* @__PURE__ */ jsx(SidebarFooter, { children: /* @__PURE__ */ jsx(SidebarMenu, { children: /* @__PURE__ */ jsx(SidebarMenuItem, { children: /* @__PURE__ */ jsxs(SidebarMenuButton, {
				onClick: handleLogout,
				children: [/* @__PURE__ */ jsx(LogOut, {}), /* @__PURE__ */ jsx("span", { children: "Abmelden" })]
			}) }) }) })
		]
	});
}
//#endregion
//#region src/styles/app.css?url
var app_default = "/assets/app-sC4ViQDX.css";
//#endregion
//#region src/utils/queryClient.ts
var queryClient = new QueryClient({ defaultOptions: { queries: { staleTime: 1e3 * 60 * 5 } } });
//#endregion
//#region src/utils/seo.ts
var seo = ({ title, description, keywords, image }) => {
	return [
		{ title },
		{
			name: "description",
			content: description
		},
		{
			name: "keywords",
			content: keywords
		},
		{
			name: "twitter:title",
			content: title
		},
		{
			name: "twitter:description",
			content: description
		},
		{
			name: "twitter:creator",
			content: "@tannerlinsley"
		},
		{
			name: "twitter:site",
			content: "@tannerlinsley"
		},
		{
			name: "og:type",
			content: "website"
		},
		{
			name: "og:title",
			content: title
		},
		{
			name: "og:description",
			content: description
		},
		...image ? [
			{
				name: "twitter:image",
				content: image
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "og:image",
				content: image
			}
		] : []
	];
};
//#endregion
//#region src/routes/__root.tsx
var Route$16 = createRootRoute({
	context: () => ({
		queryClient,
		user: null
	}),
	beforeLoad: async ({ location }) => {
		const user = await getUserServerFn();
		const isAuthenticated = !!user;
		if (!isAuthenticated && location.pathname !== "/login") throw redirect({
			to: "/login",
			search: { redirect: location.href }
		});
		if (isAuthenticated && location.pathname === "/login") throw redirect({ to: "/messprotokolle" });
		return { user };
	},
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			...seo({
				title: "RMR Gmbh | DMS SDM PDFs",
				description: "RMR Gmbh | DMS SDM PDFs"
			})
		],
		links: [
			{
				rel: "stylesheet",
				href: app_default
			},
			{
				rel: "apple-touch-icon",
				sizes: "180x180",
				href: "/apple-touch-icon.png"
			},
			{
				rel: "icon",
				type: "image/png",
				sizes: "32x32",
				href: "/favicon-32x32.png"
			},
			{
				rel: "icon",
				type: "image/png",
				sizes: "16x16",
				href: "/favicon-16x16.png"
			},
			{
				rel: "manifest",
				href: "/site.webmanifest",
				color: "#fffff"
			},
			{
				rel: "icon",
				href: "/favicon.ico"
			}
		],
		scripts: [{
			src: "/customScript.js",
			type: "text/javascript"
		}]
	}),
	errorComponent: DefaultCatchBoundary,
	notFoundComponent: () => /* @__PURE__ */ jsx(NotFound, {}),
	shellComponent: RootDocument
});
function RootDocument({ children }) {
	const { user } = Route$16.useRouteContext();
	const setUser = useAuth((state) => state.setUser);
	React$1.useEffect(() => {
		setUser(user?.username || null);
	}, [user, setUser]);
	if (useMatchRoute()({ to: "/login" })) return /* @__PURE__ */ jsxs("html", {
		lang: "de",
		children: [/* @__PURE__ */ jsx("head", {
			title: "RMR PDFs",
			children: /* @__PURE__ */ jsx(HeadContent, {})
		}), /* @__PURE__ */ jsxs("body", { children: [
			/* @__PURE__ */ jsx(QueryClientProvider, {
				client: queryClient,
				children: /* @__PURE__ */ jsx(TooltipProvider, { children })
			}),
			/* @__PURE__ */ jsx(TanStackRouterDevtools, { position: "bottom-right" }),
			/* @__PURE__ */ jsx(Scripts, {})
		] })]
	});
	return /* @__PURE__ */ jsxs("html", {
		lang: "de",
		children: [/* @__PURE__ */ jsx("head", {
			title: "RMR PDFs",
			children: /* @__PURE__ */ jsx(HeadContent, {})
		}), /* @__PURE__ */ jsxs("body", { children: [
			/* @__PURE__ */ jsx(QueryClientProvider, {
				client: queryClient,
				children: /* @__PURE__ */ jsx(TooltipProvider, { children: /* @__PURE__ */ jsxs(SidebarProvider, {
					style: {
						"--sidebar-width": "15rem",
						"--sidebar-width-mobile": "15rem"
					},
					children: [/* @__PURE__ */ jsx(AppSidebar, {}), /* @__PURE__ */ jsx("div", {
						className: "flex flex-col flex-1",
						children: /* @__PURE__ */ jsx("div", {
							className: "flex flex-1 flex-col gap-4 p-4",
							children
						})
					})]
				}) })
			}),
			/* @__PURE__ */ jsx(TanStackRouterDevtools, { position: "bottom-right" }),
			/* @__PURE__ */ jsx(Scripts, {})
		] })]
	});
}
//#endregion
//#region src/routes/redirect.tsx
var Route$15 = createFileRoute("/redirect")({ beforeLoad: () => {
	throw redirect({ to: "/posts" });
} });
//#endregion
//#region src/routes/messkoffer.tsx
var $$splitComponentImporter$10 = () => import("./messkoffer-BQprA9A7.js");
var Route$14 = createFileRoute("/messkoffer")({ component: lazyRouteComponent($$splitComponentImporter$10, "component") });
//#endregion
//#region src/routes/login.tsx
var $$splitComponentImporter$9 = () => import("./login-Bpbc0UjL.js");
var Route$13 = createFileRoute("/login")({ component: lazyRouteComponent($$splitComponentImporter$9, "component") });
//#endregion
//#region src/routes/listen-nullwerte.tsx
var $$splitComponentImporter$8 = () => import("./listen-nullwerte-Br5qkgsT.js");
var Route$12 = createFileRoute("/listen-nullwerte")({ component: lazyRouteComponent($$splitComponentImporter$8, "component") });
//#endregion
//#region src/routes/listen-messwerte.tsx
var $$splitComponentImporter$7 = () => import("./listen-messwerte-BnCg5-8j.js");
var Route$11 = createFileRoute("/listen-messwerte")({ component: lazyRouteComponent($$splitComponentImporter$7, "component") });
//#endregion
//#region src/routes/customScript[.]js.ts
var Route$10 = createFileRoute("/customScript.js")({ server: { handlers: { GET: () => {
	return new Response("console.log(\"Hello from customScript.js!\")", { headers: { "Content-Type": "application/javascript" } });
} } } });
//#endregion
//#region src/routes/_pathlessLayout.tsx
var $$splitComponentImporter$6 = () => import("./_pathlessLayout-P--O7yFI.js");
var Route$9 = createFileRoute("/_pathlessLayout")({ component: lazyRouteComponent($$splitComponentImporter$6, "component") });
//#endregion
//#region src/routes/index.tsx
var Route$8 = createFileRoute("/")({ beforeLoad: () => {
	throw redirect({
		to: "/messprotokolle",
		replace: true
	});
} });
//#endregion
//#region src/routes/users.index.tsx
var $$splitComponentImporter$5 = () => import("./users.index-31Y0xJze.js");
var Route$7 = createFileRoute("/users/")({ component: lazyRouteComponent($$splitComponentImporter$5, "component") });
//#endregion
//#region src/routes/posts.index.tsx
var $$splitComponentImporter$4 = () => import("./posts.index-aM1AuViv.js");
var Route$6 = createFileRoute("/posts/")({ component: lazyRouteComponent($$splitComponentImporter$4, "component") });
//#endregion
//#region src/routes/messprotokolle.index.tsx
var $$splitComponentImporter$3 = () => import("./messprotokolle.index-CXaEp0-Q.js");
var Route$5 = createFileRoute("/messprotokolle/")({ component: lazyRouteComponent($$splitComponentImporter$3, "component") });
//#endregion
//#region src/routes/api/users.ts
var userLoggerMiddleware = createMiddleware().server(async ({ next }) => {
	console.info("In: /users");
	console.info("Request Headers:", getRequestHeaders());
	const result = await next();
	result.response.headers.set("x-users", "true");
	console.info("Out: /users");
	return result;
});
var testParentMiddleware = createMiddleware().server(async ({ next }) => {
	console.info("In: testParentMiddleware");
	const result = await next();
	result.response.headers.set("x-test-parent", "true");
	console.info("Out: testParentMiddleware");
	return result;
});
var testMiddleware = createMiddleware().middleware([testParentMiddleware]).server(async ({ next }) => {
	console.info("In: testMiddleware");
	const result = await next();
	result.response.headers.set("x-test", "true");
	console.info("Out: testMiddleware");
	return result;
});
var Route$4 = createFileRoute("/api/users")({ server: {
	middleware: [testMiddleware, userLoggerMiddleware],
	handlers: { GET: async ({ request }) => {
		console.info("GET /api/users @", request.url);
		console.info("Fetching users from Oracle... @", request.url);
		try {
			const list = (await (await createDbService()).fetchMessungenFromDb(typ, 465)).slice(0, 10);
			return Response.json(list.map((u) => ({
				id: u.id,
				name: u.name,
				email: u.email
			})));
		} catch (err) {
			console.error(err);
			return Response.json({ error: "Failed to fetch from DB" }, { status: 500 });
		}
	} }
} });
//#endregion
//#region src/routes/_pathlessLayout/_nested-layout.tsx
var $$splitComponentImporter$2 = () => import("./_nested-layout-ll_Rvfle.js");
var Route$3 = createFileRoute("/_pathlessLayout/_nested-layout")({ component: lazyRouteComponent($$splitComponentImporter$2, "component") });
//#endregion
//#region src/routes/api/users.$userId.ts
var Route$2 = createFileRoute("/api/users/$userId")({ server: { handlers: { GET: async ({ params, request }) => {
	console.info(`Fetching users by id=${params.userId}... @`, request.url);
	try {
		const res = await fetch(`https://jsonplaceholder.typicode.com/users/${params.userId}`);
		if (!res.ok) throw new Error("Failed to fetch user");
		const user = await res.json();
		return Response.json({
			id: user.id,
			name: user.name,
			email: user.email
		});
	} catch (e) {
		console.error(e);
		return Response.json({ error: "User not found" }, { status: 404 });
	}
} } } });
//#endregion
//#region src/routes/_pathlessLayout/_nested-layout/route-b.tsx
var $$splitComponentImporter$1 = () => import("./route-b-COJNmNrj.js");
var Route$1 = createFileRoute("/_pathlessLayout/_nested-layout/route-b")({ component: lazyRouteComponent($$splitComponentImporter$1, "component") });
//#endregion
//#region src/routes/_pathlessLayout/_nested-layout/route-a.tsx
var $$splitComponentImporter = () => import("./route-a-BgQMvAP-.js");
var Route = createFileRoute("/_pathlessLayout/_nested-layout/route-a")({ component: lazyRouteComponent($$splitComponentImporter, "component") });
//#endregion
//#region src/routeTree.gen.ts
var UsersRoute = Route$17.update({
	id: "/users",
	path: "/users",
	getParentRoute: () => Route$16
});
var RedirectRoute = Route$15.update({
	id: "/redirect",
	path: "/redirect",
	getParentRoute: () => Route$16
});
var MesskofferRoute = Route$14.update({
	id: "/messkoffer",
	path: "/messkoffer",
	getParentRoute: () => Route$16
});
var LoginRoute = Route$13.update({
	id: "/login",
	path: "/login",
	getParentRoute: () => Route$16
});
var ListenNullwerteRoute = Route$12.update({
	id: "/listen-nullwerte",
	path: "/listen-nullwerte",
	getParentRoute: () => Route$16
});
var ListenMesswerteRoute = Route$11.update({
	id: "/listen-messwerte",
	path: "/listen-messwerte",
	getParentRoute: () => Route$16
});
var DeferredRoute = Route$18.update({
	id: "/deferred",
	path: "/deferred",
	getParentRoute: () => Route$16
});
var CustomScriptDotjsRoute = Route$10.update({
	id: "/customScript.js",
	path: "/customScript.js",
	getParentRoute: () => Route$16
});
var PathlessLayoutRoute = Route$9.update({
	id: "/_pathlessLayout",
	getParentRoute: () => Route$16
});
var IndexRoute = Route$8.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$16
});
var UsersIndexRoute = Route$7.update({
	id: "/",
	path: "/",
	getParentRoute: () => UsersRoute
});
var PostsIndexRoute = Route$6.update({
	id: "/posts/",
	path: "/posts/",
	getParentRoute: () => Route$16
});
var MessprotokolleIndexRoute = Route$5.update({
	id: "/messprotokolle/",
	path: "/messprotokolle/",
	getParentRoute: () => Route$16
});
var UsersUserIdRoute = Route$19.update({
	id: "/$userId",
	path: "/$userId",
	getParentRoute: () => UsersRoute
});
var PostsPostIdRoute = Route$20.update({
	id: "/posts/$postId",
	path: "/posts/$postId",
	getParentRoute: () => Route$16
});
var ApiUsersRoute = Route$4.update({
	id: "/api/users",
	path: "/api/users",
	getParentRoute: () => Route$16
});
var PathlessLayoutNestedLayoutRoute = Route$3.update({
	id: "/_nested-layout",
	getParentRoute: () => PathlessLayoutRoute
});
var PostsPostIdDeepRoute = Route$21.update({
	id: "/posts_/$postId/deep",
	path: "/posts/$postId/deep",
	getParentRoute: () => Route$16
});
var ApiUsersUserIdRoute = Route$2.update({
	id: "/$userId",
	path: "/$userId",
	getParentRoute: () => ApiUsersRoute
});
var PathlessLayoutNestedLayoutRouteBRoute = Route$1.update({
	id: "/route-b",
	path: "/route-b",
	getParentRoute: () => PathlessLayoutNestedLayoutRoute
});
var PathlessLayoutNestedLayoutRouteChildren = {
	PathlessLayoutNestedLayoutRouteARoute: Route.update({
		id: "/route-a",
		path: "/route-a",
		getParentRoute: () => PathlessLayoutNestedLayoutRoute
	}),
	PathlessLayoutNestedLayoutRouteBRoute
};
var PathlessLayoutRouteChildren = { PathlessLayoutNestedLayoutRoute: PathlessLayoutNestedLayoutRoute._addFileChildren(PathlessLayoutNestedLayoutRouteChildren) };
var PathlessLayoutRouteWithChildren = PathlessLayoutRoute._addFileChildren(PathlessLayoutRouteChildren);
var UsersRouteChildren = {
	UsersUserIdRoute,
	UsersIndexRoute
};
var UsersRouteWithChildren = UsersRoute._addFileChildren(UsersRouteChildren);
var ApiUsersRouteChildren = { ApiUsersUserIdRoute };
var rootRouteChildren = {
	IndexRoute,
	PathlessLayoutRoute: PathlessLayoutRouteWithChildren,
	CustomScriptDotjsRoute,
	DeferredRoute,
	ListenMesswerteRoute,
	ListenNullwerteRoute,
	LoginRoute,
	MesskofferRoute,
	RedirectRoute,
	UsersRoute: UsersRouteWithChildren,
	ApiUsersRoute: ApiUsersRoute._addFileChildren(ApiUsersRouteChildren),
	PostsPostIdRoute,
	MessprotokolleIndexRoute,
	PostsIndexRoute,
	PostsPostIdDeepRoute
};
var routeTree = Route$16._addFileChildren(rootRouteChildren)._addFileTypes();
//#endregion
//#region src/router.tsx
function getRouter() {
	return createRouter({
		routeTree,
		context: { queryClient },
		defaultPreload: "intent",
		defaultErrorComponent: DefaultCatchBoundary,
		defaultNotFoundComponent: () => /* @__PURE__ */ jsx(NotFound, {}),
		scrollRestoration: true
	});
}

//#endregion
export { getRouter };
