import { Upload } from "lucide-react";
import { useState } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
import { t as Button } from "./button-BMlBZOxl.js";
import { t as Card, n as CardContent, r as CardHeader, i as CardTitle } from "./card-B0Plo5uf.js";
import { t as Input } from "./input-C0W1e0P0.js";

//#region src/routes/messkoffer.tsx?tsr-split=component
function MesskofferPage() {
	return /* @__PURE__ */ jsxs("div", {
		className: "flex flex-col gap-6 p-6 bg-muted/20 min-h-[calc(100vh-4rem)] rounded-xl border",
		children: [/* @__PURE__ */ jsx("h1", {
			className: "text-2xl font-bold mb-4",
			children: "Messkoffer (Demo)"
		}), /* @__PURE__ */ jsx("main", {
			className: "flex flex-col lg:flex-row gap-6",
			children: /* @__PURE__ */ jsxs(Card, {
				className: "shadow-md w-160 flex-none gap-0",
				children: [/* @__PURE__ */ jsx(CardHeader, {
					className: "py-4 border-b mb-4",
					children: /* @__PURE__ */ jsx(CardTitle, {
						className: "text-xl",
						children: "Datei mit Messkofferdaten importieren"
					})
				}), /* @__PURE__ */ jsx(CardContent, {
					className: "pt-2 flex flex-row items-start justify-center gap-8 font-narrow",
					children: /* @__PURE__ */ jsx(MesskofferDateiUpload, {})
				})]
			})
		})]
	});
}
function MesskofferDateiUpload() {
	const [file, setFile] = useState(null);
	const handleFileChange = (event) => {
		const selectedFile = event.target.files?.[0];
		if (selectedFile) if (selectedFile.name.toLowerCase().endsWith(".txt")) {
			setFile(selectedFile);
			console.log("Messkoffer-Datei ausgewählt:", selectedFile.name);
		} else {
			alert("Bitte wählen Sie eine .txt Datei aus.");
			event.target.value = "";
			setFile(null);
		}
	};
	const handleUpload = () => {
		if (!file) return;
		console.log("Uploading file:", file.name);
		alert(`Datei "${file.name}" wird hochgeladen... -- danach folgt eine Plausibilitätsprüfung.`);
	};
	return /* @__PURE__ */ jsxs("div", {
		className: "flex flex-col gap-3 w-full max-w-md",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "flex flex-col gap-2",
			children: [/* @__PURE__ */ jsx("label", {
				htmlFor: "messkoffer-upload",
				className: "text-[17px] font-medium",
				children: "Messkoffer-Datei auswählen (.txt)"
			}), /* @__PURE__ */ jsx(Input, {
				id: "messkoffer-upload",
				type: "file",
				accept: ".txt",
				onChange: handleFileChange,
				className: "cursor-pointer text-[17px]"
			})]
		}), file && /* @__PURE__ */ jsxs("div", {
			className: "flex flex-col gap-3",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "text-[17px] text-muted-foreground",
				children: [
					"Ausgewählt:",
					" ",
					/* @__PURE__ */ jsx("span", {
						className: "font-semibold text-foreground",
						children: file.name
					})
				]
			}), /* @__PURE__ */ jsxs(Button, {
				onClick: handleUpload,
				className: "text-[17px] w-full",
				children: [/* @__PURE__ */ jsx(Upload, { className: "mr-2 h-4 w-4" }), "Upload"]
			})]
		})]
	});
}

//#endregion
export { MesskofferPage as component };
