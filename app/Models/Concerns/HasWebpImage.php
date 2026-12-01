<?php

namespace App\Models\Concerns;

trait HasWebpImage
{
    protected function initializeHasWebpImage(): void
    {
        $this->append('image_webp');
    }

    public function getImageWebpAttribute(): ?string
    {
        $image = $this->attributes['image'] ?? null;

        if (!$image || preg_match('/^https?:\/\//i', $image)) {
            return null;
        }

        $webpImage = preg_replace('/\.(?:jpe?g|png)$/i', '.webp', $image);

        if (!$webpImage || !file_exists(public_path(ltrim($webpImage, '/\\')))) {
            return null;
        }

        return $webpImage;
    }
}
