import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from 'lucide-react';

const Toast = ({ toast, onClose }) => {
  const { type, message } = toast;

  const icons = {
    success: <CheckCircle2 className="w-5 h-5 text-teal-400 shrink-0" />,
    error: <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />,
    warning: <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />,
    info: <Info className="w-5 h-5 text-teal-400 shrink-0" />,
  };

  const borderStyles = {
    success: 'border-teal-500/40 bg-teal-950/40 text-teal-100',
    error: 'border-rose-500/40 bg-rose-950/40 text-rose-100',
    warning: 'border-amber-500/40 bg-amber-950/40 text-amber-100',
    info: 'border-teal-500/40 bg-slate-900/90 text-slate-100',
  };

  const lightBorderStyles = {
    success: 'border-teal-300 bg-teal-50 text-teal-900 shadow-teal-900/5',
    error: 'border-rose-300 bg-rose-50 text-rose-900 shadow-rose-900/5',
    warning: 'border-amber-300 bg-amber-50 text-amber-900 shadow-amber-900/5',
    info: 'border-teal-200 bg-white text-slate-800 shadow-slate-900/10',
  };

  return (
    <div
      className={`pointer-events-auto flex items-center justify-between gap-3 p-4 rounded-xl border backdrop-blur-md shadow-xl transition-all duration-300 animate-fade-in
      dark:${borderStyles[type] || borderStyles.info} ${lightBorderStyles[type] || lightBorderStyles.info}`}
    >
      <div className="flex items-center gap-3">
        {icons[type] || icons.info}
        <p className="text-sm font-medium leading-snug">{message}</p>
      </div>
      <button
        onClick={onClose}
        className="p-1 rounded-lg hover:bg-black/10 dark:hover:bg-white/10 transition-colors text-slate-400 hover:text-slate-200"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};

export default Toast;
