import { TanStackDevtools } from "@tanstack/react-devtools";
import {
	createRootRoute,
	HeadContent,
	ScriptOnce,
	Scripts,
} from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import profilePicture from "../assets/picture/1795700600211.jpg";
import ThemeToggle from "../components/ThemeToggle";
import type { FooterLinkItem, HeaderNavItem } from "../shared";
import { Footer, Header } from "../shared";
import appCss from "../styles.css?url";

const HEADER_NAVIGATION = [
	{
		label: "Home",
		href: "/",
	},
	{
		label: "About",
		href: "/about",
	},
	{
		label: "Blog",
		href: "/blog",
	},
	{
		label: "Docs",
		items: [
			{
				label: "TanStack Start",
				href: "https://tanstack.com/start/latest/docs/framework/react/overview",
			},
			{
				label: "TanStack Router",
				href: "https://tanstack.com/router/latest/docs/framework/react/overview",
			},
		],
	},
] satisfies readonly HeaderNavItem[];

const FOOTER_LINKS = [
	{
		label: "Email",
		href: "mailto:rafaelhgreco888@gmail.com",
		icon: "email",
	},
	{
		label: "LinkedIn",
		href: "https://www.linkedin.com/in/rafaelhgreco",
		icon: "linkedin",
	},
	{
		label: "GitHub",
		href: "https://github.com/rafaelhgreco",
		icon: "github",
	},
] satisfies readonly FooterLinkItem[];

const FOOTER_PHRASES = [
	"Building thoughtful interfaces, one detail at a time.",
	"Simple ideas, carefully crafted.",
	"Always learning, always shipping.",
	"Code, design, and everything in between.",
];

const THEME_STORAGE_KEY = "theme-mode";

const THEME_INIT_SCRIPT = `(function(){try{var stored=null;try{stored=window.localStorage.getItem('${THEME_STORAGE_KEY}')}catch(e){}var mode=(stored==='light'||stored==='dark'||stored==='auto')?stored:'light';var prefersDark=window.matchMedia('(prefers-color-scheme: dark)').matches;var resolved=mode==='auto'?(prefersDark?'dark':'light'):mode;var root=document.documentElement;root.classList.remove('light','dark');root.classList.add(resolved);if(mode==='auto'){root.removeAttribute('data-theme')}else{root.setAttribute('data-theme',mode)}root.style.colorScheme=resolved;}catch(e){}})();`;

export const Route = createRootRoute({
	head: () => ({
		meta: [
			{
				charSet: "utf-8",
			},
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1",
			},
			{
				title: "Rafael Henrique",
			},
		],
		links: [
			{
				rel: "icon",
				type: "image/jpeg",
				href: profilePicture,
			},
			{
				rel: "apple-touch-icon",
				href: profilePicture,
			},
			{
				rel: "stylesheet",
				href: appCss,
			},
		],
	}),
	shellComponent: RootDocument,
});

function RootDocument({ children }: { children: React.ReactNode }) {
	return (
		<html
			lang="en"
			data-theme="light"
			className="light"
			suppressHydrationWarning
		>
			<head>
				<ScriptOnce>{THEME_INIT_SCRIPT}</ScriptOnce>
				<HeadContent />
			</head>
			<body className="font-sans [overflow-wrap:anywhere] antialiased selection:bg-link/25">
				<Header
					title="Rafael Henrique"
					navigation={HEADER_NAVIGATION}
					actions={<ThemeToggle />}
				/>
				{children}
				<Footer links={FOOTER_LINKS} phrases={FOOTER_PHRASES} />
				<TanStackDevtools
					config={{
						position: "bottom-right",
					}}
					plugins={[
						{
							name: "Tanstack Router",
							render: <TanStackRouterDevtoolsPanel />,
						},
					]}
				/>
				<Scripts />
			</body>
		</html>
	);
}
