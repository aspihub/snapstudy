import { Link, useLocation } from 'react-router-dom';
import { Sparkles, Layers, Sun, Moon, Plus } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
  const { isDark, toggleTheme } = useTheme();
  const location = useLocation();

  const isCurrent = (path) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-40 backdrop-blur-md transition-colors duration-200 bg-white/80 dark:bg-[#090d16]/85 border-b border-slate-200/80 dark:border-slate-800/80">
      <div className="container mx-auto px-4 sm:px-6 py-3.5 flex justify-between items-center">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-teal-500/10 dark:bg-teal-500/15 border border-teal-500/30 flex items-center justify-center text-teal-600 dark:text-teal-400 shadow-sm shadow-teal-500/10 group-hover:scale-105 group-hover:border-teal-500/60 transition-all duration-300">
            <Sparkles className="w-5 h-5 transition-transform duration-300 group-hover:rotate-12" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                Snap<span className="text-teal-600 dark:text-teal-400">Study</span>
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded-md bg-teal-100 text-teal-800 dark:bg-teal-500/10 dark:text-teal-300 border border-teal-200 dark:border-teal-500/20">
                AI
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 -mt-0.5 hidden sm:block">
              Active Recall Flashcards
            </p>
          </div>
        </Link>

        {/* Center / Navigation Links */}
        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            to="/"
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
              isCurrent('/')
                ? 'bg-teal-50 text-teal-700 dark:bg-teal-500/15 dark:text-teal-300 border border-teal-200 dark:border-teal-500/30'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800/60'
            }`}
          >
            <Plus className="w-4 h-4 text-teal-500" />
            <span>Generate</span>
          </Link>

          <Link
            to="/dashboard"
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
              isCurrent('/dashboard')
                ? 'bg-teal-50 text-teal-700 dark:bg-teal-500/15 dark:text-teal-300 border border-teal-200 dark:border-teal-500/30'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800/60'
            }`}
          >
            <Layers className="w-4 h-4 text-teal-500" />
            <span>Library</span>
          </Link>

          {/* Theme Toggle Button */}
          <div className="h-6 w-[1px] bg-slate-200 dark:bg-slate-800 mx-1 hidden sm:block"></div>

          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 hover:border-teal-300 dark:hover:border-teal-500/40 transition-all duration-200 group cursor-pointer"
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {isDark ? (
              <Sun className="w-4 h-4 transition-transform duration-300 group-hover:rotate-45 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 transition-transform duration-300 group-hover:-rotate-12 text-slate-700" />
            )}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;