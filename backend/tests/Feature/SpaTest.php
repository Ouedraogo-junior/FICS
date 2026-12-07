<?php

namespace Tests\Feature;

use Database\Seeders\ForumContentSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class SpaTest extends TestCase
{
    use RefreshDatabase;

    private string $index;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(ForumContentSeeder::class);

        // Faux fichier compilé, comme celui produit par le frontend.
        $this->index = tempnam(sys_get_temp_dir(), 'spa');
        file_put_contents($this->index, '<!doctype html><html lang="fr"><head><!--app-head--></head><body><div id="root"></div></body></html>');
        config(['site.spa_index' => $this->index]);
    }

    protected function tearDown(): void
    {
        @unlink($this->index);
        parent::tearDown();
    }

    public function test_public_pages_get_their_own_title_language_and_alternates(): void
    {
        $this->get('/')
            ->assertOk()
            ->assertSee('<html lang="fr"', false)
            ->assertSee('<title>FICS - Forum International du Commerce au Sahel</title>', false)
            ->assertSee('hreflang="en" href="'.url('/en').'"', false)
            ->assertSee('"@type":"BusinessEvent"', false);

        $this->get('/en/exhibitors')
            ->assertOk()
            ->assertSee('<html lang="en"', false)
            ->assertSee('<title>Exhibit at FICS - Stand packages</title>', false)
            ->assertSee('<link rel="canonical" href="'.url('/en/exhibitors').'">', false);

        $this->get('/zh/programme')->assertSee('<html lang="zh-Hans"', false);
    }

    public function test_admin_pages_are_not_indexed(): void
    {
        $this->get('/admin/demandes')->assertOk()->assertSee('noindex', false);
    }

    public function test_a_clear_message_when_the_frontend_is_not_built(): void
    {
        config(['site.spa_index' => '/nexiste/pas/index.html']);

        $this->get('/')->assertStatus(503)->assertSee('npm run build');
    }
}
