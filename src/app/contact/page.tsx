"use client";
import SocialButtons from "@/components/SocialButtons";

export default function ContactPage() {
  return (
    <div className="min-h-screen px-6 py-16 md:px-12 lg:px-24">
      {/* Header Section */}
      <div className="max-w-4xl mx-auto text-center mb-16">
        <h2 className="text-4xl md:text-6xl font-extrabold mb-6 bg-gradient-to-r from-amber-400 via-rose-500 to-purple-600 bg-clip-text text-transparent">
          Get in Touch
        </h2>
        <p className="text-slate-300 text-lg">
          Whether you need support, want to volunteer, or need directions to our safe centers—we are here for you 24/7.
        </p>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* Contact Form Section */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 md:p-12 rounded-[2rem] shadow-2xl relative overflow-hidden group">
          {/* Animated background blob */}
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-rose-600/10 rounded-full blur-[80px] group-hover:bg-rose-600/20 transition-all duration-700" />
          
          <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
            <span className="w-8 h-1 bg-rose-500 rounded-full" />
            Send a Message
          </h3>

          <form className="space-y-6 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm text-slate-400 ml-1">Full Name</label>
                <input type="text" placeholder="hafiz sajid syed" className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-rose-500/50 transition-all" />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-slate-400 ml-1">Email Address</label>
                <input type="email" placeholder="sajidsyedhafizsajidsyed@gmail.com" className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-rose-500/50 transition-all" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm text-slate-400 ml-1">Subject</label>
              <select className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-rose-500/50 transition-all appearance-none">
                <option>Request Help</option>
                <option>Volunteer Inquiry</option>
                <option>Media/Press</option>
                <option>General Question</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm text-slate-400 ml-1">Message</label>
              <textarea rows={4} placeholder="How can we help you?" className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-rose-500/50 transition-all" />
            </div>

            <button className="w-full py-4 bg-gradient-to-r from-rose-600 to-purple-600 rounded-xl font-bold text-white hover:opacity-90 transition-all transform hover:scale-[1.02] active:scale-95 shadow-lg shadow-rose-900/20">
              Send Message
            </button>
          </form>
        </div>

        {/* Directions & Info Section */}
        <div className="flex flex-col gap-8">
          {/* Visual Map/Direction Card */}
          <div className="bg-slate-900 rounded-[2rem] border border-white/10 overflow-hidden relative h-64 group">
            <img src="/ne.jpeg" alt="Location Map" className="w-full h-full object-cover opacity-50 group-hover:scale-110 transition-transform duration-1000" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent" />
            <div className="absolute bottom-6 left-6">
              <h4 className="text-xl font-bold text-white">Main Support Center</h4>
              <p className="text-slate-300 text-sm">sajidsyed compaign against domastic violance </p>
            </div>
            <div className="absolute top-6 right-6">
               <div className="bg-rose-600 text-[10px] font-bold px-3 py-1 rounded-full animate-bounce">OPEN 24/7</div>
            </div>
          </div>

          {/* Quick Contact Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all">
              <p className="text-rose-400 text-xs font-bold uppercase mb-2">Call Us</p>
              <p className="text-white font-semibold">+1 (555) 000-HELP</p>
            </div>
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all">
              <p className="text-amber-400 text-xs font-bold uppercase mb-2">Email Us</p>
              <p className="text-white font-semibold">support@safehaven.org</p>
            </div>
          </div>

          {/* Integrated Social Section */}
          <div className="mt-auto">
            <h4 className="text-center text-slate-400 text-sm font-medium mb-2 uppercase tracking-widest">Connect Globally</h4>
            <SocialButtons />
          </div>
        </div>
      </div>
      
      {/* Bottom Visual Element */}
      <div className="mt-20 opacity-30 grayscale hover:grayscale-0 transition-all duration-700">
        <img src="/n2.jpeg" alt="Community" className="w-full h-32 object-cover rounded-full border-x-8 border-rose-500/50" />
      </div>
    </div>
  );
}