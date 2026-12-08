import React, { useState } from 'react';
import { 
  BookOpen, 
  Leaf, 
  Sparkles, 
  HelpCircle, 
  BarChart3, 
  Info, 
  Menu, 
  X, 
  GraduationCap
} from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  onNavigate: (tab: string, entryId?: string) => void;
  onOpenVivaModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, onNavigate, onOpenVivaModal }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'library', label: 'Knowledge Library', icon: BookOpen },
    { id: 'plants', label: 'Medicinal Plants', icon: Leaf },
    { id: 'assistant', label: 'AI Assistant', icon: Sparkles },
    { id: 'quiz', label: 'IKS Quiz', icon: HelpCircle },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'about', label: 'About & IKS', icon: Info },
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F0]/95 backdrop-blur-md border-b border-[#E6DCBA] transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Brand Identity */}
          <button 
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3.5 text-left group transition-transform focus:outline-hidden"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#163826] to-[#255239] flex items-center justify-center text-[#D4AF37] shadow-sm group-hover:scale-105 transition-transform border border-[#C59B27]/30">
              {/* Botanical Motif SVG */}
              <svg viewBox="0 0 24 24" className="w-7 h-7 fill-current stroke-none">
                <path d="M12 2C12 2 13 8 18 10C13 12 12 18 12 18C12 18 11 12 6 10C11 8 12 2 12 2Z" opacity="0.35"/>
                <path d="M12 22C12 22 13 16 19 14C14 12 13 6 13 6C13 6 12 12 7 14C12 16 12 22 12 22Z" fill="currentColor"/>
              </svg>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#163826]">
                  AyurVedaSetu
                </span>
                <span className="text-[10px] font-semibold text-[#8C6D1F] bg-[#F2E7C9] px-1.5 py-0.5 rounded tracking-wide uppercase">
                  IKS Portal
                </span>
              </div>
              <p className="text-xs text-[#6B6255] tracking-wide hidden sm:block">
                Explore · Learn · Connect with India's Wisdom
              </p>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map(item => {
              const isActive = activeTab === item.id;
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center gap-1.5 px-3.5 py-2 text-xs uppercase tracking-wider font-semibold rounded-lg transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#163826] text-[#FAF7F0] shadow-xs'
                      : 'text-[#4A4235] hover:text-[#163826] hover:bg-[#F0E8D7]'
                  }`}
                >
                  {Icon && <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#D4AF37]' : 'text-[#7D6B4E]'}`} />}
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Action: Project Report / Viva Defense Modal */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={onOpenVivaModal}
              className="flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg border border-[#C59B27]/60 text-[#7D5B18] bg-[#F7F1DE] hover:bg-[#EFE5C7] transition-all shadow-2xs cursor-pointer"
              title="Project Viva & Academic Documentation"
            >
              <GraduationCap className="w-4 h-4 text-[#B8860B]" />
              <span>Project Viva Pack</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              onClick={onOpenVivaModal}
              className="p-2 text-[#7D5B18] bg-[#F7F1DE] rounded-lg border border-[#C59B27]/40"
              title="Viva Pack"
            >
              <GraduationCap className="w-5 h-5" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-[#26221D] hover:bg-[#EFE7D5] transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E6DCBA] bg-[#FAF7F0] px-4 pt-3 pb-6 space-y-1.5 shadow-lg">
          <p className="px-3 text-[11px] uppercase tracking-wider text-[#7A7160] font-semibold py-1">
            Explore · Learn · Connect
          </p>
          {navItems.map(item => {
            const isActive = activeTab === item.id;
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors text-left ${
                  isActive
                    ? 'bg-[#163826] text-[#FAF7F0]'
                    : 'text-[#3E372B] hover:bg-[#EFE6D3]'
                }`}
              >
                {Icon && <Icon className={`w-4 h-4 ${isActive ? 'text-[#D4AF37]' : 'text-[#7D6B4E]'}`} />}
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
