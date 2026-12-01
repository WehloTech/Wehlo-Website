<?php

namespace App\Models;

use App\Models\Concerns\HasWebpImage;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Banner extends Model
{
    use HasFactory;
    use HasWebpImage;

    protected $table = 'banner';

    protected $fillable = [
        'title',
        'description',
        'image',
        'image_alt',
        'cta_primary_text',
        'cta_primary_link',
        'cta_secondary_text',
        'cta_secondary_link',
        'show_gradient'
    ];
}
