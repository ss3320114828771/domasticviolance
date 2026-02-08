export default function SocialButtons() {
  const socials = [
    { name: "YouTube", color: "bg-red-600", link: "https://youtube.com" },
    { name: "WhatsApp", color: "bg-green-600", link: "https://whatsapp.com" },
    { name: "Facebook", color: "bg-blue-600", link: "https://facebook.com" },
    { name: "GitHub", color: "bg-slate-800", link: "https://github.com" },
    { name: "Twitter", color: "bg-sky-500", link: "https://twitter.com" },
  ];

  return (
    <div className="flex flex-wrap justify-center gap-6 py-10">
      {socials.map((social) => (
        <a
          key={social.name}
          href={social.link}
          target="_blank"
          className={`${social.color} px-6 py-4 rounded-xl font-bold flex items-center gap-2 transform transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)] active:scale-95`}
        >
          {social.name}
        </a>
      ))}
    </div>
  );
}