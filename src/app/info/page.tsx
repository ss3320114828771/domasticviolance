"use client";

export default function InfoPage() {
  const resourceCategories = [
    {
      title: "Immediate Safety",
      color: "from-rose-600 to-orange-600",
      items: ["Emergency Housing", "Safety Planning", "Local Shelters", "Anonymous Hotlines"],
    },
    {
      title: "Legal Guidance",
      color: "from-blue-600 to-indigo-600",
      items: ["Restraining Orders", "Child Custody Laws", "Reporting Abuse", "Pro-bono Lawyers"],
    },
    {
      title: "Healing & Recovery",
      color: "from-emerald-600 to-teal-600",
      items: ["Trauma Counseling", "Support Groups", "Financial Independence", "Self-Care Tools"],
    },
  ];

  return (
    <div className="min-h-screen px-6 py-16 md:px-12">
      {/* Header section with advanced gradient motion */}
      <section className="max-w-4xl mx-auto text-center mb-20">
        <span className="text-rose-500 font-bold tracking-[0.3em] uppercase text-sm">Educational Portal</span>
        <h2 className="text-4xl md:text-6xl font-black mt-4 mb-6 bg-gradient-to-b from-white to-slate-500 bg-clip-text text-transparent">
          Resources & Rights
        </h2>
        <div className="h-1 w-24 bg-rose-500 mx-auto rounded-full mb-8 shadow-[0_0_15px_rgba(225,29,72,0.8)]" />
      </section>

      {/* Resource Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
        {resourceCategories.map((cat, idx) => (
          <div 
            key={idx} 
            className="group relative p-[1px] rounded-[2.5rem] overflow-hidden bg-gradient-to-b from-white/20 to-transparent hover:from-rose-500/50 transition-all duration-500"
          >
            <div className="bg-slate-950 p-8 rounded-[2.5rem] h-full">
              <div className={`w-12 h-12 rounded-2xl mb-6 bg-gradient-to-br ${cat.color} flex items-center justify-center shadow-lg transform group-hover:rotate-12 transition-transform`} />
              <h3 className="text-2xl font-bold mb-6 text-white">{cat.title}</h3>
              <ul className="space-y-4">
                {cat.items.map((item, i) => (
                  <li key={i} className="flex items-center text-slate-400 group-hover:text-slate-200 transition-colors">
                    <span className="mr-3 text-rose-500">→</span> {item}
                  </li>
                ))}
              </ul>
              <button className="mt-8 w-full py-3 border border-white/10 rounded-xl hover:bg-white hover:text-black transition-all font-semibold">
                Access List
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Informational Hero: The Cycle of Violence */}
      <section className="max-w-7xl mx-auto bg-white/5 rounded-[3rem] p-8 md:p-16 border border-white/10 relative overflow-hidden">
        <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-gradient-to-l from-rose-500/5 to-transparent" />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-3xl font-bold mb-6 text-white leading-tight">
              Why Violence Increases in <br /> 
              <span className="text-rose-500 italic">Isolated Environments?</span>
            </h3>
            <div className="space-y-6 text-slate-300">
              <p>
                Research shows that domestic violence spikes when victims are isolated from support networks. 
                Abusers often use digital monitoring and financial control to maintain this isolation.
              </p>
              <blockquote className="border-l-4 border-rose-500 pl-6 italic text-lg py-2">
                "Understanding the signs of gaslighting and emotional manipulation is the first step toward reclaiming your life."
              </blockquote>
            </div>
          </div>
          
          <div className="relative group">
            <img 
              src="/n2.jpeg" 
              alt="Community Support" 
              className="rounded-3xl shadow-2xl grayscale group-hover:grayscale-0 transition-all duration-1000"
            />
            {/* Overlay tag */}
            <div className="absolute -bottom-6 -left-6 bg-amber-400 text-black p-6 rounded-2xl shadow-xl transform group-hover:-translate-y-2 transition-transform">
              <p className="font-black text-2xl">24/7</p>
              <p className="text-xs font-bold uppercase">Support Available</p>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Support Section */}
      <div className="max-w-7xl mx-auto mt-24 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="rounded-3xl overflow-hidden h-64 border border-white/10">
          <img src="/n1.jpeg" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" alt="Support" />
        </div>
        <div className="rounded-3xl overflow-hidden h-64 border border-white/10">
          <img src="/ne.jpeg" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" alt="Healing" />
        </div>
      </div>
    </div>
  );
}