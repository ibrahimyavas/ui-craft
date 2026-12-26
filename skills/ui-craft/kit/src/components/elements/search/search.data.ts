// Ported from MyUILibrary (mockData) onto kit tokens.
import { DropdownOption, MultiSelectOption, SearchResultItem } from "@/components/elements/search/search.types";

export const SEARCH_SUGGESTIONS: SearchResultItem[] = [
  { id: '1', title: 'Son 30 Günün Gelir Raporu', category: 'Finans', description: '₺1.24M Toplam Ciro' },
  { id: '2', title: 'Sipariş #ORD-8942 - Tamamlandı', category: 'Sipariş', description: 'Ahmet Yılmaz • ₺4,850' },
  { id: '3', title: 'SaaS Bulut Altyapı Metrikleri', category: 'Sistem', description: 'CPU: %38 • RAM: %62' },
  { id: '4', title: 'Kullanıcı İzinleri & 2FA Güvenlik', category: 'Ayarlar', description: '14 Yönetici aktif' },
  { id: '5', title: 'Siber Güvenlik Lisans Yenilemesi', category: 'Sipariş', description: 'Kurumsal Paket • ₺18,200' },
  { id: '6', title: 'Aylık Veri Depolama & Yedekleme', category: 'Sistem', description: 'AWS S3 • 4.2 TB' },
];

export const RECENT_SEARCHES = [
  'Gelir analitiği',
  'Sipariş #ORD-8942',
  'Bulut sunucu',
  'İptal iade',
  'Fatura indir',
];

export const DATE_RANGE_OPTIONS: DropdownOption[] = [
  { value: 'all', label: 'Tüm Zamanlar', description: 'Tüm veri arşivi' },
  { value: 'today', label: 'Bugün', description: 'Son 24 saat' },
  { value: '7d', label: 'Son 7 Gün', description: 'Bu haftaki veriler', badge: 'Haftalık' },
  { value: '30d', label: 'Son 30 Gün', description: 'Bu ayki veriler', badge: 'Popüler' },
  { value: '90d', label: 'Son 3 Ay', description: 'Çeyrek dönem' },
  { value: '12m', label: 'Son 1 Yıl', description: 'Yıllık analiz' },
];

export const SORT_OPTIONS: DropdownOption[] = [
  { value: 'newest', label: 'En Yeniler (Tarihe Göre)' },
  { value: 'oldest', label: 'En Eskiler' },
  { value: 'price-high', label: 'Tutar (Yüksekten Düşüğe)' },
  { value: 'price-low', label: 'Tutar (Düşükten Yükseğe)' },
];

export const STATUS_OPTIONS: MultiSelectOption[] = [
  { value: 'completed', label: 'Tamamlandı', badge: 'Başarılı' },
  { value: 'processing', label: 'İşleniyor', badge: 'Beklemede' },
  { value: 'shipped', label: 'Kargoya Verildi' },
  { value: 'pending', label: 'Ödeme Bekleniyor' },
  { value: 'cancelled', label: 'İptal Edildi' },
  { value: 'refunded', label: 'İade Edildi' },
];

export const CATEGORY_OPTIONS: MultiSelectOption[] = [
  { value: 'saas', label: 'SaaS Yazılım Çözümleri' },
  { value: 'cloud', label: 'Bulut Altyapı & Sunucu' },
  { value: 'security', label: 'Siber Güvenlik Lisansı' },
  { value: 'hardware', label: 'Ağ Donanımları' },
  { value: 'consulting', label: 'Teknik Danışmanlık' },
];

export const PAYMENT_METHOD_OPTIONS: MultiSelectOption[] = [
  { value: 'credit_card', label: 'Kredi / Banka Kartı' },
  { value: 'bank_transfer', label: 'Havale / EFT' },
  { value: 'stripe', label: 'Stripe & Online Ödeme' },
  { value: 'crypto', label: 'Kripto Para' },
];

