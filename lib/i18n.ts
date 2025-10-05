export const locales = ["id", "en",] as const
export type SupportedLocale = (typeof locales)[number]
export const defaultLocale: SupportedLocale = "id"

export function isSupportedLocale(v: string): v is SupportedLocale {
  return (locales as readonly string[]).includes(v)
}

type Dict = typeof id

const id = {
  meta: {
    title: "Rimba Loka – Connecting Indonesia to the World",
    description:
      "PT Rimba Loka Resources Solutions – Your trusted partner for coconut products and export consultation.",
  },
  nav: {
    about: "Tentang",
    services: "Layanan",
    products: "Produk",
    process: "Proses",
    contact: "Kontak",
    consult: "Konsultasi",
  },
  hero: {
    title: "Mitra Tepercaya Ekspor Sumber Daya Alam Indonesia",
    subtitle:
      "Kami menyediakan produk unggulan Indonesia dengan jaminan legalitas yang terverifikasi dan proses ekspor yang transparan" ,
    ctaExplore: "Jelajahi Produk",
    ctaContact: "Hubungi Kami",
    imageAlt: "Ilustrasi ekspor logistik pelabuhan Indonesia",
  },
  about: {
    title: "Tentang Kami",
    p1: "Rimba Loka Resources Solutions adalah perusahaan ekspor Indonesia yang berfokus pada perdagangan berbagai komoditas dan sumber daya alam",
    p2: "Kami adalah mitra strategis bagi buyer internasional, menyediakan layanan menyeluruh yang mencakup konsultasi produk, pemilihan supplier, manajemen dokumen, hingga logistik akhir",
    p3: "Kami menjunjung kejujuran, tanggung jawab, dan kolaborasi untuk membangun ekosistem ekspor yang berkelanjutan dan kompetitif.",
    bullets: [
      "Pendekatan end-to-end dan komunikasi transparan",
      "Legalitas lengkap (perizinan, HS code, COO) dan kepatuhan regulasi",
      "Koordinasi logistik laut/udara dan konsolidasi muatan",
    ],
    consultNote:
      "Spesialisasi utama kami saat ini mencakup produk berbasis kelapa, didukung oleh kapabilitas sourcing kami yang luas untuk berbagai komoditas alam lainnya sesuai permintaan Anda.",
  },
  services:{
  title: "Layanan Kami",
  items: [
    {
      title: "Konsultasi kebutuhan ekspor & sourcing produk",
      description: "Kami menganalisis kebutuhan pasar Anda untuk merekomendasikan produk dan strategi sourcing yang paling efisien dan menguntungkan."
    },
    {
      title: "Dukungan dokumen & legalitas ekspor",
      description: "Mengurus semua dokumen untuk Anda, termasuk *Bill of Lading* (B/L), *Certificate of Origin* (COO), dan perizinan ekspor lainnya."
    },
    {
      title: "Pengemasan & standardisasi mutu",
      description: "Memastikan produk dikemas sesuai standar ekspor internasional atau sesuai permintaan buyers untuk menjaga kualitas, dan keamanan."
    },
    {
      title: "Koordinasi logistik & pengiriman internasional",
      description: "Mengelola seluruh proses logistik, mulai dari penjemputan di gudang, konsolidasi muatan, hingga pengiriman laut ke pelabuhan tujuan."
    },
    {
      title: "Komunikasi transparan & dukungan after-sales",
      description: "Memberikan laporan progres secara berkala dan dukungan penuh bahkan setelah barang tiba, memastikan kepuasan dan kelancaran bisnis Anda."
    },
  ]
  },
  
  why: {
    title: "Mengapa Memilih Kami",
    items: [
      {
        title: "Kepatuhan & Legalitas",
        desc: "Kami menjamin kepatuhan penuh dengan menyediakan dokumen lengkap (perizinan, HS code, COO) dan transparansi proses untuk meminimalkan risiko bisnis Anda.",
      },
      {
        title: "Kualitas Terverifikasi",
        desc: "Proses Quality Control kami yang berlapis, didukung oleh opsi inspeksi pihak ketiga, menjamin spesifikasi produk sesuai dengan permintaan ketat dari buyer.",
      },
      {
        title: "Keandalan Logistik",
        desc: "Nikmati keandalan logistik end-to-end melalui dukungan rute laut & udara, konsolidasi muatan yang efisien, dan pelacakan (tracking) hingga barang tiba di tujuan.",
      },
    ],
  },
  standards: {
    title: "Standar, Legalitas, dan Sertifikasi",
    items: [
      {
        title: "Dokumen & Kepatuhan",
        desc: "Kami memastikan kepatuhan di setiap lini, mulai dari legalitas dasar perusahaan yang terverifikasi (AHU & NIB) hingga kelengkapan dokumen ekspor dengan proses yang transparan.",
      },
      {
        title: "Mutu & QC",
        desc: "Kami menerapkan proses QC internal berlapis dan menyediakan opsi inspeksi oleh pihak ketiga untuk menjamin spesifikasi produk sesuai kontrak Anda.",
      },
      {
        title: "Keberlanjutan",
        desc: "Kami berkomitmen pada praktik bisnis yang bertanggung jawab dengan rantai pasok yang sepenuhnya dapat ditelusuri (traceable) dari hulu ke hilir.",
      },
    ],
  },
 products: {
  title: "Produk Unggulan",
  items: [
    {
      name: "Whole Coconut (Kelapa Tua Utuh)",
      imgQuery: "",
      description: "Kelapa tua dari perkebunan terbaik, ideal sebagai bahan baku kopra, santan, dan Virgin Coconut Oil (VCO) berkualitas ekspor.",
      image: "/images/products/whole coconutt.jpg"
      
    },
    {
      name: "Coconut Charcoal Briquette",
      imgQuery: "coconut charcoal briquette product",
      description: "Briket arang dari tempurung kelapa premium. Menghasilkan panas yang konsisten, durasi bakar lebih lama, dan sedikit asap, cocok untuk kebutuhan BBQ dan shisha.",
      image: "/images/products/charcoal.jpg"
    },
    {
      name: "Coconut Derivatives",
      imgQuery: "coconut derivatives copra vco fiber peat",
      description: "Rangkaian produk berbasis kelapa bernilai tambah. Kami menyediakan Kopra, Coco Fiber, untuk berbagai kebutuhan industri global.",
      image: "/images/products/coconut d.jpg"
    }
  ],
  // 'note' ini akan kita panggil secara terpisah di bawah semua kartu produk
  // note: "Butuh komoditas lain? Konsultasikan kebutuhan Anda – kami bantu sourcing langsung dari produsen terpercaya di Indonesia."
},
  process: {
    title: "Proses Kerja yang Transparan",
    steps: [
      {
        num: 1,
        title: "Konsultasi & Kebutuhan",
        desc: "Diskusi spesifikasi, volume, timeline, dan persyaratan dokumen.",
      },
      {
        num: 2,
        title: "Penawaran & Sampel",
        desc: "Berdasarkan hasil konsultasi, kami akan menyusun dan mengirimkan penawaran resmi. Sampel produk juga dapat kami sediakan untuk validasi kualitas.",
      },
      { num: 3, title: "Kontrak & QC", desc: "Setelah kesepakatan tercapai, kami memfinalisasi kontrak dan memulai proses Quality Control (QC) produksi serta inspeksi terjadwal sesuai standar." },
      { num: 4, title: "Dokumen & Kepabeanan", desc: "Tim kami akan menangani seluruh proses birokrasi, mulai dari pengurusan perizinan, dokumen ekspor, hingga proses *clearance* di bea cukai." },
      { num: 5, title: "Pengiriman & Tracking", desc: "Pengiriman laut/udara dengan pelacakan sampai tujuan." },
    ],
  },

  
  contact: {
    title: "Hubungi Kami",
    lead: "Ingin berdiskusi atau menjajaki kerja sama lebih lanjut?",
    emailLabel: "Email",
  },
}



// const en: Dict = {
//    consultation: { // <-- BAGIAN BARU DITAMBAHKAN
//     title: "Ready to Discuss? Let's start with a Brief Consultation.",
//     p1: "Tell us your needs: specifications, volume, timeline, and shipping destination.",
//     p2: "We will prepare a relevant offer along with estimated costs, timeline, and the best shipping options.",
//     emailButton: "Email Us",
//     whatsappButton: "WhatsApp",
//     emailSubject: "Product Export Consultation Request" // <-- Subjek email untuk 'en'
//   },
// }

//   meta: {
//     title: "Your Trusted Partner for Indonesian Natural Resource Exports",
//     description:
//       "Rimba Loka Resources Solutions delivers quality Indonesian commodities to global markets with professional service and on-time shipping.",
//   },
//   nav: {
//     about: "About",
//     services: "Services",
//     products: "Products",
//     process: "Process",
//     contact: "Contact",
//     consult: "Consultation",
//   },
//   hero: {
//     title: "Your Trusted Partner for Indonesian Natural Resource Exports",
//     subtitle: "We provide quality products with full legality and transparent export processes for global buyers.",
//     ctaExplore: "Explore Products",
//     ctaContact: "Contact Us",
//     imageAlt: "Indonesian export logistics at port",
//   },
//   about: {
//     title: "About Us",
//     p1: "Rimba Loka Resources Solutions is an Indonesia-based export company focusing on natural resource commodities.",
//     p2: "We serve international buyers end-to-end: product consulting, supplier selection, documentation, and final delivery.",
//     p3: "We uphold honesty, accountability, and collaboration to build a sustainable, competitive export ecosystem.",
//     bullets: [
//       "End-to-end approach with transparent communication",
//       "Full legality and regulatory compliance (permits, HS code, COO)",
//       "Layered quality control with third-party inspection options",
//       "Reliable sea/air logistics and consolidation",
//     ],
//     consultNote:
//       "Not limited to a single commodity — while we currently prioritize coconut, we support consultation for other product sourcing.",
//   },
//   services: {
//     title: "Our Services",
//     items: [
//       "Export consulting & product sourcing",
//       "Export documentation & compliance",
//       "Packaging & quality standardization",
//       "Logistics coordination & international shipping",
//       "Transparent communication & after-sales support",
//     ],
//     desc: "End-to-end support with full transparency from consulting to final delivery.",
//   },
//   why: {
//     title: "Why Choose Us",
//     items: [
//       { title: "Compliance & Legality", desc: "Complete documentation and transparent process to minimize risk." },
//       {
//         title: "Verified Quality",
//         desc: "Layered QC with optional third‑party inspection matches buyer specifications.",
//       },
//       { title: "Logistics Reliability", desc: "Sea/air routes, consolidation, and end‑to‑end tracking." },
//     ],
//   },
//   standards: {
//     title: "Standards, Legality, and Certification",
//     items: [
//       {
//         title: "Documentation & Compliance",
//         desc: "OSS permits, HS Code, COO, and other export documents prepared transparently.",
//       },
//       { title: "Quality & QC", desc: "Internal QC and third‑party inspection options to ensure contractual specs." },
//       { title: "Sustainability", desc: "Commitment to responsible practices and traceable supply chains." },
//     ],
//   },
//   products: {
//     title: "Featured Products",
//     items: [
//       { name: "Whole Coconut", imgQuery: "whole coconut product photography" },
//       { name: "Coconut Charcoal Briquette", imgQuery: "coconut charcoal briquette product" },
//       {
//         name: "Coconut Derivatives (Copra, VCO, Coco Fiber, Coco Peat)",
//         imgQuery: "coconut derivatives copra vco fiber peat",
//       },
//     ],
//     note: "Looking for other commodities? Consult with us — we can source directly from trusted Indonesian producers.",
//   },
//   process: {
//     title: "Transparent Working Process",
//     steps: [
//       { num: 1, title: "Consultation & Needs", desc: "Discuss specs, volume, timeline, and documentation." },
//       {
//         num: 2,
//         title: "Quotation & Samples",
//         desc: "Send official quotation; optional samples for quality validation.",
//       },
//       { num: 3, title: "Contract & QC", desc: "Finalize contract; production QC and inspection as agreed." },
//       { num: 4, title: "Documents & Customs", desc: "Handle permits, export documents, and customs clearance." },
//       { num: 5, title: "Shipping & Tracking", desc: "Sea/air shipping with end‑to‑end tracking." },
//     ],
//   },
//   contact: { title: "Contact Us", lead: "Want to discuss or explore collaboration?", emailLabel: "Email" },
// }

// const ja: Dict = {
//   meta: {
//     title: "インドネシア天然資源輸出の信頼できるパートナー",
//     description: "高品質なインドネシア産コモディティを確実にお届けします。",
//   },
//   nav: {
//     about: "会社情報",
//     services: "サービス",
//     products: "製品",
//     process: "プロセス",
//     contact: "お問い合わせ",
//     consult: "コンサル",
//   },
//   hero: {
//     title: "インドネシア天然資源輸出の信頼できるパートナー",
//     subtitle: "合法性・透明性のある輸出プロセスでご提供します。",
//     ctaExplore: "製品を見る",
//     ctaContact: "お問い合わせ",
//     imageAlt: "港での輸出ロジスティクス",
//   },
//   about: {
//     title: "会社情報",
//     p1: "Rimba Lokaはインドネシア拠点の輸出企業です。",
//     p2: "製品コンサルから書類、ロジスティクスまで一貫サポートします。",
//     p3: "誠実さと責任、協働を重視し持続可能なエコシステムを目指します。",
//     bullets: ["エンドツーエンドの支援", "合法性・規制順守", "多層QCと第三者検品", "海・空のロジスティクス"],
//     consultNote: "現在はココナッツを優先していますが、他の商材についてもご相談ください。",
//   },
//   services: {
//     title: "サービス",
//     items: [
//       "輸出コンサル・ソーシング",
//       "輸出書類・コンプライアンス",
//       "梱包・品質標準化",
//       "物流調整・国際配送",
//       "透明なコミュニケーション・アフターサポート",
//     ],
//     desc: "コンサルから納品まで透明性の高い支援。",
//   },
//   why: {
//     title: "選ばれる理由",
//     items: [
//       { title: "合法性・書類", desc: "リスクを抑える完全な書類と透明なプロセス。" },
//       { title: "検品と品質", desc: "第三者検品も可能な多層QC。" },
//       { title: "物流の信頼性", desc: "海・空輸と一貫追跡。" },
//     ],
//   },
//   standards: {
//     title: "基準・合法性・認証",
//     items: [
//       { title: "書類と順守", desc: "OSS、HSコード、COO等の準備。" },
//       { title: "品質とQC", desc: "契約仕様に沿ったQCと検品。" },
//       { title: "サステナビリティ", desc: "責任ある調達と追跡可能なサプライチェーン。" },
//     ],
//   },
//   products: {
//     title: "主な製品",
//     items: [
//       { name: "完熟ココナッツ（殻付き）", imgQuery: "whole coconut product photography" },
//       { name: "ココナッツ成形炭ブリケット", imgQuery: "coconut charcoal briquette product" },
//       {
//         name: "ココナッツ副産物（コプラ、VCO、ココファイバー、ココピート）",
//         imgQuery: "coconut derivatives copra vco fiber peat",
//       },
//     ],
//     note: "他のコモディティも相談可能です。",
//   },
//   process: {
//     title: "透明な業務プロセス",
//     steps: [
//       { num: 1, title: "相談・要件", desc: "仕様・数量・納期・書類を確認。" },
//       { num: 2, title: "見積・サンプル", desc: "見積提出、必要に応じサンプル。" },
//       { num: 3, title: "契約・QC", desc: "契約確定、QCと検品。" },
//       { num: 4, title: "書類・通関", desc: "許認可、輸出書類、通関手続き。" },
//       { num: 5, title: "出荷・追跡", desc: "海/空輸で追跡可能。" },
//     ],
//   },
//   contact: { title: "お問い合わせ", lead: "ご相談・協業はお気軽に。", emailLabel: "メール" },
// }

// const ko: Dict = {
//   meta: {
//     title: "인도네시아 천연자원 수출의 신뢰 파트너",
//     description: "고품질 상품을 전문 서비스와 함께 제공합니다.",
//   },
//   nav: {
//     about: "회사소개",
//     services: "서비스",
//     products: "제품",
//     process: "프로세스",
//     contact: "문의",
//     consult: "컨설팅",
//   },
//   hero: {
//     title: "인도네시아 천연자원 수출의 신뢰 파트너",
//     subtitle: "합법성과 투명한 프로세스로 글로벌 바이어에게 제공합니다.",
//     ctaExplore: "제품 살펴보기",
//     ctaContact: "문의하기",
//     imageAlt: "항만 물류 이미지",
//   },
//   about: {
//     title: "회사소개",
//     p1: "Rimba Loka는 인도네시아 기반의 수출 회사입니다.",
//     p2: "제품 상담부터 서류, 물류까지 엔드투엔드로 지원합니다.",
//     p3: "정직·책임·협업의 가치를 바탕으로 지속가능한 생태계를 지향합니다.",
//     bullets: ["엔드투엔드 지원", "완전한 합법성·규정 준수", "다층 QC와 3자 검사", "해상·항공 물류 및 콘솔"],
//     consultNote: "현재는 코코넛을 우선하지만, 기타 상품에 대한 컨설팅도 가능합니다.",
//   },
//   services: {
//     title: "서비스",
//     items: [
//       "수출 컨설팅 및 소싱",
//       "수출 문서 및 컴플라이언스",
//       "포장 및 품질 표준화",
//       "물류 조율 및 국제 배송",
//       "투명 커뮤니케이션 및 애프터서비스",
//     ],
//     desc: "컨설팅부터 최종 배송까지 투명하게 지원합니다.",
//   },
//   why: {
//     title: "왜 저희인가",
//     items: [
//       { title: "합법성·문서", desc: "리스크 최소화를 위한 완전한 문서와 투명한 절차." },
//       { title: "검증된 품질", desc: "3자 검사를 포함한 다층 QC." },
//       { title: "물류 신뢰성", desc: "해상/항공 노선, 콘솔, 종단 추적." },
//     ],
//   },
//   standards: {
//     title: "기준·합법성·인증",
//     items: [
//       { title: "문서·준수", desc: "OSS, HS 코드, COO 등 준비." },
//       { title: "품질·QC", desc: "계약 규격을 보장하는 내부 QC와 3자 검사." },
//       { title: "지속가능성", desc: "책임 있는 관행과 추적 가능한 공급망." },
//     ],
//   },
//   products: {
//     title: "주요 제품",
//     items: [
//       { name: "완숙 코코넛(원물)", imgQuery: "whole coconut product photography" },
//       { name: "코코넛 성형 숯 브리켓", imgQuery: "coconut charcoal briquette product" },
//       {
//         name: "코코넛 파생상품(코프라, VCO, 코코 화이버, 코코 피트)",
//         imgQuery: "coconut derivatives copra vco fiber peat",
//       },
//     ],
//     note: "다른 상품도 상담 가능하며 신뢰할 수 있는 생산자와 직접 연계합니다.",
//   },
//   process: {
//     title: "투명한 업무 프로세스",
//     steps: [
//       { num: 1, title: "상담·요건", desc: "규격·수량·일정·서류 협의." },
//       { num: 2, title: "견적·샘플", desc: "공식 견적과 필요 시 샘플 제공." },
//       { num: 3, title: "계약·QC", desc: "계약 확정 및 생산 QC/검사." },
//       { num: 4, title: "문서·통관", desc: "허가·수출 문서·통관 처리." },
//       { num: 5, title: "배송·추적", desc: "해상/항공 배송과 종단 추적." },
//     ],
//   },
//   contact: { title: "문의하기", lead: "논의나 협업을 원하시면 연락 주세요.", emailLabel: "이메일" },
// }

export async function getDict(lang: SupportedLocale): Promise<Dict> {
  switch (lang) {
    // case "en":
    //   return en
    // case "ja":
    //   return ja
    // case "ko":
    //   return ko
    default:
      return id
  }
}
