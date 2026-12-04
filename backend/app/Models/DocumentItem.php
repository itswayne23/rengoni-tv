<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class DocumentItem extends Model
{
    protected $table = 'documents';

    protected $fillable = [
        'badge',
        'title',
        'status',
        'description',
        'file_url',
        'file_type',
        'updated_at_label',
    ];
}
