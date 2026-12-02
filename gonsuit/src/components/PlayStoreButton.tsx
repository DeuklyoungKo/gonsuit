"use client";

import { Download } from "lucide-react";
import { trackExternalLinkClick } from "@/lib/gtag";

/* 상품 상세 페이지는 metadata를 export하는 서버 컴포넌트라 onClick을 직접
   붙일 수 없다. GA4 external_link_click 추적을 위해 Play Store 링크만
   이 클라이언트 컴포넌트로 감쌌다 (CLAUDE.md "GA4 이벤트 추적 규칙" —
   외부 링크는 추적 대상). 라벨과 아이콘은 4개 호출부가 모두 같아 안에 둔다. */
export default function PlayStoreButton({
  href,
  appName,
  className,
}: {
  href: string;
  appName: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackExternalLinkClick(`${appName} Play Store`, href)}
      className={className}
    >
      <Download className="h-4 w-4" />
      Google Play에서 다운로드
    </a>
  );
}
