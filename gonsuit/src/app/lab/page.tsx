import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ChevronRight, Newspaper, Code, Lightbulb, Clock, TrendingUp } from "lucide-react";
import { posts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Lab — 기술 인사이트 블로그",
  description:
    "마이크로 SaaS 개발, AI 활용, 바이브코딩 등 고앤슈트가 실전에서 얻은 기술 인사이트와 개발 노하우를 공유합니다.",
  alternates: {
    canonical: "https://gonsuit.com/lab",
  },
  openGraph: {
    title: "Lab — 고앤슈트 기술 인사이트 블로그",
    description:
      "마이크로 SaaS 개발, AI 활용, 바이브코딩 등 고앤슈트가 실전에서 얻은 기술 인사이트와 개발 노하우를 공유합니다.",
    url: "https://gonsuit.com/lab",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lab — 고앤슈트 기술 인사이트 블로그",
    description:
      "마이크로 SaaS 개발, AI 활용, 바이브코딩 등 고앤슈트가 실전에서 얻은 기술 인사이트와 개발 노하우를 공유합니다.",
  },
};

const iconMap = {
  Code: Code,
  Lightbulb: Lightbulb,
  Newspaper: Newspaper,
  TrendingUp: TrendingUp,
};

export default function LabPage() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Header />

      <main>
        {/* Header Section */}
        <section className="border-b border-border py-20 bg-[var(--color-paper-2)]">
          <div className="mx-auto max-w-6xl px-6">
            <div className="max-w-3xl">
              <h1 className="text-4xl font-bold tracking-tight md:text-5xl">고앤슈트 Lab</h1>
              <p className="mt-6 text-xl text-muted-foreground leading-relaxed">
                상상을 현실로 만드는 과정에서 얻은 기술적 통찰과
                비즈니스 실험의 기록을 공유합니다.
              </p>
            </div>
          </div>
        </section>

        {/* Posts Grid */}
        <section className="py-20">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => {
                const Icon = iconMap[post.iconName];
                return (
                  <Link
                    key={post.slug}
                    href={`/lab/${post.slug}`}
                    className="group block"
                  >
                    <article className="flex flex-col h-full rounded-2xl border border-border bg-card overflow-hidden transition-[border-color,box-shadow] duration-200 hover:border-primary/40 hover:shadow-md">
                      <div className="aspect-[16/9] bg-[var(--color-paper-2)] flex items-center justify-center border-b border-border transition-colors group-hover:bg-[var(--color-paper-3)]">
                        <Icon
                          className="h-12 w-12 text-foreground opacity-60 group-hover:scale-105 transition-transform"
                        />
                      </div>
                      <div className="p-6 flex-1 flex flex-col">
                        <div className="flex items-center gap-3 mb-4">
                          <span className="px-2 py-0.5 rounded-md text-xs font-medium bg-[var(--color-paper-2)] text-foreground border border-border">
                            {post.category}
                          </span>
                          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                            <Clock className="h-3 w-3" />
                            {post.readTime}
                          </div>
                        </div>
                        <h3 className="text-xl font-bold group-hover:text-primary transition-colors line-clamp-2">
                          {post.title}
                        </h3>
                        {/* 게이트 73: 본문이 3줄로 잘리는데(실제 4줄) 잘린
                            경계가 아래 날짜 줄과 간격 0px로 맞닿아 있었다.
                            mt-auto는 남는 공간만 흡수하므로 내용이 길면 간격이
                            사라진다. 줄어들지 않는 여백을 본문 쪽에 둔다. */}
                        <p className="mt-3 mb-4 text-sm text-muted-foreground leading-relaxed line-clamp-3">
                          {post.description}
                        </p>
                        <div className="mt-auto pt-6 flex items-center justify-between">
                          <span className="text-xs text-muted-foreground">{post.date}</span>
                          <div className="flex items-center gap-1 text-xs font-semibold text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                            Read More <ChevronRight className="h-3 w-3" />
                          </div>
                        </div>
                      </div>
                    </article>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
