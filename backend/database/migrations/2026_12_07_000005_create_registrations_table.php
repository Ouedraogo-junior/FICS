<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('registrations', function (Blueprint $table) {
            $table->id();
            $table->string('type', 20)->index();
            $table->string('status', 20)->default('new')->index();
            $table->string('locale', 5)->default('fr');
            $table->string('name');
            $table->string('organization')->nullable();
            $table->string('job_title')->nullable();
            $table->string('country');
            $table->string('email');
            $table->string('phone', 40);
            $table->foreignId('sector_id')->nullable()->constrained()->nullOnDelete();
            $table->foreignId('stand_offer_id')->nullable()->constrained()->nullOnDelete();
            $table->string('partnership_type')->nullable();
            $table->text('message')->nullable();
            $table->text('internal_note')->nullable();
            $table->timestamp('consent_at');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('registrations');
    }
};
