<?php

namespace Tests\Feature\Admin;

use App\Enums\RegistrationStatus;
use App\Enums\RegistrationType;
use App\Models\ForumSetting;
use App\Models\ProgramDay;
use App\Models\Registration;
use App\Models\Sector;
use App\Models\StandOffer;
use App\Models\User;
use Database\Seeders\ForumContentSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class AdminTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(ForumContentSeeder::class);
    }

    private function signIn(): User
    {
        $user = User::factory()->create();
        Sanctum::actingAs($user);

        return $user;
    }

    /** @param array<string, mixed> $attributes */
    private function registration(array $attributes = []): Registration
    {
        return Registration::query()->create(array_merge([
            'type' => RegistrationType::Exhibitor,
            'status' => RegistrationStatus::New,
            'locale' => 'fr',
            'name' => 'Ibrahim Diallo',
            'organization' => 'Sahel Équipements',
            'country' => 'Mali',
            'email' => 'ibrahim@example.com',
            'phone' => '+223 70 00 00 00',
            'sector_id' => Sector::query()->first()->id,
            'consent_at' => now(),
        ], $attributes));
    }

    public function test_guests_cannot_use_the_admin_api(): void
    {
        foreach (['/api/admin/me', '/api/admin/dashboard', '/api/admin/forum', '/api/admin/sectors', '/api/admin/program-days', '/api/admin/stand-offers', '/api/admin/registrations'] as $url) {
            $this->getJson($url)->assertUnauthorized();
        }

        $this->get('/admin/export/demandes')->assertRedirect('/admin/connexion');
    }

    public function test_every_admin_endpoint_answers(): void
    {
        $this->signIn();
        $r = $this->registration();

        $this->getJson('/api/admin/me')->assertOk()->assertJsonStructure(['id', 'name', 'email']);
        $this->getJson('/api/admin/dashboard')->assertOk()->assertJsonCount(3, 'counts')->assertJsonPath('latest.0.name', 'Ibrahim Diallo');
        $this->getJson('/api/admin/forum')->assertOk()->assertJsonPath('forum.venue.fr', 'Parc des Expositions du SIAO');
        $this->getJson('/api/admin/sectors')->assertOk()->assertJsonCount(11, 'sectors');
        $this->getJson('/api/admin/sectors/create')->assertOk()->assertJsonPath('sector.position', 12);
        $this->getJson('/api/admin/sectors/'.Sector::query()->first()->id.'/edit')->assertOk()->assertJsonStructure(['sector' => ['name' => ['fr', 'en', 'zh']], 'categories']);
        $this->getJson('/api/admin/program-days')->assertOk()->assertJsonCount(5, 'days');
        $this->getJson('/api/admin/program-days/'.ProgramDay::query()->first()->id.'/edit')->assertOk()->assertJsonCount(3, 'day.highlights.fr');
        $this->getJson('/api/admin/stand-offers')->assertOk()->assertJsonCount(3, 'offers');
        $this->getJson('/api/admin/stand-offers/'.StandOffer::query()->first()->id.'/edit')->assertOk();
        $this->getJson('/api/admin/registrations')->assertOk()->assertJsonPath('registrations.total', 1);
        $this->getJson('/api/admin/registrations/'.$r->id)->assertOk()->assertJsonPath('registration.email', 'ibrahim@example.com');
    }

    public function test_the_team_can_change_dates_venue_and_email(): void
    {
        $this->signIn();

        $payload = [
            'edition_label' => ['fr' => '1re édition', 'en' => '', 'zh' => ''],
            'starts_on' => '2027-06-09',
            'ends_on' => '2027-06-13',
            'opening_time' => '10:30',
            'timezone' => 'Africa/Ouagadougou',
            'dates_confirmed' => true,
            'venue' => ['fr' => 'Palais des sports de Ouaga 2000', 'en' => '', 'zh' => ''],
            'city' => ['fr' => 'Ouagadougou', 'en' => 'Ouagadougou', 'zh' => '瓦加杜古'],
            'country' => ['fr' => 'Burkina Faso', 'en' => 'Burkina Faso', 'zh' => '布基纳法索'],
            'venue_confirmed' => true,
            'organizer' => 'CFDA GROUP',
            'contact_email' => 'contact@fics.test',
            'notification_email' => 'equipe@fics.test',
            'phones' => ['+226 54 48 53 89', ''],
            'whatsapp' => '',
            'exhibitors_target' => '150 – 200',
            'buyers_target' => 20000,
            'patronage_enabled' => false,
            'patronage_text' => ['fr' => '', 'en' => '', 'zh' => ''],
            'social_links' => ['facebook' => '', 'linkedin' => 'https://www.linkedin.com/company/fics', 'youtube' => ''],
        ];

        $this->putJson('/api/admin/forum', $payload)->assertOk()->assertJsonPath('message', 'Réglages du forum enregistrés.');

        $f = ForumSetting::current();
        $this->assertSame('2027-06-09', $f->starts_on->toDateString());
        $this->assertSame('10:30:00', $f->opening_time);
        $this->assertSame('contact@fics.test', $f->contact_email);
        $this->assertSame(['+226 54 48 53 89'], $f->phones);
        $this->assertSame('Palais des sports de Ouaga 2000', $f->translate('venue', 'en'));

        $this->putJson('/api/admin/forum', [...$payload, 'ends_on' => '2027-06-01'])
            ->assertJsonValidationErrors(['ends_on' => 'Cette date doit être après la date de début.']);
        $this->putJson('/api/admin/forum', [...$payload, 'venue' => ['fr' => '']])->assertJsonValidationErrors('venue.fr');
    }

    public function test_sectors_can_be_added_changed_and_removed(): void
    {
        $this->signIn();

        $id = $this->postJson('/api/admin/sectors', [
            'position' => 12,
            'name' => ['fr' => 'Agro-industrie', 'en' => 'Agro-industry', 'zh' => ''],
            'description' => ['fr' => '', 'en' => '', 'zh' => ''],
            'category' => 'indus',
            'is_active' => true,
        ])->assertCreated()->json('id');

        $sector = Sector::query()->findOrFail($id);
        $this->assertSame('Agro-industry', $sector->translate('name', 'en'));

        $this->putJson("/api/admin/sectors/{$id}", [
            'position' => 12,
            'name' => ['fr' => 'Agro-industrie et élevage'],
            'category' => 'nope',
        ])->assertJsonValidationErrors('category');

        $this->deleteJson("/api/admin/sectors/{$id}")->assertOk();
        $this->assertModelMissing($sector);
    }

    public function test_program_highlights_ignore_empty_lines(): void
    {
        $this->signIn();
        $day = ProgramDay::query()->first();

        $this->putJson("/api/admin/program-days/{$day->id}", [
            'date' => '2027-06-02',
            'title' => ['fr' => 'Ouverture', 'en' => 'Opening', 'zh' => ''],
            'summary' => ['fr' => '', 'en' => '', 'zh' => ''],
            'highlights' => ['fr' => ['Cérémonie', '', '  Visite  '], 'en' => [''], 'zh' => []],
            'is_published' => true,
        ])->assertOk();

        $day->refresh();
        $this->assertSame(['Cérémonie', 'Visite'], $day->highlights['fr']);
        $this->assertSame([], $day->highlights['en']);
        $this->assertSame(['Cérémonie', 'Visite'], $day->translate('highlights', 'en'));
    }

    public function test_stand_prices_can_be_set(): void
    {
        $this->signIn();
        $offer = StandOffer::query()->first();

        $this->putJson("/api/admin/stand-offers/{$offer->id}", [
            'position' => 1,
            'name' => ['fr' => 'Stand équipé', 'en' => 'Equipped stand', 'zh' => '标准展位'],
            'size' => ['fr' => '9 m²', 'en' => '9 m²', 'zh' => '9 平方米'],
            'price' => 750000,
            'currency' => 'FCFA',
            'features' => ['fr' => ['Cloisons'], 'en' => ['Partitions'], 'zh' => ['隔板']],
            'is_featured' => false,
            'is_active' => true,
        ])->assertOk();

        $this->assertSame(750000, $offer->fresh()->price);
    }

    public function test_requests_can_be_filtered_followed_up_and_exported(): void
    {
        $user = $this->signIn();
        $exhibitor = $this->registration();
        $this->registration(['type' => RegistrationType::Visitor, 'name' => 'Chen Wei', 'organization' => null, 'country' => 'Chine', 'sector_id' => null]);

        $this->getJson('/api/admin/registrations?type=exhibitor')
            ->assertJsonCount(1, 'registrations.data')
            ->assertJsonPath('registrations.data.0.name', 'Ibrahim Diallo');
        $this->getJson('/api/admin/registrations?search=chen')
            ->assertJsonCount(1, 'registrations.data')
            ->assertJsonPath('registrations.data.0.name', 'Chen Wei');

        $this->putJson("/api/admin/registrations/{$exhibitor->id}", ['status' => 'in_progress', 'internal_note' => 'Rappeler lundi'])->assertOk();
        $this->assertSame(RegistrationStatus::InProgress, $exhibitor->fresh()->status);

        $csv = $this->actingAs($user)->get('/admin/export/demandes')->assertOk()->streamedContent();
        $this->assertStringStartsWith("\xEF\xBB\xBF", $csv);
        $this->assertStringContainsString('Ibrahim Diallo', $csv);
        $this->assertStringContainsString('Chen Wei', $csv);
        $this->assertStringContainsString('En cours', $csv);

        $this->deleteJson("/api/admin/registrations/{$exhibitor->id}")->assertOk();
        $this->assertModelMissing($exhibitor);
    }

    public function test_the_signed_in_person_can_update_profile_and_password(): void
    {
        $user = $this->signIn();

        $this->putJson('/api/admin/me', ['name' => 'Awa Sawadogo', 'email' => 'awa@fics.test'])->assertOk();
        $this->assertSame('awa@fics.test', $user->fresh()->email);

        $this->putJson('/api/admin/me/password', ['current_password' => 'faux', 'password' => 'nouveau-mot-de-passe', 'password_confirmation' => 'nouveau-mot-de-passe'])
            ->assertJsonValidationErrors('current_password');

        $this->putJson('/api/admin/me/password', ['current_password' => 'password', 'password' => 'court', 'password_confirmation' => 'court'])
            ->assertJsonValidationErrors('password');

        // 8 caractères suffisent.
        $this->putJson('/api/admin/me/password', ['current_password' => 'password', 'password' => 'fics2027', 'password_confirmation' => 'fics2027'])
            ->assertOk();
    }
}
