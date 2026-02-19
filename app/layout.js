import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
export default function RootLayout({ children }) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className="bg-[#0f212e]">
                <Header />
                <main>{children}</main>
                <Footer />
            </body>
        </html>
    );
}