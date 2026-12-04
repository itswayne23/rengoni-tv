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
use Illuminate\Support\Str;

class AdminCmsController extends Controller
{
    public function upload(Request $request): JsonResponse
    {
        $request->validate([
            'file' => 'required|file|mimes:jpg,jpeg,png,webp,gif,pdf|max:10240',
        ]);

        $path = $request->file('file')->store('uploads', 'public');

        return response()->json([
            'url' => '/storage/' . $path,
        ], 201);
    }

    public function storeProgramme(Request $request): JsonResponse
    {
        $data = $this->validateProgramme($request);
        $slug = $this->uniqueSlug($data['slug'] ?? $data['title']);
        $maxOrder = (int) Programme::max('display_order');

        $prog = Programme::create([
            'title' => $data['title'],
            'slug' => $slug,
            'section' => $data['section'],
            'section_label' => $data['section'] === 'reality-shows' ? 'Reality Shows' : 'TV Serials',
            'category_name' => $data['categoryName'] ?? ($data['section'] === 'reality-shows' ? 'Reality Shows' : 'TV Serials'),
            'synopsis' => $data['synopsis'],
            'language' => $data['language'] ?? 'Assamese',
            'release_year' => $data['releaseYear'] ?? (int) date('Y'),
            'air_schedule' => $data['airSchedule'] ?? 'Mon–Sat • Rengoni TV',
            'poster_url' => $data['posterUrl'] ?? '',
            'youtube_playlist_url' => $data['youtubePlaylistUrl'] ?? '',
            'cast_list' => $data['castList'] ?? ['Rengoni TV Ensemble'],
            'director' => $data['director'] ?? 'Rengoni Studios',
            'is_featured' => (bool) ($data['isFeatured'] ?? false),
            'is_hero' => (bool) ($data['isHero'] ?? false),
            'hero_order' => (int) ($data['heroOrder'] ?? 0),
            'display_order' => (int) ($data['displayOrder'] ?? ($maxOrder + 1)),
        ]);

        return response()->json(['programme' => $prog], 201);
    }

    public function updateProgramme(Request $request, int $id): JsonResponse
    {
        $prog = Programme::findOrFail($id);
        $data = $this->validateProgramme($request, $prog->id);

        $prog->update([
            'title' => $data['title'],
            'slug' => $data['slug'] ? $this->uniqueSlug($data['slug'], $prog->id) : $prog->slug,
            'section' => $data['section'],
            'section_label' => $data['section'] === 'reality-shows' ? 'Reality Shows' : 'TV Serials',
            'category_name' => $data['categoryName'] ?? ($data['section'] === 'reality-shows' ? 'Reality Shows' : 'TV Serials'),
            'synopsis' => $data['synopsis'],
            'language' => $data['language'] ?? $prog->language,
            'release_year' => $data['releaseYear'] ?? $prog->release_year,
            'air_schedule' => $data['airSchedule'] ?? $prog->air_schedule,
            'poster_url' => $data['posterUrl'] ?? $prog->poster_url,
            'youtube_playlist_url' => $data['youtubePlaylistUrl'] ?? '',
            'cast_list' => $data['castList'] ?? $prog->cast_list,
            'director' => $data['director'] ?? $prog->director,
            'is_featured' => (bool) ($data['isFeatured'] ?? $prog->is_featured),
            'is_hero' => (bool) ($data['isHero'] ?? $prog->is_hero),
            'hero_order' => (int) ($data['heroOrder'] ?? $prog->hero_order),
            'display_order' => (int) ($data['displayOrder'] ?? $prog->display_order),
        ]);

        return response()->json(['programme' => $prog]);
    }

    public function destroyProgramme(int $id): JsonResponse
    {
        Programme::findOrFail($id)->delete();
        return response()->json(['deleted' => true]);
    }

    public function storeAnnouncement(Request $request): JsonResponse
    {
        $data = $request->validate([
            'badge' => 'required|string|max:60',
            'title' => 'required|string|max:255',
            'titleAs' => 'nullable|string|max:255',
            'summary' => 'required|string|max:2000',
            'publishedAt' => 'nullable|string|max:60',
            'category' => 'required|string|max:60',
            'actionLabel' => 'nullable|string|max:120',
            'actionUrl' => 'nullable|string|max:1000',
            'isPinned' => 'boolean',
        ]);

        $item = Announcement::create([
            'badge' => $data['badge'],
            'title' => $data['title'],
            'title_as' => $data['titleAs'] ?? $data['title'],
            'summary' => $data['summary'],
            'published_at' => $data['publishedAt'] ?? date('F Y'),
            'category' => $data['category'],
            'action_label' => $data['actionLabel'] ?? null,
            'action_url' => $data['actionUrl'] ?? null,
            'is_pinned' => (bool) ($data['isPinned'] ?? false),
        ]);

        return response()->json(['announcement' => $item], 201);
    }

    public function updateAnnouncement(Request $request, int $id): JsonResponse
    {
        $item = Announcement::findOrFail($id);
        $data = $request->validate([
            'badge' => 'required|string|max:60',
            'title' => 'required|string|max:255',
            'titleAs' => 'nullable|string|max:255',
            'summary' => 'required|string|max:2000',
            'publishedAt' => 'nullable|string|max:60',
            'category' => 'required|string|max:60',
            'actionLabel' => 'nullable|string|max:120',
            'actionUrl' => 'nullable|string|max:1000',
            'isPinned' => 'boolean',
        ]);

        $item->update([
            'badge' => $data['badge'],
            'title' => $data['title'],
            'title_as' => $data['titleAs'] ?? $data['title'],
            'summary' => $data['summary'],
            'published_at' => $data['publishedAt'] ?? $item->published_at,
            'category' => $data['category'],
            'action_label' => $data['actionLabel'] ?? null,
            'action_url' => $data['actionUrl'] ?? null,
            'is_pinned' => (bool) ($data['isPinned'] ?? false),
        ]);

        return response()->json(['announcement' => $item]);
    }

    public function destroyAnnouncement(int $id): JsonResponse
    {
        Announcement::findOrFail($id)->delete();
        return response()->json(['deleted' => true]);
    }

    public function storeGallery(Request $request): JsonResponse
    {
        $data = $request->validate([
            'title' => 'required|string|max:255',
            'caption' => 'nullable|string|max:500',
            'category' => 'required|string|max:80',
            'imageUrl' => 'required|string|max:1000',
            'year' => 'nullable|string|max:10',
        ]);

        $item = GalleryItem::create([
            'title' => $data['title'],
            'caption' => $data['caption'] ?? '',
            'category' => $data['category'],
            'image_url' => $data['imageUrl'],
            'year' => $data['year'] ?? date('Y'),
        ]);

        return response()->json(['item' => $item], 201);
    }

    public function updateGallery(Request $request, int $id): JsonResponse
    {
        $item = GalleryItem::findOrFail($id);
        $data = $request->validate([
            'title' => 'required|string|max:255',
            'caption' => 'nullable|string|max:500',
            'category' => 'required|string|max:80',
            'imageUrl' => 'required|string|max:1000',
            'year' => 'nullable|string|max:10',
        ]);

        $item->update([
            'title' => $data['title'],
            'caption' => $data['caption'] ?? '',
            'category' => $data['category'],
            'image_url' => $data['imageUrl'],
            'year' => $data['year'] ?? $item->year,
        ]);

        return response()->json(['item' => $item]);
    }

    public function destroyGallery(int $id): JsonResponse
    {
        GalleryItem::findOrFail($id)->delete();
        return response()->json(['deleted' => true]);
    }

    public function storeDocument(Request $request): JsonResponse
    {
        $data = $request->validate([
            'badge' => 'required|string|max:80',
            'title' => 'required|string|max:255',
            'status' => 'required|string|max:100',
            'description' => 'nullable|string|max:1000',
            'fileUrl' => 'required|string|max:1000',
            'fileType' => 'nullable|string|max:60',
            'updatedAt' => 'nullable|string|max:60',
        ]);

        $doc = DocumentItem::create([
            'badge' => $data['badge'],
            'title' => $data['title'],
            'status' => $data['status'],
            'description' => $data['description'] ?? '',
            'file_url' => $data['fileUrl'],
            'file_type' => $data['fileType'] ?? 'PDF Document',
            'updated_at_label' => $data['updatedAt'] ?? date('F Y'),
        ]);

        return response()->json(['document' => $doc], 201);
    }

    public function updateDocument(Request $request, int $id): JsonResponse
    {
        $doc = DocumentItem::findOrFail($id);
        $data = $request->validate([
            'badge' => 'required|string|max:80',
            'title' => 'required|string|max:255',
            'status' => 'required|string|max:100',
            'description' => 'nullable|string|max:1000',
            'fileUrl' => 'required|string|max:1000',
            'fileType' => 'nullable|string|max:60',
            'updatedAt' => 'nullable|string|max:60',
        ]);

        $doc->update([
            'badge' => $data['badge'],
            'title' => $data['title'],
            'status' => $data['status'],
            'description' => $data['description'] ?? '',
            'file_url' => $data['fileUrl'],
            'file_type' => $data['fileType'] ?? $doc->file_type,
            'updated_at_label' => $data['updatedAt'] ?? $doc->updated_at_label,
        ]);

        return response()->json(['document' => $doc]);
    }

    public function destroyDocument(int $id): JsonResponse
    {
        DocumentItem::findOrFail($id)->delete();
        return response()->json(['deleted' => true]);
    }

    public function updateSettings(Request $request): JsonResponse
    {
        $data = $request->validate([
            'settings' => 'required|array',
        ]);

        foreach ($data['settings'] as $key => $value) {
            SiteSetting::updateOrCreate(
                ['key' => (string) $key],
                ['value' => is_null($value) ? '' : (string) $value],
            );
        }

        return response()->json(['settings' => SiteSetting::pluck('value', 'key')]);
    }

    public function listInquiries(): JsonResponse
    {
        return response()->json([
            'inquiries' => Inquiry::orderByDesc('id')->get(),
        ]);
    }

    public function markInquiryRead(int $id): JsonResponse
    {
        $inq = Inquiry::findOrFail($id);
        $inq->update(['is_read' => true]);
        return response()->json(['inquiry' => $inq]);
    }

    public function destroyInquiry(int $id): JsonResponse
    {
        Inquiry::findOrFail($id)->delete();
        return response()->json(['deleted' => true]);
    }

    private function validateProgramme(Request $request, ?int $ignoreId = null): array
    {
        return $request->validate([
            'title' => 'required|string|max:255',
            'slug' => 'nullable|string|max:255',
            'section' => 'required|in:tv-serials,reality-shows',
            'categoryName' => 'nullable|string|max:120',
            'synopsis' => 'required|string|max:3000',
            'language' => 'nullable|string|max:60',
            'releaseYear' => 'nullable|integer|min:1990|max:2100',
            'airSchedule' => 'nullable|string|max:160',
            'posterUrl' => 'nullable|string|max:1000',
            'youtubePlaylistUrl' => 'nullable|string|max:1000',
            'castList' => 'nullable|array',
            'director' => 'nullable|string|max:160',
            'isFeatured' => 'boolean',
            'isHero' => 'boolean',
            'heroOrder' => 'nullable|integer|min:0|max:100',
            'displayOrder' => 'nullable|integer|min:0|max:10000',
        ]);
    }

    private function uniqueSlug(string $source, ?int $ignoreId = null): string
    {
        $base = Str::slug($source) ?: 'programme';
        $slug = $base;
        $i = 1;
        while (
            Programme::where('slug', $slug)
                ->when($ignoreId, fn ($q) => $q->where('id', '!=', $ignoreId))
                ->exists()
        ) {
            $slug = "{$base}-{$i}";
            $i++;
        }
        return $slug;
    }
}
