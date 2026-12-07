<?php

namespace App\Enums;

enum SectorCategory: string
{
    case Infrastructure = 'infra';
    case Industry = 'indus';
    case TechHealth = 'tech';
    case SafetyMining = 'mines';

    public function label(string $locale = 'fr'): string
    {
        return match ($this) {
            self::Infrastructure => ['fr' => 'Infrastructures et énergie', 'en' => 'Infrastructure & energy', 'zh' => '基础设施与能源'][$locale] ?? 'Infrastructures et énergie',
            self::Industry => ['fr' => 'Industrie et agro', 'en' => 'Industry & agri-food', 'zh' => '工业与农产品加工'][$locale] ?? 'Industrie et agro',
            self::TechHealth => ['fr' => 'Tech et santé', 'en' => 'Tech & health', 'zh' => '科技与医疗'][$locale] ?? 'Tech et santé',
            self::SafetyMining => ['fr' => 'Sécurité et mines', 'en' => 'Safety & mining', 'zh' => '安全与矿业'][$locale] ?? 'Sécurité et mines',
        };
    }
}
