<?php

namespace Tests\Feature\Admin;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class CreateAdminCommandTest extends TestCase
{
    use RefreshDatabase;

    public function test_it_creates_a_verified_account(): void
    {
        $this->artisan('fics:create-admin', ['--name' => 'Équipe FICS', '--email' => 'admin@fics.test', '--password' => 'fics2027'])
            ->assertSuccessful();

        $user = User::query()->where('email', 'admin@fics.test')->sole();
        $this->assertNotNull($user->email_verified_at);
        $this->assertTrue(Hash::check('fics2027', $user->password));
    }

    public function test_it_refuses_a_short_password(): void
    {
        $this->artisan('fics:create-admin', ['--name' => 'X', '--email' => 'x@fics.test', '--password' => 'court'])
            ->assertFailed();

        $this->assertDatabaseCount('users', 0);
    }
}
