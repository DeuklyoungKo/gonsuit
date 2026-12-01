"use client";

import Link from "next/link";
import Image from "next/image";
import { trackProductClick, trackCtaClick } from "@/lib/gtag";
import {
  ArrowRight,
  TrendingUp,
  Globe,
  Mail,
  ChevronRight,
  Video,
  Share2,
  SearchCode,
  MessageSquare,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// ── 서비스 데이터 ──────────────────────────────────────────
const services = [
  {
    name: "글소리",
    description:
      "txt·EPUB 파일을 불러와 크게 읽고 들을 수 있는 노안 친화형 텍스트 리더 앱. TTS 백그라운드 음성 재생, 큰 글씨 5단계, 다크모드 지원.",
    status: "운영중",
    statusColor: "bg-[var(--color-board)] text-[var(--color-board-type)]",
    href: "/products/gulsori",
    icon: null,
    imageSrc: "/images/gulsori-icon.png",
    tags: ["Android 앱", "TTS", "노안 친화"],
  },
  {
    name: "WordTap",
    description:
      "영어 문장을 읽다가 모르는 문법이 있으면 드래그 한 번으로 AI가 한국어로 해설. 단순 번역이 아닌 '왜 이렇게 쓰였는지' 구조를 알려주는 영어 학습 앱.",
    status: "운영중",
    statusColor: "bg-[var(--color-board)] text-[var(--color-board-type)]",
    href: "/products/wordtap",
    icon: null,
    imageSrc: "/images/wordtap-icon.png",
    tags: ["Android 앱", "AI 문법 해설", "영어 학습"],
  },
  {
    name: "Trend Scouter",
    description:
      "글로벌 비즈니스 트렌드를 실시간 수집·분석하여 한국 시장에 최적화된 기회 리포트를 제공합니다.",
    status: "운영중",
    statusColor: "bg-[var(--color-board)] text-[var(--color-board-type)]",
    href: "https://trend.gonsuit.com",
    icon: TrendingUp,
    imageSrc: null,
    tags: ["트렌드 분석", "AI 인사이트", "SaaS"],
  },
  {
    name: "자동 바이럴 영상 제작",
    description:
      "핵심 키워드와 원문만으로 소셜 미디어에 최적화된 쇼츠 및 바이럴 영상을 자동으로 생성합니다.",
    status: "준비중",
    statusColor: "bg-[var(--color-paper-2)] text-muted-foreground border border-border",
    href: "#",
    icon: Video,
    imageSrc: null,
    tags: ["AI 쇼츠", "영상 자동화", "마케팅"],
  },
  {
    name: "자동 SNS 홍보 시스템",
    description:
      "플랫폼별 맞춤형 문구와 인포그래픽을 생성하여 유튜브, SNS, 블로그에 자동으로 배포합니다.",
    status: "준비중",
    statusColor: "bg-[var(--color-paper-2)] text-muted-foreground border border-border",
    href: "#",
    icon: Share2,
    imageSrc: null,
    tags: ["자동 포스팅", "인포그래픽", "마케팅"],
  },
  {
    name: "사이트 최적화 엔진",
    description:
      "사이트 성능 진단부터 SEO 블로그 개선안까지, 비즈니스 지표를 높이기 위한 최적화 가이드를 제공합니다.",
    status: "준비중",
    statusColor: "bg-[var(--color-paper-2)] text-muted-foreground border border-border",
    href: "#",
    icon: SearchCode,
    imageSrc: null,
    tags: ["사이트 진단", "SEO 최적화", "성능 분석"],
  },
  {
    name: "자동 피드백 정리 프로그램",
    description:
      "흩어져 있는 고객의 피드백과 반응을 AI가 실시간으로 분석하여 핵심 인사이트를 도출합니다.",
    status: "준비중",
    statusColor: "bg-[var(--color-paper-2)] text-muted-foreground border border-border",
    href: "#",
    icon: MessageSquare,
    imageSrc: null,
    tags: ["피드백 분석", "인사이트", "CS 자동화"],
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <main>
        {/* ── Hero ───────────────────────────────────────── */}
        <section className="relative overflow-hidden border-b border-border bg-[var(--color-paper-2)]">
          <div className="relative mx-auto max-w-6xl px-6 py-24 text-center">
            {/* 게이트 54: 전에는 제목을 announce하기만 하는 이브로우였다.
                "실재하는 곳으로 가는 링크된 공지 하나"는 합법이므로 Lab으로
                보낸다 — 공개 개발이 실제로 일어나는 자리다. 홈에서 /lab으로
                가는 링크가 하나도 없던 문제도 같이 풀린다.
                뒤에 붙어 있던 "· 마이크로 SaaS 허브"는 바로 아래 리드 문장이
                이미 말하고 있어 뺐다(가운뎃점은 게이트 63 대상이기도 하다). */}
            <Link
              href="/lab"
              onClick={() => trackCtaClick("Build in Public", "hero")}
              className="hm-link mb-4 inline-flex items-center gap-2 text-sm font-medium text-[var(--color-muted)]"
            >
              <Globe className="h-3.5 w-3.5" />
              Build in Public
            </Link>

            <h1 className="mx-auto mt-6 max-w-3xl text-5xl font-bold leading-tight tracking-tight text-foreground md:text-6xl">
              상상을 현실로 만드는
              <br />
              <span className="font-extrabold text-foreground">
                기술의 가치
              </span>
              , 고앤슈트
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
              고객의 니즈에 맞춘 최적화된 마이크로 SaaS 및 AI 솔루션을 개발합니다.
              <br className="hidden md:block" />
              우리는 단순한 코딩을 넘어 비즈니스 가치를 창출하는 상품을 제안합니다.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="#services"
                onClick={() => trackCtaClick("개발 상품 보기", "hero")}
                className="hm-press hm-press-primary flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold"
              >
                개발 상품 보기
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                onClick={() => trackCtaClick("협업 문의하기", "hero")}
                className="hm-press flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold"
              >
                협업 문의하기
                <Mail className="h-4 w-4" />
              </Link>
            </div>

            {/* 지표 */}
            <div className="mt-16 grid grid-cols-3 gap-8 border-t border-border pt-10">
              {[
                { value: "5+", label: "개발 완료 상품" },
                { value: "100%", label: "고객 만족도" },
                { value: "2주", label: "MVP 제작 기간" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="hm-fig text-3xl font-bold text-foreground">{stat.value}</div>
                  <div className="mt-1 text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Services ────────────────────────────────────── */}
        <section id="services" className="border-b border-border py-20">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mb-12 text-center">
              <h2>고앤슈트 개발 상품</h2>
              <p className="mt-3 text-muted-foreground">
                비즈니스 가치를 극대화하는 최적화된 솔루션 라인업
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {services.map((svc) => {
                const isExternal = svc.href.startsWith("http");
                return (
                <Link
                  key={svc.name}
                  href={svc.href}
                  {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  onClick={() => trackProductClick(svc.name, svc.status)}
                  className="group relative flex flex-col rounded-xl border border-border bg-card p-6 shadow-sm transition-[border-color,box-shadow] duration-200 hover:border-primary/40 hover:shadow-md"
                >
                  <div className="mb-4 flex items-start justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg overflow-hidden border border-border bg-[var(--color-paper-2)]">
                      {svc.imageSrc ? (
                        <Image
                          src={svc.imageSrc}
                          alt={`${svc.name} 아이콘`}
                          width={40}
                          height={40}
                          className="h-10 w-10 rounded-lg object-cover"
                        />
                      ) : (
                        svc.icon && <svc.icon className="h-5 w-5 text-foreground" />
                      )}
                    </div>
                    <span className={`hm-fig rounded-full px-2.5 py-0.5 text-xs font-medium ${svc.statusColor}`}>
                      {svc.status}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold">{svc.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {svc.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {svc.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-[var(--color-paper-2)] border border-border px-2 py-0.5 text-xs text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center gap-1 text-xs font-medium text-foreground opacity-0 transition-opacity group-hover:opacity-100">
                    바로가기 <ChevronRight className="h-3 w-3" />
                  </div>
                </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── Contact Section ────────────────────────────────── */}
        <section id="contact" className="border-b border-border bg-[var(--color-paper-2)] py-24">
          <div className="mx-auto max-w-3xl px-6 text-center">
            <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-card border border-border text-foreground">
              <Mail className="h-6 w-6" />
            </div>
            <h2 className="mt-8">
              함께 혁신을 만들어갈 파트너를 찾습니다
            </h2>
            <p className="mt-6 text-lg text-muted-foreground">
              고앤슈트의 개발 상품 도입 문의나 맞춤형 솔루션 개발 협업이 필요하신가요?
              <br />
              전문 팀이 귀하의 비즈니스에 최적화된 기술 제안을 드립니다.
            </p>

            {/* '고앤슈트 소개서 보기' 버튼을 제거했다. onClick도 href도 없어
                눌러도 아무 일이 없었고, 연결할 소개서 파일이 저장소에 없다.
                게이트 19가 말하는 "primary 옆의 상투적인 두 번째 행동"이기도
                했다. 소개서 PDF가 생기면 다시 넣는다 —
                public/에 두고 Link + trackCtaClick("소개서 보기", "home-cta"). */}
            <div className="mt-12 flex justify-center">
              <Link
                href="/contact"
                onClick={() => trackCtaClick("상담 신청하기", "home-cta")}
                className="hm-press hm-press-primary flex w-full items-center justify-center gap-2 px-8 py-3 text-base font-semibold sm:w-auto"
              >
                상담 신청하기
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>

            <p className="mt-8 text-sm text-muted-foreground">
              평균 24시간 이내에 담당자가 답변해 드립니다.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
