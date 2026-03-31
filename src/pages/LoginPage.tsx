import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { ArrowRight, Eye, EyeOff } from 'lucide-react'

export default function LoginPage() {
  const navigate = useNavigate()
  const [isSignUp, setIsSignUp] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', password: '', company: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: Supabase auth
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen bg-offwhite flex">
      {/* 왼쪽 패널 - 브랜딩 */}
      <div className="hidden lg:flex lg:w-1/2 bg-navy relative overflow-hidden flex-col justify-between p-12">
        {/* 배경 장식 */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 right-20 w-64 h-64 bg-softblue/10 rounded-full blur-3xl" />
          <div className="absolute bottom-40 left-10 w-80 h-80 bg-softblue/5 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10">
          <Link to="/" className="flex items-center gap-2">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <rect width="32" height="32" rx="8" fill="#4A7CFF" />
              <path d="M8 16C8 11.58 11.58 8 16 8C20.42 8 24 11.58 24 16" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="16" cy="16" r="3" fill="white" />
              <path d="M16 19V24" stroke="white" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <span className="text-xl font-semibold text-white" style={{ fontFamily: 'Inter' }}>CEO브레인</span>
          </Link>
        </div>

        <div className="relative z-10">
          <h2 className="text-4xl font-bold text-white leading-tight">
            시스템 없는 성장은<br />
            독입니다.
          </h2>
          <p className="mt-4 text-white/50 text-base leading-relaxed">
            CEO브레인은 대표가 일을 하지 않게<br />
            만드는 시스템입니다.
          </p>
        </div>

        <div className="relative z-10">
          <p className="text-white/30 text-xs">&copy; 2026 CEO브레인</p>
        </div>
      </div>

      {/* 오른쪽 패널 - 폼 */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-[420px]">
          {/* 모바일 로고 */}
          <Link to="/" className="lg:hidden flex items-center gap-2 mb-10">
            <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
              <rect width="32" height="32" rx="8" fill="#1B2A4A" />
              <path d="M8 16C8 11.58 11.58 8 16 8C20.42 8 24 11.58 24 16" stroke="#4A7CFF" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="16" cy="16" r="3" fill="#4A7CFF" />
              <path d="M16 19V24" stroke="#4A7CFF" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <span className="text-lg font-semibold text-charcoal" style={{ fontFamily: 'Inter' }}>CEO브레인</span>
          </Link>

          <h1 className="text-2xl font-bold text-charcoal">
            {isSignUp ? '회원가입' : '로그인'}
          </h1>
          <p className="mt-2 text-sm text-midgray">
            {isSignUp ? '계정을 만들고 무료 진단을 시작하세요.' : '다시 오셨군요. 사고를 이어서 정리합시다.'}
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            {isSignUp && (
              <>
                <div>
                  <label className="text-xs font-medium text-charcoal mb-1.5 block">이름</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    placeholder="홍길동"
                    className="w-full px-4 py-3 rounded-xl border border-lightgray bg-white text-sm text-charcoal placeholder-midgray/50 focus:outline-none focus:border-softblue transition-colors"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-charcoal mb-1.5 block">회사명</label>
                  <input
                    type="text"
                    value={form.company}
                    onChange={e => setForm({ ...form, company: e.target.value })}
                    placeholder="주식회사 OOO"
                    className="w-full px-4 py-3 rounded-xl border border-lightgray bg-white text-sm text-charcoal placeholder-midgray/50 focus:outline-none focus:border-softblue transition-colors"
                  />
                </div>
              </>
            )}

            <div>
              <label className="text-xs font-medium text-charcoal mb-1.5 block">이메일</label>
              <input
                type="email"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                placeholder="ceo@company.com"
                className="w-full px-4 py-3 rounded-xl border border-lightgray bg-white text-sm text-charcoal placeholder-midgray/50 focus:outline-none focus:border-softblue transition-colors"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-charcoal mb-1.5 block">비밀번호</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 rounded-xl border border-lightgray bg-white text-sm text-charcoal placeholder-midgray/50 focus:outline-none focus:border-softblue transition-colors pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-midgray hover:text-charcoal transition-colors"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-navy text-white px-6 py-3.5 rounded-xl text-sm font-medium hover:bg-navy-light transition-all hover:scale-[1.01] active:scale-[0.99] mt-6!"
            >
              {isSignUp ? '계정 만들기' : '로그인'}
              <ArrowRight size={16} />
            </button>
          </form>

          {/* 구분선 */}
          <div className="mt-6 flex items-center gap-4">
            <div className="flex-1 h-px bg-lightgray" />
            <span className="text-xs text-midgray">또는</span>
            <div className="flex-1 h-px bg-lightgray" />
          </div>

          {/* 소셜 로그인 */}
          <div className="mt-6 space-y-3">
            <button
              onClick={() => navigate('/dashboard')}
              className="w-full flex items-center justify-center gap-3 border border-lightgray bg-white px-6 py-3.5 rounded-xl text-sm font-medium text-charcoal hover:bg-offwhite transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M17.64 9.2c0-.637-.057-1.252-.164-1.841H9v3.481h4.844a4.14 4.14 0 01-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4"/>
                <path d="M9 18c2.43 0 4.467-.806 5.956-2.185l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 009 18z" fill="#34A853"/>
                <path d="M3.964 10.705A5.41 5.41 0 013.682 9c0-.593.102-1.17.282-1.705V4.963H.957A8.997 8.997 0 000 9c0 1.452.348 2.827.957 4.037l3.007-2.332z" fill="#FBBC05"/>
                <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 00.957 4.963L3.964 7.3C4.672 5.17 6.656 3.58 9 3.58z" fill="#EA4335"/>
              </svg>
              Google로 계속하기
            </button>

            <button
              onClick={() => navigate('/dashboard')}
              className="w-full flex items-center justify-center gap-3 border border-lightgray bg-[#FEE500] px-6 py-3.5 rounded-xl text-sm font-medium text-[#191919] hover:bg-[#FDD800] transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path fillRule="evenodd" clipRule="evenodd" d="M9 0C4.03 0 0 3.13 0 6.99c0 2.38 1.56 4.48 3.93 5.72l-1 3.73c-.09.32.28.58.56.39l4.4-2.93c.36.04.73.06 1.11.06 4.97 0 9-3.13 9-6.99C18 3.13 13.97 0 9 0z" fill="#191919"/>
              </svg>
              카카오로 계속하기
            </button>
          </div>

          {/* 데모 모드 바로가기 */}
          <button
            onClick={() => navigate('/dashboard')}
            className="mt-4 w-full text-center text-xs text-softblue hover:underline py-2"
          >
            데모 모드로 바로 시작하기
          </button>

          {/* 전환 */}
          <p className="mt-6 text-center text-sm text-midgray">
            {isSignUp ? '이미 계정이 있으신가요?' : '아직 계정이 없으신가요?'}
            <button
              onClick={() => setIsSignUp(!isSignUp)}
              className="ml-2 text-softblue font-medium hover:underline"
            >
              {isSignUp ? '로그인' : '회원가입'}
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}
