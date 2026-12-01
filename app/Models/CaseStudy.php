<?php

namespace App\Models;

use App\Models\Concerns\HasWebpImage;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class CaseStudy extends Model
{
    use HasFactory;
    use HasWebpImage;

    protected $table = 'case_study';

    protected $fillable = [
        'title',
        'location',
        'date_implemented',
        'partner',
        'duration',
        'image',
        'image_alt',
        'description'
    ];
}
