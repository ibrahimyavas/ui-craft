// Ported from MyUILibrary (mockData) onto kit tokens.
import { PricingPlan, TestimonialItem, FaqItem, BentoFeatureItem } from "@/components/blocks/_shared/homepage.types";

export const HOMEPAGE_LOGOS = [
  { name: 'Acme Corp', logo: '▲ ACME' },
  { name: 'Vortex Cloud', logo: '◈ VORTEX' },
  { name: 'Quantum AI', logo: '⬡ QUANTUM' },
  { name: 'Starlight Security', logo: '★ STARLIGHT' },
  { name: 'Nexus Pay', logo: '❖ NEXUS' },
  { name: 'HyperFlow', logo: '⚡ HYPERFLOW' },
];

export const BENTO_FEATURES: BentoFeatureItem[] = [
  {
    id: 'f1',
    title: 'Gerçek Zamanlı Veri & Analitik Motoru',
    description: 'Milisaniyelik gecikmeyle binlerce olayı eş zamanlı işleyen yüksek performanslı veri mimarisi.',
    iconName: 'Activity',
    badge: 'Çok Hızlı',
    colSpan: 'col-span-2',
  },
  {
    id: 'f2',
    title: 'Tam Güvenlik & 2FA Koruması',
    description: 'SOC2 ve ISO27001 standartlarında uçtan uca şifreleme ve biyometrik doğrulama.',
    iconName: 'ShieldCheck',
    badge: 'SOC2 Sertifikalı',
    colSpan: 'col-span-1',
  },
  {
    id: 'f3',
    title: 'Akıllı Yapay Zeka Raporlama',
    description: 'Tek tıkla gelir tahminleri, anomaliler ve büyüme fırsatlarını raporlayan yapay zeka asistanı.',
    iconName: 'Sparkles',
    badge: 'Yapay Zeka',
    colSpan: 'col-span-1',
  },
  {
    id: 'f4',
    title: '150+ Servis & API Entegrasyonu',
    description: 'Stripe, AWS, Slack, GitHub ve popüler veritabanlarına hazır tek satır kod entegrasyonu.',
    iconName: 'Cpu',
    badge: 'Tak & Çalıştır',
    colSpan: 'col-span-2',
  },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Başlangıç (Starter)',
    description: 'Bireysel geliştiriciler ve yeni kurulan girişimler için ideal paket.',
    monthlyPrice: 490,
    annualPrice: 390,
    features: [
      '3 Kullanıcı Hesabı',
      'Aylık 100.000 API İsteği',
      'Temel Dashboard & Raporlar',
      'Topluluk & E-posta Desteği',
      '7 Günlük Veri Saklama',
    ],
    ctaText: 'Ücretsiz Başlayın',
    ctaVariant: 'outline',
  },
  {
    id: 'pro',
    name: 'Profesyonel (Pro SaaS)',
    badge: 'En Popüler',
    isPopular: true,
    description: 'Hızla büyüyen SaaS ve teknoloji şirketleri için eksiksiz altyapı.',
    monthlyPrice: 1290,
    annualPrice: 990,
    features: [
      'Sınırsız Kullanıcı & Rol',
      'Aylık 2.000.000 API İsteği',
      'Gelişmiş Finans & Sipariş Analitiği',
      'Öncelikli 7/24 Canlı Destek',
      '1 Yıllık Veri Saklama & Yedekleme',
      'Özel Alan Adı (Custom Domain)',
    ],
    ctaText: 'Pro Planı Başlat',
    ctaVariant: 'gradient',
  },
  {
    id: 'enterprise',
    name: 'Kurumsal (Enterprise)',
    description: 'Büyük ölçekli organizasyonlar için özel SLA ve güvenli bulut mimarisi.',
    monthlyPrice: 3490,
    annualPrice: 2890,
    features: [
      'Sınırsız API & Sınırsız Veri',
      'Özel Dedicated Sunucu Kümesi',
      'SOC2 & HIPAA Uyumluluk Raporları',
      'Atanmış Müşteri Başarı Yöneticisi',
      'Özel SSO & LDAP Entegrasyonu',
      '%99.99 Kesintisiz SLA Garantisi',
    ],
    ctaText: 'Satışla Görüşün',
    ctaVariant: 'primary',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    author: 'Canberk Özkan',
    role: 'CTO & Kurucu Ortak',
    company: 'Fintech Solutions Inc.',
    content: 'Bu modüler sistem sayesinde şirketimizin tüm yönetim panelini 2 gün içinde devreye aldık. Tasarım kalitesi ve animasyon geçişleri olağanüstü.',
    rating: 5,
  },
  {
    id: 't2',
    author: 'Elif Karaca',
    role: 'Ürün Direktörü (Head of Product)',
    company: 'Nova SaaS Platform',
    content: 'Filtreleme ve arama mimarisi tam istediğimiz esneklikte. Kullanıcılarımız aradıkları metriklere tek tıkla ulaşıyor.',
    rating: 5,
  },
  {
    id: 't3',
    author: 'Murat Demirtaş',
    role: 'Lead Architect',
    company: 'CloudCore Systems',
    content: 'Kodların temizliği, bağımsız modül yapısı ve responsive uyumu sayesinde ekibimizin frontend geliştirme süresi %60 kısaldı.',
    rating: 5,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Modülleri kendi mevcut React/Next.js projeme nasıl entegre edebilirim?',
    answer: 'Her modül kendi bağımsız klasöründe yer alır. İlgili modül klasörünü projenize kopyalayıp tek bir `import` satırıyla hemen kullanmaya başlayabilirsiniz.',
  },
  {
    id: 'faq-2',
    question: 'Karanlık ve aydınlık mod renkleri özelleştirilebilir mi?',
    answer: 'Evet. Tailwind CSS değişkenleri ve Tema bağlamı (ThemeContext) üzerinden 6 farklı vurgu rengi ve düşük/yüksek kontrast modlarını anında değiştirebilirsiniz.',
  },
  {
    id: 'faq-3',
    question: 'Abonelik planlarındaki fiyatlandırma faturalandırması nasıl çalışır?',
    answer: 'Aylık veya yıllık seçim yapabilirsiniz. Yıllık ödemelerde otomatik olarak %20 indirim uygulanır ve faturalar e-arşiv olarak iletilir.',
  },
  {
    id: 'faq-4',
    question: 'Bileşenler erişilebilirlik (A11y) standartlarına uygun mu?',
    answer: 'Tüm butonlar, modal diyalogları, dökülen menüler ve arama çubukları tam klavye navigasyonu (Tab/Esc/Ctrl+K) ve ekran okuyucu uyumluluğu ile kodlanmıştır.',
  },
];

