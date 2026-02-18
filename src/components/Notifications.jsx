import { useState, useRef, useEffect } from "react"
import ReactDOM from "react-dom"

export default function Notifications() {
  const [open, setOpen] = useState(false)
  const [dropdownPos, setDropdownPos] = useState({ top: 0, right: 0 })
  const buttonRef = useRef(null)

  useEffect(() => {
    if (open && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect()
      setDropdownPos({
        top: rect.bottom + 12,
        right: window.innerWidth - rect.right
      })
    }
  }, [open])

  useEffect(() => {
    const handleClose = (e) => {
      if (buttonRef.current && !buttonRef.current.contains(e.target)) {
        setOpen(false)
      }
    }

    if (open) {
      // Prevent scrolling when notification panel is open
      document.body.style.overflow = 'hidden'
      document.addEventListener('click', handleClose)
      return () => {
        document.removeEventListener('click', handleClose)
        document.body.style.overflow = 'unset'
      }
    }
  }, [open])

  return (
    <>
      {/* Bell Button */}
      <button
        ref={buttonRef}
        onClick={() => setOpen(!open)}
        className="relative p-3 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 text-white text-xl shadow-lg shadow-purple-500/40 hover:shadow-purple-500/70 transition-all duration-300 transform hover:scale-110 active:scale-95 border border-purple-400/30 hover:border-purple-400/60 flex items-center justify-center"
      >
        🔔
        {/* Notification Dot */}
        <span className="absolute top-1 right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse shadow-lg shadow-red-500/50"></span>
      </button>

      {/* Portal Rendering - Notifications panel and backdrop */}
      {open && ReactDOM.createPortal(
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-[99998] bg-black/40 backdrop-blur-sm animate-in fade-in duration-200"
            onClick={() => setOpen(false)}
            style={{ pointerEvents: 'auto' }}
          ></div>

          {/* Dropdown Notification Panel */}
          <div
            className="fixed bg-gradient-to-br from-slate-900 via-slate-900 to-black shadow-2xl rounded-2xl p-6 w-96 border border-white/20 backdrop-blur-xl z-[99999] animate-in fade-in zoom-in duration-300"
            style={{
              top: `${dropdownPos.top}px`,
              right: `${dropdownPos.right}px`,
              pointerEvents: 'auto'
            }}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-black text-white text-lg uppercase tracking-wider flex items-center gap-2">
                <span className="text-2xl">🔔</span> Notifications
              </h3>
              <button
                onClick={() => setOpen(false)}
                className="text-white/50 hover:text-white text-xl transition"
              >
                ✕
              </button>
            </div>

            {/* Divider */}
            <div className="w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent mb-4"></div>

            {/* Notifications List */}
            <div className="space-y-3 text-sm max-h-[450px] overflow-y-auto scrollbar-hide">
              <div className="bg-green-900/30 border border-green-500/40 p-4 rounded-xl text-green-300 font-medium hover:bg-green-900/50 transition-all duration-300 backdrop-blur-sm cursor-pointer group hover:shadow-lg hover:shadow-green-500/20">
                <p className="text-green-100 font-bold">🫀 Heart Rate OK</p>
                <p className="text-green-300/70 text-xs mt-2">Heart rate normal throughout the day</p>
              </div>
              <div className="bg-yellow-900/30 border border-yellow-500/40 p-4 rounded-xl text-yellow-300 font-medium hover:bg-yellow-900/50 transition-all duration-300 backdrop-blur-sm cursor-pointer group hover:shadow-lg hover:shadow-yellow-500/20">
                <p className="text-yellow-100 font-bold">⚠️ Activity Goal Missed</p>
                <p className="text-yellow-300/70 text-xs mt-2">You missed yesterday's activity goal</p>
              </div>
              <div className="bg-green-900/30 border border-green-500/40 p-4 rounded-xl text-green-300 font-medium hover:bg-green-900/50 transition-all duration-300 backdrop-blur-sm cursor-pointer group hover:shadow-lg hover:shadow-green-500/20">
                <p className="text-green-100 font-bold">✅ Appointment Confirmed</p>
                <p className="text-green-300/70 text-xs mt-2">Your appointment is scheduled for tomorrow</p>
              </div>
              <div className="bg-cyan-900/30 border border-cyan-500/40 p-4 rounded-xl text-cyan-300 font-medium hover:bg-cyan-900/50 transition-all duration-300 backdrop-blur-sm cursor-pointer group hover:shadow-lg hover:shadow-cyan-500/20">
                <p className="text-cyan-100 font-bold">💧 Hydration Reminder</p>
                <p className="text-cyan-300/70 text-xs mt-2">Don't forget to drink water throughout the day</p>
              </div>
              <div className="bg-purple-900/30 border border-purple-500/40 p-4 rounded-xl text-purple-300 font-medium hover:bg-purple-900/50 transition-all duration-300 backdrop-blur-sm cursor-pointer group hover:shadow-lg hover:shadow-purple-500/20">
                <p className="text-purple-100 font-bold">🏥 Medication Reminder</p>
                <p className="text-purple-300/70 text-xs mt-2">Time to take your morning medication</p>
              </div>
            </div>

            {/* Divider */}
            <div className="w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent my-4"></div>

            {/* View All Button */}
            <button className="w-full py-2.5 text-white font-bold text-xs uppercase tracking-widest bg-gradient-to-r from-purple-600/50 to-cyan-600/50 hover:from-purple-600/70 hover:to-cyan-600/70 border border-purple-500/40 hover:border-purple-500/70 rounded-lg transition-all duration-300 shadow-lg hover:shadow-purple-500/30">
              View All Notifications →
            </button>
          </div>
        </>,
        document.body
      )}
    </>
  )
}
