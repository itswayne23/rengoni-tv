<?php

namespace Database\Seeders;

use App\Models\Announcement;
use App\Models\DocumentItem;
use App\Models\GalleryItem;
use App\Models\Programme;
use App\Models\SiteSetting;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $adminEmail = env('ADMIN_EMAIL');
        $adminPassword = env('ADMIN_PASSWORD');

        if ($adminEmail && $adminPassword) {
            User::updateOrCreate(
                ['email' => $adminEmail],
                [
                    'name' => env('ADMIN_NAME', 'Rengoni Admin'),
                    'password' => Hash::make($adminPassword),
                    'is_admin' => true,
                ],
            );
        }

        $catalogPath = database_path('data/programmes.json');
        if (file_exists($catalogPath)) {
            $raw = ltrim(file_get_contents($catalogPath), "\xEF\xBB\xBF");
            $items = json_decode($raw, true, 512, JSON_THROW_ON_ERROR);
            $heroSlugs = [
                'bal-krishna' => 1,
                'beharbari-outpost' => 2,
                'deuta' => 3,
                'chandmarir-chandini' => 4,
                'ekuki-torar-puhor' => 6,
                'jonaki' => 7,
                'naach' => 8,
            ];

            foreach ($items as $item) {
                $slug = $item['slug'];
                Programme::firstOrCreate(
                    ['slug' => $slug],
                    [
                        'title' => $item['title'],
                        'section' => $item['section'] ?? 'tv-serials',
                        'section_label' => $item['sectionLabel'] ?? 'TV Serials',
                        'category_name' => $item['categoryName'] ?? 'TV Serials',
                        'synopsis' => $item['synopsis'] ?? '',
                        'language' => $item['language'] ?? 'Assamese',
                        'release_year' => $item['releaseYear'] ?? 2024,
                        'air_schedule' => $item['airSchedule'] ?? 'Mon–Sat • Rengoni TV',
                        'poster_url' => $item['posterUrl'] ?? null,
                        'youtube_playlist_url' => $item['youtubePlaylistUrl'] ?: null,
                        'cast_list' => is_array($item['castList'] ?? null) ? $item['castList'] : [$item['castList'] ?? 'Rengoni TV Ensemble'],
                        'director' => $item['director'] ?? 'Rengoni Studios',
                        'is_featured' => (bool) ($item['isFeatured'] ?? false),
                        'is_hero' => array_key_exists($slug, $heroSlugs),
                        'hero_order' => $heroSlugs[$slug] ?? 0,
                        'display_order' => $item['displayOrder'] ?? 0,
                    ],
                );
            }
        }

        if (Announcement::count() === 0) {
            Announcement::create([
                'badge' => 'RMA 2025/26',
                'title' => 'Rengoni Music Awards (RGMA) 2025/26 — Official Registration Open',
                'title_as' => 'ৰেঙণি সংগীত বঁটা (RGMA) ২০২৫/২৬ — আনুষ্ঠানিক পঞ্জীয়ন মুকলি',
                'summary' => 'Download the official RMA / RGMA registration form from Rengoni TV to submit your entries for Assam’s premier music awards.',
                'published_at' => 'November 2026',
                'category' => 'Award',
                'action_label' => 'Download Registration Form (PDF)',
                'action_url' => 'https://rengonitv.com/wp-content/uploads/2026/11/registration_form.pdf',
                'is_pinned' => true,
            ]);
            Announcement::create([
                'badge' => 'New Season',
                'title' => 'Primetime Lineup Expansion: Bal Krishna & Naach Join Weekend & Daily Slots',
                'title_as' => 'প্ৰাইমটাইম অনুষ্ঠান সম্প্ৰসাৰণ: নতুন ধাৰাবাহিক আৰু ৰিয়েলিটি শ্ব’',
                'summary' => 'Rengoni TV introduces new devotional and celebrity reality programming alongside flagship Assamese family dramas.',
                'published_at' => 'November 2026',
                'category' => 'Programming',
            ]);
            Announcement::create([
                'badge' => 'Partner With Us',
                'title' => 'Advertising & Brand Sponsorship Opportunities Across Assam’s Family Households',
                'title_as' => 'বিজ্ঞাপন আৰু ব্ৰেণ্ড সহযোগিতাৰ সুযোগ',
                'summary' => 'Connect your brand with millions of Assamese television viewers through primetime spots, programme sponsorships, and cultural events.',
                'published_at' => 'October 2026',
                'category' => 'Corporate',
            ]);
        }

        if (DocumentItem::count() === 0) {
            DocumentItem::create([
                'badge' => 'RMA 2025/26',
                'title' => 'Rengoni Music Awards (RGMA) 2025/26 Registration Form',
                'status' => 'Official Registration Open',
                'description' => 'Official entry and submission form for artists, composers, lyricists, and production houses participating in RMA / RGMA 2025/26.',
                'file_url' => 'https://rengonitv.com/wp-content/uploads/2026/11/registration_form.pdf',
                'file_type' => 'PDF Document',
                'updated_at_label' => 'November 2026',
            ]);
        }

        if (GalleryItem::count() === 0) {
            $gallery = [
                ['Beharbari Outpost — Ensemble & Set', 'Assam’s landmark comedy-drama production at Rengoni Studios.', 'Studio & Broadcast', 'https://rengonitv.com/wp-content/uploads/2024/08/BOP-Website-thumbnail.jpg', '2025'],
                ['Rengonit Rongalir Rong', 'Celebrating Rongali Bihu traditions and folk performances on air.', 'Cultural Events', 'https://rengonitv.com/wp-content/uploads/2024/09/hqdefault-3.jpg', '2025'],
                ['Grihini Superstar Season 2', 'Statewide finalists and jury on the Rengoni reality stage.', 'Awards', 'https://rengonitv.com/wp-content/uploads/2024/09/hqdefault-8.jpg', '2025'],
                ['Henguliya — Primetime Production', 'On-location cinematography for Rengoni TV’s flagship drama.', 'Behind the Scenes', 'https://rengonitv.com/wp-content/uploads/2024/10/henguliya-website-1.jpg', '2026'],
                ['Naach — The Celebs Battle', 'Weekend stage lighting and choreography showcase.', 'Studio & Broadcast', 'https://rengonitv.com/wp-content/uploads/2026/11/Naach.jpg-1.jpeg', '2026'],
                ['Mukuta Mukuta Gaan', 'Live musical recording celebrating Assamese compositions.', 'Cultural Events', 'https://rengonitv.com/wp-content/uploads/2024/09/hqdefault-2.jpg', '2025'],
            ];
            foreach ($gallery as [$title, $caption, $cat, $url, $yr]) {
                GalleryItem::create([
                    'title' => $title,
                    'caption' => $caption,
                    'category' => $cat,
                    'image_url' => $url,
                    'year' => $yr,
                ]);
            }
        }

        $defaults = [
            'company_name' => 'A M Television Pvt. Ltd.',
            'channel_name' => 'Rengoni TV',
            'launch_date' => '3 June 2013',
            'address' => '1st Floor, Prag Tower, Ulubari, Guwahati, Assam - 781007',
            'phone' => '+91 98649 99544',
            'email' => 'rengonitv@gmail.com',
            'youtube_channel_url' => 'https://www.youtube.com/@RengoniTV',
            'hero_subtitle' => 'Rengoni TV brings beloved family dramas, satirical comedy, statewide talent stages, and Bihu celebrations to households across Assam and Northeast India.',
        ];

        foreach ($defaults as $key => $value) {
            SiteSetting::firstOrCreate(['key' => $key], ['value' => $value]);
        }
    }
}
