<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('forum_settings', function (Blueprint $table) {
            $table->id();
            $table->json('edition_label')->nullable();
            $table->date('starts_on');
            $table->date('ends_on');
            $table->time('opening_time')->default('09:00:00');
            $table->string('timezone')->default('Africa/Ouagadougou');
            $table->boolean('dates_confirmed')->default(false);
            $table->json('venue')->nullable();
            $table->json('city')->nullable();
            $table->json('country')->nullable();
            $table->boolean('venue_confirmed')->default(false);
            $table->string('organizer')->default('CFDA GROUP');
            $table->string('contact_email')->nullable();
            $table->string('notification_email')->nullable();
            $table->json('phones')->nullable();
            $table->string('whatsapp')->nullable();
            $table->string('exhibitors_target')->nullable();
            $table->unsignedInteger('buyers_target')->nullable();
            $table->boolean('patronage_enabled')->default(false);
            $table->json('patronage_text')->nullable();
            $table->json('social_links')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('forum_settings');
    }
};
