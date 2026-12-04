<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Announcement extends Model
{
    protected $fillable = [
        'badge',
        'title',
        'title_as',
        'summary',
        'published_at',
        'category',
        'action_label',
        'action_url',
        'is_pinned',
    ];

    protected $casts = [
        'is_pinned' => 'boolean',
    ];
}
