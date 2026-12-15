import { After } from "@/libs/after/mod.tsx";
import { AnchorChip } from "@/libs/anchors/mod.tsx";
import { Lang } from "@/libs/lang/mod.ts";
import { useLinkWithCoords, usePathContext } from "@hazae41/chemin";
import { PathWindow } from "@hazae41/modal";
import { NotClient } from "@hazae41/react-client-context";
import React, { Fragment, useEffect, useState } from "react";
import * as ascii from "./ascii/mod.ts";

React;

function timeout(delay: number) {
  return new Promise(ok => setTimeout(ok, delay))
}

async function loop(callback: () => Promise<void>, signal: AbortSignal) {
  while (!signal.aborted) await callback()
}

export function App() {
  const path = usePathContext().getOrThrow()

  const apps = useLinkWithCoords(path, "/apps")
  const tokens = useLinkWithCoords(path, "/tokens")
  const socials = useLinkWithCoords(path, "/socials")

  const [closed, setClosed] = useState(false)

  useEffect(() => {
    const aborter = new AbortController()

    loop(async () => {
      await timeout(4000)
      setClosed(true)
      await timeout(250)
      setClosed(false)
    }, aborter.signal).catch(console.error)

    return () => aborter.abort()
  }, [])

  return <Fragment>
    <NotClient>
      <div className="hidden">
        <AppsWindow />
      </div>
      <div className="hidden">
        <SocialsWindow />
      </div>
      <div className="hidden">
        <TokensWindow />
      </div>
    </NotClient>
    <After delay={300}>
      {path.url.pathname === apps.rel.pathname &&
        <PathWindow>
          <AppsWindow />
        </PathWindow>}
      {path.url.pathname === socials.rel.pathname &&
        <PathWindow>
          <SocialsWindow />
        </PathWindow>}
      {path.url.pathname === tokens.rel.pathname &&
        <PathWindow>
          <TokensWindow />
        </PathWindow>}
    </After>
    <div className="h-full w-full p-safe flex flex-col">
      <div className="grow flex flex-col justify-center items-center py-4">
        <div className="text-default-contrast whitespace-pre-wrap font-[monospace] text-[min(1svw,1svh)] leading-[min(1svw,1svh)]"
          dir="ltr">
          {closed ? ascii.closed : ascii.open}
        </div>
      </div>
      <div className="flex flex-col w-full max-w-6xl m-auto p-8">
        <div className="font-medium text-6xl">
          Brume
        </div>
        <div className="h-2 shrink-0" />
        <div className="text-default-contrast text-2xl">
          {Lang.match({ en: "Technologies to hide yourself in plain sight", zh: "在明处隐藏自己的技术", hi: "सामने छुपने के लिए तकनीक", es: "Tecnologías para esconderse a plena vista", ar: "تقنيات لإخفاء نفسك في الوضوح", fr: "Technologies pour vous cacher à la vue de tous", de: "Technologien, um sich offen zu verstecken", ru: "Технологии, чтобы скрыться на виду", pt: "Tecnologias para se esconder à vista de todos", ja: "目立たないように自分を隠すための技術", pa: "ਸਾਫ ਦਿਖਾਈ ਵਿੱਚ ਆਪਣੇ ਆਪ ਨੂੰ ਛੁਪਾਉਣ ਲਈ ਤਕਨੀਕ", bn: "প্রকাশে নিজেকে লুকানোর প্রযুক্তি", id: "Teknologi untuk menyembunyikan diri di depan umum", ur: "صاف دکھائی میں خود کو چھپانے کی تکنیک", ms: "Teknologi untuk menyembunyikan diri di tempat terang", it: "Tecnologie per nascondersi alla vista di tutti", tr: "Açıkta kendini gizlemek için teknolojiler", ta: "பொதுவாக மறைக்க தெரியும் தொழில்நுட்பங்கள்", te: "ప్రకటనలో నిజాయితీకరించడానికి సాధనాలు", ko: "눈에 띄지 않게 자신을 숨기는 기술", vi: "Công nghệ để ẩn mình trong tầm nhìn", pl: "Technologie, aby schować się na widoku", ro: "Tehnologii pentru a te ascunde în plină vedere", nl: "Technologieën om jezelf in het zicht te verbergen", el: "Τεχνολογίες για να κρυφτείτε στην απλή όψη", th: "เทคโนโลยีในการซ่อนตัวในที่สาธารณะ", cs: "Technologie, jak se skrýt na očích", hu: "Technológiák, hogy elrejtsd magad a szem elől", sv: "Tekniker för att gömma sig i vanlig syn", da: "Teknologier for at skjule dig selv i almindelig syn", })}
        </div>
        <div className="h-4 shrink-0" />
        <div className="flex flex-wrap gap-2">
          <AnchorChip
            onClick={apps.onClick}
            onKeyDown={apps.onKeyDown}
            href={apps.abs.hash}
            rel="noreferrer"
            target="_blank"
            dir="ltr">
            {Lang.match({ en: "Apps", zh: "应用程序", hi: "ऐप्स", es: "Aplicaciones", ar: "تطبيقات", fr: "Applications", de: "Apps", ru: "Приложения", pt: "Aplicativos", ja: "アプリ", pa: "ਐਪਸ", bn: "অ্যাপস", id: "Aplikasi", ur: "ایپس", ms: "Aplikasi", it: "App", tr: "Uygulamalar", ta: "செயலிகள்", te: "యాప్స్", ko: "앱", vi: "Ứng dụng", pl: "Aplikacje", ro: "Aplicații", nl: "Apps", el: "Εφαρμογές", th: "แอปพลิเคชัน", cs: "Aplikace", hu: "Alkalmazások", sv: "Appar", da: "Apps" })}
          </AnchorChip>
          <AnchorChip
            onClick={socials.onClick}
            onKeyDown={socials.onKeyDown}
            href={socials.abs.hash}
            rel="noreferrer"
            target="_blank"
            dir="ltr">
            {Lang.match({ en: "Socials", zh: "社交", hi: "सोशल्स", es: "Redes sociales", ar: "وسائل التواصل الاجتماعي", fr: "Réseaux sociaux", de: "Soziale Netzwerke", ru: "Социальные сети", pt: "Redes sociais", ja: "ソーシャルメディア", pa: "ਸੋਸ਼ਲਜ਼", bn: "সামাজিক মাধ্যম", id: "Media sosial", ur: "سوشل میڈیا", ms: "Media sosial", it: "Social media", tr: "Sosyal medya", ta: "சமூக ஊடகம்", te: "సోషల్ మీడియా", ko: "소셜 미디어", vi: "Mạng xã hội", pl: "Media społecznościowe", ro: "Rețele sociale", nl: "Sociale media", el: "Κοινωνικά δίκτυα", th: "โซเชียลมีเดีย", cs: "Sociální sítě", hu: "Közösségi média", sv: "Sociala medier", da: "Sociale medier" })}
          </AnchorChip>
          <AnchorChip
            onClick={tokens.onClick}
            onKeyDown={tokens.onKeyDown}
            href={tokens.abs.hash}
            rel="noreferrer"
            target="_blank"
            dir="ltr">
            {Lang.match({ en: "Tokens", zh: "代币", hi: "टोकन", es: "Tokens", ar: "رموز", fr: "Jetons", de: "Token", ru: "Токены", pt: "Tokens", ja: "トークン", pa: "ਟੋਕਨ", bn: "টোকেন", id: "Token", ur: "ٹوکن", ms: "Token", it: "Token", tr: "Jetonlar", ta: "டோக்கன்கள்", te: "టోకెన్లు", ko: "토큰", vi: "Mã thông báo", pl: "Tokeny", ro: "Jetoane", nl: "Tokens", el: "Διακριτικά", th: "โทเค็น", cs: "Tokeny", hu: "Tokenek", sv: "Tokens", da: "Tokens" })}
          </AnchorChip>
        </div>
      </div>
    </div>
  </Fragment>
}

export function AppsWindow() {
  return <div className="flex flex-col grow p-6">
    <h1 className="text-xl font-medium">
      {Lang.match({ en: "Our apps", zh: "我们的应用", hi: "हमारे ऐप्स", es: "Nuestras aplicaciones", ar: "تطبيقاتنا", fr: "Nos applications", de: "Unsere Apps", ru: "Наши приложения", pt: "Nossos aplicativos", ja: "私たちのアプリ", pa: "ਸਾਡੇ ਐਪਸ", bn: "আমাদের অ্যাপস", id: "Aplikasi Kami", ur: "ہمارے ایپس", ms: "Aplikasi Kami", it: "Le nostre app", tr: "Uygulamalarımız", ta: "எங்கள் செயலிகள்", te: "మా యాప్స్", ko: "우리의 앱들", vi: "Ứng dụng của chúng tôi", pl: "Nasze aplikacje", ro: "Aplicațiile noastre", nl: "Onze apps", el: "Οι εφαρμογές μας", th: "แอปของเรา", cs: "Naše aplikace", hu: "Alkalmazásaink", sv: "Våra appar", da: "Vores apps" })}
    </h1>
    <div className="h-2" />
    <div className="text-default-contrast">
      {Lang.match({ en: "Our apps are designed to protect your privacy with high security and reliability standards.", zh: "我们的应用程序旨在通过高安全性和可靠性标准来保护您的隐私。", hi: "हमारे ऐप्स उच्च सुरक्षा और विश्वसनीयता मानकों के साथ आपकी गोपनीयता की रक्षा करने के लिए डिज़ाइन किए गए हैं।", es: "Nuestras aplicaciones están diseñadas para proteger su privacidad con altos estándares de seguridad y confiabilidad.", ar: "تم تصميم تطبيقاتنا لحماية خصوصيتك بمعايير أمان وموثوقية عالية.", fr: "Nos applications sont conçues pour protéger votre vie privée avec des normes élevées de sécurité et de fiabilité.", de: "Unsere Apps sind so konzipiert, dass sie Ihre Privatsphäre mit hohen Sicherheits- und Zuverlässigkeitsstandards schützen.", ru: "Наши приложения разработаны для защиты вашей конфиденциальности с высокими стандартами безопасности и надежности.", pt: "Nossos aplicativos são projetados para proteger sua privacidade com altos padrões de segurança e confiabilidade.", ja: "私たちのアプリは、高いセキュリティと信頼性の基準であなたのプライバシーを保護するために設計されています。", pa: "ਸਾਡੇ ਐਪਸ ਉੱਚ ਸੁਰੱਖਿਆ ਅਤੇ ਭਰੋਸੇਯੋਗਤਾ ਮਿਆਰਾਂ ਨਾਲ ਤੁਹਾਡੀ ਗੋਪਨੀਯਤਾ ਦੀ ਰੱਖਿਆ ਕਰਨ ਲਈ ਡਿਜ਼ਾਇਨ ਕੀਤੇ ਗਏ ਹਨ।", bn: "আমাদের অ্যাপগুলি উচ্চ নিরাপত্তা এবং নির্ভরযোগ্যতা মান সহ আপনার গোপনীয়তা রক্ষা করার জন্য ডিজাইন করা হয়েছে।", id: "Aplikasi kami dirancang untuk melindungi privasi Anda dengan standar keamanan dan keandalan yang tinggi.", ur: "ہمارے ایپس کو اعلیٰ سیکیورٹی اور قابل اعتماد معیارات کے ساتھ آپ کی پرائیویسی کی حفاظت کے لیے ڈیزائن کیا گیا ہے۔", ms: "Aplikasi kami direka untuk melindungi privasi anda dengan standard keselamatan dan kebolehpercayaan yang tinggi.", it: "Le nostre app sono progettate per proteggere la tua privacy con elevati standard di sicurezza e affidabilità.", tr: "Uygulamalarımız, yüksek güvenlik ve güvenilirlik standartlarıyla gizliliğinizi korumak için tasarlanmıştır.", ta: "எங்கள் செயலிகள் உயர் பாதுகாப்பு மற்றும் நம்பகத்தன்மை தரநிலைகளுடன் உங்கள் தனியுரிமையை பாதுகாக்க வடிவமைக்கப்பட்டுள்ளன.", te: "మా యాప్స్ అధిక భద్రత మరియు నమ్మకమైన ప్రమాణాలతో మీ గోప్యతను రక్షించడానికి రూపొందించబడ్డాయి.", ko: "우리의 앱은 높은 보안 및 신뢰성 표준으로 귀하의 개인 정보를 보호하도록 설계되었습니다.", vi: "Ứng dụng của chúng tôi được thiết kế để bảo vệ quyền riêng tư của bạn với các tiêu chuẩn bảo mật và độ tin cậy cao.", pl: "Nasze aplikacje zostały zaprojektowane, aby chronić Twoją prywatność przy wysokich standardach bezpieczeństwa i niezawodności.", ro: "Aplicațiile noastre sunt concepute pentru a vă proteja confidențialitatea cu standarde ridicate de securitate și fiabilitate.", nl: "Onze apps zijn ontworpen om uw privacy te beschermen met hoge beveiligings- en betrouwbaarheidsnormen.", el: "Οι εφαρμογές μας έχουν σχεδιαστεί για να προστατεύουν το απόρρητό σας με υψηλά πρότυπα ασφαλείας και αξιοπιστίας.", th: "แอปของเราได้รับการออกแบบมาเพื่อปกป้องความเป็นส่วนตัวของคุณด้วยมาตรฐานความปลอดภัยและความน่าเชื่อถือสูง", cs: "Naše aplikace jsou navrženy tak, aby chránily vaše soukromí s vysokými standardy bezpečnosti a spolehlivosti.", hu: "Alkalmazásaink úgy vannak kialakítva, hogy megvédjék a magánéletét magas szintű biztonsági és megbízhatósági szabványokkal.", sv: "Våra appar är utformade för att skydda din integritet med höga säkerhets- och tillförlitlighetsstandarder.", da: "Vores apps er designet til at beskytte dit privatliv med høje sikkerheds- og pålidelighedsstandarder." })}
    </div>
    <div className="h-6" />
    <div className="flex flex-col gap-4">
      <AnchorRow
        icon="/favicon.ico"
        title="Brume Wallet II"
        subtitle={Lang.match({ en: "The wallet with maximum security and privacy", zh: "具有最高安全性和隐私性的钱包", hi: "अधिकतम सुरक्षा और गोपनीयता वाला वॉलेट", es: "La billetera con máxima seguridad y privacidad", ar: "المحفظة ذات الأمان والخصوصية القصوى", fr: "Le portefeuille avec une sécurité et une confidentialité maximales", de: "Die Wallet mit maximaler Sicherheit und Privatsphäre", ru: "Кошелёк с максимальной безопасностью и конфиденциальностью", pt: "A carteira com máxima segurança e privacidade", ja: "最高のセキュリティとプライバシーを備えたウォレット", pa: "ਵੱਧ ਤੋਂ ਵੱਧ ਸੁਰੱਖਿਆ ਅਤੇ ਗੋਪਨੀਯਤਾ ਵਾਲਾ ਵਾਲਿਟ", bn: "সর্বোচ্চ নিরাপত্তা এবং গোপনীয়তা সহ ওয়ালেট", id: "Dompet dengan keamanan dan privasi maksimal", ur: "زیادہ سے زیادہ سیکیورٹی اور پرائیویسی والا والیٹ", ms: "Dompet dengan keselamatan dan privasi maksimum", it: "Il portafoglio con la massima sicurezza e privacy", tr: "Maksimum güvenlik ve gizlilikli cüzdan", ta: "அதிகபட்ச பாதுகாப்பு மற்றும் தனியுரிமையுடன் கூடிய வாலட்", te: "గరిష్ట భద్రత మరియు గోప్యతతో కూడిన వాలెట్", ko: "최고의 보안과 프라이버시를 갖춘 지갑", vi: "Ví với bảo mật và quyền riêng tư tối đa", pl: "Portfel z maksymalnym bezpieczeństwem i prywatnością", ro: "Portofelul cu securitate și confidențialitate maximă", nl: "De wallet met maximale beveiliging en privacy", el: "Το πορτοφόλι με μέγιστη ασφάλεια και ιδιωτικότητα", th: "กระเป๋าเงินที่มีความปลอดภัยและความเป็นส่วนตัวสูงสุด", cs: "Peněženka s maximálním zabezpečením a soukromím", hu: "A maximális biztonságú és adatvédelmű pénztárca", sv: "Plånboken med maximal säkerhet och integritet", da: "Tegnebogen med maksimal sikkerhed og privatliv" })}
        href="https://wallet.brume.tech" />
      <AnchorRow
        icon="/favicon.ico"
        title="Brume Click"
        subtitle={Lang.match({ en: "The browser extension for one-click wallet login", zh: "一键钱包登录的浏览器扩展", hi: "एक-क्लिक वॉलेट लॉगिन के लिए ब्राउज़र एक्सटेंशन", es: "La extensión de navegador para el inicio de sesión de billetera con un clic", ar: "امتداد المتصفح لتسجيل الدخول إلى المحفظة بنقرة واحدة", fr: "L'extension de navigateur pour la connexion au portefeuille en un clic", de: "Die Browser-Erweiterung für die Ein-Klick-Wallet-Anmeldung", ru: "Расширение браузера для входа в кошелёк одним кликом", pt: "A extensão do navegador para login de carteira com um clique", ja: "ワンクリックウォレットログイン用のブラウザ拡張機能", pa: "ਇੱਕ-ਕਲਿੱਕ ਵਾਲਿਟ ਲੌਗਇਨ ਲਈ ਬ੍ਰਾਊਜ਼ਰ ਐਕਸਟੈਂਸ਼ਨ", bn: "এক-ক্লিক ওয়ালেট লগইনের জন্য ব্রাউজার এক্সটেনশন", id: "Ekstensi browser untuk login dompet sekali klik", ur: "ون کلک والیٹ لاگ ان کے لیے براؤزر ایکسٹینشن", ms: "Sambungan pelayar untuk log masuk dompet satu klik", it: "L'estensione del browser per l'accesso al portafoglio con un clic", tr: "Tek tıkla cüzdan girişi için tarayıcı uzantısı", ta: "ஒரே கிளிக் வாலட் உள்நுழைவுக்கான உலாவி நீட்டிப்பு", te: "ఒకే క్లిక్ వాలెట్ లాగిన్ కోసం బ్రౌజర్ ఎక్స్‌టెన్షన్", ko: "원클릭 지갑 로그인을 위한 브라우저 확장 프로그램", vi: "Tiện ích mở rộng trình duyệt để đăng nhập ví chỉ với một cú nhấp chuột", pl: "Rozszerzenie przeglądarki do logowania do portfela jednym kliknięciem", ro: "Extensia de browser pentru autentificarea portofelului cu un singur clic", nl: "De browserextensie voor portemonnee-login met één klik", el: "Η επέκταση προγράμματος περιήγησης για σύνδεση πορτοφολιού με ένα κλικ", th: "ส่วนขยายเบราว์เซอร์สำหรับการเข้าสู่ระบบกระเป๋าเงินด้วยคลิกเดียว", cs: "Rozšíření prohlížeče pro přihlášení do peněženky jedním kliknutím", hu: "A böngészőbővítmény az egykattintásos pénztárca-bejelentkezéshez", sv: "Webbläsartillägget för plånboksinloggning med ett klick", da: "Browserudvidelsen til ét-klik tegnebog-login" })}
        href="https://chromewebstore.google.com/detail/brume-click/kjlnlaliaghojddgclpnjelooempnkfm" />
      <AnchorRow
        icon="/favicon.ico"
        title="Brume Chain"
        subtitle={Lang.match({ en: "Fast and free blockchain based on cutting-edge web technologies", zh: "基于尖端网络技术的快速免费区块链", hi: "अत्याधुनिक वेब तकनीकों पर आधारित तेज़ और मुफ़्त ब्लॉकचेन", es: "Blockchain rápida y gratuita basada en tecnologías web de vanguardia", ar: "بلوكتشين سريعة ومجانية تعتمد على تقنيات الويب المتطورة", fr: "Blockchain rapide et gratuite basée sur des technologies web de pointe", de: "Schnelle und kostenlose Blockchain basierend auf modernsten Webtechnologien", ru: "Быстрый и бесплатный блокчейн на основе передовых веб-технологий", pt: "Blockchain rápida e gratuita baseada em tecnologias web de ponta", ja: "最先端のウェブ技術に基づく高速で無料のブロックチェーン", pa: "ਅਗੇਤੀ ਵੈੱਬ ਤਕਨੀਕਾਂ 'ਤੇ ਅਧਾਰਿਤ ਤੇਜ਼ ਅਤੇ ਮੁਫ਼ਤ ਬਲਾਕਚੇਨ", bn: "অত্যাধুনিক ওয়েব প্রযুক্তির উপর ভিত্তি করে দ্রুত এবং বিনামূল্যে ব্লকচেইন", id: "Blockchain cepat dan gratis berdasarkan teknologi web mutakhir", ur: "جدید ترین ویب ٹیکنالوجیز پر مبنی تیز اور مفت بلاک چین", ms: "Blockchain pantas dan percuma berdasarkan teknologi web terkini", it: "Blockchain veloce e gratuita basata su tecnologie web all'avanguardia", tr: "Son teknoloji web teknolojilerine dayalı hızlı ve ücretsiz blockchain", ta: "அதிநவீன வலை தொழில்நுட்பங்களை அடிப்படையாகக் கொண்ட வேகமான மற்றும் இலவச பிளாக்செயின்", te: "అత్యాధునిక వెబ్ సాంకేతికతలపై ఆధారపడిన వేగవంతమైన మరియు ఉచిత బ్లాక్‌చెయిన్", ko: "최첨단 웹 기술을 기반으로 한 빠르고 무료인 블록체인", vi: "Blockchain nhanh và miễn phí dựa trên các công nghệ web tiên tiến", pl: "Szybki i darmowy blockchain oparty na najnowocześniejszych technologiach internetowych", ro: "Blockchain rapid și gratuit bazat pe tehnologii web de ultimă generație", nl: "Snelle en gratis blockchain gebaseerd op geavanceerde webtechnologieën", el: "Γρήγορο και δωρεάν blockchain βασισμένο σε τεχνολογίες ιστού αιχμής", th: "บล็อกเชนที่รวดเร็วและฟรีบนพื้นฐานของเทคโนโลยีเว็บที่ล้ำสมัย", cs: "Rychlý a bezplatný blockchain založený na špičkových webových technologiích", hu: "Gyors és ingyenes blokklánc a legmodernebb webes technológiák alapján", sv: "Snabb och gratis blockchain baserad på banbrytande webbteknologier", da: "Hurtig og gratis blockchain baseret på banebrydende webteknologier" })}
        href="https://chain.brume.tech" />
      <AnchorRow disabled
        icon="/favicon.ico"
        title="Brume Pay"
        subtitle={Lang.match({ en: "Private payments for everyday use", zh: "日常使用的私人支付", hi: "दैनिक उपयोग के लिए निजी भुगतान", es: "Pagos privados para uso diario", ar: "مدفوعات خاصة للاستخدام اليومي", fr: "Paiements privés pour un usage quotidien", de: "Private Zahlungen für den täglichen Gebrauch", ru: "Частные платежи для повседневного использования", pt: "Pagamentos privados para uso diário", ja: "日常使用のためのプライベート支払い", pa: "ਰੋਜ਼ਾਨਾ ਵਰਤੋਂ ਲਈ ਨਿੱਜੀ ਭੁਗਤਾਨ", bn: "দৈনন্দিন ব্যবহারের জন্য ব্যক্তিগত পেমেন্ট", id: "Pembayaran pribadi untuk penggunaan sehari-hari", ur: "روزانہ کے استعمال کے لیے نجی ادائیگیاں", ms: "Pembayaran peribadi untuk kegunaan harian", it: "Pagamenti privati per l'uso quotidiano", tr: "Günlük kullanım için özel ödemeler", ta: "தினசரி பயன்பாட்டிற்கான தனிப்பட்ட பணப்பரிவர்த்தனைகள்", te: "రోజువారీ ఉపయోగానికి ప్రైవేట్ చెల్లింపులు", ko: "일상적인 사용을 위한 개인 결제", vi: "Thanh toán riêng tư cho việc sử dụng hàng ngày", pl: "Prywatne płatności do codziennego użytku", ro: "Plăți private pentru utilizarea zilnică", nl: "Privébetalingen voor dagelijks gebruik", el: "Ιδιωτικές πληρωμές για καθημερινή χρήση", th: "การชำระเงินส่วนตัวสำหรับการใช้งานประจำวัน", cs: "Soukromé platby pro každodenní použití", hu: "Privát fizetések mindennapi használatra", sv: "Privata betalningar för daglig användning", da: "Private betalinger til daglig brug" })} />
      <AnchorRow disabled
        icon="/favicon.ico"
        title="Brume Guard"
        subtitle={Lang.match({ en: "Transactions protected by AI", zh: "由 AI 保护的交易", hi: "एआई द्वारा सुरक्षित लेनदेन", es: "Transacciones protegidas por IA", ar: "المعاملات المحمية بواسطة الذكاء الاصطناعي", fr: "Transactions protégées par l'IA", de: "Von KI geschützte Transaktionen", ru: "Транзакции, защищенные ИИ", pt: "Transações protegidas por IA", ja: "AI によって保護されたトランザクション", pa: "ਏਆਈ ਦੁਆਰਾ ਸੁਰੱਖਿਅਤ ਲੈਣ-ਦੇਣ", bn: "এআই দ্বারা সুরক্ষিত লেনদেন", id: "Transaksi yang dilindungi oleh AI", ur: "اے آئی کے ذریعے محفوظ شدہ لین دین", ms: "Transaksi yang dilindungi oleh AI", it: "Transazioni protette dall'IA", tr: "Yapay zeka tarafından korunan işlemler", ta: "ஏ.ஐ மூலம் பாதுகாக்கப்பட்ட பரிவர்த்தனைகள்", te: "ఏఐ ద్వారా రక్షించబడిన లావాదేవీలు", ko: "AI로 보호되는 거래", vi: "Giao dịch được bảo vệ bởi AI", pl: "Transakcje chronione przez AI", ro: "Tranzacții protejate de AI", nl: "Transacties beschermd door AI", el: "Συναλλαγές προστατευμένες από AI", th: "ธุรกรรมที่ได้รับการปกป้องโดย AI", cs: "Transakce chráněné AI", hu: "AI által védett tranzakciók", sv: "Transaktioner skyddade av AI", da: "Transaktioner beskyttet af AI" })} /> </div>
  </div>
}

export function TokensWindow() {
  return <div className="flex flex-col grow p-6">
    <h1 className="text-xl font-medium">
      {Lang.match({ en: "Sovereign tokens", zh: "主权代币", hi: "संप्रभु टोकन", es: "Tokens soberanos", ar: "الرموز السيادية", fr: "Jetons souverains", de: "Souveräne Token", ru: "Суверенные токены", pt: "Tokens soberanos", ja: "ソブリン・トークン", pa: "ਸੰਪ੍ਰਭੂ ਟੋਕਨ", bn: "সার্বভৌম টোকেন", id: "Token berdaulat", ur: "خودمختار ٹوکن", ms: "Token berdaulat", it: "Token sovrani", tr: "Egemen tokenler", ta: "இறையாண்மை டோக்கன்கள்", te: "సార్వభౌమ టోకెన్లు", ko: "소버린 토큰", vi: "Token chủ quyền", pl: "Tokeny suwerenne", ro: "Tokenuri suverane", nl: "Soevereine tokens", el: "Κυρίαρχα token", th: "โทเค็นอธิปไตย", cs: "Svrchované tokeny", hu: "Szuverén tokenek", sv: "Suveräna tokens", da: "Suveræne tokens" })}
    </h1>
    <div className="h-2" />
    <div className="text-default-contrast">
      {Lang.match({ en: "Sovereign tokens are fully managed by the team. Trading fees go to us to support our development.", zh: "主权代币由团队完全管理。交易费用归我们所有，以支持我们的开发。", hi: "सॉवरेन टोकन पूरी तरह से टीम द्वारा प्रबंधित किए जाते हैं। ट्रेडिंग फीस हमारे विकास का समर्थन करने के लिए हमें जाती है।", es: "Los tokens soberanos son gestionados completamente por el equipo. Las tarifas de trading nos van a nosotros para apoyar nuestro desarrollo.", ar: "الرموز السيادية تُدار بالكامل من قبل الفريق. تذهب رسوم التداول إلينا لدعم تطويرنا.", fr: "Les jetons souverains sont entièrement gérés par l'équipe. Les frais de trading nous reviennent pour soutenir notre développement.", de: "Souveräne Token werden vollständig vom Team verwaltet. Handelsgebühren gehen an uns, um unsere Entwicklung zu unterstützen.", ru: "Суверенные токены полностью управляются командой. Торговые комиссии поступают нам для поддержки нашей разработки.", pt: "Os tokens soberanos são totalmente geridos pela equipa. As taxas de trading vão para nós para apoiar o nosso desenvolvimento.", ja: "ソブリン・トークンはチームによって完全に管理されています。取引手数料は私たちの開発を支援するために私たちに入ります。", pa: "ਸੋਵਰੇਨ ਟੋਕਨ ਪੂਰੀ ਤਰ੍ਹਾਂ ਟੀਮ ਦੁਆਰਾ ਪ੍ਰਬੰਧਿਤ ਹਨ। ਟ੍ਰੇਡਿੰਗ ਫੀਸ ਸਾਡੇ ਵਿਕਾਸ ਦਾ ਸਮਰਥਨ ਕਰਨ ਲਈ ਸਾਨੂੰ ਜਾਂਦੀ ਹੈ।", bn: "সভরেন টোকেন সম্পূর্ণরূপে দল দ্বারা পরিচালিত হয়। ট্রেডিং ফি আমাদের উন্নয়ন সমর্থন করতে আমাদের কাছে যায়।", id: "Token berdaulat sepenuhnya dikelola oleh tim. Biaya trading masuk ke kami untuk mendukung pengembangan kami.", ur: "سوورین ٹوکنز مکمل طور پر ٹیم کے زیر انتظام ہیں۔ ٹریڈنگ فیس ہماری ترقی کی حمایت کے لیے ہمارے پاس جاتی ہے۔", ms: "Token berdaulat diurus sepenuhnya oleh pasukan. Yuran dagangan pergi kepada kami untuk menyokong pembangunan kami.", it: "I token sovrani sono completamente gestiti dal team. Le commissioni di trading vanno a noi per supportare il nostro sviluppo.", tr: "Egemen tokenlar tamamen ekip tarafından yönetilir. İşlem ücretleri gelişimimizi desteklemek için bize gider.", ta: "இறையாண்மை டோக்கன்கள் குழுவால் முழுமையாக நிர்வகிக்கப்படுகின்றன. வர்த்தக கட்டணங்கள் எங்கள் வளர்ச்சியை ஆதரிக்க எங்களுக்கு செல்கின்றன.", te: "సార్వభౌమ టోకెన్లు పూర్తిగా బృందం ద్వారా నిర్వహించబడతాయి. ట్రేడింగ్ ఫీజులు మా అభివృద్ధికి మద్దతు ఇవ్వడానికి మా వద్దకు వెళ్తాయి.", ko: "소버린 토큰은 팀이 완전히 관리합니다. 거래 수수료는 우리 개발을 지원하기 위해 우리에게 돌아갑니다.", vi: "Token chủ quyền được đội ngũ quản lý hoàn toàn. Phí giao dịch về chúng tôi để hỗ trợ sự phát triển của chúng tôi.", pl: "Tokeny suwerenne są w pełni zarządzane przez zespół. Opłaty handlowe trafiają do nas, aby wspierać nasz rozwój.", ro: "Tokenurile suverane sunt gestionate complet de echipă. Taxele de tranzacționare ne revin pentru a susține dezvoltarea noastră.", nl: "Soevereine tokens worden volledig beheerd door het team. Handelskosten gaan naar ons om onze ontwikkeling te ondersteunen.", el: "Τα κυρίαρχα tokens διαχειρίζονται πλήρως από την ομάδα. Τα τέλη συναλλαγών πηγαίνουν σε εμάς για να υποστηρίξουν την ανάπτυξή μας.", th: "โทเค็นอธิปไตยถูกจัดการโดยทีมอย่างเต็มที่ ค่าธรรมเนียมการซื้อขายมาที่เราเพื่อสนับสนุนการพัฒนาของเรา", cs: "Svrchované tokeny jsou plně spravovány týmem. Obchodní poplatky jdou nám na podporu našeho vývoje.", hu: "A szuverén tokeneket a csapat teljes mértékben kezeli. A kereskedési díjak hozzánk kerülnek a fejlesztésünk támogatására.", sv: "Suveräna tokens hanteras helt av teamet. Handelsavgifter går till oss för att stödja vår utveckling.", da: "Suveræne tokens administreres fuldt ud af teamet. Handelsgebyrer går til os for at støtte vores udvikling." })}
    </div>
    <div className="h-6" />
    <div className="flex flex-col gap-4">
      <AnchorRow
        icon="/assets/uniswap.png"
        title="$BRUME on Ethereum"
        subtitle="Uniswap • Ethereum • October 2024"
        href="https://dexscreener.com/ethereum/0xD0EbFe04Adb5Ef449Ec5874e450810501DC53ED5" />
      <AnchorRow disabled
        icon="/assets/raydium.svg"
        title="$BRUME on Solana"
        subtitle="Coming soon" />
    </div>
    <div className="h-6" />
    <h1 className="text-xl font-medium">
      {Lang.match({ en: "Community tokens", zh: "社区代币", hi: "कम्युनिटी टोकन", es: "Tokens de comunidad", ar: "الرموز المجتمعية", fr: "Jetons communautaires", de: "Community-Token", ru: "Комьюнити-токены", pt: "Tokens comunitários", ja: "コミュニティトークン", pa: "ਕਮਿਊਨਿਟੀ ਟੋਕਨ", bn: "কমিউনিটি টোকেন", id: "Token komunitas", ur: "کمیونٹی ٹوکن", ms: "Token komuniti", it: "Token della comunità", tr: "Topluluk tokenleri", ta: "சமூக டோக்கன்கள்", te: "కమ్యూనిటీ టోకెన్లు", ko: "커뮤니티 토큰", vi: "Token cộng đồng", pl: "Tokeny społecznościowe", ro: "Tokenuri comunitare", nl: "Community tokens", el: "Token κοινότητας", th: "โทเค็นชุมชน", cs: "Komunitní tokeny", hu: "Közösségi tokenek", sv: "Community tokens", da: "Community tokens" })}
    </h1>
    <div className="h-2" />
    <div className="text-default-contrast">
      {Lang.match({ en: "Community tokens are not fully managed by the team. They can be converted to sovereign tokens. Trading fees go to us to support our development.", zh: "社区代币并非完全由团队管理。它们可以转换为主权代币。交易手续费归我们所有，以支持我们的开发。", hi: "कम्युनिटी टोकन टीम द्वारा पूरी तरह से प्रबंधित नहीं होते हैं। इन्हें संप्रभु टोकन में बदला जा सकता है। ट्रेडिंग शुल्क हमारे विकास का समर्थन करने के लिए हमारे पास जाता है।", es: "Los tokens de comunidad no están completamente gestionados por el equipo. Se pueden convertir en tokens soberanos. Las comisiones de trading van para nosotros para apoyar nuestro desarrollo.", ar: "الرموز المجتمعية ليست مُدارة بالكامل من قبل الفريق. يمكن تحويلها إلى رموز سيادية. رسوم التداول تذهب إلينا لدعم تطويرنا.", fr: "Les jetons communautaires ne sont pas entièrement gérés par l'équipe. Ils peuvent être convertis en jetons souverains. Les frais de trading nous reviennent pour soutenir notre développement.", de: "Community-Token werden nicht vollständig vom Team verwaltet. Sie können in souveräne Token umgewandelt werden. Handelsgebühren gehen an uns, um unsere Entwicklung zu unterstützen.", ru: "Комьюнити-токены не полностью управляются командой. Их можно конвертировать в суверенные токены. Торговые комиссии идут нам на поддержку разработки.", pt: "Os tokens comunitários não são totalmente geridos pela equipe. Eles podem ser convertidos em tokens soberanos. As taxas de negociação vão para nós para apoiar o nosso desenvolvimento.", ja: "コミュニティトークンはチームによって完全に管理されていません。ソブリン・トークンに変換できます。取引手数料は私たちの開発を支援するために私たちに支払われます。", pa: "ਕਮਿਊਨਿਟੀ ਟੋਕਨ ਟੀਮ ਦੁਆਰਾ ਪੂਰੀ ਤਰ੍ਹਾਂ ਪ੍ਰਬੰਧਿਤ ਨਹੀਂ ਹੁੰਦੇ। ਇਹਨਾਂ ਨੂੰ ਸੰਪ੍ਰਭੂ ਟੋਕਨਾਂ ਵਿੱਚ ਬਦਲਿਆ ਜਾ ਸਕਦਾ ਹੈ। ਟ੍ਰੇਡਿੰਗ ਫੀਸ ਸਾਡੇ ਵਿਕਾਸ ਦਾ ਸਮਰਥਨ ਕਰਨ ਲਈ ਸਾਡੇ ਕੋਲ ਜਾਂਦੀ ਹੈ।", bn: "কমিউনিটি টোকেনগুলি দল দ্বারা সম্পূর্ণরূপে পরিচালিত হয় না। এগুলি সার্বভৌম টোকেনে রূপান্তরিত করা যেতে পারে। ট্রেডিং ফি আমাদের উন্নয়ন সমর্থন করতে আমাদের কাছে যায়।", id: "Token komunitas tidak sepenuhnya dikelola oleh tim. Mereka dapat dikonversi menjadi token berdaulat. Biaya perdagangan masuk ke kami untuk mendukung pengembangan kami.", ur: "کمیونٹی ٹوکن ٹیم کے ذریعے مکمل طور پر منظم نہیں ہوتے ہیں۔ انہیں خودمختار ٹوکن میں تبدیل کیا جا سکتا ہے۔ ٹریڈنگ فیس ہماری ترقی کی حمایت کے لیے ہمارے پاس جاتی ہے۔", ms: "Token komuniti tidak diurus sepenuhnya oleh pasukan. Ia boleh ditukar kepada token berdaulat. Yuran dagangan pergi kepada kami untuk menyokong pembangunan kami.", it: "I token della comunità non sono completamente gestiti dal team. Possono essere convertiti in token sovrani. Le commissioni di trading vanno a noi per supportare il nostro sviluppo.", tr: "Topluluk tokenleri ekip tarafından tamamen yönetilmez. Egemen tokenlere dönüştürülebilirler. İşlem ücretleri geliştirmemizi desteklemek için bize gider.", ta: "சமூக டோக்கன்கள் குழுவால் முழுமையாக நிர்வகிக்கப்படுவதில்லை. அவை இறையாண்மை டோக்கன்களாக மாற்றப்படலாம். வர்த்தக கட்டணங்கள் எங்கள் வளர்ச்சியை ஆதரிக்க எங்களுக்கு செல்கின்றன.", te: "కమ్యూనిటీ టోకెన్లు బృందం ద్వారా పూర్తిగా నిర్వహించబడవు. వాటిని సార్వభౌమ టోకెన్లుగా మార్చవచ్చు. ట్రేడింగ్ ఫీజులు మా అభివృద్ధికి మద్దతు ఇవ్వడానికి మాకు వెళ్తాయి.", ko: "커뮤니티 토큰은 팀이 완전히 관리하지 않습니다. 소버린 토큰으로 전환할 수 있습니다. 거래 수수료는 우리의 개발을 지원하기 위해 우리에게 지급됩니다.", vi: "Token cộng đồng không được đội ngũ quản lý hoàn toàn. Chúng có thể được chuyển đổi thành token chủ quyền. Phí giao dịch được chuyển cho chúng tôi để hỗ trợ phát triển.", pl: "Tokeny społecznościowe nie są w pełni zarządzane przez zespół. Mogą zostać przekonwertowane na tokeny suwerenne. Opłaty transakcyjne trafiają do nas na wsparcie rozwoju.", ro: "Tokenurile comunitare nu sunt gestionate complet de echipă. Pot fi convertite în tokenuri suverane. Taxele de tranzacționare ne revin pentru a sprijini dezvoltarea noastră.", nl: "Community tokens worden niet volledig beheerd door het team. Ze kunnen worden omgezet in soevereine tokens. Handelskosten gaan naar ons om onze ontwikkeling te ondersteunen.", el: "Τα token κοινότητας δεν διαχειρίζονται πλήρως από την ομάδα. Μπορούν να μετατραπούν σε κυρίαρχα token. Τα τέλη συναλλαγών πηγαίνουν σε εμάς για να υποστηρίξουν την ανάπτυξή μας.", th: "โทเค็นชุมชนไม่ได้ถูกจัดการโดยทีมอย่างสมบูรณ์ สามารถแปลงเป็นโทเค็นอธิปไตยได้ ค่าธรรมเนียมการซื้อขายจะตกเป็นของเราเพื่อสนับสนุนการพัฒนาของเรา", cs: "Komunitní tokeny nejsou plně spravovány týmem. Lze je převést na svrchované tokeny. Obchodní poplatky jdou nám na podporu našeho vývoje.", hu: "A közösségi tokeneket nem a csapat kezeli teljes mértékben. Átalakíthatók szuverén tokenekké. A kereskedési díjak hozzánk kerülnek a fejlesztésünk támogatására.", sv: "Community tokens hanteras inte fullt ut av teamet. De kan konverteras till suveräna tokens. Handelsavgifter går till oss för att stödja vår utveckling.", da: "Community tokens administreres ikke fuldt ud af teamet. De kan konverteres til suveræne tokens. Handelsgebyrer går til os for at støtte vores udvikling." })}
    </div>
    <div className="h-6" />
    <div className="flex flex-col gap-4">
      <AnchorRow
        icon="/assets/pumpfun.png"
        title="Pumpfun III"
        subtitle="Pumpfun • Solana • December 2026"
        href="https://pump.fun/coin/6rSz9pv4bBiNKu8vp6o53SLH6mcLkNhoTHUgVHrZpump" />
      <AnchorRow
        icon="/assets/pumpfun.png"
        title="Pumpfun II"
        subtitle="Pumpfun • Solana • October 2026"
        href="https://pump.fun/coin/AJPertGGMDmM75fb6jiB8MPfFu61ouLDtW6UBvf3pump" />
      <AnchorRow
        icon="/assets/pumpfun.png"
        title="Pumpfun"
        subtitle="Pumpfun • Solana • May 2026"
        href="https://pump.fun/coin/ChtH5GxPAWqFXLYuhrqy82viuMxeWBsvJXcCahT7pump" />
      <AnchorRow
        icon="/assets/bags.png"
        title="Revenge Arc"
        subtitle="Bags • Solana • January 2026"
        href="https://bags.fm/BnZnZe7dr59r9PrUZnwdhC9fEkD6UHnsZZur7xkyBAGS" />
    </div>
  </div>
}

export function SocialsWindow() {
  return <div className="flex flex-col grow p-6">
    <h1 className="text-xl font-medium">
      {Lang.match({ en: "Join us", zh: "加入我们", hi: "हमसे जुड़ें", es: "Únete a nosotros", ar: "انضم إلينا", fr: "Rejoignez-nous", de: "Schließen Sie sich uns an", ru: "Присоединяйтесь к нам", pt: "Junte-se a nós", ja: "私たちに参加してください", pa: "ਸਾਡੇ ਨਾਲ ਜੁੜੋ", bn: "আমাদের সাথে যোগ দিন", id: "Bergabunglah dengan kami", ur: "ہمارے ساتھ شامل ہوں", ms: "Sertai kami", it: "Unisciti a noi", tr: "Bize katılın", ta: "எங்களைச் சேர்ந்துகொள்ளுங்கள்", te: "మాకు చేరండి", ko: "우리와 함께하세요", vi: "Tham gia với chúng tôi", pl: "Dołącz do nas", ro: "Alăturați-vă nouă", nl: "Doe met ons mee", el: "Ελάτε μαζί μας", th: "เข้าร่วมกับเรา", cs: "Připojte se k nám", hu: "Csatlakozz hozzánk", sv: "Gå med oss", da: "Deltag med os" })}
    </h1>
    <div className="h-6" />
    <div className="flex flex-col gap-4">
      <AnchorRow
        icon="/assets/twitter.svg"
        title={Lang.match({ en: "Profile", zh: "个人资料", hi: "प्रोफ़ाइल", es: "Perfil", ar: "الملف الشخصي", fr: "Profil", de: "Profil", ru: "Профиль", pt: "Perfil", ja: "プロフィール", pa: "ਪ੍ਰੋਫ਼ਾਈਲ", bn: "প্রোফাইল", id: "Profil", ur: "پروفائل", ms: "Profil", it: "Profilo", tr: "Profil", ta: "சுயவிவரம்", te: "ప్రొఫైల్", ko: "프로필", vi: "Hồ sơ", pl: "Profil", ro: "Profil", nl: "Profiel", el: "Προφίλ", th: "โปรไฟล์", cs: "Profil", hu: "Profil", sv: "Profil", da: "Profil" })}
        subtitle={Lang.match({ en: "Follow us on X", zh: "在X上关注我们", hi: "हमें X पर फॉलो करें", es: "Síguenos en X", ar: "تابعنا على X", fr: "Suivez-nous sur X", de: "Folgen Sie uns auf X", ru: "Подписывайтесь на нас в X", pt: "Siga-nos no X", ja: "Xでフォローしてください", pa: "ਸਾਨੂੰ X 'ਤੇ ਫਾਲੋ ਕਰੋ", bn: "আমাদের এক্স-এ অনুসরণ করুন", id: "Ikuti kami di X", ur: "ہمیں ایکس پر فالو کریں", ms: "Ikuti kami di X", it: "Seguici su X", tr: "Bizi X'te takip edin", ta: "எங்களை X இல் பின்தொடருங்கள்", te: "మమ్మల్ని X లో ఫాలో చేయండి", ko: "X에서 팔로우하세요", vi: "Theo dõi chúng tôi trên X", pl: "Śledź nas na X", ro: "Urmărește-ne pe X", nl: "Volg ons op X", el: "Ακολουθήστε μας στο Χ", th: "ติดตามเราบน X", cs: "Sledujte nás na X", hu: "Kövess minket az X-en", sv: "Följ oss på X", da: "Følg os på X" })}
        href="https://x.com/brume256" />
      <AnchorRow
        icon="/assets/twitter.svg"
        title={Lang.match({ en: "Discussion group", zh: "讨论组", hi: "चर्चा समूह", es: "Grupo de discusión", ar: "مجموعة النقاش", fr: "Groupe de discussion", de: "Diskussionsgruppe", ru: "Группа обсуждения", pt: "Grupo de discussão", ja: "ディスカッショングループ", pa: "ਚਰਚਾ ਸਮੂਹ", bn: "আলোচনা গ্রুপ", id: "Grup diskusi", ur: "بحث گروپ", ms: "Kumpulan perbincangan", it: "Gruppo di discussione", tr: "Tartışma grubu", ta: "பேச்சு குழு", te: "చర్చా సమూహం", ko: "토론 그룹", vi: "Nhóm thảo luận", pl: "Grupa dyskusyjna", ro: "Grup de discuție", nl: "Discussiegroep", el: "Ομάδα συζήτησης", th: "กลุ่มอภิปราย", cs: "Diskusní skupina", hu: "Vita csoport", sv: "Diskussionsgrupp", da: "Diskussionsgruppe" })}
        subtitle={Lang.match({ en: "Follow us on X", zh: "在X上关注我们", hi: "हमें X पर फॉलो करें", es: "Síguenos en X", ar: "تابعنا على X", fr: "Suivez-nous sur X", de: "Folgen Sie uns auf X", ru: "Подписывайтесь на нас в X", pt: "Siga-nos no X", ja: "Xでフォローしてください", pa: "ਸਾਨੂੰ X 'ਤੇ ਫਾਲੋ ਕਰੋ", bn: "আমাদের এক্স-এ অনুসরণ করুন", id: "Ikuti kami di X", ur: "ہمیں ایکس پر فالو کریں", ms: "Ikuti kami di X", it: "Seguici su X", tr: "Bizi X'te takip edin", ta: "எங்களை X இல் பின்தொடருங்கள்", te: "మమ్మల్ని X లో ఫాలో చేయండి", ko: "X에서 팔로우하세요", vi: "Theo dõi chúng tôi trên X", pl: "Śledź nas na X", ro: "Urmărește-ne pe X", nl: "Volg ons op X", el: "Ακολουθήστε μας στο Χ", th: "ติดตามเราบน X", cs: "Sledujte nás na X", hu: "Kövess minket az X-en", sv: "Följ oss på X", da: "Følg os på X" })}
        href="https://x.com/i/chat/group_join/g2057856230081917371/A7l2vjGy8j" />
      <AnchorRow
        icon="/assets/twitter.svg"
        title={Lang.match({ en: "News group", zh: "新闻组", hi: "समाचार समूह", es: "Grupo de noticias", ar: "مجموعة الأخبار", fr: "Groupe de nouvelles", de: "Nachrichtengruppe", ru: "Новостная группа", pt: "Grupo de notícias", ja: "ニュースグループ", pa: "ਖ਼ਬਰਾਂ ਦਾ ਸਮੂਹ", bn: "সংবাদ গ্রুপ", id: "Grup berita", ur: "خبری گروپ", ms: "Kumpulan berita", it: "Gruppo di notizie", tr: "Haber grubu", ta: "செய்தி குழு", te: "సమాచార సమూహం", ko: "뉴스 그룹", vi: "Nhóm tin tức", pl: "Grupa informacyjna", ro: "Grup de știri", nl: "Nieuwsgroep", el: "Ομάδα ειδήσεων", th: "กลุ่มข่าว", cs: "Novinková skupina", hu: "Hír csoport", sv: "Nyhetsgrupp", da: "Nyhedsgruppe" })}
        subtitle={Lang.match({ en: "Follow us on X", zh: "在X上关注我们", hi: "हमें X पर फॉलो करें", es: "Síguenos en X", ar: "تابعنا على X", fr: "Suivez-nous sur X", de: "Folgen Sie uns auf X", ru: "Подписывайтесь на нас в X", pt: "Siga-nos no X", ja: "Xでフォローしてください", pa: "ਸਾਨੂੰ X 'ਤੇ ਫਾਲੋ ਕਰੋ", bn: "আমাদের এক্স-এ অনুসরণ করুন", id: "Ikuti kami di X", ur: "ہمیں ایکس پر فالو کریں", ms: "Ikuti kami di X", it: "Seguici su X", tr: "Bizi X'te takip edin", ta: "எங்களை X இல் பின்தொடருங்கள்", te: "మమ్మల్ని X లో ఫాలో చేయండి", ko: "X에서 팔로우하세요", vi: "Theo dõi chúng tôi trên X", pl: "Śledź nas na X", ro: "Urmărește-ne pe X", nl: "Volg ons op X", el: "Ακολουθήστε μας στο Χ", th: "ติดตามเราบน X", cs: "Sledujte nás na X", hu: "Kövess minket az X-en", sv: "Följ oss på X", da: "Følg os på X" })}
        href="https://x.com/i/chat/group_join/g2107424767871766973/2TYDaB03P5" />
      <AnchorRow
        icon="/assets/github.svg"
        title={Lang.match({ en: "GitHub", zh: "GitHub", hi: "GitHub", es: "GitHub", ar: "GitHub", fr: "GitHub", de: "GitHub", ru: "GitHub", pt: "GitHub", ja: "GitHub", pa: "GitHub", bn: "GitHub", id: "GitHub", ur: "GitHub", ms: "GitHub", it: "GitHub", tr: "GitHub", ta: "GitHub", te: "GitHub", ko: "GitHub", vi: "GitHub", pl: "GitHub", ro: "GitHub", nl: "GitHub", el: "GitHub", th: "GitHub", cs: "GitHub", hu: "GitHub", sv: "GitHub", da: "GitHub" })}
        subtitle={Lang.match({ en: "Our code is on GitHub", zh: "我们的代码在 GitHub 上", hi: "हमारा कोड GitHub पर है", es: "Nuestro código está en GitHub", ar: "رمزنا على GitHub", fr: "Notre code est sur GitHub", de: "Unser Code ist auf GitHub", ru: "Наш код на GitHub", pt: "Nosso código está no GitHub", ja: "私たちのコードは GitHub にあります", pa: "ਸਾਡਾ ਕੋਡ GitHub 'ਤੇ ਹੈ", bn: "আমাদের কোড GitHub-এ আছে", id: "Kode kami ada di GitHub", ur: "ہمارا کوڈ GitHub پر ہے", ms: "Kod kami ada di GitHub", it: "Il nostro codice è su GitHub", tr: "Kodumuz GitHub'da", ta: "எங்கள் குறியீடு GitHub இல் உள்ளது", te: "మా కోడ్ GitHub లో ఉంది", ko: "우리의 코드는 GitHub에 있습니다", vi: "Mã của chúng tôi có trên GitHub", pl: "Nasz kod jest na GitHub", ro: "Codul nostru este pe GitHub", nl: "Onze code staat op GitHub", el: "Ο κώδικάς μας είναι στο GitHub", th: "รหัสของเราบน GitHub", cs: "Náš kód je na GitHub", hu: "A kódunk a GitHubon van", sv: "Vår kod finns på GitHub", da: "Vores kode er på GitHub" })}
        href="https://github.com/brume256" />
    </div>
  </div>
}

export function AnchorRow(props: { title: string } & { subtitle: string } & { icon: string } & { href?: string } & { disabled?: boolean }) {
  const { title, subtitle, icon, href, disabled } = props

  return <a className="p-6 bg-default-contrast rounded-xl flex items-center gap-4 hover:bg-default-double-contrast focus-visible:outline-none focus-visible:bg-default-double-contrast inert:opacity-50"
    inert={disabled}
    href={href}
    rel="noreferrer"
    target="_blank">
    <img className="p-3 size-16 rounded-xl bg-white"
      src={icon} />
    <div className="flex flex-col">
      <div className="font-medium text-xl">
        {title}
      </div>
      <div className="h-1" />
      <div className="text-default-contrast">
        {subtitle}
      </div>
    </div>
  </a>
}