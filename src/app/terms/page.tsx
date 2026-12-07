'use client';

import { I18nProvider, useI18n } from '@/i18n/context';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

function TermsContent() {
  const { locale } = useI18n();
  const isZh = locale === 'zh-TW';

  return (
    <>
      <Header />
      <main className="min-h-screen pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
            {isZh ? '服務條款' : 'Terms of Service'}
          </h1>
          <p className="text-white/40 text-sm mb-10">
            {isZh ? '最後更新：2026 年 12 月 7 日' : 'Last updated: December 7, 2026'}
          </p>

          <div className="space-y-8 text-white/70 leading-relaxed">
            {/* Acceptance */}
            <section>
              <h2 className="text-xl font-semibold text-white mb-3">
                {isZh ? '條款接受' : 'Acceptance of Terms'}
              </h2>
              <p>
                {isZh
                  ? '使用希塔之引即表示您同意受本服務條款約束。如果您不同意本條款的任何部分，請勿使用本應用程式。'
                  : 'By using ThetaSync ("the App"), you agree to be bound by these Terms of Service. If you do not agree to any part of these terms, please do not use the App.'}
              </p>
            </section>

            {/* App Description */}
            <section>
              <h2 className="text-xl font-semibold text-white mb-3">
                {isZh ? '應用程式說明' : 'App Description'}
              </h2>
              <p>
                {isZh
                  ? '希塔之引是一款冥想與個人成長輔助工具，提供以下功能：語音信念探索教練（可用說的或打字）、源頭引導冥想與個人化冥想、每日肯定語與肯定語日誌、信念資料庫（依層級與主題整理）、釋放與重塑引導、肌肉測試自我練習、練習紀錄與回顧、每日練習提醒，以及資料備份與匯入。每日練習提醒預設為關閉，開啟後會在您選擇的時段發送本機通知，可隨時關閉。部分功能需要網路連線。'
                  : 'ThetaSync is a meditation and personal growth companion app that provides: a voice belief exploration coach (speak or type), Source guided meditation and personalized meditations, daily affirmations and an affirmation journal, a belief database organized by level and topic, release & transform guidance, muscle testing self-practice, practice history and reflections, a daily practice reminder, and data backup and import. The daily practice reminder is off by default; once turned on, it sends a local notification at the time of day you choose, and you can turn it off at any time. Some features require an internet connection.'}
              </p>
            </section>

            {/* Medical Disclaimer */}
            <section>
              <h2 className="text-xl font-semibold text-white mb-3">
                {isZh ? '醫療免責聲明' : 'Medical Disclaimer'}
              </h2>
              <div className="p-4 rounded-lg border border-[#E3B169]/20 bg-[#E3B169]/5">
                <p className="font-medium text-white/90 mb-2">
                  {isZh ? '重要聲明' : 'Important Notice'}
                </p>
                <p>
                  {isZh
                    ? '希塔之引是一款冥想與個人成長工具，不提供醫療、心理或治療建議，亦不能替代專業醫療服務。本應用程式不用於診斷、治療、治癒或預防任何疾病或健康狀況。如有健康疑慮，請諮詢合格的醫療專業人士。'
                    : 'ThetaSync is a meditation and personal growth tool. It does not provide medical, psychological, or therapeutic advice and is not a substitute for professional healthcare. The App is not intended to diagnose, treat, cure, or prevent any disease or health condition. Consult a qualified healthcare professional for any health concerns.'}
                </p>
                <p className="mt-3">
                  {isZh
                    ? '本應用程式不是危機處理服務。如果您有傷害自己或他人的念頭，或正處於危險中，請立即撥打 119 或 110；想找人聊聊，可撥 1925 安心專線（24 小時）或 1995 生命線。教練察覺相關訊號時會停止引導並提供求助資訊，但無法保證每次都能辨識。'
                    : 'The App is not a crisis service. If you are thinking about harming yourself or someone else, or you are in danger, contact your local emergency number right away (in Taiwan, call 119 or 110; to talk to someone, call the 1925 Mental Health Hotline, 24 hours, or Lifeline at 1995). The coach stops the exploration and shares where to find help when it notices such signs, but it cannot be guaranteed to recognize them every time.'}
                </p>
              </div>
            </section>


            {/* Trademark Disclaimer */}
            <section>
              <h2 className="text-xl font-semibold text-white mb-3">
                {isZh ? '無隸屬關係聲明' : 'No Affiliation'}
              </h2>
              <p>
                {isZh
                  ? '本應用程式與任何療癒體系、培訓機構或官方療癒組織均無隸屬、認證或背書關係。應用程式中的「肌肉測試」等技巧屬於自我探索練習，並非經科學驗證的診斷方法。'
                  : 'This application is not affiliated with, endorsed by, or certified by any healing system, training institute, or official healing organization. Techniques such as "muscle testing" referenced in the app are self-exploration exercises and are not scientifically validated diagnostic methods.'}
              </p>
            </section>

            {/* User Responsibilities */}
            <section>
              <h2 className="text-xl font-semibold text-white mb-3">
                {isZh ? '使用者責任' : 'User Responsibilities'}
              </h2>
              <p className="mb-3">
                {isZh ? '使用希塔之引時，您同意：' : 'When using ThetaSync, you agree to:'}
              </p>
              <ul className="list-disc list-inside space-y-2 ml-2">
                <li>
                  {isZh
                    ? '僅將本應用程式用於個人冥想和個人成長目的'
                    : 'Use the App only for personal meditation and personal growth purposes'}
                </li>
                <li>
                  {isZh
                    ? '不以任何方式嘗試對應用程式進行逆向工程、反編譯或其他修改'
                    : 'Not attempt to reverse engineer, decompile, or otherwise modify the App'}
                </li>
                <li>
                  {isZh
                    ? '不將本應用程式用於任何非法或未經授權的目的'
                    : 'Not use the App for any illegal or unauthorized purpose'}
                </li>
                <li>
                  {isZh
                    ? '了解教練是輔助工具，不能替代合格的專業人士或醫療專業人士'
                    : 'Understand that the coach is an assistive tool and not a replacement for a qualified practitioner or healthcare professional'}
                </li>
              </ul>
            </section>

            {/* AI Features */}
            <section>
              <h2 className="text-xl font-semibold text-white mb-3">
                {isZh ? '教練、語音與分析' : 'Coach, Voice & Insights'}
              </h2>
              <p>
                {isZh
                  ? '希塔之引的教練對話、教練的聲音和信念分析由 Google Gemini 提供，並經由我們的伺服器轉送。教練的回覆由 Google 的 AI 服務自動產生，僅供參考和引導之用，可能不完全準確；教練只負責陪伴與提問，是否進行練習、如何理解自己的信念，都由您自己決定。我們對這些功能所提供的建議或回應不承擔責任。為防止濫用，這些功能設有每日使用上限。這些功能需要網路連線，其可用性取決於第三方服務，可能會因服務中斷而暫時無法使用。'
                  : 'ThetaSync\'s coach conversation, the coach\'s voice and belief insights are powered by Google Gemini and relayed through our server. The coach\'s replies are generated automatically by Google\'s AI service, are provided for guidance and informational purposes only, and may not always be accurate; the coach only accompanies you and asks questions, and whether to practice and how to understand your own beliefs is always your decision. We are not responsible for any advice or responses provided by these features. To prevent abuse, these features have a daily usage limit. They need an internet connection, and their availability depends on third-party services, so they may be temporarily unavailable due to service disruptions.'}
              </p>
            </section>

            {/* Intellectual Property */}
            <section>
              <h2 className="text-xl font-semibold text-white mb-3">
                {isZh ? '智慧財產權' : 'Intellectual Property'}
              </h2>
              <p>
                {isZh
                  ? '希塔之引應用程式的所有內容，包括但不限於文字、圖形、使用者介面、程式碼及音訊，均受智慧財產權法保護。您的個人信念資料和對話記錄屬於您自己。'
                  : 'All content within the ThetaSync app, including but not limited to text, graphics, user interfaces, code, and audio, is protected by intellectual property laws. Your personal belief data and conversation records belong to you.'}
              </p>
            </section>

            {/* Limitation of Liability */}
            <section>
              <h2 className="text-xl font-semibold text-white mb-3">
                {isZh ? '責任限制' : 'Limitation of Liability'}
              </h2>
              <p>
                {isZh
                  ? '在法律允許的最大範圍內，希塔之引及其開發者不對因使用或無法使用本應用程式而導致的任何直接、間接、附帶、特殊或衍生性損害承擔責任。本應用程式按「現狀」提供，不提供任何形式的明示或暗示擔保。'
                  : 'To the maximum extent permitted by law, ThetaSync and its developers shall not be liable for any direct, indirect, incidental, special, or consequential damages arising from the use or inability to use the App. The App is provided "as is" without warranties of any kind, either express or implied.'}
              </p>
            </section>

            {/* Data & Backups */}
            <section>
              <h2 className="text-xl font-semibold text-white mb-3">
                {isZh ? '資料與備份' : 'Data & Backups'}
              </h2>
              <p>
                {isZh
                  ? '您的資料儲存在您的裝置本地端，我們的伺服器沒有副本，因此無法替您找回。我們不負責因裝置損壞、遺失、應用程式刪除或使用「清除所有資料」而導致的資料遺失。我們強烈建議您定期使用應用程式內的匯出功能備份資料；匯入備份會取代裝置上現有的資料。'
                  : 'Your data is stored locally on your device. Our servers hold no copy, so we cannot recover it for you. We are not responsible for data loss due to device damage, loss, app deletion, or using "Clear All Data". We strongly recommend regularly backing up your data using the in-app export feature; importing a backup replaces the data currently on the device.'}
              </p>
            </section>


            {/* Subscription & In-App Purchases */}
            <section>
              <h2 className="text-xl font-semibold text-white mb-3">
                {isZh ? '訂閱與應用程式內購買' : 'Subscriptions & In-App Purchases'}
              </h2>
              <p className="mb-3">
                {isZh
                  ? '希塔之引提供免費功能及付費訂閱方案（Premium）。關於訂閱，請注意以下事項：'
                  : 'ThetaSync offers free features and a paid subscription plan (Premium). Regarding subscriptions, please note:'}
              </p>
              <ul className="list-disc list-inside space-y-2 ml-2">
                <li>
                  {isZh
                    ? '免費版可試用部分功能（例如一定次數的信念探索對話與引導冥想）。實際可用的內容與次數，以及 Premium 包含的內容，以應用程式內顯示為準。'
                    : 'The free version lets you try some features (such as a limited number of belief exploration sessions and guided meditations). What is available, how many times, and what Premium includes are as shown in the App.'}
                </li>
                <li>
                  {isZh
                    ? '訂閱費用將透過您的 Apple ID 或 Google Play 帳戶收取。'
                    : 'Subscription fees are charged through your Apple ID or Google Play account.'}
                </li>
                <li>
                  {isZh
                    ? '訂閱將在當前週期結束時自動續訂，除非您在當前週期結束前至少 24 小時關閉自動續訂。'
                    : 'Subscriptions automatically renew at the end of the current period unless auto-renewal is turned off at least 24 hours before the end of the current period.'}
                </li>
                <li>
                  {isZh
                    ? '您可以隨時在裝置的設定中管理或取消訂閱：iOS 請前往「設定 > Apple ID > 訂閱項目」；Android 請前往「Google Play > 訂閱」。'
                    : 'You can manage or cancel your subscription at any time in your device settings: on iOS, go to Settings > Apple ID > Subscriptions; on Android, go to Google Play > Subscriptions.'}
                </li>
                <li>
                  {isZh
                    ? '更換裝置或重新安裝應用程式後，可在訂閱頁面使用「恢復購買」找回有效的訂閱。'
                    : 'After changing devices or reinstalling the App, you can use "Restore Purchases" on the subscription page to recover an active subscription.'}
                </li>
                <li>
                  {isZh
                    ? '免費試用期（如有提供）結束後，若未取消將自動轉為付費訂閱。'
                    : 'Free trial periods, if offered, automatically convert to paid subscriptions if not canceled before the trial ends.'}
                </li>
                <li>
                  {isZh
                    ? '退款事宜請依照 Apple App Store 或 Google Play 的退款政策處理。'
                    : 'Refunds are subject to the refund policies of the Apple App Store or Google Play Store.'}
                </li>
              </ul>
            </section>

            {/* Changes to Terms */}
            <section>
              <h2 className="text-xl font-semibold text-white mb-3">
                {isZh ? '條款變更' : 'Changes to Terms'}
              </h2>
              <p>
                {isZh
                  ? '我們保留隨時修改本服務條款的權利。如有重大變更，我們會透過應用程式內通知或在本頁面上公告。繼續使用本應用程式即表示您接受修改後的條款。'
                  : 'We reserve the right to modify these Terms of Service at any time. Significant changes will be communicated through in-app notifications or by posting on this page. Continued use of the App constitutes acceptance of the modified terms.'}
              </p>
            </section>

            {/* Governing Law */}
            <section>
              <h2 className="text-xl font-semibold text-white mb-3">
                {isZh ? '準據法' : 'Governing Law'}
              </h2>
              <p>
                {isZh
                  ? '本服務條款受中華民國（台灣）法律管轄並依其解釋，不考慮法律衝突原則。'
                  : 'These Terms of Service shall be governed by and construed in accordance with the laws of the Republic of China (Taiwan), without regard to conflict of law principles.'}
              </p>
            </section>

            {/* Contact */}
            <section>
              <h2 className="text-xl font-semibold text-white mb-3">
                {isZh ? '聯絡我們' : 'Contact Us'}
              </h2>
              <p>
                {isZh
                  ? '如果您對本服務條款有任何疑問，歡迎透過以下方式聯絡我們：'
                  : 'If you have any questions about these Terms of Service, please contact us at:'}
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

export default function TermsPage() {
  return (
    <I18nProvider>
      <TermsContent />
    </I18nProvider>
  );
}
