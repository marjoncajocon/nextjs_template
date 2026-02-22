//import "./globals.css";
import './plugin/icon/css/all.css';
import './plugin/bs/css/bootstrap.css';


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
