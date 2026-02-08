"use client";

export default function AboutPage() {
  const statistics = [
    { label: "Global Impact", value: "1 in 3", desc: "Women experience physical or sexual violence in their lifetime." },
    { label: "Reporting Gap", value: "40%", desc: "Of victims seek help, highlighting the need for safer reporting." },
    { label: "Society Cost", value: "High", desc: "The psychological and economic impact affects generations." },
  ];

  return (
    <div className="min-h-screen px-6 py-16 md:px-12">
      {/* Header Section */}
      <section className="max-w-4xl mx-auto text-center mb-20">
        <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-rose-400 via-fuchsia-500 to-indigo-500 bg-clip-text text-transparent">
          Understanding the Crisis
        </h2>
        <p className="text-lg text-slate-300 leading-relaxed">
          Domestic violence is not a private matter; it is a global health crisis that thrives in silence. 
          Our mission is to provide the light needed to break the cycle of abuse through awareness and action.
        </p>
      </section>

      {/* Grid Content: The "Why" */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
        <div className="relative group rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
          <img 
            src="/n1.jpeg" 
            alt="Awareness" 
            className="w-full h-[400px] object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
        </div>

        <div className="space-y-6">
          <h3 className="text-3xl font-bold text-rose-400">Why it is Increasing?</h3>
          <p className="text-slate-300 text-lg">
            Modern societal shifts have unfortunately led to an increase in reported cases. Key factors include:
          </p>
          <ul className="space-y-4">
            {[
              "Economic instability and financial stress within households.",
              "Lack of accessible mental health resources and counseling.",
              "Digital harassment and isolation in the modern age.",
              "Cultural taboos that prevent victims from seeking early intervention."
            ].map((item, index) => (
              <li key={index} className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-rose-500/50 transition-colors">
                <span className="text-rose-500 font-bold">0{index + 1}.</span>
                <span className="text-slate-200">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Advanced Statistics Section (Poly-featured) */}
      <section className="max-w-7xl mx-auto mb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {statistics.map((stat, i) => (
            <div 
              key={i} 
              className="relative p-8 rounded-3xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 backdrop-blur-md overflow-hidden group"
            >
              {/* Motion Background Element */}
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-rose-600/20 rounded-full blur-3xl group-hover:bg-rose-600/40 transition-all" />
              
              <h4 className="text-5xl font-black text-white mb-2">{stat.value}</h4>
              <p className="text-rose-400 font-bold uppercase tracking-widest text-sm mb-4">{stat.label}</p>
              <p className="text-slate-400 text-sm leading-relaxed">{stat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Image Gallery Callout */}
      <section className="max-w-7xl mx-auto text-center py-16 border-y border-white/10">
        <h3 className="text-2xl font-bold text-white mb-8">Our Advocacy in Action</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <img src="/n2.jpeg" alt="Campaign 2" className="rounded-2xl h-40 w-full object-cover hover:opacity-80 transition-opacity cursor-crosshair" />
          <img src="/ne.jpeg" alt="Campaign 3" className="rounded-2xl h-40 w-full object-cover hover:opacity-80 transition-opacity cursor-crosshair" />
          <div className="hidden md:block bg-rose-600 rounded-2xl flex items-center justify-center p-4">
             <p className="font-bold text-white italic">"Silence is the abuser's best friend."</p>
          </div>
          <div className="bg-amber-500 rounded-2xl flex items-center justify-center p-4">
             <p className="font-bold text-black uppercase text-xs tracking-tighter">Join the movement</p>
          </div>
        </div>
      </section>
    </div>
  );
}