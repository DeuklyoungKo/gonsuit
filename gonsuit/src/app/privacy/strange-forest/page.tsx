import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "개인정보처리방침 (Privacy Policy) — Strange Forest Survival",
  description:
    "모바일 게임 Strange Forest Survival의 개인정보처리방침입니다. 기기 내 저장 정보, Google AdMob 광고, 국외 이전, 맞춤형 광고 거부 방법을 한국어와 영어로 안내합니다.",
  alternates: {
    canonical: "https://gonsuit.com/privacy/strange-forest",
  },
  openGraph: {
    title: "개인정보처리방침 (Privacy Policy) — Strange Forest Survival",
    description:
      "모바일 게임 Strange Forest Survival의 개인정보처리방침 (한국어 · English)",
    url: "https://gonsuit.com/privacy/strange-forest",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "개인정보처리방침 (Privacy Policy) — Strange Forest Survival",
    description:
      "모바일 게임 Strange Forest Survival의 개인정보처리방침 (한국어 · English)",
  },
};

export default function StrangeForestPrivacyPage() {
  const effectiveDate = "2026-12-30";

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <main className="mx-auto max-w-3xl px-6 py-20">
        <div className="mb-12">
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
            개인정보처리방침 <span className="text-muted-foreground">(Privacy Policy)</span>
          </h1>
          <p className="mt-4 text-muted-foreground">
            모바일 게임 <strong className="text-foreground">Strange Forest Survival</strong>
          </p>
          <p className="mt-1 text-muted-foreground">시행일 / Effective date: {effectiveDate}</p>
          <p className="mt-6 text-sm text-muted-foreground">
            <a href="#ko" className="text-primary hover:underline">
              한국어
            </a>
            <span className="px-2" aria-hidden="true">
              ·
            </span>
            <a href="#en" className="text-primary hover:underline">
              English
            </a>
          </p>
        </div>

        <div className="prose prose-zinc max-w-none">
          {/* ───────────────────────── 한국어 ───────────────────────── */}
          <section id="ko" className="scroll-mt-24">
            <h2 className="text-2xl font-bold mb-6 border-b border-border pb-3">한국어</h2>

            <p className="text-muted-foreground leading-relaxed">
              「Strange Forest Survival」(이하 &apos;게임&apos;)이 어떤 정보를 다루는지 알려 드립니다. 게임에는 회원 가입이 없고, 개발자는 게임을 통해 받은 개인정보를 모아 두는 서버를 운영하지 않습니다.
            </p>

            <section className="mb-10 mt-8">
              <h3 className="text-xl font-bold mb-4">1. 휴대폰 안에만 저장하는 정보</h3>
              <ul className="list-disc pl-6 mt-2 text-muted-foreground space-y-1">
                <li>게임 진행 상황, 영구 특성, 환경설정</li>
                <li>플레이 기록: 게임 안에서 일어난 일과 시각, 기기 모델명, 운영체제 이름, 게임 버전</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-4">
                이 정보는 게임을 이어서 하고 오류를 확인하는 데에만 쓰며, 개발자에게 자동으로 전송하지 않습니다. 「모험 수첩」의 「진단」에서 기록을 직접 복사해 개발자에게 보내신 경우에만 개발자가 볼 수 있습니다.
              </p>
            </section>

            <section className="mb-10">
              <h3 className="text-xl font-bold mb-4">2. 광고를 위해 Google이 수집하는 정보</h3>
              <p className="text-muted-foreground leading-relaxed">
                게임은 Google AdMob의 보상형 광고를 사용합니다. 광고는 이용자가 광고 보기 버튼을 눌렀을 때만 나오며, 보지 않아도 게임을 계속할 수 있습니다. 다만 광고 동의 여부를 확인하고 광고 도구를 준비하기 위해 게임을 켤 때도 Google과 통신합니다. Google의 광고 도구는 다음 정보를 수집할 수 있습니다.
              </p>
              <ul className="list-disc pl-6 mt-2 text-muted-foreground space-y-1">
                <li>IP 주소(대략적인 위치를 추정하는 데 쓰일 수 있음)</li>
                <li>광고 ID, 앱 세트 ID 등 기기 식별자</li>
                <li>앱 실행, 화면 누름, 광고 시청 같은 이용 기록</li>
                <li>비정상 종료, 실행 시간 같은 진단 정보</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-4">
                목적은 광고 제공, 광고 성과 분석, 부정 이용 방지입니다. 게임은 GPS 위치, 연락처, 사진, 마이크, 카메라 권한을 요청하지 않습니다.
              </p>
            </section>

            <section className="mb-10">
              <h3 className="text-xl font-bold mb-4">3. 국외 이전</h3>
              <ul className="list-disc pl-6 mt-2 text-muted-foreground space-y-1">
                <li>받는 곳: Google LLC (미국 등 Google 데이터 센터가 있는 국가)</li>
                <li>항목과 목적: 위 2번과 같음</li>
                <li>시기와 방법: 게임을 켤 때(광고 동의 확인과 광고 도구 준비)와 광고를 볼 때, 암호화된 통신으로 전송</li>
                <li>
                  보유 기간과 Google에 문의하는 방법: Google의 개인정보처리방침에 따름{" "}
                  <a
                    href="https://policies.google.com/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline break-words"
                  >
                    https://policies.google.com/privacy
                  </a>
                </li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-4">
                아래 4번의 방법으로 맞춤형 광고를 거부할 수 있습니다. 전송 자체를 원하지 않으면 인터넷 연결을 끄고 게임을 하실 수 있습니다. 광고 보상을 제외한 모든 기능은 인터넷 없이 동작합니다.
              </p>
            </section>

            <section className="mb-10">
              <h3 className="text-xl font-bold mb-4">4. 맞춤형 광고를 거부하는 방법</h3>
              <ul className="list-disc pl-6 mt-2 text-muted-foreground space-y-1">
                <li>휴대폰 설정 → Google → 광고에서 광고 ID를 삭제하거나 재설정할 수 있습니다. (메뉴 이름은 기기마다 다를 수 있습니다.)</li>
                <li>유럽 등 동의가 필요한 지역에서는 처음 실행할 때 동의를 묻고, 「환경설정」의 「광고 동의」에서 언제든지 바꿀 수 있습니다.</li>
                <li>
                  Google이 정보를 사용하는 방식{" "}
                  <a
                    href="https://policies.google.com/technologies/partner-sites"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline break-words"
                  >
                    https://policies.google.com/technologies/partner-sites
                  </a>
                </li>
              </ul>
            </section>

            <section className="mb-10">
              <h3 className="text-xl font-bold mb-4">5. 보관과 삭제</h3>
              <p className="text-muted-foreground leading-relaxed">
                휴대폰에 저장한 정보는 게임을 삭제하거나, 휴대폰 설정에서 게임의 저장 공간(데이터)을 지우면 모두 삭제됩니다. 게임은 이 정보를 클라우드에 백업하지 않습니다.
              </p>
              <p className="text-muted-foreground leading-relaxed mt-4">
                이메일로 문의하신 경우 받은 내용과 이메일 주소는 답변을 위해서만 쓰고, 처리가 끝난 뒤 1년 안에 삭제합니다.
              </p>
            </section>

            <section className="mb-10">
              <h3 className="text-xl font-bold mb-4">6. 어린이</h3>
              <p className="text-muted-foreground leading-relaxed">
                게임은 만 14세 미만 어린이를 대상으로 하지 않으며, 어린이의 개인정보를 알면서 수집하지 않습니다. 어린이의 정보가 전달된 것을 알게 되면 바로 삭제합니다.
              </p>
            </section>

            <section className="mb-10">
              <h3 className="text-xl font-bold mb-4">7. 이용자의 권리</h3>
              <p className="text-muted-foreground leading-relaxed">
                개발자가 가진 개인정보(문의 이메일)에 대해 언제든지 열람, 정정, 삭제, 처리 정지를 요청할 수 있습니다. 개인정보 침해에 대한 상담은 개인정보침해신고센터(국번 없이 118,{" "}
                <a
                  href="https://privacy.kisa.or.kr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  privacy.kisa.or.kr
                </a>
                )에서 받을 수 있습니다.
              </p>
            </section>

            <section className="mb-10">
              <h3 className="text-xl font-bold mb-4">8. 방침의 변경</h3>
              <p className="text-muted-foreground leading-relaxed">
                내용이 바뀌면 게임 업데이트와 웹 페이지로 알리고 시행일을 고쳐 적습니다.
              </p>
            </section>

            <section className="mb-10">
              <h3 className="text-xl font-bold mb-4">개인정보 보호책임자 및 문의</h3>
              <ul className="list-none pl-0 mt-2 text-muted-foreground space-y-1">
                <li>gonsuit</li>
                <li>
                  <a href="mailto:support@gonsuit.com" className="text-primary hover:underline">
                    support@gonsuit.com
                  </a>
                </li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-4">시행일: {effectiveDate}</p>
            </section>
          </section>

          {/* ───────────────────────── English ───────────────────────── */}
          <section id="en" lang="en" className="scroll-mt-24 mt-16">
            <h2 className="text-2xl font-bold mb-6 border-b border-border pb-3">English</h2>

            <p className="text-muted-foreground leading-relaxed">
              This page explains what information &quot;Strange Forest Survival&quot; (the &quot;game&quot;) handles. The game has no accounts, and the developer does not run any server that collects personal information through the game.
            </p>

            <section className="mb-10 mt-8">
              <h3 className="text-xl font-bold mb-4">1. Information stored only on your phone</h3>
              <ul className="list-disc pl-6 mt-2 text-muted-foreground space-y-1">
                <li>Game progress, permanent traits and settings</li>
                <li>Play logs: events in the game and their times, device model, operating system name and game version</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-4">
                This information is used only to continue your game and to find errors. It is never sent to the developer automatically. The developer can see it only if you copy it yourself from &quot;Diagnostics&quot; in the &quot;Adventure Journal&quot; and send it.
              </p>
            </section>

            <section className="mb-10">
              <h3 className="text-xl font-bold mb-4">2. Information Google collects for ads</h3>
              <p className="text-muted-foreground leading-relaxed">
                The game uses rewarded ads from Google AdMob. An ad appears only when you press a button to watch one, and you can keep playing without watching any. However, the game also contacts Google when it starts, to check your ad consent and prepare the ad service. Google&apos;s ad service may collect the following.
              </p>
              <ul className="list-disc pl-6 mt-2 text-muted-foreground space-y-1">
                <li>IP address (may be used to estimate your approximate location)</li>
                <li>Device identifiers such as the advertising ID and app set ID</li>
                <li>Usage data such as app launches, taps and ad views</li>
                <li>Diagnostic data such as crashes and launch times</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-4">
                The purposes are to serve ads, measure ad performance and prevent fraud. The game does not ask for access to GPS location, contacts, photos, microphone or camera.
              </p>
            </section>

            <section className="mb-10">
              <h3 className="text-xl font-bold mb-4">3. Transfer to other countries</h3>
              <ul className="list-disc pl-6 mt-2 text-muted-foreground space-y-1">
                <li>Recipient: Google LLC (the United States and other countries with Google data centers)</li>
                <li>Information and purposes: the same as section 2</li>
                <li>When and how: sent over encrypted connections when the game starts (to check ad consent and prepare the ad service) and when you watch an ad</li>
                <li>
                  Retention period and how to contact Google: see Google&apos;s privacy policy{" "}
                  <a
                    href="https://policies.google.com/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline break-words"
                  >
                    https://policies.google.com/privacy
                  </a>
                </li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-4">
                You can refuse personalized ads as described in section 4. If you do not want any transfer at all, you can play with your internet connection turned off. Everything except ad rewards works offline.
              </p>
            </section>

            <section className="mb-10">
              <h3 className="text-xl font-bold mb-4">4. How to refuse personalized ads</h3>
              <ul className="list-disc pl-6 mt-2 text-muted-foreground space-y-1">
                <li>You can delete or reset your advertising ID in your phone&apos;s Settings &gt; Google &gt; Ads. (Menu names may differ by device.)</li>
                <li>In regions that require consent, such as Europe, you are asked when you first start the game, and you can change your choice at any time with &quot;Ad consent&quot; in &quot;Settings&quot;.</li>
                <li>
                  How Google uses information{" "}
                  <a
                    href="https://policies.google.com/technologies/partner-sites"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline break-words"
                  >
                    https://policies.google.com/technologies/partner-sites
                  </a>
                </li>
              </ul>
            </section>

            <section className="mb-10">
              <h3 className="text-xl font-bold mb-4">5. Storage and deletion</h3>
              <p className="text-muted-foreground leading-relaxed">
                All information stored on your phone is deleted when you uninstall the game or clear its storage (data) in your phone&apos;s settings. The game does not back this information up to the cloud.
              </p>
              <p className="text-muted-foreground leading-relaxed mt-4">
                If you contact us by email, your message and email address are used only to reply and are deleted within one year after the matter is closed.
              </p>
            </section>

            <section className="mb-10">
              <h3 className="text-xl font-bold mb-4">6. Children</h3>
              <p className="text-muted-foreground leading-relaxed">
                The game is not directed at children under 14, and we do not knowingly collect personal information from children. If we learn that we have received a child&apos;s information, we delete it right away.
              </p>
            </section>

            <section className="mb-10">
              <h3 className="text-xl font-bold mb-4">7. Your rights</h3>
              <p className="text-muted-foreground leading-relaxed">
                You can ask at any time to see, correct, delete or stop the processing of the personal information the developer holds (your support emails). In Korea, you can get advice on privacy violations from the Privacy Violation Report Center (call 118,{" "}
                <a
                  href="https://privacy.kisa.or.kr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  privacy.kisa.or.kr
                </a>
                ).
              </p>
            </section>

            <section className="mb-10">
              <h3 className="text-xl font-bold mb-4">8. Changes to this policy</h3>
              <p className="text-muted-foreground leading-relaxed">
                If this policy changes, we will announce it in a game update and on our web page and update the effective date.
              </p>
            </section>

            <section className="mb-10">
              <h3 className="text-xl font-bold mb-4">Privacy officer and contact</h3>
              <ul className="list-none pl-0 mt-2 text-muted-foreground space-y-1">
                <li>gonsuit</li>
                <li>
                  <a href="mailto:support@gonsuit.com" className="text-primary hover:underline">
                    support@gonsuit.com
                  </a>
                </li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-4">
                Effective date: {effectiveDate}
              </p>
            </section>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
