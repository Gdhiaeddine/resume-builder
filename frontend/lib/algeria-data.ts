export interface Wilaya {
  code: string
  name: string
  arabicName: string
}

export const ALGERIA_WILAYAS: Wilaya[] = [
  { code: '01', name: 'Adrar', arabicName: 'أدرار' },
  { code: '02', name: 'Chlef', arabicName: 'الشلف' },
  { code: '03', name: 'Laghouat', arabicName: 'الأغواط' },
  { code: '04', name: 'Oum El Bouaghi', arabicName: 'أم البواقي' },
  { code: '05', name: 'Batna', arabicName: 'باتنة' },
  { code: '06', name: 'Béjaïa', arabicName: 'بجاية' },
  { code: '07', name: 'Biskra', arabicName: 'بسكرة' },
  { code: '08', name: 'Béchar', arabicName: 'بشار' },
  { code: '09', name: 'Blida', arabicName: 'البليدة' },
  { code: '10', name: 'Bouira', arabicName: 'البويرة' },
  { code: '11', name: 'Tamanrasset', arabicName: 'تمنراست' },
  { code: '12', name: 'Tébessa', arabicName: 'تبسة' },
  { code: '13', name: 'Tlemcen', arabicName: 'تلمسان' },
  { code: '14', name: 'Tiaret', arabicName: 'تيارت' },
  { code: '15', name: 'Tizi Ouzou', arabicName: 'تيزي وزو' },
  { code: '16', name: 'Alger', arabicName: 'الجزائر' },
  { code: '17', name: 'Djelfa', arabicName: 'الجلفة' },
  { code: '18', name: 'Jijel', arabicName: 'جيجل' },
  { code: '19', name: 'Sétif', arabicName: 'سطيف' },
  { code: '20', name: 'Saïda', arabicName: 'سعيدة' },
  { code: '21', name: 'Skikda', arabicName: 'سكيكدة' },
  { code: '22', name: 'Sidi Bel Abbès', arabicName: 'سيدي بلعباس' },
  { code: '23', name: 'Annaba', arabicName: 'عنابة' },
  { code: '24', name: 'Guelma', arabicName: 'قالمة' },
  { code: '25', name: 'Constantine', arabicName: 'قسنطينة' },
  { code: '26', name: 'Médéa', arabicName: 'المدية' },
  { code: '27', name: 'Mostaganem', arabicName: 'مستغانم' },
  { code: '28', name: 'M\'Sila', arabicName: 'المسيلة' },
  { code: '29', name: 'Mascara', arabicName: 'معسكر' },
  { code: '30', name: 'Ouargla / Hassi Messaoud', arabicName: 'ورقلة / حاسي مسعود' },
  { code: '31', name: 'Oran', arabicName: 'وهران' },
  { code: '32', name: 'El Bayadh', arabicName: 'البيض' },
  { code: '33', name: 'Illizi', arabicName: 'إليزي' },
  { code: '34', name: 'Bordj Bou Arreridj', arabicName: 'برج بوعريريج' },
  { code: '35', name: 'Boumerdès', arabicName: 'بومرداس' },
  { code: '36', name: 'El Tarf', arabicName: 'الطارف' },
  { code: '37', name: 'Tindouf', arabicName: 'تندوف' },
  { code: '38', name: 'Tissemsilt', arabicName: 'تيسمسيلت' },
  { code: '39', name: 'El Oued', arabicName: 'الوادي' },
  { code: '40', name: 'Khenchela', arabicName: 'خنشلة' },
  { code: '41', name: 'Souk Ahras', arabicName: 'سوق أهراس' },
  { code: '42', name: 'Tipaza', arabicName: 'تيبازة' },
  { code: '43', name: 'Mila', arabicName: 'ميلة' },
  { code: '44', name: 'Aïn Defla', arabicName: 'عين الدفلى' },
  { code: '45', name: 'Naâma', arabicName: 'النعامة' },
  { code: '46', name: 'Aïn Témouchent', arabicName: 'عين تموشنت' },
  { code: '47', name: 'Ghardaïa', arabicName: 'غرداية' },
  { code: '48', name: 'Relizane', arabicName: 'غليزان' },
  { code: '49', name: 'Timimoun', arabicName: 'تيميمون' },
  { code: '50', name: 'Bordj Badji Mokhtar', arabicName: 'برج باجي مختار' },
  { code: '51', name: 'Ouled Djellal', arabicName: 'أولاد جلال' },
  { code: '52', name: 'Béni Abbès', arabicName: 'بني عباس' },
  { code: '53', name: 'In Salah', arabicName: 'عين صالح' },
  { code: '54', name: 'In Guezzam', arabicName: 'عين قزام' },
  { code: '55', name: 'Touggourt', arabicName: 'تقرت' },
  { code: '56', name: 'Djanet', arabicName: 'جانت' },
  { code: '57', name: 'El M\'Ghair', arabicName: 'المغير' },
  { code: '58', name: 'El Menia', arabicName: 'المنيعة' },
]

export interface JobSector {
  id: string
  name: string
  count: number
  iconName: string
  slug: string
  color: string
}

export const ALGERIA_SECTORS: JobSector[] = [
  {
    id: 'tech',
    name: 'Informatique & Télécoms',
    count: 480,
    iconName: 'Code',
    slug: 'informatique-telecoms',
    color: 'from-blue-500 to-indigo-600',
  },
  {
    id: 'commercial',
    name: 'Commercial & Vente',
    count: 620,
    iconName: 'TrendingUp',
    slug: 'commercial-vente',
    color: 'from-emerald-500 to-teal-600',
  },
  {
    id: 'energy',
    name: 'Énergie, Pétrole & Gaz',
    count: 310,
    iconName: 'Flame',
    slug: 'energie-petrole-gaz',
    color: 'from-amber-500 to-orange-600',
  },
  {
    id: 'finance',
    name: 'Banque, Finance & Comptabilité',
    count: 275,
    iconName: 'Landmark',
    slug: 'banque-finance-comptabilite',
    color: 'from-purple-500 to-violet-600',
  },
  {
    id: 'engineering',
    name: 'Ingénierie, Industrie & BTP',
    count: 390,
    iconName: 'Wrench',
    slug: 'ingenierie-industrie-btp',
    color: 'from-slate-600 to-slate-800',
  },
  {
    id: 'health',
    name: 'Santé & Industrie Pharmaceutique',
    count: 195,
    iconName: 'Activity',
    slug: 'sante-pharmaceutique',
    color: 'from-rose-500 to-pink-600',
  },
  {
    id: 'rh',
    name: 'Ressources Humaines & Juridique',
    count: 140,
    iconName: 'Users',
    slug: 'rh-juridique',
    color: 'from-cyan-500 to-blue-600',
  },
  {
    id: 'marketing',
    name: 'Marketing & Communication',
    count: 210,
    iconName: 'Megaphone',
    slug: 'marketing-communication',
    color: 'from-fuchsia-500 to-pink-600',
  },
]

export interface AlgerianJob {
  id: string
  title: string
  company: string
  companyLogoText: string
  companyLogoBg: string
  wilaya: string
  wilayaCode: string
  sectorId: string
  sectorName: string
  contractType: 'CDI' | 'CDD' | 'Stage PFE' | 'Freelance' | 'Temps Partiel'
  experienceLevel: 'Débutant / Junior' | '1 - 3 ans' | '3 - 5 ans' | 'Senior (+5 ans)'
  salaryRange?: string
  postedDate: string
  isFeatured?: boolean
  isRemote?: boolean
  description: string
  tags: string[]
}

export const FEATURED_ALGERIAN_JOBS: AlgerianJob[] = [
  {
    id: 'job-1',
    title: 'Développeur Full-Stack React & Node.js',
    company: 'Yassir Algérie',
    companyLogoText: 'YA',
    companyLogoBg: 'bg-emerald-600',
    wilaya: 'Alger (Hydra)',
    wilayaCode: '16',
    sectorId: 'tech',
    sectorName: 'Informatique & Télécoms',
    contractType: 'CDI',
    experienceLevel: '1 - 3 ans',
    salaryRange: '130,000 - 190,000 DZD / mois',
    postedDate: "Aujourd'hui",
    isFeatured: true,
    isRemote: true,
    description: 'Yassir recrute un Développeur Full-Stack pour concevoir et faire évoluer des plateformes web scalables à fort trafic.',
    tags: ['React', 'Node.js', 'TypeScript', 'PostgreSQL', 'Télétravail possible'],
  },
  {
    id: 'job-2',
    title: 'Ingénieur HSE (Hygiène, Sécurité & Environnement)',
    company: 'Sonatrach / Division Production',
    companyLogoText: 'SH',
    companyLogoBg: 'bg-amber-600',
    wilaya: 'Ouargla / Hassi Messaoud',
    wilayaCode: '30',
    sectorId: 'energy',
    sectorName: 'Énergie, Pétrole & Gaz',
    contractType: 'CDI',
    experienceLevel: '3 - 5 ans',
    salaryRange: 'Confidentiel (Package Sud)',
    postedDate: 'Hier',
    isFeatured: true,
    description: 'Gestion des protocoles de sécurité sur site industriel pétrolier, audits de conformité environnementale et gestion des risques.',
    tags: ['HSE', 'Normes ISO 14001/45001', 'Oil & Gas', 'Rotation Sud'],
  },
  {
    id: 'job-3',
    title: 'Responsable Commercial B2B & Comptes Clés',
    company: 'Cevital Agro-Industrie',
    companyLogoText: 'CV',
    companyLogoBg: 'bg-red-600',
    wilaya: 'Béjaïa / Alger',
    wilayaCode: '06',
    sectorId: 'commercial',
    sectorName: 'Commercial & Vente',
    contractType: 'CDI',
    experienceLevel: 'Senior (+5 ans)',
    salaryRange: '160,000 - 230,000 DZD + Primes',
    postedDate: 'Il y a 2 jours',
    isFeatured: true,
    description: 'Développement du portefeuille grands comptes sur le territoire national, négociation des contrats cadres et management équipe.',
    tags: ['Prospection B2B', 'Négociation', 'Management', 'Véhicule de fonction'],
  },
  {
    id: 'job-4',
    title: 'Analyste Financier & Contrôleur de Gestion',
    company: 'Société Générale Algérie',
    companyLogoText: 'SG',
    companyLogoBg: 'bg-red-700',
    wilaya: 'Alger (Bab Ezzouar)',
    wilayaCode: '16',
    sectorId: 'finance',
    sectorName: 'Banque, Finance & Comptabilité',
    contractType: 'CDI',
    experienceLevel: '1 - 3 ans',
    salaryRange: '110,000 - 150,000 DZD',
    postedDate: 'Il y a 3 jours',
    isFeatured: false,
    description: 'Élaboration des budgets prévisionnels, analyse des écarts et reporting financier à destination de la direction générale.',
    tags: ['Excel Avancé', 'PowerBI', 'Reporting IFRS', 'Banque'],
  },
  {
    id: 'job-5',
    title: 'Délégué Médical / Pharmaceutique',
    company: 'Biopharm Algérie',
    companyLogoText: 'BP',
    companyLogoBg: 'bg-blue-700',
    wilaya: 'Oran & Ouest',
    wilayaCode: '31',
    sectorId: 'health',
    sectorName: 'Santé & Industrie Pharmaceutique',
    contractType: 'CDI',
    experienceLevel: '1 - 3 ans',
    salaryRange: '90,000 - 140,000 DZD + Commission',
    postedDate: 'Il y a 3 jours',
    isFeatured: false,
    description: 'Visite médicale auprès des médecins spécialistes et pharmaciens dans la région Oranaise, promotion de la gamme de produits.',
    tags: ['Pharmacologie', 'Relation client', 'Oran', 'Mobilité Régionale'],
  },
  {
    id: 'job-6',
    title: 'Stage PFE — Ingénieur Cloud & DevOps',
    company: 'Ooredoo Algérie',
    companyLogoText: 'OR',
    companyLogoBg: 'bg-rose-600',
    wilaya: 'Alger (Ouled Fayet)',
    wilayaCode: '16',
    sectorId: 'tech',
    sectorName: 'Informatique & Télécoms',
    contractType: 'Stage PFE',
    experienceLevel: 'Débutant / Junior',
    salaryRange: 'Indemnité de stage + Possibilité de recrutement',
    postedDate: 'Il y a 1 jour',
    isFeatured: true,
    description: 'Projet de Fin d’Études portant sur l’automatisation des pipelines CI/CD et l’orchestration Kubernetes au sein du pôle Innovation.',
    tags: ['Docker', 'Kubernetes', 'PFE 2026', 'Master / Ingénieur'],
  },
  {
    id: 'job-7',
    title: 'Chef de Projet BTP / Conducteur de Travaux',
    company: 'Cosider Groupe',
    companyLogoText: 'CS',
    companyLogoBg: 'bg-amber-700',
    wilaya: 'Constantine',
    wilayaCode: '25',
    sectorId: 'engineering',
    sectorName: 'Ingénierie, Industrie & BTP',
    contractType: 'CDI',
    experienceLevel: '3 - 5 ans',
    salaryRange: '140,000 - 200,000 DZD',
    postedDate: 'Il y a 4 jours',
    isFeatured: false,
    description: 'Supervision technique et financière de chantiers d’infrastructures, coordination des équipes d’exécution et sous-traitants.',
    tags: ['Génie Civil', 'AutoCAD', 'Suivi de Chantier', 'Constantine'],
  },
  {
    id: 'job-8',
    title: 'Community Manager & Créateur de Contenu',
    company: 'Djezzy Algérie',
    companyLogoText: 'DJ',
    companyLogoBg: 'bg-red-500',
    wilaya: 'Alger (Dar El Beïda)',
    wilayaCode: '16',
    sectorId: 'marketing',
    sectorName: 'Marketing & Communication',
    contractType: 'CDI',
    experienceLevel: '1 - 3 ans',
    salaryRange: '95,000 - 130,000 DZD',
    postedDate: 'Il y a 2 jours',
    isFeatured: false,
    isRemote: true,
    description: 'Gestion des réseaux sociaux de la marque, création de contenus visuels et vidéos percutants, animation de la communauté.',
    tags: ['Social Media', 'CapCut / Premiere', 'Français & Darija', 'Copywriting'],
  },
]

export const ALGERIA_TESTIMONIALS = [
  {
    name: 'Karim Benali',
    role: 'Software Engineer chez Yassir',
    location: 'Alger',
    avatar: 'KB',
    avatarBg: 'bg-blue-600',
    quote:
      'Après avoir créé mon CV au format ATS sur la plateforme, j’ai postulé à 4 offres à Alger. J’ai décroché 2 entretiens la semaine suivante et signé mon CDI chez Yassir !',
    rating: 5,
    verified: true,
  },
  {
    name: 'Amel Mansouri',
    role: 'Ingénieure Qualité & HSE',
    location: 'Hassi Messaoud / Ouargla',
    avatar: 'AM',
    avatarBg: 'bg-emerald-600',
    quote:
      'La recherche d’emploi ciblée par Wilaya et le modèle de CV spécialisé pour les entreprises pétrolières et multinationales m’ont fait gagner un temps précieux.',
    rating: 5,
    verified: true,
  },
  {
    name: 'Yacine Khelifi',
    role: 'Directeur RH dans l’Agroalimentaire',
    location: 'Oran',
    avatar: 'YK',
    avatarBg: 'bg-purple-600',
    quote:
      'En tant que recruteur à Oran, les profils qui postulent avec ces CV sont clairs, parfaitement structurés et faciles à filtrer. Un vrai gain de temps pour nos recrutements.',
    rating: 5,
    verified: true,
  },
]

export const ALGERIA_FAQS = [
  {
    question: 'Comment postuler à une offre d’emploi en Algérie sur la plateforme ?',
    answer:
      'Vous pouvez parcourir les offres par Wilaya (Alger, Oran, Constantine, etc.) ou par secteur. En cliquant sur une offre, vous pouvez postuler en 1 clic grâce à votre CV créé directement sur notre plateforme ou en téléchargeant votre fichier PDF.',
  },
  {
    question: 'Le générateur de CV est-il gratuit et adapté aux entreprises algériennes ?',
    answer:
      'Oui, notre créateur de CV est 100% gratuit d’utilisation. Les modèles sont spécialement conçus pour respecter les standards des recruteurs en Algérie (mention des diplômes algériens : Ingénieur d’État, Master LMD, Licence, BTS, langues Arabe/Français/Anglais) tout en restant compatibles avec les logiciels ATS des multinationales.',
  },
  {
    question: 'Quelles sont les wilayas couvertes par les offres d’emploi ?',
    answer:
      'Nous couvrons l’ensemble des 58 Wilayas d’Algérie, avec une forte concentration d’offres dans les pôles économiques comme Alger, Oran, Constantine, Sétif, Blida, Annaba, ainsi que le bassin pétrolier et industriel (Hassi Messaoud, Ouargla, Skikda, Arzew).',
  },
  {
    question: 'Comment les recruteurs et entreprises en Algérie peuvent-ils déposer des annonces ?',
    answer:
      'Les entreprises peuvent créer un compte recruteur pour publier des offres d’emploi, consulter la CVthèque de candidats qualifiés par région et gérer les candidatures facilement depuis leur tableau de bord.',
  },
  {
    question: 'Puis-je exporter mon CV en Français et en Anglais ?',
    answer:
      'Absolument ! Notre créateur prend en charge la rédaction en Français et en Anglais, idéal pour postuler auprès d’entreprises nationales ou pour des opportunités internationales (France, Canada, pays du Golfe).',
  },
]
