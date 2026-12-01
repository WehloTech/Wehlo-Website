<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class QuotationRequest extends Model
{
    protected $fillable = [
        'items',
        'procurement',
        'location',
        'name',
        'position',
        'organization',
        'email',
        'phone',
        'notes',
        'email_status',
    ];

    protected $casts = [
        'items' => 'array',
    ];
}
