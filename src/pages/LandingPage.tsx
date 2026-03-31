import { useEffect, useRef, useState } from 'react'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import AxisDiagram from '../components/AxisDiagram'

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setVisible(true) }, { threshold })
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])
  return { ref, visible }
}

function Section({ children, className = '', id }: { children: React.ReactNode; className?: string; id?: string }) {
  return (
    <section id={id} className={`py-24 md:py-32 px-6 ${className}`}>
      <div className="max-w-[1200px] mx-auto">{children}</div>
    </section>
  )
}

function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center bg-offwhite pt-16 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-softblue/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-navy/5 rounded-full blur-3xl" />
      </div>
      <div className="max-w-[1200px] mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
        <div>
          <div className="animate-fade-up">
            <span className="inline-block text-xs font-medium text-softblue bg-softblue/10 px-3 py-1 rounded-full mb-6" style={{ fontFamily: 'Inter' }}>
              AI-POWERED CEO OPERATING SYSTEM
            </span>
          </div>
          <h1 className="animate-fade-up delay-1 text-4xl md:text-[52px] font-bold leading-tight tracking-tight text-charcoal">
            시스템 없는 성장은<br />
            <span className="text-softblue">독</span>입니다.
          </h1>
          <p className="animate-fade-up delay-2 mt-6 text-lg text-midgray leading-relaxed">
            CEO브레인은 대표가 일을 하지 않게 만드는 시스템입니다.<br />
            대표의 사고를 진단하고, 사업 구조를 설계합니다.
          </p>
          <div className="animate-fade-up delay-3 mt-10 flex flex-col sm:flex-row gap-4">
            <a href="/diagnosis" className="inline-flex items-center justify-center gap-2 bg-navy text-white px-8 py-4 rounded-xl text-base font-medium hover:bg-navy-light transition-all hover:scale-[1.02] active:scale-[0.98]">
              무료 CEO 진단 시작 <ArrowRight size={18} />
            </a>
          </div>
          <div className="animate-fade-up delay-4 mt-8 flex items-center gap-6 text-sm text-midgray">
            <span className="flex items-center gap-1.5"><CheckCircle2 size={14} className="text-softgreen" /> 12문항 진단</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 size={14} className="text-softgreen" /> AI 분석 리포트</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 size={14} className="text-softgreen" /> CEO 유형 도출</span>
          </div>
        </div>
        <div className="hidden md:flex justify-center animate-fade-up delay-2">
          <AxisDiagram />
        </div>
      </div>
    </section>
  )
}

function ProblemSection() {
  const { ref, visible } = useInView()
  return (
    <Section id="problem" className="bg-white">
      <div ref={ref} className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <div className="text-center mb-16">
          <span className="text-xs font-medium text-softred bg-softred/10 px-3 py-1 rounded-full" style={{ fontFamily: 'Inter' }}>PROBLEM</span>
          <h2 className="mt-6 text-3xl md:text-4xl font-bold text-charcoal">
            직원은 늘었는데<br />왜 나는 더 바빠졌지?
          </h2>
          <p className="mt-4 text-midgray text-lg">많은 대표들이 같은 문제를 겪고 있습니다.</p>
        </div>
        <div className="max-w-[600px] mx-auto space-y-6">
          {[
            { step: '매출 증가', icon: '📈' },
            { step: '직원 증가', icon: '👥' },
            { step: '문제 증가', icon: '⚠️' },
            { step: '대표 개입 증가', icon: '😰' },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-4">
              <span className="text-2xl">{item.icon}</span>
              <div className="flex-1 bg-offwhite rounded-xl px-6 py-4">
                <span className="text-base font-medium text-charcoal">{item.step}</span>
              </div>
              {i < 3 && <div className="text-midgray text-lg">↓</div>}
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <div className="inline-block bg-navy/5 rounded-2xl px-8 py-6">
            <p className="text-lg font-bold text-navy">이 문제의 원인은 대표 능력 부족이 아니라</p>
            <p className="text-2xl font-bold text-softred mt-2">사업 구조 부재입니다.</p>
          </div>
        </div>
      </div>
    </Section>
  )
}

function SolutionSection() {
  const { ref, visible } = useInView()
  return (
    <Section id="solution">
      <div ref={ref} className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <div className="text-center mb-16">
          <span className="text-xs font-medium text-softblue bg-softblue/10 px-3 py-1 rounded-full" style={{ fontFamily: 'Inter' }}>SOLUTION</span>
          <h2 className="mt-6 text-3xl md:text-4xl font-bold text-charcoal">
            CEO브레인의 답
          </h2>
          <p className="mt-4 text-midgray text-lg">대표 노동 구조를 시스템 구조로 전환합니다.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-8 max-w-[800px] mx-auto">
          <div className="bg-white rounded-2xl p-8 border border-lightgray">
            <div className="text-softred text-sm font-medium mb-3">BEFORE</div>
            <h3 className="text-xl font-bold text-charcoal mb-4">대표 노동 구조</h3>
            <div className="space-y-3 text-sm text-midgray">
              <p>• 대표가 직접 문제 해결</p>
              <p>• 모든 의사결정이 대표에게 집중</p>
              <p>• 성장할수록 대표가 더 바빠짐</p>
            </div>
          </div>
          <div className="bg-navy rounded-2xl p-8">
            <div className="text-softblue text-sm font-medium mb-3">AFTER</div>
            <h3 className="text-xl font-bold text-white mb-4">시스템 구조</h3>
            <div className="space-y-3 text-sm text-white/70">
              <p>• 시스템이 문제를 해결</p>
              <p>• 조직이 자율적으로 판단</p>
              <p>• 대표는 확인 → 판단 → 결정만</p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}

function ProcessSection() {
  const { ref, visible } = useInView()
  const steps = [
    { num: '01', title: 'CEO 진단', desc: '서술형 5문항 + 객관식 36문항으로 대표 사고와 사업 구조를 진단합니다.', icon: '🧠' },
    { num: '02', title: 'AI 분석', desc: '3단계 AI 엔진이 대표의 사고 패턴, 사업 구조, 숨은 두려움을 분석합니다.', icon: '🤖' },
    { num: '03', title: 'CEO 유형 도출', desc: '4가지 CEO 유형 중 당신의 유형과 개인 맞춤 리포트를 제공합니다.', icon: '📊' },
    { num: '04', title: '구조 전환', desc: 'CEO브레인 프로그램으로 대표 노동 구조를 시스템 구조로 전환합니다.', icon: '🔄' },
  ]
  return (
    <Section id="process" className="bg-white">
      <div ref={ref} className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <div className="text-center mb-16">
          <span className="text-xs font-medium text-softgreen bg-softgreen/10 px-3 py-1 rounded-full" style={{ fontFamily: 'Inter' }}>PROCESS</span>
          <h2 className="mt-6 text-3xl md:text-4xl font-bold text-charcoal">CEO브레인 프로세스</h2>
        </div>
        <div className="grid md:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <div key={i} className="text-center">
              <div className="text-4xl mb-4">{step.icon}</div>
              <div className="text-xs font-bold text-softblue mb-2" style={{ fontFamily: 'Inter' }}>{step.num}</div>
              <h3 className="text-lg font-bold text-charcoal mb-2">{step.title}</h3>
              <p className="text-sm text-midgray leading-relaxed">{step.desc}</p>
              {i < 3 && <div className="hidden md:block text-midgray text-2xl mt-4">→</div>}
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}

function TypesSection() {
  const { ref, visible } = useInView()
  const types = [
    { emoji: '🔨', type: '장인형 CEO', eng: 'Craft Founder', thought: '"결국 내가 해야 제대로 된다"', color: '#E85D5D' },
    { emoji: '⚡', type: '실행형 CEO', eng: 'Operator Founder', thought: '"일단 해결하고 보자"', color: '#F5A623' },
    { emoji: '🔒', type: '통제형 CEO', eng: 'Controller Founder', thought: '"내가 확인해야 마음이 놓인다"', color: '#8B5CF6' },
    { emoji: '⚙️', type: '시스템형 CEO', eng: 'System Architect', thought: '"사업은 구조로 돌아가야 한다"', color: '#3DB88C' },
  ]
  return (
    <Section id="types">
      <div ref={ref} className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <div className="text-center mb-16">
          <span className="text-xs font-medium text-navy bg-navy/10 px-3 py-1 rounded-full" style={{ fontFamily: 'Inter' }}>CEO TYPES</span>
          <h2 className="mt-6 text-3xl md:text-4xl font-bold text-charcoal">4가지 CEO 유형</h2>
          <p className="mt-4 text-midgray text-lg">당신은 어떤 유형의 대표인가요?</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {types.map((t, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 border border-lightgray hover:border-softblue/30 transition-all hover:-translate-y-1">
              <div className="text-3xl mb-4">{t.emoji}</div>
              <h3 className="text-lg font-bold text-charcoal">{t.type}</h3>
              <p className="text-xs text-midgray mt-1" style={{ fontFamily: 'Inter' }}>{t.eng}</p>
              <p className="mt-4 text-sm text-midgray italic">{t.thought}</p>
              <div className="mt-4 h-1 rounded-full" style={{ backgroundColor: t.color, opacity: 0.3 }} />
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}

function PricingSection() {
  const { ref, visible } = useInView()
  return (
    <Section id="pricing" className="bg-white">
      <div ref={ref} className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <div className="text-center mb-16">
          <span className="text-xs font-medium text-softblue bg-softblue/10 px-3 py-1 rounded-full" style={{ fontFamily: 'Inter' }}>PRICING</span>
          <h2 className="mt-6 text-3xl md:text-4xl font-bold text-charcoal">CEO브레인 가격</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-[900px] mx-auto">
          <div className="bg-offwhite rounded-2xl p-8 border border-lightgray text-center">
            <div className="text-sm font-medium text-midgray mb-2">STEP 1</div>
            <h3 className="text-xl font-bold text-charcoal">CEO 진단</h3>
            <div className="mt-4 text-3xl font-bold text-navy">10만원</div>
            <p className="mt-4 text-sm text-midgray">12문항 진단 + AI 분석<br />CEO 유형 + 개인 맞춤 리포트</p>
            <a href="/diagnosis" className="mt-6 inline-block bg-navy text-white px-6 py-3 rounded-xl text-sm font-medium hover:bg-navy-light transition-colors">
              진단 시작
            </a>
          </div>
          <div className="bg-navy rounded-2xl p-8 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-softblue text-white text-xs px-3 py-1 rounded-bl-lg font-medium">추천</div>
            <div className="text-sm font-medium text-white/60 mb-2">STEP 2</div>
            <h3 className="text-xl font-bold text-white">CEO브레인 프로그램</h3>
            <div className="mt-4 text-3xl font-bold text-white">300~1,000만원</div>
            <p className="mt-4 text-sm text-white/70">대표 역할 재설계<br />운영 구조 설계 + 시스템 구축</p>
            <a href="/login" className="mt-6 inline-block bg-white text-navy px-6 py-3 rounded-xl text-sm font-medium hover:bg-offwhite transition-colors">
              상담 신청
            </a>
          </div>
          <div className="bg-offwhite rounded-2xl p-8 border border-lightgray text-center">
            <div className="text-sm font-medium text-midgray mb-2">STEP 3</div>
            <h3 className="text-xl font-bold text-charcoal">CEO 운영 시스템</h3>
            <div className="mt-4 text-3xl font-bold text-navy">월 19만원~</div>
            <p className="mt-4 text-sm text-midgray">CEO 운영 대시보드<br />매출 구조 분석 + AI 의사결정</p>
            <a href="/login" className="mt-6 inline-block bg-navy text-white px-6 py-3 rounded-xl text-sm font-medium hover:bg-navy-light transition-colors">
              자세히 보기
            </a>
          </div>
        </div>
      </div>
    </Section>
  )
}

function CTASection() {
  return (
    <Section className="bg-navy text-center">
      <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">
        지금 사업이 3배 성장하면<br />
        당신의 삶은 더 자유로워질까요?
      </h2>
      <p className="mt-6 text-white/60 text-lg">
        만약 성장할수록 더 바빠질 것 같다면,<br />
        문제는 대표가 아니라 사업 구조일 가능성이 높습니다.
      </p>
      <a href="/diagnosis" className="mt-10 inline-flex items-center gap-2 bg-white text-navy px-10 py-4 rounded-xl text-base font-medium hover:bg-offwhite transition-all hover:scale-[1.02] active:scale-[0.98]">
        CEO브레인 진단 시작 <ArrowRight size={18} />
      </a>
      <p className="mt-6 text-white/40 text-sm">시스템 없는 성장은 독입니다.</p>
    </Section>
  )
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-offwhite">
      <Header />
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <ProcessSection />
      <TypesSection />
      <PricingSection />
      <CTASection />
      <Footer />
    </div>
  )
}
