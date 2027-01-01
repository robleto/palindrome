import type { Metadata } from "next";
import "./globals.css";
import Footer from "./components/Footer"; // Import the Footer component

// Import the Saira Condensed font
import { Saira_Condensed } from "next/font/google";
import GoogleAnalytics from "./GoogleAnalytics";

const sairaCondensed = Saira_Condensed({
	subsets: ["latin"],
	weight: ["400", "500", "600", "700", "800", "900"], // Choose the weights you need
});

const title = "Is Today a Palindrome?";
const description = "Check if today's date is a palindrome.";

export const metadata: Metadata = {
	// Makes the share image URL absolute, which social platforms require.
	metadataBase: new URL("https://palindrome.today"),
	title,
	description,
	// The image itself comes from app/opengraph-image.png.
	openGraph: {
		title,
		description,
		url: "/",
		siteName: title,
		type: "website",
	},
	twitter: {
		card: "summary_large_image",
		title,
		description,
	},
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en" className={sairaCondensed.className}>
			<body>
				<GoogleAnalytics />
				<div className="w-full h-full flex flex-col overflow-auto">
					<div className="flex-1 flex min-h-screen flex-col">
						{children}
					</div>
					<Footer />
				</div>
			</body>
		</html>
	);
}
