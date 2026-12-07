<?php

namespace Tests\Feature\Api;

use App\Models\ForumSetting;
use App\Models\ProgramDay;
use App\Models\Sector;
use Database\Seeders\ForumContentSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class SiteTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(ForumContentSeeder::class);
    }

    public function test_content_in_french_by_default(): void
    {
        $this->getJson('/api/site')
            ->assertOk()
            ->assertJsonPath('locale', 'fr')
            ->assertJsonCount(11, 'sectors')
            ->assertJsonCount(5, 'days')
            ->assertJsonCount(3, 'offers')
            ->assertJsonCount(4, 'categories')
            ->assertJsonPath('forum.venue', 'Parc des Expositions du SIAO')
            ->assertJsonPath('forum.duration_days', 5)
            ->assertJsonPath('days.0.highlights.0', "Cérémonie protocolaire d'ouverture et allocutions officielles");
    }

    public function test_content_in_english_and_chinese(): void
    {
        $this->getJson('/api/site?locale=en')
            ->assertJsonPath('locale', 'en')
            ->assertJsonPath('sectors.0.name', 'Solar energy & water')
            ->assertJsonPath('days.0.title', 'Official opening');

        $this->getJson('/api/site?locale=zh')
            ->assertJsonPath('forum.city', '瓦加杜古');
    }

    public function test_unknown_language_falls_back_to_french(): void
    {
        $this->getJson('/api/site?locale=de')->assertJsonPath('locale', 'fr');
    }

    public function test_missing_translation_falls_back_to_french(): void
    {
        Sector::query()->orderBy('position')->first()->update(['name' => ['fr' => 'Nom français seulement']]);

        $this->getJson('/api/site?locale=zh')->assertJsonPath('sectors.0.name', 'Nom français seulement');
    }

    public function test_hidden_items_are_not_sent(): void
    {
        Sector::query()->where('position', 1)->update(['is_active' => false]);
        ProgramDay::query()->orderBy('date')->first()->update(['is_published' => false]);

        $this->getJson('/api/site')->assertJsonCount(10, 'sectors')->assertJsonCount(4, 'days');
    }

    public function test_settings_changes_are_sent_immediately(): void
    {
        ForumSetting::current()->update([
            'starts_on' => '2027-07-01',
            'ends_on' => '2027-07-03',
            'patronage_enabled' => true,
        ]);

        $this->getJson('/api/site')
            ->assertJsonPath('forum.starts_on', '2027-07-01')
            ->assertJsonPath('forum.duration_days', 3)
            ->assertJsonPath('forum.opens_at', '2027-07-01T09:00:00+00:00')
            ->assertJsonPath('forum.patronage', 'Sous le haut patronage de Son Excellence le Président du Faso');
    }
}
