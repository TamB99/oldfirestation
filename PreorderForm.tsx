import { useState, useEffect } from 'react';
import { Clock, MapPin, Sparkles, Footprints, AlertCircle, RefreshCw } from 'lucide-react';
import { OPENING_HOURS } from '../data';

export default function StatusIndicator() {
  const [testDay, setTestDay] = useState<number | null>(null); // None means use real-time
  const [testHour, setTestHour] = useState<number | null>(null); // None means use real-time
  const [status, setStatus] = useState({ isOpen: false, message: '', nextOpening: '' });

  // Compute status
  useEffect(() => {
    const calculateStatus = () => {
      const now = new Date();
      // Use override values if provided
      const day = testDay !== null ? testDay : now.getDay();
      const currentHour = testHour !== null ? testHour : now.getHours();
      
      const hoursMap = OPENING_HOURS as any;
      const hoursForDay = hoursMap[day];

      if (!hoursForDay || hoursForDay.closed) {
        // Find next opening day
        let nextDay = (day + 1) % 7;
        let daysAhead = 1;
        while ((!hoursMap[nextDay] || hoursMap[nextDay].closed) && daysAhead < 7) {
          nextDay = (nextDay + 1) % 7;
          daysAhead++;
        }
        const nextDayLabel = hoursMap[nextDay]?.label || 'Tuesday';
        const nextDayOpen = hoursMap[nextDay]?.open || 8;
        return {
          isOpen: false,
          message: 'Closed at the moment',
          nextOpening: `We open next on ${nextDayLabel} at ${nextDayOpen}am`
        };
      }

      if (currentHour >= hoursForDay.open && currentHour < hoursForDay.close) {
        const remaining = hoursForDay.close - currentHour;
        let suffix = `Closing in ${remaining} hour${remaining > 1 ? 's' : ''}`;
        if (remaining === 1) {
          suffix = "Closing shortly (within the hour)";
        }
        return {
          isOpen: true,
          message: 'Ablaze and Open Now!',
          nextOpening: `${hoursForDay.label} hours are ${hoursForDay.open}am — ${hoursForDay.close > 12 ? hoursForDay.close - 12 + 'pm' : hoursForDay.close + 'am'} (${suffix})`
        };
      } else {
        // Closed but today is a operating day
        if (currentHour < hoursForDay.open) {
          return {
            isOpen: false,
            message: 'Closed for the night/morning',
            nextOpening: `Opening today at ${hoursForDay.open}am`
          };
        } else {
          // Closed later today, find tomorrow
          let nextDay = (day + 1) % 7;
          let daysAhead = 1;
          while ((!hoursMap[nextDay] || hoursMap[nextDay].closed) && daysAhead < 7) {
            nextDay = (nextDay + 1) % 7;
            daysAhead++;
          }
          const nextDayLabel = hoursMap[nextDay]?.label || 'Tuesday';
          const nextDayOpen = hoursMap[nextDay]?.open || 8;
          return {
            isOpen: false,
            message: 'Closed for the day',
            nextOpening: `We open next on ${nextDayLabel} at ${nextDayOpen}am`
          };
        }
      }
    };

    setStatus(calculateStatus());
  }, [testDay, testHour]);

  const resetSim = () => {
    setTestDay(null);
    setTestHour(null);
  };

  return (
    <div className="bg-stone-warm border-y border-charcoal/10 py-6 px-4 md:px-8 shadow-xs" id="status-indicator">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        
        {/* Left column: Quick status, address, dog badge */}
        <div className="flex-1 flex flex-col sm:flex-row sm:items-start gap-5">
          {/* Circular badge design */}
          <div className="flex flex-col items-center sm:items-start justify-center">
            <span className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-display font-bold uppercase tracking-wider shadow-xs ${
              status.isOpen 
                ? 'bg-sage/10 text-sage border border-sage/30' 
                : 'bg-terracotta/10 text-terracotta border border-terracotta/30'
            }`}>
              <span className={`w-2.5 h-2.5 rounded-full ${status.isOpen ? 'bg-sage animate-pulse' : 'bg-terracotta'}`}></span>
              {status.message}
            </span>
            <p className="text-xs font-medium text-charcoal/60 mt-2 text-center sm:text-left">{status.nextOpening}</p>
          </div>

          <div className="border-l border-charcoal/10 pl-5 flex-1 space-y-2">
            <div className="flex items-start gap-2 text-sm text-charcoal/80">
              <MapPin className="w-4 h-4 text-terracotta mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold">The Old Fire Station</p>
                <p className="text-xs text-charcoal/60">Albert Street, University of Salford, M5 4WT</p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-sage font-medium">
              <Footprints className="w-3.5 h-3.5 shrink-0" />
              <span>🐾 100% Dog Friendly &ndash; complimentary treats at the bar!</span>
            </div>
          </div>
        </div>

        {/* Right column: Interactive Visiting Simulation Tool */}
        <div className="bg-white/80 backdrop-blur-xs border border-charcoal/5 rounded-xl p-4 lg:max-w-md w-full">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-xs font-display font-medium text-charcoal/80 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-terracotta" />
              PLAN YOUR VISIT SIMULATOR
            </h4>
            {(testDay !== null || testHour !== null) && (
              <button 
                onClick={resetSim}
                className="text-[10px] font-display font-bold text-terracotta hover:underline flex items-center gap-1"
                id="btn-reset-simulator"
              >
                <RefreshCw className="w-2.5 h-2.5" />
                Reset to Live Time
              </button>
            )}
          </div>
          <p className="text-[11px] text-charcoal/50 mb-3 leading-tight">
            Select a hypothetical day and hour to test if our sourdough oven is hot and the brewery taproom has active pours!
          </p>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[10px] font-display uppercase tracking-wider text-charcoal/40 mb-1">Select Day</label>
              <select 
                value={testDay !== null ? testDay : ''} 
                onChange={(e) => setTestDay(e.target.value === '' ? null : Number(e.target.value))}
                className="w-full text-xs bg-stone-warm border border-charcoal/10 rounded-md py-1 px-2 focus:outline-none focus:ring-1 focus:ring-terracotta text-charcoal"
                id="select-sim-day"
              >
                <option value="">Live Time</option>
                <option value="2">Tuesday (8am-4pm)</option>
                <option value="3">Wednesday (8am-4pm)</option>
                <option value="4">Thursday (8am-8pm)</option>
                <option value="5">Friday (8am-9pm)</option>
                <option value="6">Saturday (9am-4pm)</option>
                <option value="0">Sunday (Closed)</option>
                <option value="1">Monday (Closed)</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-display uppercase tracking-wider text-charcoal/40 mb-1">Select Hour</label>
              <select 
                value={testHour !== null ? testHour : ''} 
                onChange={(e) => setTestHour(e.target.value === '' ? null : Number(e.target.value))}
                className="w-full text-xs bg-stone-warm border border-charcoal/10 rounded-md py-1 px-2 focus:outline-none focus:ring-1 focus:ring-terracotta text-charcoal"
                id="select-sim-hour"
              >
                <option value="">Live Time</option>
                <option value="8">8:00 AM (Oven Fresh)</option>
                <option value="10">10:00 AM (Coffee Rush)</option>
                <option value="12">12:00 PM (Lunch Special)</option>
                <option value="15">3:00 PM (Afternoon Tea)</option>
                <option value="17">5:00 PM (After Work Pints)</option>
                <option value="19">7:00 PM (Brewery Lively)</option>
                <option value="20">8:00 PM (Late Night Vibe)</option>
                <option value="22">10:00 PM (After Hours)</option>
              </select>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
