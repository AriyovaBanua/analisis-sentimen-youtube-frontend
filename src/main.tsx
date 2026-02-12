import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { BarChart3 } from "lucide-react";
import App from "./App.tsx";
import "./index.css";

function setFaviconFromComponent() {
	try {
		const svg = renderToStaticMarkup(
			<BarChart3 width={24} height={24} stroke="currentColor" />
		);
		const svgWithNs = svg.includes("xmlns=")
			? svg
			: svg.replace("<svg", "<svg xmlns=\"http://www.w3.org/2000/svg\"");
		const encoded = encodeURIComponent(svgWithNs);
		const url = `data:image/svg+xml,${encoded}`;

		let link = document.querySelector("link[rel~='icon']") as HTMLLinkElement | null;
		if (!link) {
			link = document.createElement("link");
			link.rel = "icon";
			document.head.appendChild(link);
		}
		link.href = url;
	} catch (e) {
		// fallback: do nothing
		// console.warn('Failed to set favicon from component', e);
	}
}

setFaviconFromComponent();

createRoot(document.getElementById("root")!).render(<App />);
