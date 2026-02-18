/**
 * Reusable UI Components & Utilities
 */

// Loading Spinner Component
export const LoadingSpinner = ({ size = "md", color = "blue" }) => {
  const sizeClass = {
    sm: "w-4 h-4",
    md: "w-8 h-8",
    lg: "w-12 h-12",
  }[size]

  const colorClass = {
    blue: "text-blue-600",
    white: "text-white",
    gray: "text-gray-400",
    purple: "text-purple-500",
  }[color]

  return (
    <svg
      className={`${sizeClass} ${colorClass} animate-spin`}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      ></path>
    </svg>
  )
}

// Toast Notification Component
export const Toast = ({ message, type = "success", onClose }) => {
  const bgColor = {
    success: "bg-green-600/30 border border-green-500/50 text-green-300",
    error: "bg-red-600/30 border border-red-500/50 text-red-300",
    warning: "bg-yellow-600/30 border border-yellow-500/50 text-yellow-300",
    info: "bg-blue-600/30 border border-blue-500/50 text-blue-300",
  }[type]

  return (
    <div className={`${bgColor} text-white px-6 py-3 rounded-xl shadow-lg flex items-center justify-between font-bold backdrop-blur-sm`}>
      <span>{message}</span>
      <button onClick={onClose} className="ml-4 hover:opacity-70 transition text-lg">
        ✕
      </button>
    </div>
  )
}

// Skeleton Loading Component
export const Skeleton = ({ width = "w-full", height = "h-4" }) => (
  <div className={`${width} ${height} bg-white/10 rounded animate-pulse`}></div>
)

// Stat Card Component
export const StatCard = ({ icon, label, value, unit, gradient, trend, onClick }) => (
  <div
    onClick={onClick}
    className={`bg-gradient-to-br ${gradient} rounded-2xl p-6 text-white shadow-lg hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 cursor-pointer`}
  >
    <div className="flex items-start justify-between">
      <div>
        <p className="text-white/80 text-sm font-medium mb-2">{label}</p>
        <p className="text-4xl font-bold">
          {value}
          <span className="text-lg ml-1">{unit}</span>
        </p>
        {trend && <p className="text-xs text-green-200 mt-2">📈 {trend}</p>}
      </div>
      <span className="text-5xl opacity-80">{icon}</span>
    </div>
  </div>
)

// Badge Component
export const Badge = ({ label, color = "blue", size = "md" }) => {
  const sizes = {
    sm: "px-2 py-1 text-xs",
    md: "px-3 py-1.5 text-sm",
    lg: "px-4 py-2 text-base",
  }

  const colors = {
    blue: "bg-blue-500/20 text-blue-300 border border-blue-500/30",
    green: "bg-green-500/20 text-green-300 border border-green-500/30",
    red: "bg-red-500/20 text-red-300 border border-red-500/30",
    yellow: "bg-yellow-500/20 text-yellow-300 border border-yellow-500/30",
    purple: "bg-purple-500/20 text-purple-300 border border-purple-500/30",
  }

  return <span className={`${sizes[size]} ${colors[color]} rounded-full font-bold uppercase tracking-wider`}>{label}</span>
}

// Progress Bar Component
export const ProgressBar = ({ value, max = 100, color = "blue", showPercentage = true }) => {
  const percentage = (value / max) * 100

  const colorClass = {
    blue: "bg-blue-500",
    green: "bg-green-500",
    red: "bg-red-500",
    yellow: "bg-yellow-500",
  }[color]

  return (
    <div className="w-full">
      <div className="w-full bg-white/10 rounded-full h-3 overflow-hidden border border-white/10">
        <div className={`${colorClass} h-full transition-all duration-500 shadow-lg`} style={{ width: `${percentage}%` }}></div>
      </div>
      {showPercentage && <p className="text-sm text-white/60 mt-1 font-bold">{Math.round(percentage)}%</p>}
    </div>
  )
}

// Modal Component
export const Modal = ({ title, children, onClose, isOpen = true, size = "md" }) => {
  if (!isOpen) return null

  const sizeClass = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-lg",
    xl: "max-w-xl",
  }[size]

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">
      <div className={`bg-gradient-to-br from-slate-900 to-black rounded-2xl shadow-2xl p-8 ${sizeClass} max-h-[90vh] overflow-y-auto border border-white/10`}>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-black text-white/80 uppercase tracking-wider">{title}</h2>
          <button onClick={onClose} className="text-2xl text-white/60 hover:text-white transition">
            ✕
          </button>
        </div>
        <div className="mt-4 text-white/80">{children}</div>
      </div>
    </div>
  )
}

// Button Variants
export const Button = ({ children, variant = "primary", size = "md", loading = false, disabled = false, ...props }) => {
  const baseClass = "font-bold transition-all duration-200 rounded-xl flex items-center justify-center gap-2 uppercase tracking-wider text-sm"

  const variants = {
    primary: "bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700 active:scale-95 shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50",
    secondary: "bg-white/10 border border-white/20 text-white/80 hover:bg-white/20 hover:border-white/30 active:scale-95",
    danger: "bg-gradient-to-r from-red-600 to-pink-600 text-white hover:from-red-700 hover:to-pink-700 active:scale-95 shadow-lg shadow-red-500/30",
    success: "bg-gradient-to-r from-green-600 to-emerald-600 text-white hover:from-green-700 hover:to-emerald-700 active:scale-95 shadow-lg shadow-green-500/30",
    outline: "border-2 border-purple-600 text-purple-400 hover:bg-purple-500/10",
  }

  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-6 py-2.5 text-base",
    lg: "px-8 py-3 text-lg",
  }

  return (
    <button
      className={`${baseClass} ${variants[variant]} ${sizes[size]} ${disabled || loading ? "opacity-50 cursor-not-allowed" : "cursor-pointer"} hover:scale-105`}
      disabled={disabled || loading}
      {...props}
    >
      {loading && <LoadingSpinner size="sm" color={variant === "primary" ? "white" : "purple"} />}
      {children}
    </button>
  )
}

// Card Component
export const Card = ({ title, children, icon, gradient = false }) => (
  <div className={`${gradient ? "bg-gradient-to-br from-purple-900/30 to-pink-900/30" : "bg-white/5"} rounded-2xl shadow-lg hover:shadow-xl transition-shadow p-6 border border-white/10 hover:border-white/30`}>
    {title && (
      <div className="flex items-center gap-3 mb-4">
        {icon && <span className="text-2xl">{icon}</span>}
        <h3 className="text-xl font-bold text-white/80 uppercase tracking-wider">{title}</h3>
      </div>
    )}
    <div className="text-white/70">{children}</div>
  </div>
)

// Alert Component
export const Alert = ({ type = "info", title, message, onClose }) => {
  const colors = {
    info: "bg-blue-900/20 border-l-4 border-blue-500 text-blue-300",
    success: "bg-green-900/20 border-l-4 border-green-500 text-green-300",
    warning: "bg-yellow-900/20 border-l-4 border-yellow-500 text-yellow-300",
    error: "bg-red-900/20 border-l-4 border-red-500 text-red-300",
  }

  const icons = {
    info: "ℹ️",
    success: "✓",
    warning: "⚠️",
    error: "✕",
  }

  return (
    <div className={`${colors[type]} p-4 rounded-lg flex justify-between items-start border border-white/10`}>
      <div className="flex gap-4">
        <span className="text-2xl">{icons[type]}</span>
        <div>
          {title && <h4 className="font-bold text-white/80">{title}</h4>}
          <p className="text-white/70">{message}</p>
        </div>
      </div>
      {onClose && (
        <button onClick={onClose} className="text-xl hover:opacity-70 transition">
          ✕
        </button>
      )}
    </div>
  )
}

// Empty State Component
export const EmptyState = ({ icon = "📭", title, message, action }) => (
  <div className="flex flex-col items-center justify-center py-12">
    <p className="text-6xl mb-4">{icon}</p>
    <h3 className="text-2xl font-black text-white/80 mb-2 uppercase tracking-wider">{title}</h3>
    <p className="text-white/60 font-medium mb-6 text-center max-w-sm">{message}</p>
    {action && action}
  </div>
)

export default {
  LoadingSpinner,
  Toast,
  Skeleton,
  StatCard,
  Badge,
  ProgressBar,
  Modal,
  Button,
  Card,
  Alert,
  EmptyState,
}
