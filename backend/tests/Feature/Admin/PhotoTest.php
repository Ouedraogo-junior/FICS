<?php

namespace Tests\Feature\Admin;

use App\Models\SitePhoto;
use App\Models\User;
use Database\Seeders\ForumContentSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class PhotoTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(ForumContentSeeder::class);
        Storage::fake(SitePhoto::DISK);
    }

    private function signIn(): void
    {
        Sanctum::actingAs(User::factory()->create());
    }

    private function upload(string $slot, string $name = 'salon.jpg'): \Illuminate\Testing\TestResponse
    {
        return $this->post("/api/admin/photos/{$slot}", [
            'photo' => UploadedFile::fake()->image($name, 1600, 1200),
            'alt' => ['fr' => "Salle d'exposition", 'en' => '', 'zh' => ''],
        ], ['Accept' => 'application/json']);
    }

    public function test_guests_cannot_manage_photos(): void
    {
        $this->getJson('/api/admin/photos')->assertUnauthorized();
        $this->upload('home_hero')->assertUnauthorized();
    }

    public function test_lists_every_slot_even_when_empty(): void
    {
        $this->signIn();

        $this->getJson('/api/admin/photos')
            ->assertOk()
            ->assertJsonCount(count(config('site.photos')), 'photos')
            ->assertJsonPath('photos.0.slot', 'home_hero')
            ->assertJsonPath('photos.0.url', null);
    }

    public function test_uploads_a_photo_and_shows_it_on_the_site(): void
    {
        $this->signIn();

        $this->upload('home_hero')->assertOk()->assertJsonPath('message', 'Photo enregistrée.');

        $photo = SitePhoto::query()->where('slot', 'home_hero')->firstOrFail();
        Storage::disk(SitePhoto::DISK)->assertExists($photo->path);
        $this->assertStringStartsWith('photos/home_hero-', (string) $photo->path);

        // Description en français reprise dans les autres langues tant qu'elle n'est pas traduite.
        $this->getJson('/api/site?locale=en')
            ->assertOk()
            ->assertJsonPath('photos.home_hero.url', '/uploads/'.$photo->path)
            ->assertJsonPath('photos.home_hero.alt', "Salle d'exposition");
    }

    public function test_replacing_a_photo_deletes_the_old_file(): void
    {
        $this->signIn();

        $this->upload('home_forum_1', 'a.jpg')->assertOk();
        $old = SitePhoto::query()->where('slot', 'home_forum_1')->value('path');

        $this->upload('home_forum_1', 'b.png')->assertOk();
        $new = SitePhoto::query()->where('slot', 'home_forum_1')->value('path');

        $this->assertNotSame($old, $new);
        Storage::disk(SitePhoto::DISK)->assertMissing($old);
        Storage::disk(SitePhoto::DISK)->assertExists($new);
    }

    public function test_updates_the_description_without_a_new_image(): void
    {
        $this->signIn();
        $this->upload('exhibitors_form')->assertOk();

        $this->post('/api/admin/photos/exhibitors_form', [
            'alt' => ['fr' => 'Stand équipé', 'en' => 'Equipped stand', 'zh' => ''],
        ], ['Accept' => 'application/json'])->assertOk()->assertJsonPath('message', 'Description enregistrée.');

        $this->getJson('/api/site?locale=en')->assertJsonPath('photos.exhibitors_form.alt', 'Equipped stand');
        $this->assertNotNull(SitePhoto::query()->where('slot', 'exhibitors_form')->value('path'));
    }

    public function test_removing_a_photo_brings_back_the_pattern(): void
    {
        $this->signIn();
        $this->upload('home_hero')->assertOk();
        $path = SitePhoto::query()->where('slot', 'home_hero')->value('path');

        $this->deleteJson('/api/admin/photos/home_hero')->assertOk();

        Storage::disk(SitePhoto::DISK)->assertMissing($path);
        $this->getJson('/api/site')->assertOk()->assertJsonMissingPath('photos.home_hero');
    }

    public function test_rejects_unknown_slots_and_non_images(): void
    {
        $this->signIn();

        $this->upload('nimporte_quoi')->assertNotFound();

        $this->post('/api/admin/photos/home_hero', [
            'photo' => UploadedFile::fake()->create('plaquette.pdf', 100, 'application/pdf'),
        ], ['Accept' => 'application/json'])
            ->assertUnprocessable()
            ->assertJsonValidationErrors('photo');
    }
}
