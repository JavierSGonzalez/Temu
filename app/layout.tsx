import "./globals.css";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body> 
        <div className=" h-15 bg-orange-400">
          <h1 className="text-3xl font-bold underline justify-center bg-orange-400">Temu</h1>
          <div className="flex justify-around justify-items-center">
            <h1><a href="">Home</a> </h1>
            <h1>Trending </h1>
            <h1>Contact Us </h1>
            <h1>Blog </h1>
          </div>
        </div>
        {children}
      </body>
    </html>
  );
}
