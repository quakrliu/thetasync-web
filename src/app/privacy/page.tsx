'use client';

import { I18nProvider, useI18n } from '@/i18n/context';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

function PrivacyContent() {
  const { locale } = useI18n();
  const isZh = locale === 'zh-TW';

  return (
    <>
      <Header />
      <main className="min-h-screen pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
            {isZh ? '隱私政策' : 'Privacy Policy'}
          </h1>
          <p className="text-white/40 text-sm mb-10">
            {isZh ? '最後更新：2026 年 12 月 7 日' : 'Last updated: December 7, 2026'}
          </p>

          <div className="space-y-8 text-white/70 leading-relaxed">
            {/* Introduction */}
            <section>
              <h2 className="text-xl font-semibold text-white mb-3">
                {isZh ? '簡介' : 'Introduction'}
              </h2>
              <p>
                {isZh
                  ? '希塔之引重視您的隱私。本隱私政策說明我們在您使用本應用程式時，如何收集、使用和保護您的資訊。'
                  : 'ThetaSync ("we", "our", or "us") respects your privacy. This Privacy Policy explains how we collect, use, and protect your information when you use our application.'}
              </p>
            </section>


            {/* Trademark Disclaimer */}
            <section>
              <h2 className="text-xl font-semibold text-white mb-3">
                {isZh ? '無隸屬關係聲明' : 'No Affiliation'}
              </h2>
              <p>
                {isZh
                  ? '希塔之引是一款獨立開發的冥想與個人成長工具。本應用程式與任何療癒體系、培訓機構或官方療癒組織均無隸屬、認證或背書關係。應用程式中提及的冥想技巧與信念探索方法僅供個人成長參考之用。'
                  : 'ThetaSync is an independently developed meditation and personal growth tool. This application is not affiliated with, endorsed by, or certified by any healing system, training institute, or official healing organization. Meditation techniques and belief exploration methods referenced in the app are provided for personal growth purposes only.'}
              </p>
            </section>

            {/* Data Collection */}
            <section>
              <h2 className="text-xl font-semibold text-white mb-3">
                {isZh ? '資料收集' : 'Data Collection'}
              </h2>
              <p className="mb-3">
                {isZh
                  ? '希塔之引的設計以隱私為優先。我們收集的資料極少：'
                  : 'ThetaSync is designed with privacy first. We collect minimal data:'}
              </p>
              <ul className="list-disc list-inside space-y-2 ml-2">
                <li>
                  <strong className="text-white/90">{isZh ? '本地儲存的資料' : 'Locally stored data'}</strong>
                  {isZh
                    ? '：您的信念、練習與對話紀錄、設定和個人偏好全部儲存在您的裝置上，不會保存在我們的伺服器。使用教練、語音與分析功能時會送出哪些內容，請見下方「第三方服務」。'
                    : ': Your beliefs, practice and session history, settings, and personal preferences are all stored on your device and are never kept on our servers. For what is sent when you use the coach, voice and insights, see Third-Party Services below.'}
                </li>
                <li>
                  <strong className="text-white/90">{isZh ? '對話使用次數' : 'Conversation usage counts'}</strong>
                  {isZh
                    ? '：第一次使用教練、語音或分析功能時，App 會向我們的伺服器取得一組隨機產生的識別碼（不含姓名、Email 或裝置資訊）。伺服器只記錄這組識別碼每天使用這些功能的次數，用於每日使用上限與防止濫用。'
                    : ': The first time you use the coach, voice or insights, the app gets a randomly generated identifier from our server (it contains no name, email, or device information). The server records only how many times that identifier uses these features each day, to apply a daily limit and prevent abuse.'}
                </li>
                <li>
                  <strong className="text-white/90">{isZh ? 'IP 位址' : 'IP address'}</strong>
                  {isZh
                    ? '：發給識別碼時，伺服器會依 IP 位址記錄當天發出的數量，以防止大量註冊的濫用。以上識別碼與 IP 的次數紀錄，超過 7 天會自動刪除。'
                    : ': When an identifier is issued, the server counts how many were issued to each IP address that day, to prevent abuse through mass sign-ups. These identifier and IP counts are deleted automatically once they are more than 7 days old.'}
                </li>
                <li>
                  <strong className="text-white/90">{isZh ? '等候名單 Email' : 'Waitlist email'}</strong>
                  {isZh
                    ? '：如果您自願加入等候名單，我們僅收集您的 Email 地址，用於通知您應用程式的上架資訊。'
                    : ': If you voluntarily join our waitlist, we collect only your email address to notify you about app availability.'}
                </li>
              </ul>
            </section>

            {/* Local Storage */}
            <section>
              <h2 className="text-xl font-semibold text-white mb-3">
                {isZh ? '本地儲存' : 'Local Storage'}
              </h2>
              <p>
                {isZh
                  ? '所有個人資料，包括您的信念資料庫、練習與冥想紀錄、對話記錄、肯定語日誌、連續紀錄及偏好設定，均儲存在您的裝置上，我們無法存取。您可以隨時在應用程式的設定中匯出或匯入備份，或使用「清除所有資料」刪除全部資料。匯出的備份檔存放在您自行選擇的位置；若存到雲端硬碟等服務，將適用該服務的隱私政策。每日練習提醒是在您裝置上排程的本機通知，不經過我們的伺服器。'
                  : 'All personal data — including your belief database, practice and meditation history, conversation history, affirmation journal, streak records, and preferences — is stored on your device, and we have no access to it. You can export or import a backup in the app settings at any time, or delete everything with "Clear All Data". An exported backup file is saved wherever you choose; if you save it to a service such as cloud storage, that service\'s privacy policy applies. The daily practice reminder is a local notification scheduled on your device and does not go through our servers.'}
              </p>
            </section>

            {/* Third-Party Services */}
            <section>
              <h2 className="text-xl font-semibold text-white mb-3">
                {isZh ? '第三方服務' : 'Third-Party Services'}
              </h2>
              <p className="mb-3">
                {isZh
                  ? '希塔之引會與以下第三方服務互動。使用相關功能時，所需的資料會傳送至這些服務進行處理：'
                  : 'ThetaSync interacts with the following third-party services. When you use the related features, the data they need is sent to these services for processing:'}
              </p>
              <ul className="list-disc list-inside space-y-2 ml-2">
                <li>
                  <strong className="text-white/90">Cloudflare</strong>
                  {isZh
                    ? '：我們的中繼伺服器架設在 Cloudflare Workers 上。您的對話與文字內容只會經由它轉送給 Google，我們不會保存這些內容；伺服器只保存上方所述的使用次數紀錄（超過 7 天自動刪除）。Cloudflare 可能依其政策保留一般的連線紀錄。'
                    : ': Our relay server runs on Cloudflare Workers. Your conversation and text content only pass through it on the way to Google and are not stored by us; the server keeps only the usage counts described above (deleted after 7 days). Cloudflare may keep standard connection logs under its own policy.'}
                </li>
                <li>
                  <strong className="text-white/90">Google Gemini API</strong>
                  {isZh
                    ? '：Google 的 AI 服務，用於教練對話、對話總結、每日肯定語、個人化冥想與信念分析。使用這些功能時，您的對話內容，以及產生個人化內容所需的信念與肯定語紀錄，會傳送至 Google 的伺服器處理。在傳送任何內容給 Google 之前，App 會先說明並徵求您的同意；您可以隨時在 App 的「設定」關閉「教練、語音與分析」，關閉後不會再傳送內容給 Google。請參閱 Google 的隱私政策了解詳情。'
                    : ': Google\'s AI service. Powers the coach conversation, session summaries, daily affirmations, personalized meditations, and belief insights. When you use these features, your conversation content, and the belief and affirmation records needed to personalize the result, are sent to Google servers for processing. Before anything is sent to Google, the app explains this and asks for your consent; you can turn off "Coach, voice & insights" at any time in the app\'s Settings, after which nothing more is sent to Google. Please refer to Google\'s Privacy Policy for details.'}
                </li>
                <li>
                  <strong className="text-white/90">{isZh ? 'Google Gemini 語音合成' : 'Google Gemini speech generation'}</strong>
                  {isZh
                    ? '：教練與冥想的語音由 Google 的 Gemini 語音模型產生，要朗讀的文字會傳送至 Google 進行語音合成。'
                    : ': The voice of the coach and meditations is generated by Google\'s Gemini speech model; the text to be read aloud is sent to Google for speech generation.'}
                </li>
                <li>
                  <strong className="text-white/90">{isZh ? '裝置的語音辨識服務' : 'Your device\'s speech recognition'}</strong>
                  {isZh
                    ? '：您用說的內容，會由手機內建的語音辨識服務轉成文字（Android 通常由 Google 提供，iOS 由 Apple 提供），您的語音可能會傳送至該服務供應商處理。App 不會保存您的錄音，也不會把錄音傳給我們。'
                    : ': What you say is turned into text by the speech recognition service built into your phone (usually provided by Google on Android and by Apple on iOS), which may send your voice to that provider for processing. The app does not save your recordings and does not send them to us.'}
                </li>
                <li>
                  <strong className="text-white/90">RevenueCat</strong>
                  {isZh
                    ? '：用於管理應用程式內訂閱。RevenueCat 會建立一組匿名的使用者識別碼，並處理您的訂閱狀態和交易資訊（透過 Apple App Store 處理），但不會收到您的信念、對話等應用程式內容。請參閱 RevenueCat 的隱私政策了解詳情。'
                    : ': Used to manage in-app subscriptions. RevenueCat creates an anonymous user identifier and processes your subscription status and transaction information (handled through the Apple App Store), but does not receive your beliefs, conversations, or other app content. Please refer to the RevenueCat Privacy Policy for details.'}
                </li>
              </ul>
              <p className="mt-3">
                {isZh
                  ? '這些第三方服務有各自的隱私政策，我們建議您閱讀以了解其資料處理方式。'
                  : 'These third-party services have their own privacy policies, which we encourage you to review for details on their data handling practices.'}
              </p>
            </section>

            {/* Cookies */}
            <section>
              <h2 className="text-xl font-semibold text-white mb-3">
                {isZh ? 'Cookies 與追蹤' : 'Cookies & Tracking'}
              </h2>
              <p>
                {isZh
                  ? '希塔之引行動應用程式不使用 Cookies 或追蹤技術。本行銷網站可能使用基本的分析工具來了解流量，但不會追蹤個別使用者的個人資訊。'
                  : 'The ThetaSync mobile app does not use cookies or tracking technologies. This marketing website may use basic analytics to understand traffic patterns, but does not track individual users\' personal information.'}
              </p>
            </section>

            {/* Data Security */}
            <section>
              <h2 className="text-xl font-semibold text-white mb-3">
                {isZh ? '資料安全' : 'Data Security'}
              </h2>
              <p>
                {isZh
                  ? '傳送給 Google Gemini 的資料都經過加密連線（HTTPS）傳輸。由於您的個人資料儲存在您的裝置上，資料安全主要取決於您裝置的安全性。我們建議您使用裝置密碼鎖定，並定期使用應用程式內的匯出功能備份您的資料。'
                  : 'Data sent to Google Gemini travels over encrypted connections (HTTPS). Since your personal data is stored on your device, data security is primarily dependent on your device security. We recommend using device passcode protection and regularly backing up your data using the in-app export feature.'}
              </p>
            </section>

            {/* Children's Privacy */}
            <section>
              <h2 className="text-xl font-semibold text-white mb-3">
                {isZh ? '兒童隱私' : "Children's Privacy"}
              </h2>
              <p>
                {isZh
                  ? '希塔之引不是為 13 歲以下的兒童設計的，我們也不會有意收集兒童的個人資訊。'
                  : 'ThetaSync is not designed for children under 13, and we do not knowingly collect personal information from children.'}
              </p>
            </section>

            {/* Changes */}
            <section>
              <h2 className="text-xl font-semibold text-white mb-3">
                {isZh ? '政策變更' : 'Changes to This Policy'}
              </h2>
              <p>
                {isZh
                  ? '我們可能會不定期更新本隱私政策。如有任何重大變更，我們會透過應用程式內通知或在本頁面上公告。建議您定期查閱本頁面。'
                  : 'We may update this Privacy Policy from time to time. Any significant changes will be communicated through in-app notifications or by posting on this page. We encourage you to review this page periodically.'}
              </p>
            </section>

            {/* Contact */}
            <section>
              <h2 className="text-xl font-semibold text-white mb-3">
                {isZh ? '聯絡我們' : 'Contact Us'}
              </h2>
              <p>
                {isZh
                  ? '如果您對本隱私政策有任何疑問，歡迎透過以下方式聯絡我們：'
                  : 'If you have any questions about this Privacy Policy, please contact us at:'}
              </p>
              <p className="mt-2">
                <a
                  href="mailto:support@thetasync.quakr.dev"
                  className="text-[#E3B169] hover:underline"
                >
                  support@thetasync.quakr.dev
                </a>
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default function PrivacyPage() {
  return (
    <I18nProvider>
      <PrivacyContent />
    </I18nProvider>
  );
}
