import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-white font-sans text-zinc-900 antialiased">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-zinc-200/80 bg-white/90 backdrop-blur-md">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="text-xl font-bold tracking-tight text-zinc-900">
            EventCAT
          </Link>
          <div className="hidden items-center gap-8 md:flex">
            <Link href="#products" className="text-sm font-medium text-zinc-600 hover:text-zinc-900">
              제품
            </Link>
            <Link href="#pricing" className="text-sm font-medium text-zinc-600 hover:text-zinc-900">
              가격 안내
            </Link>
            <Link href="#blog" className="text-sm font-medium text-zinc-600 hover:text-zinc-900">
              블로그
            </Link>
            <Link href="#support" className="text-sm font-medium text-zinc-600 hover:text-zinc-900">
              고객 센터
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-zinc-500">한국어</span>
            <Link
              href="#start"
              className="rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-zinc-700"
            >
              지금 무료 시작하기
            </Link>
          </div>
        </nav>
      </header>

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden px-6 pt-20 pb-28 md:pt-28 md:pb-36">
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-indigo-50/60 to-white" />
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-zinc-900 md:text-5xl lg:text-6xl">
              Break barriers.
              <br />
              <span className="text-indigo-600">Connect deeply.</span>
              <br />
              Share moments.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-zinc-600 md:text-xl">
              EventCAT은 글로벌 이벤트와 온라인 회의에서 실시간 AI 통역을 지원하여
              모두가 같은 경험을 공유하게 합니다.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="#start"
                className="rounded-full bg-indigo-600 px-6 py-3.5 text-base font-medium text-white shadow-lg shadow-indigo-600/25 transition hover:bg-indigo-500"
              >
                이벤트캣 시작하기
              </Link>
              <Link
                href="#products"
                className="rounded-full border border-zinc-300 bg-white px-6 py-3.5 text-base font-medium text-zinc-700 transition hover:bg-zinc-50"
              >
                자세히 알아보기
              </Link>
            </div>
          </div>
        </section>

        {/* Product Cards */}
        <section id="products" className="px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-8 md:grid-cols-2">
              {/* Online Meeting */}
              <article className="group rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm transition hover:border-indigo-200 hover:shadow-lg md:p-10">
                <div className="mb-4 inline-flex rounded-lg bg-indigo-100 px-3 py-1 text-sm font-medium text-indigo-700">
                  Online Meeting
                </div>
                <h2 className="text-2xl font-bold text-zinc-900 md:text-3xl">
                  화상회의, 편한 언어로 보고 듣고 말하고 싶다면?
                </h2>
                <p className="mt-4 text-zinc-600">
                  화상회의를 위한 AI 동시통역 서비스, 이벤트캣 온라인 미팅
                </p>
                <p className="mt-6 text-sm text-zinc-500">
                  Zoom, Google Meet, MS Teams에 실시간 자막과 통역을 제공합니다. 클릭 한 번으로 EventCAT AI 통역사를 초대하세요.
                </p>
                <Link
                  href="#"
                  className="mt-6 inline-flex items-center gap-2 font-medium text-indigo-600 hover:text-indigo-700"
                >
                  자세히 알아보기
                  <span className="transition group-hover:translate-x-1">→</span>
                </Link>
              </article>

              {/* Conference */}
              <article className="group rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm transition hover:border-indigo-200 hover:shadow-lg md:p-10">
                <div className="mb-4 inline-flex rounded-lg bg-indigo-100 px-3 py-1 text-sm font-medium text-indigo-700">
                  Conference
                </div>
                <h2 className="text-2xl font-bold text-zinc-900 md:text-3xl">
                  국제 학술대회 발표, 다국어 통역이 필요하다면?
                </h2>
                <p className="mt-4 text-zinc-600">
                  컨퍼런스를 위한 AI 동시통역 자막 서비스, 이벤트캣 컨퍼런스
                </p>
                <p className="mt-6 text-sm text-zinc-500">
                  43개 언어로 연구 발표와 세미나에 실시간 통역 자막을 제공합니다. QR 또는 URL로 행사장 스크린과 모바일에도 자막 표시.
                </p>
                <Link
                  href="#"
                  className="mt-6 inline-flex items-center gap-2 font-medium text-indigo-600 hover:text-indigo-700"
                >
                  자세히 알아보기
                  <span className="transition group-hover:translate-x-1">→</span>
                </Link>
              </article>
            </div>
          </div>
        </section>

        {/* Free trial banner */}
        <section className="border-y border-zinc-200 bg-zinc-50 px-6 py-12">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 md:flex-row">
            <div>
              <h3 className="text-xl font-bold text-zinc-900 md:text-2xl">
                OnlineMeeting 1개월 무료 체험
              </h3>
              <p className="mt-1 text-zinc-600">
                실시간 AI 통역 기능을 첫 달 동안 자유롭게 이용해보세요.
              </p>
            </div>
            <div className="flex gap-4">
              <Link href="#features" className="rounded-full border border-zinc-300 bg-white px-5 py-2.5 text-sm font-medium text-zinc-700 hover:bg-zinc-50">
                주요 기능 살펴보기
              </Link>
              <Link href="#start" className="rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-500">
                한달 무료 체험하기
              </Link>
            </div>
          </div>
        </section>

        {/* 50 languages / Features */}
        <section id="features" className="px-6 py-24">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-3xl font-bold text-zinc-900 md:text-4xl">
              EventCAT은 50개 언어로
              <br />
              <span className="text-indigo-600">실시간 자막과 음성 번역</span>을 제공합니다
            </h2>
            <p className="mt-6 text-lg text-zinc-600">
              언제 어디서든, 어떤 언어든 실시간으로 이해하고 소통할 수 있습니다.
            </p>
          </div>
          <div className="mx-auto mt-16 max-w-5xl">
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  title: "실시간 다국어 자막과 음성 통역",
                  desc: "참가자들은 발표 내용을 자신의 언어로 자막으로 보고, 음성으로 들을 수 있어요.",
                },
                {
                  title: "전문 용어와 고유명사까지 정확한 번역",
                  desc: "맞춤형 전문 용어집으로 산업별, 기업별 용어를 정확히 반영한 실시간 통역 자막.",
                },
                {
                  title: "사용자 맞춤 기능",
                  desc: "스크립트 다운로드, 자동 요약본 제공, 자막 표시 화면도 상황에 맞게 조절.",
                },
                {
                  title: "철저한 정보 보안",
                  desc: "데이터를 저장하거나 학습하지 않으며, 필요 시 직접 삭제 가능. (SOC2 인증 완료)",
                },
              ].map((item, i) => (
                <div key={i} className="rounded-xl border border-zinc-200 bg-white p-6">
                  <h3 className="font-semibold text-zinc-900">{item.title}</h3>
                  <p className="mt-2 text-sm text-zinc-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="border-t border-zinc-200 bg-zinc-50 px-6 py-24">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-center text-2xl font-bold text-zinc-900 md:text-3xl">
              다양한 글로벌 사례들로 EventCAT을 경험해보세요
            </h2>
            <div className="mt-16 grid gap-8 md:grid-cols-3">
              {[
                { quote: "실시간 통역 정확도와 합리적인 비용 모두 만족스러웠습니다. 이벤트캣 덕분에 국제 세미나 준비 부담이 크게 줄었고, 앞으로 다양한 공식 행사에 활용할 예정입니다.", name: "박수빈 비서관", role: "국회의원실" },
                { quote: "실시간 번역 품질이 기대 이상으로 자연스러웠습니다. 관객들도 실시간 자막에 만족했고, 글로벌 영화제를 더욱 원활하게 운영할 수 있었어요.", name: "이희주 매니저", role: "부산영화의전당" },
                { quote: "제가 말하는 내용을 실시간으로 정확히 전달해주는 게 놀라웠어요. AI 실시간 음성 번역 기술이 전 세계 사람들을 더 가깝게 연결해준다고 느꼈습니다.", name: "데이브 클락 감독", role: "Generative AI 워크숍" },
              ].map((t, i) => (
                <blockquote key={i} className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
                  <p className="text-zinc-700">&ldquo;{t.quote}&rdquo;</p>
                  <footer className="mt-4">
                    <cite className="not-italic font-semibold text-zinc-900">{t.name}</cite>
                    <p className="text-sm text-zinc-500">{t.role}</p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section id="start" className="px-6 py-24">
          <div className="mx-auto max-w-3xl rounded-3xl bg-zinc-900 px-8 py-16 text-center md:px-12 md:py-20">
            <h2 className="text-3xl font-bold text-white md:text-4xl">
              지금 바로 EventCAT을 만나보세요!
            </h2>
            <p className="mt-4 text-lg text-zinc-300">
              온라인 회의와 행사에서 실시간 번역 및 자막을 위한 가장 유연하고 비용 효율적인 솔루션입니다. 무료 20분 체험을 시작하거나, 귀하의 팀에 맞는 구독 요금제를 선택하세요.
            </p>
            <Link
              href="#"
              className="mt-8 inline-block rounded-full bg-white px-8 py-4 text-base font-semibold text-zinc-900 transition hover:bg-zinc-100"
            >
              지금 무료 시작하기
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-200 bg-white px-6 py-12">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
            <div>
              <p className="font-bold text-zinc-900">EventCAT</p>
              <p className="mt-1 text-sm text-zinc-500">
                글로벌 행사와 회의를 위한 실시간 통역·번역·자막 솔루션
              </p>
            </div>
            <div className="grid gap-8 sm:grid-cols-3">
              <div>
                <p className="text-sm font-semibold text-zinc-900">제품</p>
                <ul className="mt-2 space-y-1 text-sm text-zinc-600">
                  <li><Link href="#" className="hover:text-zinc-900">온라인 미팅</Link></li>
                  <li><Link href="#" className="hover:text-zinc-900">컨퍼런스</Link></li>
                </ul>
              </div>
              <div>
                <p className="text-sm font-semibold text-zinc-900">가격 안내</p>
                <ul className="mt-2 space-y-1 text-sm text-zinc-600">
                  <li><Link href="#" className="hover:text-zinc-900">온라인 미팅</Link></li>
                  <li><Link href="#" className="hover:text-zinc-900">컨퍼런스</Link></li>
                </ul>
              </div>
              <div>
                <p className="text-sm font-semibold text-zinc-900">블로그</p>
                <ul className="mt-2 space-y-1 text-sm text-zinc-600">
                  <li><Link href="#" className="hover:text-zinc-900">고객 성공 사례</Link></li>
                  <li><Link href="#" className="hover:text-zinc-900">이용약관</Link></li>
                </ul>
              </div>
            </div>
          </div>
          <p className="mt-12 border-t border-zinc-200 pt-8 text-center text-sm text-zinc-500">
            © 2025 XL8 Inc. All Rights Reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
