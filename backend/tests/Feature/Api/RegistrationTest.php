<?php

namespace Tests\Feature\Api;

use App\Enums\RegistrationStatus;
use App\Enums\RegistrationType;
use App\Models\Registration;
use App\Models\Sector;
use App\Models\StandOffer;
use Database\Seeders\ForumContentSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class RegistrationTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(ForumContentSeeder::class);
    }

    /**
     * @param  array<string, mixed>  $overrides
     * @return array<string, mixed>
     */
    private function payload(array $overrides = []): array
    {
        return array_merge([
            'type' => 'visitor',
            'locale' => 'fr',
            'name' => 'Aminata Ouédraogo',
            'organization' => '',
            'job_title' => '',
            'country' => 'Burkina Faso',
            'email' => 'aminata@example.com',
            'phone' => '+226 70 00 00 00',
            'sector_id' => '',
            'stand_offer_id' => '',
            'partnership_type' => '',
            'message' => '',
            'consent' => true,
            'website' => '',
        ], $overrides);
    }

    public function test_a_visitor_can_register(): void
    {
        $this->postJson('/api/registrations', $this->payload())->assertCreated()->assertJsonStructure(['id']);

        $r = Registration::query()->sole();
        $this->assertSame(RegistrationType::Visitor, $r->type);
        $this->assertSame(RegistrationStatus::New, $r->status);
        $this->assertSame('Burkina Faso', $r->country);
        $this->assertNull($r->organization);
        $this->assertNotNull($r->consent_at);
    }

    public function test_an_exhibitor_needs_a_company_and_a_sector(): void
    {
        $this->postJson('/api/registrations', $this->payload(['type' => 'exhibitor']))
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['organization', 'sector_id']);

        $this->assertDatabaseCount('registrations', 0);

        $this->postJson('/api/registrations', $this->payload([
            'type' => 'exhibitor',
            'locale' => 'en',
            'organization' => 'Sahel Solar SARL',
            'sector_id' => Sector::query()->first()->id,
            'stand_offer_id' => StandOffer::query()->first()->id,
        ]))->assertCreated();

        $r = Registration::query()->sole();
        $this->assertSame('en', $r->locale);
        $this->assertNotNull($r->stand_offer_id);
    }

    public function test_a_partner_needs_a_partnership_type(): void
    {
        $this->postJson('/api/registrations', $this->payload(['type' => 'partner', 'organization' => 'Banque X']))
            ->assertJsonValidationErrors(['partnership_type']);

        $this->postJson('/api/registrations', $this->payload(['type' => 'partner', 'organization' => 'Banque X', 'partnership_type' => 'sponsoring']))
            ->assertCreated();

        $this->assertSame('sponsoring', Registration::query()->sole()->partnership_type);
    }

    public function test_stand_choice_is_ignored_for_visitors(): void
    {
        $this->postJson('/api/registrations', $this->payload(['stand_offer_id' => StandOffer::query()->first()->id]))->assertCreated();

        $this->assertNull(Registration::query()->sole()->stand_offer_id);
    }

    public function test_consent_and_valid_contact_details_are_required(): void
    {
        $this->postJson('/api/registrations', $this->payload(['consent' => false, 'email' => 'pas-un-email', 'phone' => 'abc']))
            ->assertJsonValidationErrors(['consent', 'email', 'phone']);

        $this->assertDatabaseCount('registrations', 0);
    }

    public function test_robots_filling_the_hidden_field_are_rejected(): void
    {
        $this->postJson('/api/registrations', $this->payload(['website' => 'http://spam.example']))
            ->assertJsonValidationErrors(['website']);

        $this->assertDatabaseCount('registrations', 0);
    }

    public function test_an_inactive_sector_cannot_be_chosen(): void
    {
        $sector = Sector::query()->first();
        $sector->update(['is_active' => false]);

        $this->postJson('/api/registrations', $this->payload(['sector_id' => $sector->id]))
            ->assertJsonValidationErrors(['sector_id']);
    }

    public function test_sending_is_limited_to_six_per_minute(): void
    {
        for ($i = 0; $i < 6; $i++) {
            $this->postJson('/api/registrations', $this->payload())->assertCreated();
        }

        $this->postJson('/api/registrations', $this->payload())->assertTooManyRequests();
    }
}
