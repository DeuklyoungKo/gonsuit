import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "개인정보처리방침 — 고앤슈트 (Go & Suit)",
  description: "고앤슈트의 개인정보처리방침입니다. 고객의 소중한 정보를 보호하기 위한 정책과 AI 서비스 및 광고 서비스 관련 처리 내용을 안내합니다.",
  alternates: {
    canonical: "https://gonsuit.com/privacy",
  },
};

export default function PrivacyPage() {
  const lastUpdated = "2026.12.29";

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <main className="mx-auto max-w-3xl px-6 py-20">
        <div className="mb-12">
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">개인정보처리방침</h1>
          <p className="mt-4 text-muted-foreground">시행 일자: {lastUpdated}</p>
          <p className="mt-4 text-muted-foreground">
            모바일 게임 <strong className="text-foreground">Strange Forest Survival</strong>의 개인정보처리방침은{" "}
            <Link href="/privacy/strange-forest" className="text-primary hover:underline">
              별도 페이지
            </Link>
            에서 확인하실 수 있습니다.
          </p>
        </div>

        <div className="prose prose-zinc max-w-none">
          <section className="mb-10">
            <h2 className="text-xl font-bold mb-4">1. 개인정보의 처리 목적</h2>
            <p className="text-muted-foreground leading-relaxed">
              고앤슈트(&apos;https://gonsuit.com&apos; 이하 &apos;고앤슈트&apos;)는 다음의 목적을 위하여 개인정보를 처리합니다. 처리하고 있는 개인정보는 다음의 목적 이외의 용도로는 이용되지 않으며 이용 목적이 변경되는 경우에는 별도의 동의를 받는 등 필요한 조치를 이행할 예정입니다.
            </p>
            <ul className="list-disc pl-6 mt-2 text-muted-foreground space-y-1">
              <li>고객 문의 및 상담 서비스 제공</li>
              <li>서비스 이용에 따른 본인확인 및 알림 발송</li>
              <li>신규 서비스 개발 및 맞춤 서비스 제공</li>
              <li>광고 서비스 제공 (Google AdMob을 통한 앱 내 광고 노출)</li>
              <li>AI 서비스 제공 (WordTap 앱의 단어·문장 AI 설명 생성 — Groq AI API 활용)</li>
              <li>서비스 이용 분석 및 개선 (Firebase Analytics를 통한 사용 통계 수집 — 이름·연락처와 연결하지 않음)</li>
              <li>앱 안정성 개선 (WordTap 앱에 한해 Firebase Crashlytics를 통한 비정상 종료 진단)</li>
            </ul>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-bold mb-4">2. 수집하는 개인정보의 항목</h2>
            <p className="text-muted-foreground leading-relaxed">
              고앤슈트는 상담 및 서비스 제공을 위해 아래와 같은 개인정보를 수집하고 있습니다.
            </p>
            <ul className="list-disc pl-6 mt-2 text-muted-foreground space-y-1">
              <li>필수항목: 이름, 이메일 주소, 문의 내용</li>
              <li>수집방법: 홈페이지 내 문의하기 폼(Contact Form)</li>
              <li>광고 식별자 및 대략적 위치: Android Advertising ID(ADID), IP 주소 및 이를 통해 추정되는 대략적 위치(국가·도시 수준) — 앱 내 광고 서비스 제공 목적으로 Google AdMob에 의해 자동 수집될 수 있습니다. 위치 권한이나 GPS를 통한 정확한 위치는 수집하지 않습니다.</li>
              <li>AI 해설 요청 데이터: WordTap 앱에서 이용자가 선택한 영어 문장·단어가 AI 해설 생성을 위해 당사가 운영하는 프록시 서버(Cloudflare Workers)를 거쳐 AI 처리 사업자(Groq)로 전송됩니다. 해당 텍스트는 해설 생성 목적으로만 사용되며 당사 서버에 저장하지 않습니다.</li>
              <li>임의 식별자(UUID): WordTap 앱 설치 시 생성되는 임의의 식별자가 AI 해설 요청과 함께 전송되며, 이는 요청 빈도 제한(rate limiting) 목적으로만 사용되고 개인을 식별하지 않습니다.</li>
              <li>사용 분석 정보: 앱 인스턴스 ID, 광고 식별자(ADID), 앱 내 상호작용 이벤트(파일 열람, 음성 재생, 단어 탭, 문법 해설 사용, 화면 조회 등), 이용 방식 구분값, 기기·OS 정보, IP 주소로 추정한 대략적 위치 — Firebase Analytics를 통해 수집됩니다. 앱별 항목은 제5조에 적었습니다.</li>
              <li>오류 진단 정보(WordTap): 앱 비정상 종료(크래시) 로그, 오류 발생 시점의 기기 상태 및 스택 트레이스 — Firebase Crashlytics에 의해 자동 수집됩니다. 글소리는 Firebase Crashlytics를 사용하지 않습니다.</li>
              <li>광고 SDK의 진단 정보(글소리·WordTap): 비정상 종료 로그, 앱 시작 시간, 응답 지연, 에너지 사용량 — Google AdMob에 의해 자동 수집될 수 있습니다.</li>
            </ul>
            <div className="mt-4 rounded-lg border border-border bg-[var(--color-paper-2)] p-4">
              <p className="text-muted-foreground leading-relaxed text-sm">
                <strong className="text-foreground">기기 내에만 저장되는 정보</strong> — WordTap의 단어장·학습 기록·앱 설정 및 글소리의 읽기 위치·책갈피·환경설정·파일 목록·웹 즐겨찾기와 최근 주소는
                <strong> 이용자 기기 내부에 저장</strong>되며 당사 서버로 전송되지 않습니다. 앱을 삭제하면 기기에서 함께 제거됩니다.
                다만 기기에서 Android 자동 백업을 켠 경우, 앱 데이터의 일부가 이용자 본인의 Google 계정에 백업될 수 있습니다.
                글소리는 읽기 위치·책갈피·설정, 최근 파일 이름, 다른 앱에서 공유받은 파일이 백업되며 파일 목록과 웹 즐겨찾기·최근 주소는 백업에서 제외됩니다.
                WordTap은 단어장과 학습 기록이 백업됩니다.
                당사는 이용자의 신원과 연동된 개인정보를 서버에 저장하지 않습니다.
              </p>
            </div>

            <p className="text-muted-foreground leading-relaxed mt-4 font-medium text-foreground">[글소리] 파일과 웹페이지를 읽을 때</p>
            <ul className="list-disc pl-6 mt-2 text-muted-foreground space-y-1">
              <li><strong>파일</strong>: 이용자가 고른 파일의 내용과 파일 이름은 당사나 광고·분석 사업자에게 전송하지 않습니다. 글소리는 파일을 기기 안에서 열며, 음성은 기기에 설치된 음성 합성(TTS) 엔진이 만듭니다. 음성 합성 엔진의 데이터 처리는 해당 엔진 제공사의 방침을 따릅니다.</li>
              <li><strong>웹페이지</strong>: 글소리에서 웹페이지를 열면 해당 사이트에 직접 접속합니다. 이때 그 사이트와 사이트가 사용하는 외부 서비스가 IP 주소, 기기 정보, 쿠키 등을 수집할 수 있으며, 이는 각 사이트의 방침을 따릅니다. 주소 칸에 검색어를 입력하면 검색어가 Google 검색으로 전송됩니다.</li>
              <li><strong>방문 기록</strong>: 당사는 이용자가 연 웹페이지의 주소와 내용, 검색어를 수집하지 않습니다. 최근 주소와 즐겨찾기는 기기 안에만 저장되고 앱에서 하나씩 지울 수 있습니다. 쿠키와 사이트 저장 데이터는 웹페이지 화면을 열 때와 닫을 때 지웁니다.</li>
              <li><strong>문제 기록</strong>: 앱의 동작 상태를 적은 기록이 기기 안에 저장됩니다. 책 제목, 본문, 웹 주소는 적지 않으며, 이용자가 설정에서 「문제 기록 보내기」를 직접 누르고 보낼 곳을 고른 경우에만 전송됩니다.</li>
            </ul>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-bold mb-4">3. 개인정보의 처리 및 보유 기간</h2>
            <p className="text-muted-foreground leading-relaxed">
              고앤슈트는 법령에 따른 개인정보 보유·이용기간 또는 정보주체로부터 개인정보를 수집 시에 동의 받은 개인정보 보유·이용기간 내에서 개인정보를 처리·보유합니다.
            </p>
            <ul className="list-disc pl-6 mt-2 text-muted-foreground space-y-1">
              <li>상담 및 문의 대응: 상담 완료 후 1년</li>
              <li>앱 내 로컬 저장 데이터(단어장·학습 기록·설정 등): 이용자가 앱을 삭제할 때까지 (기기 내 보관, 삭제 시 즉시 파기)</li>
              <li>사용 분석·오류 진단 정보: Google의 보관 정책에 따름 (Firebase 기본 보관 기간)</li>
              <li>관계 법령 위반에 따른 수사·조사 등이 진행 중인 경우: 해당 수사·조사 종료 시까지</li>
            </ul>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-bold mb-4">4. 개인정보의 제3자 제공</h2>
            <p className="text-muted-foreground leading-relaxed">
              고앤슈트는 정보주체의 개인정보를 제1조(개인정보의 처리 목적)에서 명시한 범위 내에서만 처리하며, 정보주체의 동의, 법률의 특별한 규정 등 개인정보 보호법 제17조 및 제18조에 해당하는 경우에만 개인정보를 제3자에게 제공합니다. WordTap 앱의 AI 해설과 글소리·WordTap 앱의 광고 및 사용 통계 분석, WordTap 앱의 오류 진단을 위해 아래와 같이 개인정보가 제3자에게 제공(처리위탁 포함)됩니다.
            </p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-sm text-muted-foreground border border-border rounded-lg">
                <thead>
                  <tr className="bg-[var(--color-paper-2)]">
                    <th className="text-left px-4 py-2 font-semibold text-foreground border-b border-border">사업자</th>
                    <th className="text-left px-4 py-2 font-semibold text-foreground border-b border-border">제공 항목</th>
                    <th className="text-left px-4 py-2 font-semibold text-foreground border-b border-border">목적</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-border">
                    <td className="px-4 py-2 font-medium">Groq, Inc.</td>
                    <td className="px-4 py-2">선택한 영어 문장·단어</td>
                    <td className="px-4 py-2">AI 문법 해설 생성</td>
                  </tr>
                  <tr className="border-b border-border">
                    <td className="px-4 py-2 font-medium">Cloudflare, Inc.</td>
                    <td className="px-4 py-2">요청 데이터 중계</td>
                    <td className="px-4 py-2">프록시 서버 운영</td>
                  </tr>
                  <tr className="border-b border-border">
                    <td className="px-4 py-2 font-medium">Google (AdMob)</td>
                    <td className="px-4 py-2">광고 식별자, IP·대략적 위치, 앱 상호작용, 진단 정보</td>
                    <td className="px-4 py-2">광고 제공, 광고 효과 분석, 부정 사용 방지</td>
                  </tr>
                  <tr className="border-b border-border">
                    <td className="px-4 py-2 font-medium">Google (Firebase Analytics)</td>
                    <td className="px-4 py-2">앱 인스턴스 ID, 광고 식별자, 이용 이벤트, 이용 방식 구분값, 대략적 위치</td>
                    <td className="px-4 py-2">사용 통계 분석 및 서비스 개선</td>
                  </tr>
                  <tr className="border-b border-border">
                    <td className="px-4 py-2 font-medium">Google (Firebase Crashlytics) — WordTap</td>
                    <td className="px-4 py-2">크래시 로그, 기기 상태</td>
                    <td className="px-4 py-2">앱 안정성 진단 및 개선</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2 font-medium">Google (Gemini)</td>
                    <td className="px-4 py-2">선택한 문장</td>
                    <td className="px-4 py-2">이용자가 본인 API 키를 등록한 경우에만 (아래 6조 참조)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-bold mb-4">5. 광고·분석·오류 진단 서비스 (Google AdMob · Firebase)</h2>
            <p className="text-muted-foreground leading-relaxed">
              고앤슈트의 아래 앱은 광고 제공과 서비스 개선을 위한 사용 통계 분석, 앱 안정성 확보를 위해 다음 서비스를 사용합니다.
            </p>
            <ul className="list-disc pl-6 mt-3 mb-3 text-muted-foreground space-y-1">
              <li><strong>글소리</strong> — 노안 친화형 텍스트 리더 앱 (Android): Google AdMob, Firebase Analytics</li>
              <li><strong>WordTap</strong> — AI 문법 해설 영어 학습 앱 (Android): Google AdMob, Firebase Analytics, Firebase Crashlytics</li>
            </ul>

            <p className="text-muted-foreground leading-relaxed mt-4 font-medium text-foreground">[광고] Google AdMob</p>
            <ul className="list-disc pl-6 mt-2 text-muted-foreground space-y-1">
              <li>수집 주체: Google LLC (Google AdMob)</li>
              <li>수집 항목: Android Advertising ID(ADID)와 앱 세트 ID 등 기기 식별자, 앱 상호작용(앱 실행, 탭 등), 기기 정보, 진단 정보(비정상 종료 로그, 앱 시작 시간, 응답 지연, 에너지 사용량), IP 주소 및 이를 통해 추정되는 <strong>대략적 위치</strong>(국가·도시 수준)</li>
              <li>이용 목적: 맞춤형 광고 노출, 광고 효과 측정 및 분석, 부정 클릭 방지와 보안</li>
              <li>※ 본 앱은 위치 권한을 요구하지 않으며 GPS 등 정확한 위치정보를 수집하지 않습니다. 위 위치는 광고 SDK가 IP 주소로 추정하는 개략적 지역 정보입니다.</li>
              <li>보유 기간: Google의 개인정보처리방침에 따름</li>
            </ul>

            <p className="text-muted-foreground leading-relaxed mt-4 font-medium text-foreground">[분석 도구] Firebase Analytics (Google Analytics)</p>
            <ul className="list-disc pl-6 mt-2 text-muted-foreground space-y-1">
              <li>수집 주체: Google LLC (Firebase / Google Analytics)</li>
              <li>수집 항목: 앱 인스턴스 ID, 광고 식별자(ADID), 앱 이용 이벤트, 이용 방식 구분값, 기기·OS 정보, IP 주소로 추정한 대략적 위치</li>
              <li><strong>글소리 이벤트</strong>: 파일 추가(추가한 경로와 보유 파일 수), 파일 열람(파일 형식), 음성 재생(재생할 때 화면이 켜져 있었는지), 보유한 파일을 모두 읽은 상태(보유 파일 수)</li>
              <li><strong>글소리 이용 방식 구분값</strong>: 보유 파일 수 구간, 직접 추가한 파일이 있는지, 주로 화면을 보며 읽는지 화면을 끄고 듣는지</li>
              <li><strong>WordTap 이벤트</strong>: 단어 탭(사전 조회), AI 문법 해설 성공, 단어장 저장, 무료 해설 한도 소진 — 네 가지이며 발생 사실만 기록하고 별도 항목을 함께 보내지 않습니다.</li>
              <li><strong>두 앱 공통</strong>: 첫 실행, 이용 시작, 화면 조회, 앱 업데이트 등 Firebase가 자동으로 기록하는 이벤트</li>
              <li>이용 목적: 서비스 이용 패턴 분석 및 개선 (리텐션 측정)</li>
              <li>보유 기간: Google의 개인정보처리방침에 따름</li>
            </ul>

            <p className="text-muted-foreground leading-relaxed mt-4 font-medium text-foreground">[오류 진단] Firebase Crashlytics — WordTap만 해당</p>
            <ul className="list-disc pl-6 mt-2 text-muted-foreground space-y-1">
              <li>수집 주체: Google LLC (Firebase Crashlytics)</li>
              <li>수집 항목: 앱 비정상 종료(크래시) 로그, 스택 트레이스, 오류 발생 시점의 기기·OS 상태, 앱 인스턴스 식별자</li>
              <li>이용 목적: 오류 원인 파악 및 앱 안정성 개선</li>
              <li>보유 기간: Google의 개인정보처리방침에 따름</li>
              <li>이용자가 입력한 학습 내용이나 선택한 텍스트는 크래시 로그에 포함되지 않습니다.</li>
            </ul>

            <p className="text-muted-foreground leading-relaxed mt-3">
              Google의 개인정보 처리 방식에 대한 자세한 내용은{" "}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                Google 개인정보처리방침
              </a>
              을 참조하시기 바랍니다.
            </p>
            <ul className="list-disc pl-6 mt-3 text-muted-foreground space-y-1">
              <li><strong>맞춤형 광고 거부</strong>: 기기의 [설정 → Google → 광고] 메뉴에서 광고 개인 최적화를 선택 해제하거나 광고 ID를 재설정할 수 있습니다.</li>
              <li><strong>사용 통계 수집 거부</strong>: 앱을 삭제하면 수집이 중단됩니다. 기기의 광고 설정에서 광고 ID를 삭제하면 광고 식별자는 더 이상 수집되지 않지만, 사용 통계 자체는 계속 수집됩니다. 이미 수집된 정보에 대한 문의와 삭제 요청은 <a href="mailto:info@gonsuit.com" className="text-primary hover:underline">info@gonsuit.com</a>으로 하실 수 있습니다.</li>
            </ul>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-bold mb-4">6. AI 서비스 제공 (WordTap)</h2>
            <p className="text-muted-foreground leading-relaxed">
              고앤슈트의 <strong>WordTap</strong> 앱은 단어·문장 선택 시 AI 기반 문법 해설을 제공합니다.
              기본적으로 이용자가 선택한 텍스트는 당사가 운영하는 프록시 서버(Cloudflare Workers)를 거쳐 AI 처리 사업자(Groq)로 전송됩니다.
            </p>

            <p className="text-muted-foreground leading-relaxed mt-4 font-medium text-foreground">[기본] 당사 프록시 → Groq</p>
            <ul className="list-disc pl-6 mt-2 text-muted-foreground space-y-1">
              <li><strong>처리 경로</strong>: 앱 → 당사 프록시 서버(Cloudflare Workers, 미국) → Groq Inc.(미국)</li>
              <li><strong>전송 데이터</strong>: 이용자가 선택한 단어·문장 텍스트, 요청 빈도 제한용 임의 식별자(UUID)</li>
              <li><strong>이용 목적</strong>: AI 문법 해설 생성 (UUID는 요청 빈도 제한 목적으로만 사용, 개인 식별 안 함)</li>
              <li><strong>보유 기간</strong>: 해설 생성 목적으로만 사용, 당사 서버에 저장하지 않음</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed mt-2 text-sm">
              Groq의 처리 방식은{" "}
              <a
                href="https://groq.com/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                Groq 개인정보처리방침
              </a>
              을 참조하시기 바랍니다.
            </p>

            <p className="text-muted-foreground leading-relaxed mt-4 font-medium text-foreground">[선택] 이용자 본인 API 키 사용 시 (Google Gemini)</p>
            <div className="mt-2 rounded-lg border border-amber-300 bg-amber-50 p-4">
              <ul className="list-disc pl-6 text-muted-foreground space-y-1">
                <li>이용자가 설정에서 본인의 <strong>Google Gemini API 키</strong>를 등록한 경우, 선택한 문장은 당사 프록시를 거치지 않고 <strong>Google로 직접 전송</strong>됩니다.</li>
                <li>Google Gemini <strong>무료 등급</strong>은 입력 내용을 모델 개선에 사용할 수 있습니다. 이 경우 데이터 처리는{" "}
                  <a
                    href="https://policies.google.com/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    Google의 개인정보처리방침
                  </a>
                  을 따릅니다.</li>
                <li>API 키는 <strong>이용자 기기에만 암호화 저장</strong>되며 당사로 전송되지 않습니다.</li>
              </ul>
            </div>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-bold mb-4">7. 개인정보의 국외 이전</h2>
            <p className="text-muted-foreground leading-relaxed">
              고앤슈트는 서비스 제공을 위해 아래와 같이 개인정보를 국외로 이전합니다.
              이전 전 정보주체에게 아래 사항을 고지하며, 이전을 원하지 않는 경우 해당 기능 사용을 중단하실 수 있습니다.
            </p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-sm text-muted-foreground border border-border rounded-lg">
                <thead>
                  <tr className="bg-[var(--color-paper-2)]">
                    <th className="text-left px-4 py-2 font-semibold text-foreground border-b border-border">이전받는 자</th>
                    <th className="text-left px-4 py-2 font-semibold text-foreground border-b border-border">이전 국가</th>
                    <th className="text-left px-4 py-2 font-semibold text-foreground border-b border-border">이전 항목</th>
                    <th className="text-left px-4 py-2 font-semibold text-foreground border-b border-border">이전 목적</th>
                    <th className="text-left px-4 py-2 font-semibold text-foreground border-b border-border">보유·이용 기간</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-border">
                    <td className="px-4 py-2 font-medium">Cloudflare, Inc.</td>
                    <td className="px-4 py-2">미국</td>
                    <td className="px-4 py-2">선택한 텍스트·임의 식별자(UUID) 중계</td>
                    <td className="px-4 py-2">AI 해설 요청 프록시 서버 운영 (WordTap)</td>
                    <td className="px-4 py-2">중계 후 미저장 (즉시 파기)</td>
                  </tr>
                  <tr className="border-b border-border">
                    <td className="px-4 py-2 font-medium">Groq Inc.</td>
                    <td className="px-4 py-2">미국</td>
                    <td className="px-4 py-2">사용자가 선택한 텍스트 (단어·문장)</td>
                    <td className="px-4 py-2">AI 단어·문장 설명 생성 (WordTap)</td>
                    <td className="px-4 py-2">AI 응답 생성 후 즉시 파기</td>
                  </tr>
                  <tr className="border-b border-border">
                    <td className="px-4 py-2 font-medium">Google LLC (Gemini)</td>
                    <td className="px-4 py-2">미국</td>
                    <td className="px-4 py-2">사용자가 선택한 문장</td>
                    <td className="px-4 py-2">AI 해설 생성 — 이용자가 본인 API 키 등록 시에만</td>
                    <td className="px-4 py-2">Google 개인정보처리방침에 따름</td>
                  </tr>
                  <tr className="border-b border-border">
                    <td className="px-4 py-2 font-medium">Google LLC (AdMob)</td>
                    <td className="px-4 py-2">미국</td>
                    <td className="px-4 py-2">광고 식별자(ADID) 등 기기 식별자, 앱 상호작용·기기 정보, 진단 정보, IP 주소 및 추정 대략적 위치</td>
                    <td className="px-4 py-2">맞춤형 광고 노출 및 성과 측정</td>
                    <td className="px-4 py-2">Google 개인정보처리방침에 따름</td>
                  </tr>
                  <tr className="border-b border-border">
                    <td className="px-4 py-2 font-medium">Google LLC (Firebase / Google Analytics)</td>
                    <td className="px-4 py-2">미국</td>
                    <td className="px-4 py-2">앱 인스턴스 ID, 광고 식별자(ADID), 사용 이벤트, 이용 방식 구분값, 기기·OS 정보, 추정 대략적 위치</td>
                    <td className="px-4 py-2">앱 사용 통계 분석 및 서비스 개선</td>
                    <td className="px-4 py-2">Google 개인정보처리방침에 따름</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2 font-medium">Google LLC (Firebase Crashlytics) — WordTap</td>
                    <td className="px-4 py-2">미국</td>
                    <td className="px-4 py-2">크래시 로그, 스택 트레이스, 기기·OS 상태</td>
                    <td className="px-4 py-2">오류 진단 및 앱 안정성 개선</td>
                    <td className="px-4 py-2">Google 개인정보처리방침에 따름</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-muted-foreground leading-relaxed mt-3 text-sm">
              ※ 국외 이전을 원하지 않는 경우, AI 설명은 WordTap 앱에서 해당 기능을 사용하지 않으면 이전되지 않습니다(Groq). 맞춤형 광고는 기기의 광고 설정에서 해제할 수 있고, 광고와 사용 통계를 위한 이전은 앱을 삭제하면 중단됩니다(Google).
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-bold mb-4">8. 오픈소스 및 데이터 출처 고지</h2>
            <p className="text-muted-foreground leading-relaxed">
              고앤슈트의 <strong>WordTap</strong> 앱은 사전 기능 제공을 위해 아래의 오픈 데이터를 활용합니다.
            </p>
            <ul className="list-disc pl-6 mt-3 text-muted-foreground space-y-1">
              <li>
                <strong>사전 데이터</strong>: Wiktionary (
                <a
                  href="https://creativecommons.org/licenses/by-sa/4.0/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  CC BY-SA 4.0
                </a>
                ). 원본 및 이를 가공한 파생 사전 파일은 동일한 CC BY-SA 4.0 라이선스로 제공됩니다.
              </li>
            </ul>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-bold mb-4">9. 정보주체의 권리·의무 및 그 행사방법</h2>
            <p className="text-muted-foreground leading-relaxed">
              정보주체는 고앤슈트에 대해 언제든지 개인정보 열람·정정·삭제·처리정지 요구 등의 권리를 행사할 수 있습니다. 권리 행사는 이메일(info@gonsuit.com)을 통해 하실 수 있으며, 고앤슈트는 이에 대해 지체 없이 조치하겠습니다.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-bold mb-4">10. 개인정보의 파기절차 및 파기방법</h2>
            <p className="text-muted-foreground leading-relaxed">
              고앤슈트는 개인정보 보유기간의 경과, 처리목적 달성 등 개인정보가 불필요하게 되었을 때에는 지체 없이 해당 개인정보를 파기합니다. 전자적 파일 형태의 정보는 기록을 재생할 수 없는 기술적 방법을 사용하여 파기합니다.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-bold mb-4">11. 개인정보 보호책임자</h2>
            <p className="text-muted-foreground leading-relaxed">
              고앤슈트는 개인정보 처리에 관한 업무를 총괄해서 책임지고, 개인정보 처리와 관련한 정보주체의 불만처리 및 피해구제 등을 위하여 아래와 같이 개인정보 보호책임자를 지정하고 있습니다.
            </p>
            <ul className="list-none pl-0 mt-4 text-muted-foreground space-y-1">
              <li><strong>성명/담당</strong>: 고앤슈트 운영팀</li>
              <li><strong>연락처</strong>: <a href="mailto:info@gonsuit.com" className="text-primary hover:underline">info@gonsuit.com</a></li>
            </ul>
          </section>

          <section className="mt-16 border-t border-border pt-8 text-sm text-muted-foreground">
            <p>본 방침은 {lastUpdated}부터 시행됩니다.</p>
            <p className="mt-2">이전 시행일: 2026.09.01. 이번 변경: 글소리의 수집 항목과 웹페이지 읽기 안내 추가, 오류 진단 도구의 적용 앱 정정, 사용 통계 거부 방법 정정.</p>
            <p className="mt-2">연관 서비스: Trend Scouter, 글소리, WordTap</p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
