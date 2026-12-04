<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Announcement;
use App\Models\DocumentItem;
use App\Models\GalleryItem;
use App\Models\Inquiry;
use App\Models\Programme;
use App\Models\SiteSetting;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PublicController extends Controller
{
    public function bootstrap(): JsonResponse
    {
        $programmes = Programme::orderBy('display_order')->orderBy('id')->get()->map(fn (Programme $p) => [
            'id' => $p->id,
            'title' => $p->title,
            'slug' => $p->slug,
            'section' => $p->section,
            'sectionLabel' => $p->section_label,
            'categoryId' => $p->section === 'reality-shows' ? 3 : 1,
            'categoryName' => $p->category_name,
            'categorySlug' => $p->section,
            'synopsis' => $p->synopsis,
            'language' => $p->language,
            'releaseYear' => $p->release_year,
            'airSchedule' => $p->air_schedule,
            'posterUrl' => $p->poster_url ?? '',
            'youtubePlaylistUrl' => $p->youtube_playlist_url ?? '',
            'castList' => $p->cast_list ?? ['Rengoni TV Ensemble'],
            'director' => $p->director,
            'isFeatured' => $p->is_featured,
            'isHero' => $p->is_hero,
            'heroOrder' => $p->hero_order,
            'displayOrder' => $p->display_order,
        ]);

        $announcements = Announcement::orderByDesc('is_pinned')->orderByDesc('id')->get()->map(fn (Announcement $a) => [
            'id' => $a->id,
            'badge' => $a->badge,
            'title' => $a->title,
            'titleAs' => $a->title_as ?? $a->title,
            'summary' => $a->summary,
            'publishedAt' => $a->published_at,
            'category' => $a->category,
            'actionLabel' => $a->action_label,
            'actionUrl' => $a->action_url,
            'isPinned' => $a->is_pinned,
        ]);

        $gallery = GalleryItem::orderByDesc('id')->get()->map(fn (GalleryItem $g) => [
            'id' => $g->id,
            'title' => $g->title,
            'caption' => $g->caption ?? '',
            'category' => $g->category,
            'imageUrl' => $g->image_url,
            'year' => $g->year,
        ]);

        $documents = DocumentItem::orderByDesc('id')->get()->map(fn (DocumentItem $d) => [
            'id' => $d->id,
            'badge' => $d->badge,
            'title' => $d->title,
            'status' => $d->status,
            'description' => $d->description ?? '',
            'fileUrl' => $d->file_url,
            'fileType' => $d->file_type,
            'updatedAt' => $d->updated_at_label,
        ]);

        $settings = SiteSetting::pluck('value', 'key');

        return response()->json([
            'programmes' => $programmes,
            'announcements' => $announcements,
            'gallery' => $gallery,
            'documents' => $documents,
            'settings' => $settings,
        ]);
    }

    public function submitInquiry(Request $request): JsonResponse
    {
        $data = $request->validate([
            'name' => 'required|string|max:120',
            'organization' => 'nullable|string|max:160',
            'email' => 'required|email|max:160',
            'department' => 'nullable|string|max:100',
            'message' => 'required|string|max:3000',
        ]);

        $inquiry = Inquiry::create([
            'name' => $data['name'],
            'organization' => $data['organization'] ?? null,
            'email' => $data['email'],
            'department' => $data['department'] ?? 'Advertising & Sponsorship',
            'message' => $data['message'],
        ]);

        return response()->json(['inquiry' => $inquiry], 201);
    }
}
