// --- CORE VOLUMETRIC STYLES & CONSTANTS ---
export const BASE_COLOR = '#0a0a0f';
export const CARD_STYLE =
  "w-full rounded-[20px] p-6 border border-white/10 bg-[#1D1D1D] shadow-[0_20px_40px_rgba(0,0,0,0.6),inset_0_0.5px_13px_rgba(255,255,255,0.08)] [background-image:radial-gradient(at_bottom_left,rgba(150,60,20,0.5)_0%,transparent_50%),radial-gradient(at_top_left,rgba(101,48,51,0.3)_0%,transparent_50%),radial-gradient(at_bottom_right,rgba(131,81,40,0.5)_0%,transparent_50%)]";

export const INNER_WELL_STYLE =
  "bg-[#131313] border border-white/5 shadow-[0_3px_5px_rgba(0,0,0,0.8),inset_0_2px_3px_rgba(78,78,76,0.5),inset_0_-1px_2px_rgba(0,0,0,0.8)]";

export const BUTTON_PILL_STYLE =
  "bg-[#3C3C3C] border border-black/50 shadow-[inset_0_1px_2px_rgba(255,255,255,0.1),inset_0_-1px_1px_rgba(0,0,0,0.3)]";

export const ACTIVE_FILL_STYLE =
  "bg-gradient-to-b from-white to-gray-300 shadow-[0_1px_3px_rgba(0,0,0,0.2)]";

// ★ NEW: Glowing Lava Orange Volumetric Active Effect
export const VOLUMETRIC_ACTIVE_STYLE =
  "bg-orange-700/60 border-orange-500/30 shadow-[inset_0_2px_4px_rgba(255,255,255,0.2),inset_0_-2px_4px_rgba(0,0,0,0.3),0_4px_8px_rgba(0,0,0,0.6),0_8px_16px_rgba(0,0,0,0.4),0_0_24px_rgba(255,107,0,0.4)]";
export const VOLUMETRIC_HOVER_STYLE =
  "hover:bg-orange-600/70 hover:border-orange-500/50 hover:shadow-[inset_0_2px_4px_rgba(255,255,255,0.25),inset_0_-2px_4px_rgba(0,0,0,0.4),0_6px_12px_rgba(0,0,0,0.7),0_12px_24px_rgba(0,0,0,0.5),0_0_32px_rgba(255,107,0,0.6)]";
export const ORANGE_GLOW_STYLE =
  "shadow-[0_0_8px_rgba(255,107,0,0.4)]";
export const ORANGE_FOCUS_STYLE =
  "focus:shadow-[0_0_12px_rgba(255,107,0,0.6)] focus:border-orange-500/50";

// --- MILITARY HARDWARE THEME ---
export const militaryTheme = {
    frame: "bg-gradient-to-b from-[#2a2a2a] to-[#1a1a1a] border-t border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_1px_2px_black]",
    bezel: "border-t border-[#444] rounded-lg",
};
