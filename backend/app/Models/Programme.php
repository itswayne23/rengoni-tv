<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Programme extends Model
{
    protected $fillable = [
        'title',
        'slug',
        'section',
        'section_label',
        'category_name',
        'synopsis',
        'language',
        'release_year',
        'air_schedule',
        'poster_url',
        'youtube_playlist_url',
        'cast_list',
        'director',
        'is_featured',
        'is_hero',
        'hero_order',
        'display_order',
    ];

    protected $casts = [
        'cast_list' => 'array',
        'is_featured' => 'boolean',
        'is_hero' => 'boolean',
        'release_year' => 'integer',
        'hero_order' => 'integer',
        'display_order' => 'integer',
    ];
}
