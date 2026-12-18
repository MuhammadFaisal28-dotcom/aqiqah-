import "./globals.css";
import invitationConfig from "../../config/invitation.config";

export const metadata = {
  title: `${invitationConfig.title} — ${invitationConfig.childName}`,
  description: `Undangan Digital ${invitationConfig.eventType} ${invitationConfig.childName}. ${invitationConfig.event.fullDateText}, Pukul ${invitationConfig.event.timeDisplay} di ${invitationConfig.location.address}.`,
  openGraph: {
    title: `${invitationConfig.title} — ${invitationConfig.childName}`,
    description: `Dengan penuh rasa syukur, kami mengundang Bapak/Ibu untuk hadir dalam acara ${invitationConfig.eventType} ${invitationConfig.childName} pada ${invitationConfig.event.fullDateText}, Pukul ${invitationConfig.event.timeDisplay}.`,
    type: "website",
    locale: "id_ID",
    images: [
      {
        url: invitationConfig.media.ogImage,
        width: 1024,
        height: 731,
        alt: `${invitationConfig.title} ${invitationConfig.childName}`,
      },
    ],
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#7A036A",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,600&family=Great+Vibes&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
