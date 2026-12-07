import type { Locale } from './types';

/**
 * Textes fixes du site public en français, anglais et chinois.
 * Les contenus modifiables (dates, lieu, filières, programme, formules)
 * viennent de la base de données et se gèrent dans l'administration.
 * Les traductions anglaise et chinoise sont à faire relire.
 */
const fr = {
    skip: 'Aller au contenu',
    fullName: 'Forum International du Commerce au Sahel',
    nav: {
        forum: 'Le forum',
        sectors: 'Filières',
        programme: 'Programme',
        exhibit: 'Exposer',
        partners: 'Partenaires',
        contact: 'Contact',
        main: 'Navigation principale',
        language: 'Choisir la langue',
        openMenu: 'Ouvrir le menu',
        closeMenu: 'Fermer le menu',
        backToTop: 'Revenir en haut de la page',
    },
    register: "S'inscrire",
    registerForum: "S'inscrire au forum",
    toConfirm: 'à confirmer',
    hero: {
        lines: ['Connecter les marchés,', 'développer les', 'opportunités.'],
        lead: "Le rendez-vous d'affaires et de sourcing industriel au cœur du Sahel : cinq jours pour réunir fabricants internationaux et acheteurs de la sous-région.",
        exhibit: 'Devenir exposant',
        opensIn: 'Ouverture dans',
        started: 'Le forum est ouvert',
        units: { d: 'jours', h: 'heures', m: 'min', s: 'sec' },
        sectorsTile: 'filières industrielles',
    },
    stats: {
        days: "jours d'affaires",
        exhibitors: 'exposants visés',
        buyers: 'exposants',
        sectors: 'filières prioritaires',
        label: 'Chiffres clés',
    },
    about: {
        eyebrow: 'Le forum',
        title: "Toute l'offre industrielle réunie à Ouagadougou, pendant cinq jours.",
        text: "Le FICS rassemble fabricants internationaux, équipementiers, acheteurs professionnels et institutions. Les entreprises sahéliennes trouvent sur place équipements, pièces et technologies, sans le coût d'une prospection à l'étranger.",
        more: 'Voir le programme',
    },
    why: {
        eyebrow: 'Pourquoi participer ?',
        title: "Quatre raisons d'être au FICS",
        items: [
            [
                'Exposer',
                'Présentez vos machines et équipements devant les acheteurs professionnels de la sous-région.',
            ],
            [
                'Trouver des partenaires',
                "Distributeurs, industriels et institutions de l'espace AES réunis en un même lieu.",
            ],
            [
                'Rencontrer des acheteurs',
                "Des décideurs privés et publics venus pour s'équiper, comparer et négocier.",
            ],
            [
                'Développer son marché',
                'Présentez vos produits et services à de nouveaux acheteurs, explorez des débouchés commerciaux et augmentez votre potentiel de vente.',
            ],
        ],
    },
    sectors: {
        eyebrow: 'Offre sectorielle',
        title: "filières d'exposition",
        link: 'Exposer dans votre filière',
        all: 'Toutes',
        filter: 'Filtrer les filières',
        missing: "Votre filière n'y est pas ?",
        contact: 'Contactez-nous',
    },
    programme: {
        eyebrow: 'Programme prévisionnel',
        title: 'Cinq jours autour des affaires',
        link: 'Programme complet',
        day: 'Jour',
    },
    markets: [
        'Chine',
        'Burkina Faso',
        'Mali',
        'Niger',
        'Turquie',
        'Russie',
        'Inde',
        'Émirats arabes unis',
        'Pays africains partenaires',
    ],
    marketsLabel: 'Marchés et délégations ciblés',
    cta: {
        exhibitors: [
            'Exposants',
            'Réservez votre stand',
            "Stands modulaires équipés, aires extérieures pour engins lourds, interprétariat et rencontres d'affaires.",
            'Demander un stand',
        ],
        partners: [
            'Partenaires et sponsors',
            'Associez votre image au FICS',
            'Institutions, ambassades, banques et industriels : visibilité, prise de parole et accès privilégié aux délégations.',
            'Devenir partenaire',
        ],
    },
    footer: {
        tagline:
            "Plateforme de sourcing, d'équipement industriel et de coopération économique à Ouagadougou.",
        carried: 'Porté par',
        forum: 'Le forum',
        participate: 'Participer',
        contact: 'Contact',
        bookStand: 'Réserver un stand',
        visitor: "S'inscrire comme visiteur",
        partner: 'Devenir partenaire',
        secretariat: 'Secrétariat du forum',
        legal: 'Mentions légales',
        privacy: 'Confidentialité',
    },
    exhibitors: {
        crumb: 'Exposer',
        title: 'Exposez devant les acheteurs professionnels du Sahel',
        lead: (
            stands: string,
            sectors: number,
            buyers: string,
            dates: string,
            venue: string,
        ) =>
            `${stands} stands, ${sectors} filières et plus de ${buyers} acheteurs attendus du ${dates}, ${venue}.`,
        cta: 'Demander un stand',
        seeOffers: 'Voir les formules',
        offersEyebrow: 'Formules de stands',
        offersTitle: 'Choisissez votre espace',
        featured: 'Le plus demandé',
        choose: 'Choisir cette formule',
        onRequest: 'Tarif sur demande',
        tax: 'HT',
        note: "Tarifs dédiés pour les PME de l'espace AES : contactez le secrétariat du forum.",
        services: [
            [
                'Interprétariat',
                'Assistance en mandarin, français et langues régionales sur les stands.',
            ],
            [
                'Guichet conseil',
                'Transit, dédouanement, financement et réglementation sur place.',
            ],
            [
                "Rencontres d'affaires",
                'Mise en relation avec les acheteurs du Burkina Faso, du Mali et du Niger.',
            ],
        ],
        reservation: 'Réservation',
        stepsTitle: 'Trois étapes pour exposer',
        steps: [
            [
                'Envoyez votre demande.',
                'Un e-mail de confirmation vous parvient aussitôt.',
            ],
            [
                'Recevez le dossier exposant,',
                'avec le plan et les emplacements disponibles.',
            ],
            ['Confirmez votre réservation', 'auprès du secrétariat du forum.'],
        ],
        formTitle: 'Demande de réservation',
        formLead: 'Réponse sous 48 h avec le dossier exposant.',
    },
    programmePage: {
        crumb: 'Programme',
        title: (dates: string) => `Programme du ${dates}`,
        lead: "Trame prévisionnelle. Horaires, intervenants et séquences protocolaires seront précisés après validation du comité d'organisation.",
        days: 'Jours du programme',
        delegations: 'Délégations attendues',
        delegationsTitle: 'Des marchés partenaires ciblés',
        delegationsNote:
            'La liste définitive dépendra des accords et inscriptions confirmés.',
        priority: 'prioritaire',
    },
    form: {
        kicker: 'Inscription',
        title: 'Inscription au forum',
        profile: 'Profil',
        profiles: {
            visitor: 'Visiteur',
            exhibitor: 'Exposant',
            partner: 'Partenaire',
        },
        name: 'Nom et prénom',
        namePh: 'Ex. Aminata Ouédraogo',
        organization: 'Organisation / entreprise',
        company: 'Entreprise',
        organizationPh: 'Raison sociale ou institution',
        jobTitle: 'Fonction',
        jobTitlePh: 'Directeur commercial',
        country: 'Pays',
        choose: 'Choisir…',
        email: 'E-mail',
        emailPh: 'nom@entreprise.com',
        phone: 'Téléphone / WhatsApp',
        sector: 'Filière',
        sectorInterest: "Filière d'intérêt",
        stand: 'Formule de stand',
        standUndecided: 'À définir',
        partnership: 'Type de partenariat',
        partnershipTypes: {
            institutional: 'Institutionnel',
            sponsoring: 'Sponsoring',
            delegation: 'Délégation / ambassade',
            media: 'Média',
        },
        message: 'Message',
        messagePh:
            'Précisez votre demande : surface souhaitée, besoins particuliers…',
        consentBefore:
            "J'accepte que mes données soient utilisées pour traiter ma demande, selon la",
        consentLink: 'politique de confidentialité',
        submit: 'Envoyer ma demande',
        sending: 'Envoi…',
        successTitle: 'Demande enregistrée',
        successText: "L'équipe du FICS revient vers vous sous 48 h.",
        again: 'Envoyer une autre demande',
        close: 'Fermer',
        required: 'obligatoire',
        errors: {
            required: 'Champ obligatoire',
            email: 'Adresse e-mail invalide',
            phone: 'Numéro de téléphone invalide',
            consent: 'Votre accord est nécessaire',
            generic: 'Vérifiez les champs signalés.',
            server: "L'envoi a échoué. Réessayez dans un instant.",
        },
    },
    countries: [
        'Burkina Faso',
        'Mali',
        'Niger',
        'Côte d’Ivoire',
        'Ghana',
        'Togo',
        'Bénin',
        'Sénégal',
        'Nigeria',
        'Chine',
        'Turquie',
        'Russie',
        'Inde',
        'Émirats arabes unis',
        'France',
        'Autre pays africain',
        'Autre',
    ],
};

export type Dictionary = typeof fr;

const en: Dictionary = {
    skip: 'Skip to content',
    fullName: 'International Sahel Trade Forum',
    nav: {
        forum: 'The forum',
        sectors: 'Sectors',
        programme: 'Programme',
        exhibit: 'Exhibit',
        partners: 'Partners',
        contact: 'Contact',
        main: 'Main navigation',
        language: 'Choose language',
        openMenu: 'Open menu',
        closeMenu: 'Close menu',
        backToTop: 'Back to top',
    },
    register: 'Register',
    registerForum: 'Register for the forum',
    toConfirm: 'to be confirmed',
    hero: {
        lines: ['Connecting markets,', 'creating', 'opportunities.'],
        lead: 'The business and industrial sourcing event at the heart of the Sahel: five days bringing international manufacturers together with buyers from across the region.',
        exhibit: 'Become an exhibitor',
        opensIn: 'Opens in',
        started: 'The forum is open',
        units: { d: 'days', h: 'hours', m: 'min', s: 'sec' },
        sectorsTile: 'industrial sectors',
    },
    stats: {
        days: 'business days',
        exhibitors: 'target exhibitors',
        buyers: 'exhibitors',
        sectors: 'priority sectors',
        label: 'Key figures',
    },
    about: {
        eyebrow: 'The forum',
        title: 'The full industrial offer in Ouagadougou, for five days.',
        text: 'FICS brings together international manufacturers, equipment suppliers, professional buyers and institutions. Sahelian businesses find equipment, parts and technology on site, without the cost of sourcing trips abroad.',
        more: 'See the programme',
    },
    why: {
        eyebrow: 'Why take part?',
        title: 'Four reasons to be at FICS',
        items: [
            [
                'Exhibit',
                'Show your machines and equipment to professional buyers from across the region.',
            ],
            [
                'Find partners',
                'Distributors, manufacturers and institutions from the AES area in one place.',
            ],
            [
                'Meet buyers',
                'Private and public decision-makers coming to equip, compare and negotiate.',
            ],
            [
                'Grow your market',
                'Present your products and services to new buyers, explore business opportunities and grow your sales potential.',
            ],
        ],
    },
    sectors: {
        eyebrow: 'Sector offer',
        title: 'exhibition sectors',
        link: 'Exhibit in your sector',
        all: 'All',
        filter: 'Filter sectors',
        missing: 'Your sector is not listed?',
        contact: 'Contact us',
    },
    programme: {
        eyebrow: 'Provisional programme',
        title: 'Five days of business',
        link: 'Full programme',
        day: 'Day',
    },
    markets: [
        'China',
        'Burkina Faso',
        'Mali',
        'Niger',
        'Turkey',
        'Russia',
        'India',
        'United Arab Emirates',
        'Partner African countries',
    ],
    marketsLabel: 'Target markets and delegations',
    cta: {
        exhibitors: [
            'Exhibitors',
            'Book your stand',
            'Equipped modular stands, outdoor areas for heavy machinery, interpreters and business meetings.',
            'Request a stand',
        ],
        partners: [
            'Partners & sponsors',
            'Associate your brand with FICS',
            'Institutions, embassies, banks and manufacturers: visibility, speaking slots and privileged access to delegations.',
            'Become a partner',
        ],
    },
    footer: {
        tagline:
            'A sourcing, industrial equipment and economic cooperation platform in Ouagadougou.',
        carried: 'Organised by',
        forum: 'The forum',
        participate: 'Take part',
        contact: 'Contact',
        bookStand: 'Book a stand',
        visitor: 'Register as a visitor',
        partner: 'Become a partner',
        secretariat: 'Forum secretariat',
        legal: 'Legal notice',
        privacy: 'Privacy',
    },
    exhibitors: {
        crumb: 'Exhibit',
        title: 'Exhibit to professional buyers from the Sahel',
        lead: (stands, sectors, buyers, dates, venue) =>
            `${stands} stands, ${sectors} sectors and over ${buyers} buyers expected on ${dates}, ${venue}.`,
        cta: 'Request a stand',
        seeOffers: 'See packages',
        offersEyebrow: 'Stand packages',
        offersTitle: 'Choose your space',
        featured: 'Most popular',
        choose: 'Choose this package',
        onRequest: 'Price on request',
        tax: 'excl. tax',
        note: 'Special rates for SMEs from the AES area: contact the forum secretariat.',
        services: [
            [
                'Interpreting',
                'Mandarin, French and regional language support on the stands.',
            ],
            [
                'Advisory desk',
                'Transit, customs clearance, financing and regulations on site.',
            ],
            [
                'Business meetings',
                'Matchmaking with buyers from Burkina Faso, Mali and Niger.',
            ],
        ],
        reservation: 'Booking',
        stepsTitle: 'Three steps to exhibit',
        steps: [
            [
                'Send your request.',
                'You receive a confirmation e-mail straight away.',
            ],
            [
                'Get the exhibitor pack,',
                'with the floor plan and available locations.',
            ],
            ['Confirm your booking', 'with the forum secretariat.'],
        ],
        formTitle: 'Stand request',
        formLead: 'Reply within 48 hours with the exhibitor pack.',
    },
    programmePage: {
        crumb: 'Programme',
        title: (dates) => `Programme, ${dates}`,
        lead: 'Provisional outline. Times, speakers and official sessions will be confirmed by the organising committee.',
        days: 'Programme days',
        delegations: 'Expected delegations',
        delegationsTitle: 'Targeted partner markets',
        delegationsNote:
            'The final list depends on confirmed agreements and registrations.',
        priority: 'priority',
    },
    form: {
        kicker: 'Registration',
        title: 'Register for the forum',
        profile: 'Profile',
        profiles: {
            visitor: 'Visitor',
            exhibitor: 'Exhibitor',
            partner: 'Partner',
        },
        name: 'Full name',
        namePh: 'e.g. Aminata Ouédraogo',
        organization: 'Organisation / company',
        company: 'Company',
        organizationPh: 'Company or institution name',
        jobTitle: 'Job title',
        jobTitlePh: 'Sales director',
        country: 'Country',
        choose: 'Choose…',
        email: 'E-mail',
        emailPh: 'name@company.com',
        phone: 'Phone / WhatsApp',
        sector: 'Sector',
        sectorInterest: 'Sector of interest',
        stand: 'Stand package',
        standUndecided: 'Not decided yet',
        partnership: 'Type of partnership',
        partnershipTypes: {
            institutional: 'Institutional',
            sponsoring: 'Sponsorship',
            delegation: 'Delegation / embassy',
            media: 'Media',
        },
        message: 'Message',
        messagePh: 'Tell us more: required space, special needs…',
        consentBefore:
            'I agree that my data may be used to process my request, in line with the',
        consentLink: 'privacy policy',
        submit: 'Send my request',
        sending: 'Sending…',
        successTitle: 'Request received',
        successText: 'The FICS team will get back to you within 48 hours.',
        again: 'Send another request',
        close: 'Close',
        required: 'required',
        errors: {
            required: 'Required field',
            email: 'Invalid e-mail address',
            phone: 'Invalid phone number',
            consent: 'Your consent is required',
            generic: 'Please check the highlighted fields.',
            server: 'Sending failed. Please try again shortly.',
        },
    },
    countries: [
        'Burkina Faso',
        'Mali',
        'Niger',
        'Côte d’Ivoire',
        'Ghana',
        'Togo',
        'Benin',
        'Senegal',
        'Nigeria',
        'China',
        'Turkey',
        'Russia',
        'India',
        'United Arab Emirates',
        'France',
        'Other African country',
        'Other',
    ],
};

const zh: Dictionary = {
    skip: '跳至正文',
    fullName: '萨赫勒国际贸易论坛',
    nav: {
        forum: '论坛简介',
        sectors: '展区行业',
        programme: '日程',
        exhibit: '参展',
        partners: '合作伙伴',
        contact: '联系我们',
        main: '主导航',
        language: '选择语言',
        openMenu: '打开菜单',
        closeMenu: '关闭菜单',
        backToTop: '返回顶部',
    },
    register: '报名',
    registerForum: '报名参加论坛',
    toConfirm: '待确认',
    hero: {
        lines: ['连接市场，', '创造', '商机。'],
        lead: '萨赫勒地区的商务对接与工业采购盛会：为期五天，汇聚国际制造商与区域采购商。',
        exhibit: '申请参展',
        opensIn: '距开幕还有',
        started: '论坛正在进行',
        units: { d: '天', h: '小时', m: '分', s: '秒' },
        sectorsTile: '个工业行业',
    },
    stats: {
        days: '天商务活动',
        exhibitors: '家目标展商',
        buyers: '名专业采购商',
        sectors: '个重点行业',
        label: '关键数据',
    },
    about: {
        eyebrow: '论坛简介',
        title: '五天时间，在瓦加杜古汇聚完整的工业供给。',
        text: 'FICS 汇聚国际制造商、设备供应商、专业采购商与政府机构。萨赫勒企业无需出国考察，即可在现场找到所需的设备、配件与技术。',
        more: '查看日程',
    },
    why: {
        eyebrow: '为什么参加？',
        title: '参加 FICS 的四大理由',
        items: [
            ['展示产品', '向整个地区的专业采购商展示您的机器与设备。'],
            [
                '寻找合作伙伴',
                '萨赫勒国家联盟（AES）地区的经销商、制造商与机构齐聚一堂。',
            ],
            ['对接采购商', '来自私营与公共部门的决策者现场采购、比较与洽谈。'],
            ['拓展市场', '向新的采购商展示您的产品与服务，发掘商机，提升销售潜力。'],
        ],
    },
    sectors: {
        eyebrow: '展区行业',
        title: '个展览行业',
        link: '在您的行业参展',
        all: '全部',
        filter: '筛选行业',
        missing: '没有找到您的行业？',
        contact: '联系我们',
    },
    programme: {
        eyebrow: '暂定日程',
        title: '五天的商务活动',
        link: '完整日程',
        day: '第',
    },
    markets: [
        '中国',
        '布基纳法索',
        '马里',
        '尼日尔',
        '土耳其',
        '俄罗斯',
        '印度',
        '阿拉伯联合酋长国',
        '非洲伙伴国家',
    ],
    marketsLabel: '目标市场与代表团',
    cta: {
        exhibitors: [
            '参展商',
            '预订展位',
            '配套模块化展位、重型机械室外展区、翻译服务及商务对接。',
            '申请展位',
        ],
        partners: [
            '合作伙伴与赞助商',
            '让您的品牌与 FICS 同行',
            '政府机构、使馆、银行与制造企业：品牌曝光、演讲机会以及与代表团的优先对接。',
            '成为合作伙伴',
        ],
    },
    footer: {
        tagline: '位于瓦加杜古的采购、工业设备与经济合作平台。',
        carried: '主办方',
        forum: '论坛',
        participate: '参与方式',
        contact: '联系方式',
        bookStand: '预订展位',
        visitor: '观众报名',
        partner: '成为合作伙伴',
        secretariat: '论坛秘书处',
        legal: '法律声明',
        privacy: '隐私政策',
    },
    exhibitors: {
        crumb: '参展',
        title: '面向萨赫勒专业采购商展示您的产品',
        lead: (stands, sectors, buyers, dates, venue) =>
            `${stands} 个展位、${sectors} 个行业、预计超过 ${buyers} 名采购商，${dates}，${venue}。`,
        cta: '申请展位',
        seeOffers: '查看展位套餐',
        offersEyebrow: '展位套餐',
        offersTitle: '选择您的展位',
        featured: '最受欢迎',
        choose: '选择此套餐',
        onRequest: '价格请咨询',
        tax: '不含税',
        note: 'AES 地区中小企业享有专属价格，请联系论坛秘书处。',
        services: [
            ['翻译服务', '展位现场提供中文、法语及当地语言翻译。'],
            ['咨询服务台', '现场提供转运、清关、融资及法规咨询。'],
            ['商务对接', '与布基纳法索、马里及尼日尔的采购商进行对接。'],
        ],
        reservation: '预订',
        stepsTitle: '三步完成参展',
        steps: [
            ['提交申请。', '您将立即收到确认邮件。'],
            ['获取参展手册，', '包含展位图及可选位置。'],
            ['确认预订，', '与论坛秘书处完成手续。'],
        ],
        formTitle: '展位申请',
        formLead: '我们将在 48 小时内回复并发送参展手册。',
    },
    programmePage: {
        crumb: '日程',
        title: (dates) => `论坛日程：${dates}`,
        lead: '暂定安排。具体时间、演讲嘉宾及官方环节将在组委会确认后公布。',
        days: '日程安排',
        delegations: '预计代表团',
        delegationsTitle: '重点合作市场',
        delegationsNote: '最终名单以确认的协议及报名情况为准。',
        priority: '重点',
    },
    form: {
        kicker: '报名',
        title: '报名参加论坛',
        profile: '身份',
        profiles: { visitor: '观众', exhibitor: '参展商', partner: '合作伙伴' },
        name: '姓名',
        namePh: '例如：王伟',
        organization: '机构 / 公司',
        company: '公司',
        organizationPh: '公司或机构名称',
        jobTitle: '职位',
        jobTitlePh: '销售总监',
        country: '国家',
        choose: '请选择…',
        email: '电子邮箱',
        emailPh: 'name@company.com',
        phone: '电话 / WhatsApp',
        sector: '行业',
        sectorInterest: '感兴趣的行业',
        stand: '展位套餐',
        standUndecided: '尚未确定',
        partnership: '合作类型',
        partnershipTypes: {
            institutional: '机构合作',
            sponsoring: '赞助',
            delegation: '代表团 / 使馆',
            media: '媒体',
        },
        message: '留言',
        messagePh: '请说明您的需求：所需面积、特殊要求…',
        consentBefore: '我同意根据',
        consentLink: '隐私政策处理我的数据',
        submit: '提交申请',
        sending: '正在提交…',
        successTitle: '申请已提交',
        successText: 'FICS 团队将在 48 小时内与您联系。',
        again: '再提交一份申请',
        close: '关闭',
        required: '必填',
        errors: {
            required: '此项为必填项',
            email: '电子邮箱格式不正确',
            phone: '电话号码格式不正确',
            consent: '请勾选同意',
            generic: '请检查标出的字段。',
            server: '提交失败，请稍后重试。',
        },
    },
    countries: [
        '布基纳法索',
        '马里',
        '尼日尔',
        '科特迪瓦',
        '加纳',
        '多哥',
        '贝宁',
        '塞内加尔',
        '尼日利亚',
        '中国',
        '土耳其',
        '俄罗斯',
        '印度',
        '阿拉伯联合酋长国',
        '法国',
        '其他非洲国家',
        '其他',
    ],
};

export const dictionaries: Record<Locale, Dictionary> = { fr, en, zh };

/** Les pays sont enregistrés sous leur nom français, affichés dans la langue du visiteur. */
export const countryValues = fr.countries;

export const intlLocale: Record<Locale, string> = {
    fr: 'fr-FR',
    en: 'en-GB',
    zh: 'zh-CN',
};

/** « 2 – 6 juin 2027 » / « 2–6 June 2027 » / « 2027年6月2日至6日 ». */
export function formatDateRange(
    locale: Locale,
    start: string,
    end: string,
): string {
    const fmt = new Intl.DateTimeFormat(intlLocale[locale], {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC',
    });
    const a = new Date(`${start}T00:00:00Z`);
    const b = new Date(`${end}T00:00:00Z`);

    if (locale === 'zh') {
        const [y1, m1, d1] = [
            a.getUTCFullYear(),
            a.getUTCMonth() + 1,
            a.getUTCDate(),
        ];
        const [y2, m2, d2] = [
            b.getUTCFullYear(),
            b.getUTCMonth() + 1,
            b.getUTCDate(),
        ];

        if (y1 === y2 && m1 === m2) {
            return `${y1}年${m1}月${d1}日至${d2}日`;
        }

        return `${y1}年${m1}月${d1}日至${y2 !== y1 ? `${y2}年` : ''}${m2}月${d2}日`;
    }

    try {
        return fmt.formatRange(a, b);
    } catch {
        return `${fmt.format(a)} – ${fmt.format(b)}`;
    }
}

export function formatDate(
    locale: Locale,
    date: string,
    opts: Intl.DateTimeFormatOptions,
): string {
    return new Intl.DateTimeFormat(intlLocale[locale], {
        ...opts,
        timeZone: 'UTC',
    }).format(new Date(`${date}T00:00:00Z`));
}

export function formatNumber(locale: Locale, n: number): string {
    return new Intl.NumberFormat(intlLocale[locale]).format(n);
}
