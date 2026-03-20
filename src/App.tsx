import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Setting a static target date ~12 days from now for demonstration purposes
const TARGET_DATE = new Date(Date.now() + (12 * 24 * 60 * 60 * 1000) + (8 * 60 * 60 * 1000) + (42 * 60 * 1000) + (15 * 1000)).getTime();

function App() {
  const [timeLeft, setTimeLeft] = useState({
    days: 12,
    hours: 8,
    minutes: 42,
    seconds: 15
  });

  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    
    try {
      // Send waitlist signup to Formspree
      const response = await fetch("https://formspree.io/f/mvzwywpk", {
        method: "POST",
        headers: {
          "Accept": "application/json",
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email: email })
      });
      
      if (response.ok) {
        setShowModal(true);
        setEmail('');
      } else {
        console.warn("Formspree rejected the request.");
        setShowModal(true);
        setEmail('');
      }
    } catch (error) {
      console.error("Submission failed.", error);
      setShowModal(true);
      setEmail('');
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = TARGET_DATE - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      } else {
        clearInterval(interval);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatTime = (time: number) => time.toString().padStart(2, '0');

  return (
    <>
      {/* Refresh Animation: Navbar slides down */}
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="fixed top-0 w-full z-50 bg-black/40 backdrop-blur-xl border-b border-white/10"
      >
        <div className="flex justify-between items-center px-8 py-6 max-w-screen-2xl mx-auto">
          <div className="text-2xl font-black tracking-tighter text-white dark:text-white uppercase font-headline">MONOLITH</div>
          <div className="hidden md:flex items-center gap-12">
            <a className="font-headline font-bold tracking-tight uppercase text-sm text-[#ABABAB] hover:text-white transition-colors" href="#">About</a>
            <a className="font-headline font-bold tracking-tight uppercase text-sm text-[#ABABAB] hover:text-white transition-colors" href="#">For Developers</a>
            <a className="font-headline font-bold tracking-tight uppercase text-sm text-white border-b border-white pb-1" href="#">Waitlist</a>
          </div>
          <button className="bg-primary text-on-primary px-6 py-2 font-headline font-bold tracking-tight uppercase text-sm hover:opacity-90 active:scale-95 transition-all duration-200">
            Join Waitlist
          </button>
        </div>
      </motion.nav>
      
      <main>
        {/* Hero Section */}
        <section className="relative px-8 pt-32 pb-24 md:pt-40 md:pb-32 flex items-center overflow-hidden bg-black min-h-screen">
          <div className="grid-bg-animated absolute inset-0 opacity-50"></div>
          
          <div className="max-w-screen-2xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative">
            
            {/* Left Content Column (Refresh Animation: Slides in from left) */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="flex flex-col items-start text-left max-w-2xl"
            >
              
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-8">
                <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
                <span className="font-label text-xs tracking-widest uppercase text-white/80">Early Waitlist Open</span>
              </div>
              
              <h1 className="font-headline font-extrabold text-5xl md:text-7xl lg:text-8xl tracking-tighter leading-[1] text-white mb-8">
                Get your game <br className="hidden lg:block"/> discovered. <br className="hidden lg:block"/> <span className="text-gradient">Keep 87%.</span>
              </h1>
              
              <p className="font-body text-lg md:text-xl text-on-surface-variant mb-12 leading-relaxed">
                A creator-first game store built for indie developers. Join the early waitlist for launch access, featured placement, and early updates.
              </p>
              
              {/* Form & CTA */}
              <div className="w-full max-w-md mb-8">
                <form className="flex flex-col sm:flex-row gap-2" onSubmit={handleSubscribe}>
                  <input 
                    className="flex-1 bg-surface-container-lowest border border-outline-variant px-6 py-4 text-white focus:outline-none focus:border-outline transition-colors font-body rounded-sm disabled:opacity-50" 
                    placeholder="Email address" 
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={isSubmitting}
                    required
                  />
                  <button 
                    className="bg-primary text-on-primary px-8 py-4 font-headline font-bold tracking-tight uppercase text-sm hover:bg-secondary-fixed transition-colors rounded-sm whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed" 
                    type="submit"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Joining...' : 'Join Waitlist'}
                  </button>
                </form>
              </div>
              
              <p className="font-label text-xs tracking-wide text-secondary-fixed-dim mb-12">
                Only the first 10 developers will be featured at launch.
              </p>
              
              {/* Countdown (inline left aligned) */}
              <div>
                <p className="font-headline font-bold text-xs tracking-widest uppercase text-tertiary-fixed mb-4">Early access opens in</p>
                <div className="flex gap-6 md:gap-8">
                  <div className="flex flex-col items-start">
                    <span className="font-headline font-bold text-3xl md:text-4xl text-white">{formatTime(timeLeft.days)}</span>
                    <span className="font-label text-[10px] uppercase tracking-widest opacity-50">Days</span>
                  </div>
                  <div className="flex flex-col items-start">
                    <span className="font-headline font-bold text-3xl md:text-4xl text-white">{formatTime(timeLeft.hours)}</span>
                    <span className="font-label text-[10px] uppercase tracking-widest opacity-50">Hours</span>
                  </div>
                  <div className="flex flex-col items-start">
                    <span className="font-headline font-bold text-3xl md:text-4xl text-white">{formatTime(timeLeft.minutes)}</span>
                    <span className="font-label text-[10px] uppercase tracking-widest opacity-50">Mins</span>
                  </div>
                  <div className="flex flex-col items-start">
                    <span className="font-headline font-bold text-3xl md:text-4xl text-white">{formatTime(timeLeft.seconds)}</span>
                    <span className="font-label text-[10px] uppercase tracking-widest opacity-50">Secs</span>
                  </div>
                </div>
              </div>

            </motion.div>
            
            {/* Right Image Column (Refresh Animation: Fades and scales in) */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
              className="relative w-full h-[400px] lg:h-[700px] flex items-center justify-center mt-16 lg:mt-0"
            >
              {/* Background glow behind image */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-white/10 rounded-full blur-[100px] mix-blend-screen pointer-events-none"></div>
              
              {/* Thin orbital lines */}
              <div className="absolute w-[120%] h-[120%] md:w-[140%] md:h-[140%] border-[0.5px] border-white/5 rounded-full overflow-hidden top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
              <div className="absolute w-[90%] h-[90%] md:w-[100%] md:h-[100%] border-[0.5px] border-white/5 rounded-full overflow-hidden top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
              
              {/* 3D Asset */}
              <div className="w-full h-full animate-float">
                <img src="/hero-asset.png" alt="Abstract 3D Glass Object" className="w-full h-full object-contain mix-blend-screen animate-sway drop-shadow-2xl" />
              </div>
            </motion.div>

          </div>
        </section>
        
        {/* Value Section (Bento Inspired Grid) */}
        <section className="px-8 py-24 bg-surface">
          <div className="max-w-screen-2xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Block 1 - Scroll Reveal: Fade up */}
              <motion.div 
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: 0 }}
                className="bg-surface-container-low border border-white/5 flex flex-col justify-start min-h-[460px] rounded-sm group"
              >
                {/* Visual Header */}
                <div className="h-64 w-full relative border-b border-white/5 bg-[#0f0f0f] overflow-hidden flex items-center justify-center rounded-t-sm">
                   {/* Background Gradient */}
                   <div className="absolute w-full h-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05)_0%,transparent_100%)]"></div>
                   
                   {/* Central Graphic: Glass Eye */}
                   <div className="relative w-28 h-28 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl flex items-center justify-center shadow-2xl z-10">
                     <span className="material-symbols-outlined text-6xl text-white/80" style={{ fontVariationSettings: "'wght' 200" }}>visibility</span>
                     <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent rounded-b-full"></div>
                   </div>
                   
                   {/* Abstract Radar Rings */}
                   <div className="absolute w-48 h-48 rounded-full border border-white/5 group-hover:scale-105 transition-transform duration-1000"></div>
                   <div className="absolute w-72 h-72 rounded-full border border-white/5 group-hover:scale-105 transition-transform duration-1000 delay-75"></div>
                   <div className="absolute w-96 h-96 rounded-full border border-white/5 group-hover:scale-105 transition-transform duration-1000 delay-150"></div>
                </div>
                
                <div className="p-10 md:p-12">
                  <h3 className="font-headline font-bold text-2xl text-white mb-4">More visibility</h3>
                  <p className="font-body text-on-surface-variant leading-relaxed">
                    Help your game get discovered with a platform built to spotlight creators, not bury them.
                  </p>
                </div>
              </motion.div>
              
              {/* Block 2 - Scroll Reveal: Fade up */}
              <motion.div 
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-surface-container-low border border-white/5 flex flex-col justify-start min-h-[460px] rounded-sm group"
              >
                {/* Visual Header */}
                <div className="h-64 w-full relative border-b border-white/5 bg-[#0f0f0f] overflow-hidden flex items-center justify-center rounded-t-sm">
                   <div className="absolute w-full h-full bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.06)_0%,transparent_100%)]"></div>
                   
                   {/* Massive Typography Graphic */}
                   <div className="relative flex items-center justify-center group-hover:scale-105 transition-transform duration-1000">
                     <div className="font-headline font-black text-[120px] leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/10">
                       87<span className="text-7xl absolute top-4">%</span>
                     </div>
                     
                     {/* Frosted Glass Overlay */}
                     <div className="absolute bottom-6 -left-12 -right-12 h-14 bg-white/5 backdrop-blur-md border border-white/10 rounded-sm transform -rotate-3 z-10 flex items-center px-6 shadow-2xl">
                        <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.8)]"></div>
                        <span className="ml-4 font-label text-[10px] tracking-[0.2em] uppercase text-white/90">Creator Share</span>
                     </div>
                   </div>
                </div>
                
                <div className="p-10 md:p-12">
                  <h3 className="font-headline font-bold text-2xl text-white mb-4">Keep 87%</h3>
                  <p className="font-body text-on-surface-variant leading-relaxed">
                    A fair revenue model designed to let developers keep more of what they earn.
                  </p>
                </div>
              </motion.div>
              
              {/* Block 3 - Scroll Reveal: Fade up */}
              <motion.div 
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="bg-surface-container-low border border-white/5 flex flex-col justify-start min-h-[460px] rounded-sm group"
              >
                {/* Visual Header */}
                <div className="h-64 w-full relative border-b border-white/5 bg-[#0f0f0f] overflow-hidden flex items-center justify-center rounded-t-sm">
                   {/* Diagonal tech grid */}
                   <div className="absolute inset-0" style={{ backgroundImage: "linear-gradient(45deg, rgba(255,255,255,0.03) 25%, transparent 25%, transparent 50%, rgba(255,255,255,0.03) 50%, rgba(255,255,255,0.03) 75%, transparent 75%, transparent)", backgroundSize: "24px 24px" }}></div>
                   <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-transparent to-transparent"></div>
                   
                   {/* Central Graphic: Glass Box */}
                   <div className="relative w-36 h-36 flex items-center justify-center transform -rotate-6 group-hover:rotate-0 transition-transform duration-700">
                     <div className="absolute inset-0 bg-white/5 border border-white/10 rounded-3xl backdrop-blur-md shadow-2xl z-10"></div>
                     <div className="absolute inset-3 bg-gradient-to-br from-white/10 to-transparent border border-white/10 rounded-2xl z-10"></div>
                     <span className="material-symbols-outlined text-6xl text-white/90 relative z-20" style={{ fontVariationSettings: "'wght' 200" }}>rocket_launch</span>
                     
                     {/* Launch streak geometry */}
                     <div className="absolute -bottom-16 -left-16 w-32 h-32 border-r border-t border-white/10 rounded-tr-full"></div>
                     <div className="absolute -bottom-24 -left-24 w-48 h-48 border-r border-t border-white/5 rounded-tr-full"></div>
                   </div>
                </div>
                
                <div className="p-10 md:p-12">
                  <h3 className="font-headline font-bold text-2xl text-white mb-4">Launch early</h3>
                  <p className="font-body text-on-surface-variant leading-relaxed">
                    Join the waitlist to get early access and a chance to be featured when the platform launches.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
        
        {/* Positioning Section */}
        <section className="px-8 py-32 md:py-48 flex flex-col items-center">
          <div className="max-w-screen-xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
            
            {/* Scroll Reveal: Image slides from left */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="aspect-video bg-surface-container-highest flex items-center justify-center relative group overflow-hidden"
            >
              <img className="absolute inset-0 w-full h-full object-cover grayscale opacity-40 group-hover:scale-105 transition-transform duration-700" data-alt="Dark abstract gaming setup with high contrast lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5vGDVj_HxUf0eV-aAhCu8isq7Y3ZTTRxuSfDn1-DPHfuaTv6QXxDQRRK9x3yuYP77Yp53vXpbtsri7gE9w1pE7w-qpMJTRgGf3Q3uO5IB5e5xyUVfJWndsLSgSomBdiGal8hMKUMccMZttUbH8lPf64F3JSb3ZlTcC6zMvkFrdG_eJS42lSCUp1BG9npGe0enSLVpoif6mFos8WaRjBVfu9BIzfIoh5-AT9cpZ3hSk8RWcI8X2xc98F52TaP3xwf1Bv9beNBubJo"/>
              <div className="relative z-10 border border-white/10 p-4 bg-surface/80 backdrop-blur-sm">
                <span className="material-symbols-outlined text-white text-5xl" style={{ fontVariationSettings: "'FILL' 1" }}>play_circle</span>
              </div>
            </motion.div>
            
            {/* Scroll Reveal: Text slides from right */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h2 className="font-headline font-extrabold text-4xl md:text-6xl tracking-tighter text-white mb-8">
                Built for indie developers
              </h2>
              <p className="font-body text-xl text-on-surface-variant leading-relaxed mb-8">
                Monolith is designed to help creators reach players, build momentum, and launch with more visibility. We are moving away from algorithmic chaos toward curated discovery.
              </p>
              <div className="h-px w-24 bg-primary mb-8"></div>
              <p className="font-label text-sm uppercase tracking-[0.2em] text-secondary-fixed">Established 2026</p>
            </motion.div>
          </div>
        </section>
        
        {/* Final CTA Section */}
        <section className="px-8 py-32 bg-surface-container-low">
          {/* Scroll Reveal: Fade up */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="font-headline font-extrabold text-4xl md:text-6xl tracking-tighter text-white mb-6">Join the early waitlist</h2>
            <p className="font-body text-lg text-on-surface-variant mb-12">Be first to hear when Monolith opens to creators.</p>
            <div className="max-w-md mx-auto w-full mb-8">
              <form className="flex flex-col md:flex-row gap-2" onSubmit={handleSubscribe}>
                <input 
                  className="flex-1 bg-surface-container-lowest border border-outline-variant px-6 py-4 text-white focus:outline-none focus:border-outline transition-colors font-body disabled:opacity-50 rounded-sm" 
                  placeholder="Email address" 
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isSubmitting}
                  required
                />
                <button 
                  className="bg-primary text-on-primary px-8 py-4 font-headline font-bold tracking-tight uppercase text-sm hover:bg-secondary-fixed transition-colors disabled:opacity-50 disabled:cursor-not-allowed rounded-sm" 
                  type="submit"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Joining...' : 'Join Waitlist'}
                </button>
              </form>
            </div>
            <p className="font-label text-xs tracking-[0.1em] text-tertiary-fixed flex items-center justify-center gap-4">
              <span>Early waitlist access.</span>
              <span className="h-1 w-1 bg-tertiary-fixed rounded-full"></span>
              <span>Limited featured spots for launch.</span>
            </p>
          </motion.div>
        </section>
      </main>
      
      {/* Footer */}
      <footer className="w-full border-t border-white/10 bg-[#0E0E0E] dark:bg-[#0E0E0E]">
        <div className="flex flex-col md:flex-row justify-between items-center px-8 py-12 w-full max-w-screen-2xl mx-auto">
          <div className="text-xl font-black tracking-tighter text-white dark:text-white mb-8 md:mb-0">MONOLITH</div>
          <div className="flex flex-wrap justify-center gap-8 mb-8 md:mb-0">
            <a className="font-['Inter'] text-xs tracking-widest uppercase text-[#ABABAB] opacity-60 hover:opacity-100 transition-opacity underline-offset-4 hover:underline" href="#">Privacy Policy</a>
            <a className="font-['Inter'] text-xs tracking-widest uppercase text-[#ABABAB] opacity-60 hover:opacity-100 transition-opacity underline-offset-4 hover:underline" href="#">Terms of Service</a>
            <a className="font-['Inter'] text-xs tracking-widest uppercase text-[#ABABAB] opacity-60 hover:opacity-100 transition-opacity underline-offset-4 hover:underline" href="#">Twitter</a>
            <a className="font-['Inter'] text-xs tracking-widest uppercase text-[#ABABAB] opacity-60 hover:opacity-100 transition-opacity underline-offset-4 hover:underline" href="#">Discord</a>
          </div>
          <p className="font-['Inter'] text-xs tracking-widest uppercase opacity-60 text-white dark:text-white">
            © 2026 MONOLITH. ALL RIGHTS RESERVED.
          </p>
        </div>
      </footer>
      
      {/* Success Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-md"
              onClick={() => setShowModal(false)}
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md bg-surface-container-lowest border border-white/10 rounded-2xl p-8 md:p-12 text-center shadow-2xl overflow-hidden"
            >
              {/* Top Accent Line */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-400 to-teal-500"></div>
              
              <div className="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-8 border border-emerald-500/20 shadow-[0_0_30px_rgba(16,185,129,0.2)]">
                <span className="material-symbols-outlined text-4xl text-emerald-400">check_circle</span>
              </div>
              
              <h3 className="font-headline font-extrabold text-3xl text-white mb-4 tracking-tight">You're on the list.</h3>
              <p className="font-body text-on-surface-variant leading-relaxed mb-10">
                Thank you for joining the early waitlist. We'll send you an exclusive invite as soon as Monolith is ready for creators.
              </p>
              
              <button 
                onClick={() => setShowModal(false)}
                className="w-full bg-white text-black font-headline font-bold uppercase tracking-widest text-sm py-4 rounded-sm hover:bg-gray-200 transition-colors"
              >
                Done
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

export default App;
