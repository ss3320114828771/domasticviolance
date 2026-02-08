import SocialButtons from "@/components/SocialButtons";

export default function Home() {
  return (
    <div className="px-6 md:px-12 py-12">
      {/* Hero Section */}
      <section className="max-w-6xl mx-auto text-center py-20">
        <h2 className="text-5xl md:text-7xl font-extrabold mb-6 animate-gradient-text bg-gradient-to-r from-rose-500 via-amber-400 to-rose-500 bg-[length:200%_auto] bg-clip-text text-transparent">
          Stand Against Silence
        </h2>
        <p className="text-xl text-slate-300 max-w-2xl mx-auto mb-10">
          Domestic violence is a rising shadow in our society. It’s time to educate, protect, and heal.
        </p>
        
        <div className="flex flex-wrap justify-center gap-4">
          <button className="px-8 py-4 bg-rose-600 rounded-full font-bold hover:scale-105 transition-transform shadow-[0_0_20px_rgba(225,29,72,0.4)]">
            Get Immediate Help
          </button>
          <button className="px-8 py-4 border border-white/20 rounded-full font-bold backdrop-blur-sm hover:bg-white/10 transition-all">
            Learn More
          </button>
        </div>
      </section>

      {/* Image Gallery Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto mb-20">
        {['n1.jpeg', 'n2.jpeg', 'n3.jpeg'].map((img, i) => (
          <div key={i} className="group relative overflow-hidden rounded-3xl border border-white/10 aspect-video">
            <img src={`/${img}`} alt="Campaign" className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
          </div>
        ))}
      </section>

      <SocialButtons />
    </div>
  );
}