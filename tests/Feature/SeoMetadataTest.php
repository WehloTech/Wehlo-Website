<?php

use App\Models\Banner;
use App\Models\News;
use App\Support\PublicImageOptimizer;
use App\Models\User;
use Illuminate\Http\UploadedFile;
use Inertia\Testing\AssertableInertia as Assert;

it('provides article metadata, structured data, and CMS image alt text', function () {
    $news = News::create([
        'title' => 'Localized Flood Monitoring',
        'location' => 'Marikina City',
        'date_implemented' => '2026-01-15',
        'image' => '/images/uploads/wehlo-blog1.png',
        'image_alt' => 'WEHLO river-level monitoring station',
        'description' => '<p>Real-time river monitoring for community preparedness.</p>',
        'slug' => 'localized-flood-monitoring',
    ]);

    $this->get(route('blogs_details', ['slug' => $news->slug]))
        ->assertInertia(fn (Assert $page) => $page
            ->component('BlogsDetails')
            ->where('news.image_alt', $news->image_alt)
            ->where('news.image_webp', '/images/uploads/wehlo-blog1.webp')
            ->where('meta.og_image_alt', $news->image_alt)
            ->where('meta.og_image', asset('/images/uploads/wehlo-blog1.webp'))
            ->where('meta.structured_data.@context', 'https://schema.org')
            ->where('meta.structured_data.@graph.0.@type', 'Organization')
            ->where('meta.structured_data.@graph.3.@type', 'BlogPosting'))
        ->assertSee('application/ld+json')
        ->assertSee('"@type":"BlogPosting"', false);
});

it('resizes uploaded images and stores them as WebP', function () {
    $imagePath = null;

    try {
        $imagePath = app(PublicImageOptimizer::class)->store(
            UploadedFile::fake()->image('banner.jpg', 2400, 1200)
        );

        $dimensions = getimagesize(public_path(ltrim($imagePath, '/')));

        expect($imagePath)->toEndWith('.webp')
            ->and($dimensions[0])->toBe(1920)
            ->and($dimensions[1])->toBe(960);
    } finally {
        if ($imagePath && file_exists(public_path(ltrim($imagePath, '/')))) {
            unlink(public_path(ltrim($imagePath, '/')));
        }
    }
});

it('stores CMS banner uploads as WebP and persists their alt text', function () {
    $imagePath = null;

    try {
        $response = $this->actingAs(User::factory()->create())
            ->post(route('banner.store'), [
                'title' => 'Homepage banner',
                'description' => '<p>Weather monitoring</p>',
                'image_alt' => 'WEHLO weather monitoring station',
                'image' => UploadedFile::fake()->image('banner.jpg', 1600, 900),
            ]);

        $response->assertRedirect(route('banner.index'));

        $banner = Banner::where('title', 'Homepage banner')->firstOrFail();
        $imagePath = public_path(ltrim($banner->image, '/'));

        expect($banner->image)->toEndWith('.webp')
            ->and($banner->image_alt)->toBe('WEHLO weather monitoring station')
            ->and(file_exists($imagePath))->toBeTrue();
    } finally {
        if ($imagePath && file_exists($imagePath)) {
            unlink($imagePath);
        }
    }
});
