import { Link } from 'react-router-dom';
import { Zap, LayoutDashboard } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 backdrop-blur-lg bg-slate-950/70 border-b border-slate-800">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-blue-600 p-2 rounded-lg group-hover:bg-blue-500 transition-colors shadow-lg shadow-blue-500/20">
            <Zap className="w-5 h-5 text-white" fill="currentColor" />
          </div>
          <h1 className="text-2xl font-bold text-white">
            Study Snap
          </h1>
        </Link>
        
        <div className="flex gap-6">
          <Link to="/" className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors font-medium">
            Generator
          </Link>
          <Link to="/dashboard" className="flex items-center gap-2 text-slate-400 hover:text-blue-400 transition-colors font-medium">
            <LayoutDashboard className="w-4 h-4" />
            Dashboard
          </Link>
        </div>
      </div>
    </nav>
  );
};
export default Navbar;