import { ArrowRight, CheckCircle2, Heart, Loader2, LogIn, UserPlus } from 'lucide-react';
import { GENERATED_IMAGES } from '../data/weddingCatalog';
import { ResilientImage } from './CategoryVisual';

interface WelcomeAuthViewProps {
  onAuthClick: (mode: 'signup' | 'login') => void;
  isSigningIn: boolean;
  authError: string | null;
}

export function WelcomeAuthView({
  onAuthClick,
  isSigningIn,
  authError,
}: WelcomeAuthViewProps) {
  return (
    <div className="min-h-screen bg-[#1B1416] text-white relative flex flex-col justify-between overflow-hidden">
      {/* Full-bleed romantic couple backdrop with measured contrast scrim */}
      <div className="absolute inset-0">
        <ResilientImage
          src={GENERATED_IMAGES.heroCouple}
          alt="คู่บ่าวสาวจับมือกันท่ามกลางบรรยากาศเรือนกระจกโรแมนติก"
          fallbackVariant="couple"
          className="w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#160F11] via-[#160F11]/65 to-[#160F11]/35"
          aria-hidden="true"
        />
      </div>

      {/* Top minimal brand bar */}
      <header className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-8 pt-6 pb-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 whitespace-nowrap shrink-0">
          <Heart className="w-6 h-6 text-[#E8B4BE] fill-[#E8B4BE]" />
          <span className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-white">
            Wedding Planning
          </span>
        </div>
        <button
          type="button"
          disabled={isSigningIn}
          onClick={() => onAuthClick('login')}
          className="min-h-[44px] px-4 py-2 text-sm font-medium text-white/95 hover:text-white border border-white/35 rounded-xl bg-black/25 backdrop-blur-sm transition-colors whitespace-nowrap shrink-0 disabled:opacity-60"
        >
          เข้าสู่ระบบ
        </button>
      </header>

      {/* Main romantic centerpiece & clear mobile-first actions */}
      <main className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-8 pb-10 sm:pb-14 pt-12 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10">
        <div className="max-w-2xl">
          <p className="text-sm sm:text-base text-[#F5D6DC] font-medium mb-3">
            ผู้ช่วยวางแผนงานแต่งงานสำหรับคู่รัก
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold leading-tight text-white text-balance mb-5">
            วางแผนวันสำคัญของคุณสองคน ให้เป็นเรื่องง่ายและอบอุ่นใจ
          </h1>
          <p className="text-base sm:text-lg text-white/90 leading-relaxed mb-6 max-w-xl">
            รวมทุกอย่างที่ต้องเตรียมไว้ในที่เดียว ทั้งดูความพร้อมเป็นเปอร์เซ็นต์ ค้นหาสถานที่ แหวน ชุด พรีเวดดิ้ง ของชำร่วย ช่างภาพ และออกแบบการ์ดแต่งงานได้ทันทีบนมือถือ
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-white/90">
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#E8B4BE] shrink-0" />
              <span>ตัวหนังสือใหญ่ อ่านง่าย แตะสะดวก</span>
            </li>
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#E8B4BE] shrink-0" />
              <span>บันทึกความคืบหน้าและร้านที่จองไว้ได้ทันที</span>
            </li>
          </ul>
        </div>

        {/* Auth Card */}
        <div className="w-full lg:max-w-md bg-white/95 text-[#231B1E] rounded-3xl p-6 sm:p-8 shadow-2xl border border-white/60 backdrop-blur-md">
          <h2 className="font-display text-2xl font-semibold text-[#231B1E] mb-2">
            เริ่มต้นวางแผนแต่งงาน
          </h2>
          <p className="text-sm text-[#5E5256] leading-relaxed mb-6">
            เลือกสมัครสมาชิกใหม่เพื่อกรอกข้อมูลคู่รัก หรือเข้าสู่ระบบเพื่อดูแผนที่บันทึกไว้
          </p>

          {authError && (
            <div
              role="alert"
              className="mb-4 p-3.5 rounded-xl bg-red-50 border border-red-200 text-sm text-red-800"
            >
              {authError}
            </div>
          )}

          <div className="space-y-3">
            <button
              type="button"
              disabled={isSigningIn}
              onClick={() => onAuthClick('signup')}
              className="w-full min-h-[52px] px-5 py-3.5 rounded-2xl bg-[#8C2D46] hover:bg-[#742339] active:scale-[0.99] text-white font-semibold text-base flex items-center justify-center gap-2.5 transition-all shadow-md shadow-[#8C2D46]/25 disabled:opacity-60"
            >
              {isSigningIn ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <UserPlus className="w-5 h-5" />
              )}
              <span>Sign Up · สมัครใหม่เริ่มวางแผน</span>
              <ArrowRight className="w-4 h-4 ml-auto" />
            </button>

            <button
              type="button"
              disabled={isSigningIn}
              onClick={() => onAuthClick('login')}
              className="w-full min-h-[52px] px-5 py-3.5 rounded-2xl bg-[#F7F5F2] hover:bg-[#EFEAE4] border border-[#DFD8CF] text-[#231B1E] font-semibold text-base flex items-center justify-center gap-2.5 transition-colors disabled:opacity-60"
            >
              <LogIn className="w-5 h-5 text-[#8C2D46]" />
              <span>Log In · เข้าสู่ระบบคู่รัก</span>
            </button>
          </div>

          <p className="mt-5 text-xs text-[#6B5E62] text-center leading-relaxed">
            ใช้บัญชี Google แตะปุ่มเดียว ไม่ต้องตั้งรหัสผ่านให้ยุ่งยาก
          </p>
        </div>
      </main>
    </div>
  );
}
