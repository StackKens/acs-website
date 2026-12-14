import React, { useState } from 'react';
import {
  Award,
  BookOpen,
  CheckSquare,
  Compass,
  FileSpreadsheet,
  GraduationCap,
  Layers,
  Lock,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  UserCheck,
  Users,
  Wallet,
} from 'lucide-react';
import { CardGlyphType, VisualTone } from '../data/acsContent';

interface VisualSurfaceProps {
  tone: VisualTone;
  label?: string;
  glyph?: CardGlyphType;
  imageSrc?: string;
  imageAlt?: string;
  showLabel?: boolean;
  variant?: 'card' | 'tile';
  className?: string;
}

interface TonePalette {
  base: string;
  washA: string;
  washB: string;
  washC: string;
  text: string;
  glyphInk: string;
  glyphWell: string;
}

const TONE_PALETTES: Record<VisualTone, TonePalette> = {
  cobalt: {
    base: '#020B2D',
    washA:
      'radial-gradient(125% 110% at 18% 20%, rgba(29, 78, 216, 0.92) 0%, rgba(30, 58, 138, 0.45) 45%, rgba(2, 11, 45, 0) 78%)',
    washB:
      'radial-gradient(95% 95% at 86% 86%, rgba(56, 189, 248, 0.36) 0%, rgba(15, 23, 42, 0) 72%)',
    washC:
      'linear-gradient(118deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0) 40%, rgba(59,130,246,0.20) 100%)',
    text: 'text-white',
    glyphInk: 'text-blue-100',
    glyphWell: 'bg-blue-400/15 ring-1 ring-blue-200/20',
  },
  forest: {
    base: '#031E1A',
    washA:
      'radial-gradient(115% 100% at 24% 20%, rgba(16, 185, 129, 0.48) 0%, rgba(6, 95, 70, 0.32) 48%, rgba(3, 30, 26, 0) 80%)',
    washB:
      'radial-gradient(95% 95% at 84% 80%, rgba(20, 184, 166, 0.42) 0%, rgba(4, 47, 46, 0) 72%)',
    washC:
      'linear-gradient(142deg, rgba(255,255,255,0.09) 0%, rgba(255,255,255,0) 50%, rgba(52,211,153,0.12) 100%)',
    text: 'text-white',
    glyphInk: 'text-emerald-100',
    glyphWell: 'bg-emerald-300/15 ring-1 ring-emerald-200/20',
  },
  slate: {
    base: '#1E1136',
    washA:
      'radial-gradient(115% 100% at 22% 18%, rgba(126, 34, 206, 0.72) 0%, rgba(88, 28, 135, 0.38) 50%, rgba(30, 17, 54, 0) 82%)',
    washB:
      'radial-gradient(95% 95% at 84% 88%, rgba(168, 85, 247, 0.36) 0%, rgba(30, 17, 54, 0) 74%)',
    washC:
      'linear-gradient(138deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0) 52%)',
    text: 'text-white',
    glyphInk: 'text-purple-100',
    glyphWell: 'bg-purple-300/15 ring-1 ring-purple-200/20',
  },
  indigo: {
    base: '#8BB8F8',
    washA:
      'radial-gradient(115% 100% at 18% 18%, rgba(224, 231, 255, 0.92) 0%, rgba(199, 210, 254, 0.65) 48%, rgba(139, 184, 248, 0) 82%)',
    washB:
      'radial-gradient(100% 95% at 88% 85%, rgba(59, 130, 246, 0.75) 0%, rgba(139, 184, 248, 0) 72%)',
    washC:
      'linear-gradient(145deg, rgba(255,255,255,0.45) 0%, rgba(147,197,253,0.2) 100%)',
    text: 'text-[#0B1736]',
    glyphInk: 'text-[#1E3A8A]',
    glyphWell: 'bg-[#1E3A8A]/10 ring-1 ring-[#1E3A8A]/15',
  },
  amber: {
    base: '#D95326',
    washA:
      'radial-gradient(115% 95% at 20% 20%, rgba(253, 186, 116, 0.78) 0%, rgba(249, 115, 22, 0.45) 48%, rgba(217, 83, 38, 0) 80%)',
    washB:
      'radial-gradient(95% 95% at 86% 84%, rgba(194, 65, 12, 0.68) 0%, rgba(217, 83, 38, 0) 72%)',
    washC:
      'linear-gradient(135deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0) 55%)',
    text: 'text-white',
    glyphInk: 'text-orange-50',
    glyphWell: 'bg-white/15 ring-1 ring-white/25',
  },
  pearl: {
    base: '#DCE2FA',
    washA:
      'radial-gradient(115% 100% at 20% 22%, rgba(255, 255, 255, 0.94) 0%, rgba(232, 236, 252, 0.72) 52%, rgba(220, 226, 250, 0) 84%)',
    washB:
      'radial-gradient(95% 95% at 85% 84%, rgba(129, 140, 248, 0.42) 0%, rgba(220, 226, 250, 0) 74%)',
    washC:
      'linear-gradient(145deg, rgba(255,255,255,0.6) 0%, rgba(165,180,252,0.2) 100%)',
    text: 'text-[#111827]',
    glyphInk: 'text-[#1E293B]',
    glyphWell: 'bg-[#1E293B]/[0.07] ring-1 ring-[#1E293B]/12',
  },
  charcoal: {
    base: '#0E0F12',
    washA:
      'radial-gradient(115% 100% at 22% 16%, rgba(82, 82, 91, 0.44) 0%, rgba(39, 39, 42, 0.22) 50%, rgba(14, 15, 18, 0) 82%)',
    washB:
      'radial-gradient(90% 90% at 85% 88%, rgba(63, 63, 70, 0.36) 0%, rgba(14, 15, 18, 0) 74%)',
    washC:
      'linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0) 50%)',
    text: 'text-white',
    glyphInk: 'text-neutral-200',
    glyphWell: 'bg-white/10 ring-1 ring-white/15',
  },
  teal: {
    base: '#38B889',
    washA:
      'radial-gradient(115% 95% at 18% 18%, rgba(209, 250, 229, 0.9) 0%, rgba(110, 231, 183, 0.55) 48%, rgba(56, 184, 137, 0) 80%)',
    washB:
      'radial-gradient(95% 95% at 86% 84%, rgba(14, 165, 233, 0.48) 0%, rgba(56, 184, 137, 0) 72%)',
    washC:
      'linear-gradient(140deg, rgba(255,255,255,0.32) 0%, rgba(56,189,248,0.18) 100%)',
    text: 'text-[#08241C]',
    glyphInk: 'text-[#064E3B]',
    glyphWell: 'bg-[#064E3B]/10 ring-1 ring-[#064E3B]/15',
  },
};

function renderGlyph(glyph: CardGlyphType, className: string) {
  const props = { className, strokeWidth: 1.6, 'aria-hidden': true as const };
  switch (glyph) {
    case 'students':
      return <GraduationCap {...props} />;
    case 'academics':
      return <BookOpen {...props} />;
    case 'attendance':
      return <CheckSquare {...props} />;
    case 'staff':
      return <UserCheck {...props} />;
    case 'finance':
      return <Wallet {...props} />;
    case 'reports':
      return <FileSpreadsheet {...props} />;
    case 'parents':
      return <MessageSquare {...props} />;
    case 'ai':
      return <Sparkles {...props} />;
    case 'headteachers':
      return <Layers {...props} />;
    case 'teachers':
      return <Users {...props} />;
    case 'privacy':
      return <Lock {...props} />;
    case 'uganda':
      return <Compass {...props} />;
    case 'ugx':
      return <ShieldCheck {...props} />;
    case 'starter':
      return <CheckSquare {...props} />;
    case 'growth':
      return <TrendingUp {...props} />;
    case 'professional':
      return <Award {...props} />;
    default:
      return <Layers {...props} />;
  }
}

export function VisualSurface({
  tone,
  label,
  glyph,
  imageSrc,
  imageAlt,
  showLabel = true,
  variant = 'card',
  className = '',
}: VisualSurfaceProps) {
  const palette = TONE_PALETTES[tone];
  const [imgFailed, setImgFailed] = useState(false);

  if (imageSrc && !imgFailed) {
    return (
      <div
        className={`relative overflow-hidden select-none bg-neutral-900 ${className}`}
      >
        <img
          src={imageSrc}
          alt={imageAlt || label || 'sernik-acs'}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden select-none ${palette.text} ${className}`}
      style={{ backgroundColor: palette.base }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
        style={{
          backgroundImage: `${palette.washA}, ${palette.washB}, ${palette.washC}`,
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.035] mix-blend-overlay"
        style={{
          backgroundImage:
            'radial-gradient(rgba(255,255,255,0.85) 0.5px, transparent 0.5px)',
          backgroundSize: '3px 3px',
        }}
      />

      {variant === 'tile' && (
        <div className="relative z-10 flex h-full w-full items-center justify-center p-4">
          {glyph ? (
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-full backdrop-blur-xs transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 ${palette.glyphWell}`}
            >
              {renderGlyph(glyph, `h-5 w-5 ${palette.glyphInk}`)}
            </div>
          ) : (
            showLabel &&
            label && (
              <span className="text-[13px] font-medium tracking-tight">
                {label}
              </span>
            )
          )}
        </div>
      )}

      {variant === 'card' && (
        <div className="relative z-10 flex h-full w-full flex-col items-center justify-center gap-3.5 p-6 text-center">
          {glyph && (
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-full backdrop-blur-xs transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 ${palette.glyphWell}`}
            >
              {renderGlyph(glyph, `h-5 w-5 ${palette.glyphInk}`)}
            </div>
          )}
          {showLabel && label && (
            <span className="text-xl sm:text-[24px] font-semibold tracking-tight transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]">
              {label}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
