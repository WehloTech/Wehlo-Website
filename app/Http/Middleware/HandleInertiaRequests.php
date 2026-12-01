<?php

namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Inertia\Middleware;
use Tighten\Ziggy\Ziggy;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that is loaded on the first page visit.
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determine the current asset version.
     */
    public function version(Request $request): string|null
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            'auth' => [
                'user' => $request->user(),
            ],
            'ziggy' => fn () => [
                ...(new Ziggy)->toArray(),
                'location' => $request->url(),
            ],
            'meta' => [
                'title' => 'WEHLO | Weather & Hydromet Monitoring Philippines',
                'description' => 'WEHLO provides localized weather, environmental, and hydromet monitoring in the Philippines to support preparedness and climate resilience.',
                'canonical' => $request->url(),
                'og_type' => 'website',
                'og_image' => asset('images/metas/thumbnail.webp'),
                'og_image_alt' => 'WEHLO localized weather and hydromet monitoring',
                'robots' => 'index, follow',
            ]
        ];
    }
}
