<?php

namespace Database\Seeders;

use App\Models\ForumSetting;
use App\Models\ProgramDay;
use App\Models\Sector;
use App\Models\StandOffer;
use Illuminate\Database\Seeder;

/**
 * Contenus de départ, repris de l'aperçu validé par le client.
 * Les traductions anglaise et chinoise sont à faire relire par un traducteur.
 */
class ForumContentSeeder extends Seeder
{
    public function run(): void
    {
        (ForumSetting::query()->oldest('id')->first() ?? new ForumSetting)->fill([
            'edition_label' => ['fr' => '1re édition', 'en' => '1st edition', 'zh' => '首届'],
            'starts_on' => '2027-06-02',
            'ends_on' => '2027-06-06',
            'opening_time' => '09:00:00',
            'timezone' => 'Africa/Ouagadougou',
            'dates_confirmed' => true,
            'venue' => ['fr' => 'Parc des Expositions du SIAO', 'en' => 'SIAO Exhibition Grounds', 'zh' => 'SIAO 国际展览中心'],
            'city' => ['fr' => 'Ouagadougou', 'en' => 'Ouagadougou', 'zh' => '瓦加杜古'],
            'country' => ['fr' => 'Burkina Faso', 'en' => 'Burkina Faso', 'zh' => '布基纳法索'],
            'venue_confirmed' => false,
            'organizer' => 'CFDA GROUP',
            'contact_email' => null,
            'notification_email' => null,
            'phones' => ['+226 54 48 53 89', '+226 06 34 64 64'],
            'whatsapp' => '+226 54 48 53 89',
            'exhibitors_target' => '150 – 200',
            'buyers_target' => 20000,
            'patronage_enabled' => false,
            'patronage_text' => [
                'fr' => 'Sous le haut patronage de Son Excellence le Président du Faso',
                'en' => 'Under the high patronage of His Excellency the President of Faso',
                'zh' => '在布基纳法索总统阁下的支持下举办',
            ],
            'social_links' => ['facebook' => null, 'linkedin' => null, 'youtube' => null],
        ])->save();

        $sectors = [
            ['infra', 'Énergie solaire et eau', 'Solar energy & water', '太阳能与水务',
                "Panneaux photovoltaïques, kits autonomes, pompage solaire, adduction d'eau.",
                'Solar panels, off-grid kits, solar pumping, water supply.',
                '光伏板、离网套件、太阳能水泵、供水系统。'],
            ['indus', 'Machinerie agricole et transformation', 'Agricultural machinery & processing', '农业机械与加工',
                'Tracteurs, motoculteurs, irrigation, lignes agroalimentaires.',
                'Tractors, power tillers, irrigation, food-processing lines.',
                '拖拉机、微耕机、灌溉设备、食品加工生产线。'],
            ['infra', 'BTP et matériaux de construction', 'Construction & building materials', '建筑与建材',
                'Engins de chantier, outillage, presses à briques, quincaillerie.',
                'Construction machinery, tools, brick presses, hardware.',
                '工程机械、工具、制砖机、五金。'],
            ['infra', 'Mobilité et pièces détachées', 'Mobility & spare parts', '交通工具与零配件',
                'Motos, tricycles, véhicules utilitaires, moteurs et pièces.',
                'Motorcycles, tricycles, utility vehicles, engines and parts.',
                '摩托车、三轮车、商用车、发动机及配件。'],
            ['tech', 'Électronique et technologies', 'Electronics & technology', '电子与科技',
                'Informatique, réseaux, télécommunications, domotique.',
                'IT, networks, telecommunications, home automation.',
                '信息技术、网络、通信、智能家居。'],
            ['indus', 'Textile et confection', 'Textiles & garments', '纺织与服装',
                'Machines à coudre industrielles, broderie numérique, tissus.',
                'Industrial sewing machines, digital embroidery, fabrics.',
                '工业缝纫机、数码刺绣、面料。'],
            ['indus', 'Électroménager et maison', 'Home appliances & household', '家电与家居',
                'Climatisation, froid commercial, mobilier, appareils ménagers.',
                'Air conditioning, commercial refrigeration, furniture, appliances.',
                '空调、商用制冷、家具、家用电器。'],
            ['tech', 'Matériel médical et sanitaire', 'Medical & sanitary equipment', '医疗与卫生设备',
                'Équipements hospitaliers, laboratoires, hygiène professionnelle.',
                'Hospital equipment, laboratories, professional hygiene.',
                '医院设备、实验室、专业卫生用品。'],
            ['indus', 'Emballage et conditionnement', 'Packaging', '包装与灌装',
                'Étiquetage, bouteilles, sachets, lignes de cartonnage.',
                'Labelling, bottles, sachets, cartoning lines.',
                '贴标、瓶类、袋装、纸箱包装线。'],
            ['mines', 'Sécurité et protection', 'Safety & protection', '安全与防护',
                'Équipements de protection individuelle et solutions de sécurité.',
                'Personal protective equipment and security solutions.',
                '个人防护装备与安全解决方案。'],
            ['mines', 'Matériels miniers', 'Mining equipment', '矿业设备',
                'Extraction, concasseurs, outillage et sécurité minière.',
                'Extraction, crushers, tools and mine safety.',
                '开采设备、破碎机、工具及矿山安全。'],
        ];

        foreach ($sectors as $i => [$category, $fr, $en, $zh, $dfr, $den, $dzh]) {
            Sector::query()->updateOrCreate(['position' => $i + 1], [
                'category' => $category,
                'name' => ['fr' => $fr, 'en' => $en, 'zh' => $zh],
                'description' => ['fr' => $dfr, 'en' => $den, 'zh' => $dzh],
                'is_active' => true,
            ]);
        }

        $days = [
            ['2027-06-02',
                ['fr' => 'Ouverture officielle', 'en' => 'Official opening', 'zh' => '开幕式'],
                [
                    'fr' => 'Lancement de la première édition en présence des autorités nationales, des représentations diplomatiques et des délégations économiques.',
                    'en' => 'Launch of the first edition with national authorities, diplomatic missions and business delegations.',
                    'zh' => '首届论坛正式开幕，国家政府部门、外交使团及经贸代表团出席。',
                ],
                [
                    'fr' => ["Cérémonie protocolaire d'ouverture et allocutions officielles", "Visite inaugurale des pavillons sectoriels et des aires d'équipements lourds", "Ouverture des espaces d'exposition aux acheteurs professionnels"],
                    'en' => ['Opening ceremony and official speeches', 'Inaugural tour of the sector pavilions and heavy-equipment areas', 'Exhibition areas open to professional buyers'],
                    'zh' => ['开幕典礼及官方致辞', '参观各行业展馆及重型设备展区', '展区向专业采购商开放'],
                ]],
            ['2027-06-03',
                ['fr' => 'Conférences économiques', 'en' => 'Economic conferences', 'zh' => '经济论坛'],
                [
                    'fr' => "Une journée consacrée à l'équipement productif, à l'industrialisation et aux échanges commerciaux dans l'espace sahélien.",
                    'en' => 'A day dedicated to productive equipment, industrialisation and trade across the Sahel.',
                    'zh' => '聚焦萨赫勒地区生产设备、工业化与贸易往来的专题日。',
                ],
                [
                    'fr' => ['Panels : énergie solaire, mécanisation agricole, BTP et transformation locale', 'Ateliers pratiques : dédouanement, transit, réglementation, financement des PME', "Échanges sur l'investissement et les transferts de compétences"],
                    'en' => ['Panels: solar energy, farm mechanisation, construction and local processing', 'Workshops: customs clearance, transit, regulations, SME financing', 'Discussions on investment and skills transfer'],
                    'zh' => ['专题讨论：太阳能、农业机械化、建筑及本地加工', '实务讲座：清关、转运、法规及中小企业融资', '投资与技术转让交流'],
                ]],
            ['2027-06-04',
                ['fr' => "Rencontres d'affaires", 'en' => 'Business meetings', 'zh' => '商务对接'],
                [
                    'fr' => 'Une journée intensive de mises en relation entre fournisseurs internationaux, acheteurs régionaux et décideurs publics.',
                    'en' => 'A full day of matchmaking between international suppliers, regional buyers and public decision-makers.',
                    'zh' => '国际供应商、地区采购商与政府决策者之间的全天对接活动。',
                ],
                [
                    'fr' => ['Rendez-vous B2B entre acheteurs qualifiés et fabricants', 'Rencontres B2G avec les représentants institutionnels', "Présentations d'entreprises et négociations assistées par interprètes"],
                    'en' => ['B2B meetings between qualified buyers and manufacturers', 'B2G meetings with institutional representatives', 'Company pitches and negotiations with interpreters'],
                    'zh' => ['合格采购商与制造商之间的B2B洽谈', '与政府机构代表的B2G会谈', '企业推介及翻译协助下的商务谈判'],
                ]],
            ['2027-06-05',
                ['fr' => 'Innovation et partenariats', 'en' => 'Innovation & partnerships', 'zh' => '创新与合作'],
                [
                    'fr' => 'Mise en valeur des solutions techniques et rapprochement entre PME sahéliennes, équipementiers et financeurs.',
                    'en' => 'Showcasing technical solutions and connecting Sahelian SMEs, equipment makers and financiers.',
                    'zh' => '展示技术解决方案，促进萨赫勒中小企业、设备制造商与金融机构之间的合作。',
                ],
                [
                    'fr' => ['Démonstrations en direct de machines et lignes industrielles', "Rencontres entre porteurs de projets, banques et institutions d'appui", 'Tables rondes par filière prioritaire'],
                    'en' => ['Live demonstrations of machines and industrial lines', 'Meetings between project owners, banks and support institutions', 'Round tables by priority sector'],
                    'zh' => ['机器及生产线现场演示', '项目方、银行与支持机构对接会', '重点行业圆桌会议'],
                ]],
            ['2027-06-06',
                ['fr' => 'Conclusions et perspectives', 'en' => 'Conclusions & outlook', 'zh' => '总结与展望'],
                [
                    'fr' => "Finalisation des discussions commerciales, formalisation des accords et bilan de l'édition inaugurale.",
                    'en' => 'Closing business discussions, signing agreements and reviewing the inaugural edition.',
                    'zh' => '完成商务洽谈、签署协议并总结首届论坛成果。',
                ],
                [
                    'fr' => ['Dernières séances de négociation sur les stands', "Annonces et signatures d'accords de partenariat", 'Bilan préliminaire et cérémonie officielle de clôture'],
                    'en' => ['Final negotiation sessions on the stands', 'Announcements and signing of partnership agreements', 'Preliminary review and official closing ceremony'],
                    'zh' => ['展位最后一轮洽谈', '合作协议发布与签署', '初步总结及闭幕式'],
                ]],
        ];

        foreach ($days as [$date, $title, $summary, $highlights]) {
            (ProgramDay::query()->whereDate('date', $date)->first() ?? new ProgramDay)->fill([
                'date' => $date,
                'title' => $title,
                'summary' => $summary,
                'highlights' => $highlights,
                'is_published' => true,
            ])->save();
        }

        $offers = [
            [['fr' => 'Stand équipé', 'en' => 'Equipped stand', 'zh' => '标准展位'],
                ['fr' => '9 m²', 'en' => '9 m²', 'zh' => '9 平方米'],
                ['fr' => ['Cloisons, enseigne et éclairage', 'Une table, trois chaises, électricité', 'Mention au catalogue officiel'],
                    'en' => ['Partitions, fascia sign and lighting', 'One table, three chairs, power supply', 'Listing in the official catalogue'],
                    'zh' => ['隔板、楣板及照明', '一张桌子、三把椅子、电源', '列入官方会刊']],
                false],
            [['fr' => 'Stand premium', 'en' => 'Premium stand', 'zh' => '高级展位'],
                ['fr' => '18 m²', 'en' => '18 m²', 'zh' => '18 平方米'],
                ['fr' => ['Tous les équipements du stand équipé', 'Emplacement en allée principale', 'Logo sur le plan et sur le site'],
                    'en' => ['Everything in the equipped stand', 'Location on the main aisle', 'Logo on the floor plan and website'],
                    'zh' => ['包含标准展位全部配置', '主通道位置', '展位图及官网展示企业标志']],
                true],
            [['fr' => 'Aire extérieure', 'en' => 'Outdoor area', 'zh' => '室外展区'],
                ['fr' => 'Surface sur mesure', 'en' => 'Custom size', 'zh' => '面积可定制'],
                ['fr' => ['Pour engins lourds et grandes machines', 'Démonstrations en fonctionnement', 'Accès livraison dédié'],
                    'en' => ['For heavy and large machinery', 'Live working demonstrations', 'Dedicated delivery access'],
                    'zh' => ['适合重型及大型机械', '可进行现场运行演示', '专用运输通道']],
                false],
        ];

        foreach ($offers as $i => [$name, $size, $features, $featured]) {
            StandOffer::query()->updateOrCreate(['position' => $i + 1], [
                'name' => $name,
                'size' => $size,
                'features' => $features,
                'price' => null,
                'currency' => 'FCFA',
                'is_featured' => $featured,
                'is_active' => true,
            ]);
        }
    }
}
