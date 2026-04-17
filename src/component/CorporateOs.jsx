import React, { useState } from 'react';
import {  CheckCircle2,  ArrowRight,  MessageCircle,  Users,  ShieldCheck,  Zap, Smile, LayoutDashboard, ShoppingCart, Download, CreditCard, History, Star, UserCheck, Database, Lock, ExternalLink, Crown, Copy, Check
} from 'lucide-react';

const CorporateSystem = () => {
  const [copiedId, setCopiedId] = useState(null);

  const handleCopy = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="min-h-screen bg-[#000000] text-[#ffffff] font-sans selection:bg-[#ff5e00] selection:text-white pb-20 overflow-x-hidden">
      
      {/* =========================================
          0. STICKY NAVBAR
      ========================================= */}
      <nav className="fixed top-0 w-full z-50 bg-[#000000]/90 backdrop-blur-md border-b border-[#1f2933]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#ff5e00] flex items-center justify-center font-bold text-white text-sm sm:text-base">
              C
            </div>
            <span className="font-bold text-lg sm:text-xl tracking-tight">CorporateSystem</span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-[#aaaaaa]">
            <a href="#demo" className="hover:text-white transition-colors">Live Demo</a>
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
          </div>
          <a href="#pricing" className="bg-[#ff5e00] hover:bg-[#e05300] text-white px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-sm font-bold transition-all shadow-[0_0_15px_rgba(255,94,0,0.3)]">
            Get System
          </a>
        </div>
      </nav>

      {/* =========================================
          1. HERO SECTION
      ========================================= */}
      <section className="pt-32 sm:pt-40 pb-12 sm:pb-16 px-4 sm:px-6 max-w-7xl mx-auto text-center relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] sm:w-[600px] sm:h-[600px] bg-[#ff5e00]/15 blur-[100px] sm:blur-[120px] rounded-full pointer-events-none"></div>
        
        <div className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-[#0a0a0a] border border-[#1f2933] text-xs sm:text-sm text-[#aaaaaa] mb-6 sm:mb-8 relative z-10 mx-auto max-w-full overflow-hidden text-ellipsis whitespace-nowrap">
          <span className="w-2 h-2 rounded-full bg-[#ff5e00] animate-pulse shrink-0"></span>
          <span className="truncate">Only 5 companies will get early access pricing</span>
        </div>
        
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-4 sm:mb-6 leading-tight max-w-4xl mx-auto relative z-10">
          Manage Your Employees and Business in <span className="text-[#ff5e00]">One Place.</span>
        </h1>
        
        <p className="text-base sm:text-lg md:text-xl text-[#aaaaaa] max-w-2xl mx-auto mb-4 leading-relaxed relative z-10 px-2">
          Replace messy WhatsApp groups, scattered Excel sheets, and manual tracking with one simple, powerful system.
        </p>

        <p className="text-white font-medium mb-8 sm:mb-10 relative z-10">
          Perfect for teams of 10–100 employees.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 relative z-10">
          <a href="#pricing" className="w-full sm:w-auto bg-[#ff5e00] hover:bg-[#e05300] text-white px-6 py-3 sm:px-8 sm:py-4 rounded-full font-bold transition-all flex items-center justify-center gap-2 text-base sm:text-lg shadow-[0_0_20px_rgba(255,94,0,0.4)]">
            Get System <ArrowRight size={18} className="sm:w-5 sm:h-5" />
          </a>
          <a target='_blank' href="https://corporate-master.vercel.app/" className="w-full sm:w-auto bg-[#0a0a0a] border border-[#1f2933] hover:bg-[#1f2933] text-white px-6 py-3 sm:px-8 sm:py-4 rounded-full font-bold transition-all text-base sm:text-lg flex items-center justify-center gap-2">
            Try Live Demo
          </a>
        </div>
      </section>

      {/* =========================================
          2. TRUST & RELIABILITY SECTION
      ========================================= */}
      <section className="py-8 sm:py-10 px-4 sm:px-6 max-w-6xl mx-auto border-y border-[#1f2933] bg-[#050505]">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          <div className="flex flex-col items-center justify-center">
            <ShieldCheck size={28} className="text-[#ff5e00] mb-2 sm:mb-3 sm:w-8 sm:h-8" />
            <h3 className="font-bold text-base sm:text-lg">100% Secure Data</h3>
            <p className="text-[#aaaaaa] text-xs sm:text-sm mt-1 max-w-[200px] sm:max-w-none">Your private business data is encrypted.</p>
          </div>
          <div className="flex flex-col items-center justify-center">
            <Smile size={28} className="text-[#ff5e00] mb-2 sm:mb-3 sm:w-8 sm:h-8" />
            <h3 className="font-bold text-base sm:text-lg">Easy for Non-Techies</h3>
            <p className="text-[#aaaaaa] text-xs sm:text-sm mt-1 max-w-[200px] sm:max-w-none">Anyone on your team can use it immediately.</p>
          </div>
          <div className="flex flex-col items-center justify-center">
            <Zap size={28} className="text-[#ff5e00] mb-2 sm:mb-3 sm:w-8 sm:h-8" />
            <h3 className="font-bold text-base sm:text-lg">Super Smooth & Fast</h3>
            <p className="text-[#aaaaaa] text-xs sm:text-sm mt-1 max-w-[200px] sm:max-w-none">No lag, no waiting. Built on modern tech.</p>
          </div>
        </div>
      </section>

      {/* =========================================
          3. LIVE DEMO SECTION
      ========================================= */}
      <section id="demo" className="py-16 sm:py-24 px-4 sm:px-6 max-w-5xl mx-auto text-center">
        <div className="bg-[#050505] border border-[#1f2933] rounded-3xl p-6 sm:p-10 lg:p-12 shadow-2xl relative overflow-hidden">
          <div className="absolute -top-32 -right-32 w-64 h-64 bg-[#ff5e00]/10 blur-[80px] rounded-full pointer-events-none"></div>
          
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">Try it yourself right now.</h2>
          <p className="text-[#aaaaaa] text-base sm:text-lg mb-8 sm:mb-12 max-w-2xl mx-auto">Experience the live system before you buy. Click the credentials below to copy them and explore the dashboard.</p>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 text-left mb-8 sm:mb-10">
            {/* Super Admin Creds */}
            <div className="bg-[#0a0a0a] border border-[#1f2933] p-4 sm:p-6 rounded-2xl flex flex-col justify-between group">
               <div>
                 <div className="text-[#ff5e00] font-bold mb-2 flex items-center gap-2"><Zap size={16}/> Super Admin</div>
                 <div className="text-xs sm:text-sm text-[#aaaaaa] mb-2">Full system access:</div>
               </div>
               <div 
                 onClick={() => handleCopy('superadmin@gmail.com', 'superadmin')}
                 className="font-mono bg-[#111111] hover:bg-[#1a1a1a] p-3 rounded-lg text-white text-xs sm:text-sm break-all border border-[#1f2933]/50 flex justify-between items-center cursor-pointer transition-colors"
                 title="Click to copy"
               >
                 <span>superadmin@gmail.com</span>
                 {copiedId === 'superadmin' ? <Check size={16} className="text-[#25D366] shrink-0" /> : <Copy size={16} className="text-[#aaaaaa] group-hover:text-white shrink-0 transition-colors" />}
               </div>
            </div>

            {/* Admin Creds */}
            <div className="bg-[#0a0a0a] border border-[#1f2933] p-4 sm:p-6 rounded-2xl flex flex-col justify-between group">
               <div>
                 <div className="text-[#ff5e00] font-bold mb-2 flex items-center gap-2"><Lock size={16}/> Standard Admin</div>
                 <div className="text-xs sm:text-sm text-[#aaaaaa] mb-2">Management access:</div>
               </div>
               <div 
                 onClick={() => handleCopy('alex@enterprise.com', 'admin')}
                 className="font-mono bg-[#111111] hover:bg-[#1a1a1a] p-3 rounded-lg text-white text-xs sm:text-sm break-all border border-[#1f2933]/50 flex justify-between items-center cursor-pointer transition-colors"
                 title="Click to copy"
               >
                 <span>alex@enterprise.com</span>
                 {copiedId === 'admin' ? <Check size={16} className="text-[#25D366] shrink-0" /> : <Copy size={16} className="text-[#aaaaaa] group-hover:text-white shrink-0 transition-colors" />}
               </div>
            </div>

            {/* Employee Creds */}
            <div className="bg-[#0a0a0a] border border-[#1f2933] p-4 sm:p-6 rounded-2xl flex flex-col justify-between sm:col-span-2 lg:col-span-1">
               <div>
                 <div className="text-[#aaaaaa] font-bold mb-2 flex items-center gap-2"><UserCheck size={16}/> Employee Access</div>
                 <div className="text-xs sm:text-sm text-[#aaaaaa] mb-2">Login method:</div>
               </div>
               <div className="bg-[#111111] p-3 rounded-lg text-white text-xs sm:text-sm font-medium border border-[#1f2933]/50 flex items-center h-[46px] sm:h-[42px]">
                 Create account OR Login with Google
               </div>
            </div>
          </div>

          <a href="https://corporate-master.vercel.app/" target="_blank" rel="noreferrer" className="inline-flex w-full sm:w-auto items-center justify-center gap-2 bg-[#ff5e00] hover:bg-[#e05300] text-white px-6 py-4 sm:px-10 sm:py-4 rounded-full font-bold transition-all text-base sm:text-lg shadow-[0_0_20px_rgba(255,94,0,0.4)]">
            Open Live App <ExternalLink size={20} />
          </a>
        </div>
      </section>

      {/* =========================================
          4. FEATURES - SPLIT BY ROLES
      ========================================= */}
      <section id="features" className="py-16 sm:py-24 px-4 sm:px-6 bg-[#050505] border-t border-[#1f2933]">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center mb-12 sm:mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">Everything you need. <br className="hidden sm:block"/>Organized perfectly.</h2>
            <p className="text-[#aaaaaa] text-base sm:text-lg max-w-2xl mx-auto">One system, but tailored differently for the boss and the team.</p>
          </div>

          {/* ADMIN FEATURES */}
          <div className="mb-16 sm:mb-24">
            <div className="inline-flex items-center justify-center gap-2 bg-[#1f2933] text-white px-5 py-2.5 rounded-full font-bold text-xs sm:text-sm mb-6 sm:mb-8 w-full sm:w-auto">
              <Crown size={18} className="text-[#ff5e00]" /> For Admins & Owners
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              <div className="bg-[#0a0a0a] border border-[#1f2933] rounded-2xl p-6 sm:p-8 hover:border-[#ff5e00]/50 transition-colors">
                <Database size={28} className="text-[#ff5e00] mb-4 sm:w-8 sm:h-8" />
                <h3 className="text-lg sm:text-xl font-bold mb-2">Full Control</h3>
                <p className="text-[#aaaaaa] text-sm sm:text-base">Easily add, update, view, or remove employees, admins, products, and rewards with a few clicks.</p>
              </div>
              <div className="bg-[#0a0a0a] border border-[#1f2933] rounded-2xl p-6 sm:p-8 hover:border-[#ff5e00]/50 transition-colors">
                <LayoutDashboard size={28} className="text-[#ff5e00] mb-4 sm:w-8 sm:h-8" />
                <h3 className="text-lg sm:text-xl font-bold mb-2">Master Dashboard</h3>
                <p className="text-[#aaaaaa] text-sm sm:text-base">A bird's-eye view of your entire business, total sales, daily attendance, and top performers.</p>
              </div>
              <div className="bg-[#0a0a0a] border border-[#1f2933] rounded-2xl p-6 sm:p-8 hover:border-[#ff5e00]/50 transition-colors">
                <ShoppingCart size={28} className="text-[#ff5e00] mb-4 sm:w-8 sm:h-8" />
                <h3 className="text-lg sm:text-xl font-bold mb-2">Manage Orders</h3>
                <p className="text-[#aaaaaa] text-sm sm:text-base">Track every order placed by employees. Update statuses from Pending to Shipped to Delivered.</p>
              </div>
              <div className="bg-[#0a0a0a] border border-[#1f2933] rounded-2xl p-6 sm:p-8 hover:border-[#ff5e00]/50 transition-colors">
                <Download size={28} className="text-[#ff5e00] mb-4 sm:w-8 sm:h-8" />
                <h3 className="text-lg sm:text-xl font-bold mb-2">Logs & CSV Print</h3>
                <p className="text-[#aaaaaa] text-sm sm:text-base">Track every action (logins, deletions, rewards). Download reports directly as CSV files.</p>
              </div>
              <div className="bg-[#0a0a0a] border border-[#1f2933] rounded-2xl p-6 sm:p-8 hover:border-[#ff5e00]/50 transition-colors sm:col-span-2 lg:col-span-2">
                <Star size={28} className="text-[#ff5e00] mb-4 sm:w-8 sm:h-8" />
                <h3 className="text-lg sm:text-xl font-bold mb-2">Review Monitoring</h3>
                <p className="text-[#aaaaaa] text-sm sm:text-base">See exactly which employee reviewed which product, along with the exact date, time, and rating.</p>
              </div>
            </div>
          </div>

          {/* EMPLOYEE FEATURES */}
          <div>
            <div className="inline-flex items-center justify-center gap-2 bg-[#1f2933] text-white px-5 py-2.5 rounded-full font-bold text-xs sm:text-sm mb-6 sm:mb-8 w-full sm:w-auto">
              <Users size={18} className="text-[#aaaaaa]" /> For Your Team (Employees)
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              <div className="bg-[#0a0a0a] border border-[#1f2933] rounded-2xl p-6 sm:p-8 hover:border-[#aaaaaa]/50 transition-colors">
                <UserCheck size={28} className="text-[#aaaaaa] mb-4 sm:w-8 sm:h-8" />
                <h3 className="text-lg sm:text-xl font-bold mb-2">Personal Dashboard</h3>
                <p className="text-[#aaaaaa] text-sm sm:text-base">Employees get their own private screen to view stats, achieved rewards, and total balance.</p>
              </div>
              <div className="bg-[#0a0a0a] border border-[#1f2933] rounded-2xl p-6 sm:p-8 hover:border-[#aaaaaa]/50 transition-colors">
                <CreditCard size={28} className="text-[#aaaaaa] mb-4 sm:w-8 sm:h-8" />
                <h3 className="text-lg sm:text-xl font-bold mb-2">Company Store & Cart</h3>
                <p className="text-[#aaaaaa] text-sm sm:text-base">Buy internal products using company rewards, real money (Razorpay), or both. Easy refunds on cancel.</p>
              </div>
              <div className="bg-[#0a0a0a] border border-[#1f2933] rounded-2xl p-6 sm:p-8 hover:border-[#aaaaaa]/50 transition-colors">
                <History size={28} className="text-[#aaaaaa] mb-4 sm:w-8 sm:h-8" />
                <h3 className="text-lg sm:text-xl font-bold mb-2">Track Orders</h3>
                <p className="text-[#aaaaaa] text-sm sm:text-base">Employees can see exactly where their order is: Pending, Processing, Shipped, or Delivered.</p>
              </div>
              <div className="bg-[#0a0a0a] border border-[#1f2933] rounded-2xl p-6 sm:p-8 hover:border-[#aaaaaa]/50 transition-colors">
                <Lock size={28} className="text-[#aaaaaa] mb-4 sm:w-8 sm:h-8" />
                <h3 className="text-lg sm:text-xl font-bold mb-2">Private Profile</h3>
                <p className="text-[#aaaaaa] text-sm sm:text-base">A secure section for employees to manage their private data, bank details, and documents.</p>
              </div>
              <div className="bg-[#0a0a0a] border border-[#1f2933] rounded-2xl p-6 sm:p-8 hover:border-[#aaaaaa]/50 transition-colors sm:col-span-2 lg:col-span-2">
                <Users size={28} className="text-[#aaaaaa] mb-4 sm:w-8 sm:h-8" />
                <h3 className="text-lg sm:text-xl font-bold mb-2">Talent Directory</h3>
                <p className="text-[#aaaaaa] text-sm sm:text-base">A clear directory to see who is who in the company—find managers, admins, and fellow team members instantly.</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* =========================================
          5. PRICING SECTION
      ========================================= */}
      <section id="pricing" className="py-16 sm:py-24 px-4 sm:px-6 max-w-7xl mx-auto border-t border-[#1f2933]">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">Simple Pricing.</h2>
          <p className="text-[#aaaaaa] text-base sm:text-lg max-w-2xl mx-auto">Pay for a system that pays for itself in saved time.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
          {/* Starter Plan */}
          <div className="bg-[#0a0a0a] border border-[#1f2933] rounded-3xl p-6 sm:p-8 flex flex-col hover:border-[#aaaaaa]/30 transition-all">
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">Starter</h3>
            <p className="text-[#aaaaaa] text-xs sm:text-sm mb-6">For small teams & founders</p>
            <div className="mb-6">
              <span className="text-3xl sm:text-4xl font-bold">₹1,999</span><span className="text-[#aaaaaa]">/mo</span>
              <p className="text-xs sm:text-sm text-[#aaaaaa] mt-2">+ ₹4,999 – ₹9,999 setup</p>
            </div>
            <ul className="space-y-3 sm:space-y-4 mb-8 flex-1 text-sm sm:text-base">
              {[
                'Basic employee management', 
                'Simple Admin Dashboard', 
                'Basic system logs',
                'Limited customization'
              ].map((feature, i) => (
                <li key={i} className="flex items-start gap-3 text-[#aaaaaa]">
                  <CheckCircle2 size={18} className="text-[#ff5e00] flex-shrink-0 mt-0.5" /> 
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <a target='_blank' href="https://wa.me/919033352334?text=Hi%2C%20I%20want%20the%20Starter%20plan%20for%20my%20business.%20Let’s%20get%20started%20with%20CorporateSystem.">
                <button className="w-full py-3 sm:py-4 rounded-xl border border-[#1f2933] hover:bg-[#1f2933] font-bold transition-all text-white text-sm sm:text-base">Get Starter</button>
            </a>
          </div>

          {/* Growth Plan (Highlighted) */}
          <div className="bg-[#0a0a0a] border-2 border-[#ff5e00] rounded-3xl p-6 sm:p-8 flex flex-col relative transform md:-translate-y-4 shadow-[0_0_30px_rgba(255,94,0,0.15)] mt-4 md:mt-0">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#ff5e00] text-white px-4 py-1 sm:px-5 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-wide shadow-lg whitespace-nowrap">
              Recommended
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">Growth</h3>
            <p className="text-[#aaaaaa] text-xs sm:text-sm mb-6">For scaling businesses</p>
            <div className="mb-6">
              <span className="text-3xl sm:text-4xl font-bold">₹4,999</span><span className="text-[#aaaaaa]">/mo</span>
              <p className="text-xs sm:text-sm text-[#aaaaaa] mt-2">+ ₹19,999 – ₹29,999 setup</p>
            </div>
            <ul className="space-y-3 sm:space-y-4 mb-8 flex-1 text-sm sm:text-base">
              {[
                'Full core system & profiles', 
                'Internal Store & Rewards', 
                'Order Tracking & History',
                'Razorpay integration',
                'CSV Exports & Full Logs',
                'Priority support'
              ].map((feature, i) => (
                <li key={i} className="flex items-start gap-3 text-white">
                  <CheckCircle2 size={18} className="text-[#ff5e00] flex-shrink-0 mt-0.5" /> 
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <a target='_blank' href="https://wa.me/919033352334?text=Hi%2C%20I%20want%20the%20Growth%20plan%20for%20my%20business.%20Let’s%20get%20started%20with%20CorporateSystem.">
                <button className="w-full py-3 sm:py-4 rounded-xl bg-[#ff5e00] hover:bg-[#e05300] text-white font-bold transition-all shadow-[0_0_15px_rgba(255,94,0,0.4)] text-sm sm:text-base">Get Growth</button>
            </a>
          </div>

          {/* Pro Plan */}
          <div className="bg-[#0a0a0a] border border-[#1f2933] rounded-3xl p-6 sm:p-8 flex flex-col hover:border-[#aaaaaa]/30 transition-all mt-4 md:mt-0">
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">Pro / Custom</h3>
            <p className="text-[#aaaaaa] text-xs sm:text-sm mb-6">For complex operations</p>
            <div className="mb-6">
              <span className="text-3xl sm:text-4xl font-bold">₹10,000+</span><span className="text-[#aaaaaa]">/mo</span>
              <p className="text-xs sm:text-sm text-[#aaaaaa] mt-2">+ ₹50,000+ setup</p>
            </div>
            <ul className="space-y-3 sm:space-y-4 mb-8 flex-1 text-sm sm:text-base">
              {[
                'Everything in Growth',
                'Full custom workflows', 
                'Advanced custom features', 
                'Dedicated support manager', 
                'External API integrations'
              ].map((feature, i) => (
                <li key={i} className="flex items-start gap-3 text-[#aaaaaa]">
                  <CheckCircle2 size={18} className="text-[#ff5e00] flex-shrink-0 mt-0.5" /> 
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <a target='_blank' href="https://wa.me/919033352334?text=Hi%2C%20I%20want%20the%20Custom%20plan%20for%20my%20business.%20Let’s%20get%20started%20with%20CorporateSystem.">
                <button className="w-full py-3 sm:py-4 rounded-xl border border-[#1f2933] hover:bg-[#1f2933] font-bold transition-all text-white text-sm sm:text-base">Contact Us</button>
            </a>
          </div>
        </div>
        
        <p className="text-center text-[#aaaaaa] mt-8 sm:mt-10 text-sm sm:text-base font-medium px-4">
          * Customizations available based on your exact business needs.
        </p>
      </section>

      {/* =========================================
          6. EARLY OFFER
      ========================================= */}
      <section className="py-10 sm:py-12 px-4 sm:px-6 max-w-4xl mx-auto">
        <div className="bg-gradient-to-r from-[#111111] to-[#1a0a00] border border-[#ff5e00]/40 rounded-3xl p-6 sm:p-10 text-center relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4 text-white">Only 5 companies will get early access pricing.</h2>
            <p className="text-[#aaaaaa] mb-6 sm:mb-8 text-sm sm:text-lg">Secure your spot before prices go up for the general public.</p>
            <a target='_blank' href="https://wa.me/+919033352334?text=I%20want%20to%20claim%20my%20early%20access%20spot%20for%20CorporateSystem" className="inline-block bg-white text-black w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold hover:bg-gray-200 transition-all text-sm sm:text-base">
              Claim Your Spot Now
            </a>
          </div>
        </div>
      </section>

      {/* =========================================
          7. FINAL CTA SECTION
      ========================================= */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 text-center max-w-3xl mx-auto border-b border-[#1f2933]">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-6 sm:mb-10 leading-tight">
          Stop managing your business manually. <br className="hidden sm:block"/>Start using a system.
        </h2>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <a href="#pricing" className="w-full sm:w-auto bg-[#ff5e00] hover:bg-[#e05300] text-white px-6 py-3 sm:px-8 sm:py-4 rounded-full font-bold transition-all text-base sm:text-lg shadow-[0_0_20px_rgba(255,94,0,0.4)]">
            Get Started
          </a>
          <a target='_blank' href="https://wa.me/919033352334?text=Hi%2C%20I%20came%20from%20your%20Corporate%20website%20and%20want%20to%20know%20more." className="w-full sm:w-auto bg-transparent border border-[#1f2933] hover:border-[#ff5e00] text-white px-6 py-3 sm:px-8 sm:py-4 rounded-full font-bold transition-all text-base sm:text-lg flex items-center justify-center gap-2">
            Chat on WhatsApp
          </a>
        </div>
      </section>

      {/* =========================================
          FOOTER
      ========================================= */}
      <footer className="py-6 sm:py-8 px-4 sm:px-6 bg-[#000000] pb-24 sm:pb-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 sm:w-6 sm:h-6 rounded bg-[#ff5e00] flex items-center justify-center font-bold text-white text-[10px] sm:text-xs">
              C
            </div>
            <span className="font-bold text-base sm:text-lg">CorporateSystem</span>
          </div>
          <div className="text-[#aaaaaa] text-xs sm:text-sm text-center md:text-left">
            Making business management simple, secure, and fast.
          </div>
          <div className="text-[#aaaaaa] text-xs sm:text-sm">
            © {new Date().getFullYear()} CorporateSystem. All rights reserved.
          </div>
        </div>
      </footer>

      {/* =========================================
          ROUND FLOATING WHATSAPP BUTTON (Icon Only)
      ========================================= */}
      <a 
        href="https://wa.me/919033352334?text=Hi%2C%20I%20came%20from%20your%20Corporate%20website%20and%20want%20to%20know%20more."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 bg-[#25D366] hover:bg-[#20b858] text-white w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(37,211,102,0.4)] transition-transform hover:-translate-y-1 z-50"
        aria-label="Chat on WhatsApp"
        >
        <MessageCircle size={32} fill="currentColor" />
    </a>

    </div>
  );
};

export default CorporateSystem;