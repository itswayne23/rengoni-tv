<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            if (! Schema::hasColumn('users', 'is_admin')) {
                $table->boolean('is_admin')->default(false)->after('email');
            }
        });

        Schema::create('admin_tokens', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->string('token_hash', 64)->unique();
            $table->timestamp('expires_at')->nullable();
            $table->timestamps();
        });

        Schema::create('programmes', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('slug')->unique();
            $table->enum('section', ['tv-serials', 'reality-shows'])->default('tv-serials');
            $table->string('section_label')->default('TV Serials');
            $table->string('category_name')->default('TV Serials');
            $table->text('synopsis');
            $table->string('language')->default('Assamese');
            $table->unsignedSmallInteger('release_year')->default(2024);
            $table->string('air_schedule')->default('Mon–Sat • Rengoni TV');
            $table->string('poster_url', 1000)->nullable();
            $table->string('youtube_playlist_url', 1000)->nullable();
            $table->json('cast_list')->nullable();
            $table->string('director')->default('Rengoni Studios');
            $table->boolean('is_featured')->default(false);
            $table->boolean('is_hero')->default(false);
            $table->unsignedInteger('hero_order')->default(0);
            $table->unsignedInteger('display_order')->default(0);
            $table->timestamps();
        });

        Schema::create('announcements', function (Blueprint $table) {
            $table->id();
            $table->string('badge')->default('Update');
            $table->string('title');
            $table->string('title_as')->nullable();
            $table->text('summary');
            $table->string('published_at')->default('December 2026');
            $table->string('category')->default('Corporate');
            $table->string('action_label')->nullable();
            $table->string('action_url', 1000)->nullable();
            $table->boolean('is_pinned')->default(false);
            $table->timestamps();
        });

        Schema::create('gallery_items', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->text('caption')->nullable();
            $table->string('category')->default('Studio & Broadcast');
            $table->string('image_url', 1000);
            $table->string('year', 10)->default('2026');
            $table->timestamps();
        });

        Schema::create('documents', function (Blueprint $table) {
            $table->id();
            $table->string('badge')->default('Document');
            $table->string('title');
            $table->string('status')->default('Official Document');
            $table->text('description')->nullable();
            $table->string('file_url', 1000);
            $table->string('file_type')->default('PDF Document');
            $table->string('updated_at_label')->default('December 2026');
            $table->timestamps();
        });

        Schema::create('site_settings', function (Blueprint $table) {
            $table->string('key')->primary();
            $table->text('value')->nullable();
            $table->timestamps();
        });

        Schema::create('inquiries', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('organization')->nullable();
            $table->string('email');
            $table->string('department')->default('Advertising & Sponsorship');
            $table->text('message');
            $table->boolean('is_read')->default(false);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('inquiries');
        Schema::dropIfExists('site_settings');
        Schema::dropIfExists('documents');
        Schema::dropIfExists('gallery_items');
        Schema::dropIfExists('announcements');
        Schema::dropIfExists('programmes');
        Schema::dropIfExists('admin_tokens');

        Schema::table('users', function (Blueprint $table) {
            if (Schema::hasColumn('users', 'is_admin')) {
                $table->dropColumn('is_admin');
            }
        });
    }
};
