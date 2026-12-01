<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">

<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <link rel="icon" href="{{ asset('images/metas/favicon.ico') }}" type="image/x-icon" />
    <link rel="apple-touch-icon" sizes="180x180" href="{{ asset('images/metas/apple-touch-icon.png') }}" />
    <link rel="icon" type="image/png" sizes="32x32" href="{{ asset('images/metas/favicon-32x32.png') }}" />
    <link rel="icon" type="image/png" sizes="16x16" href="{{ asset('images/metas/favicon-16x16.png') }}" />
    <link rel="icon" type="image/png" sizes="192x192"
        href="{{ asset('images/metas/android-chrome-192x192.png') }}" />
    <link rel="icon" type="image/png" sizes="512x512"
        href="{{ asset('images/metas/android-chrome-512x512.png') }}" />
    <link rel="manifest" href="{{ asset('images/metas/site.webmanifest') }}">


    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link
    href="https://fonts.googleapis.com/css2?family=Golos+Text:wght@400..900&display=swap"
        rel="stylesheet">
    <!-- Fonts -->
    <link rel="preconnect" href="https://fonts.bunny.net">
    <link href="https://fonts.bunny.net/css?family=figtree:400,500,600&display=swap" rel="stylesheet" />
    @if (request()->is('admin*') || request()->is('dashboard*'))
        <script src="https://cdn.ckeditor.com/ckeditor5/34.2.0/super-build/ckeditor.js"></script>
    @endif

    <!-- Scripts -->
    @routes
    @viteReactRefresh
    @vite(['resources/js/app.jsx', "resources/js/Pages/{$page['component']}.jsx"])
    @inertiaHead

    @if (empty($__inertiaSsrResponse))
        @php
            $meta = $page['props']['meta'];
        @endphp

        <title inertia>{{ $meta['title'] }}</title>
        <meta inertia="description" name="description" content="{{ $meta['description'] }}">
        <meta inertia="robots" name="robots" content="{{ $meta['robots'] }}">
        <link inertia="canonical" rel="canonical" href="{{ $meta['canonical'] }}">

        <meta inertia="og:title" property="og:title" content="{{ $meta['title'] }}">
        <meta inertia="og:description" property="og:description" content="{{ $meta['description'] }}">
        <meta inertia="og:url" property="og:url" content="{{ $meta['canonical'] }}">
        <meta inertia="og:type" property="og:type" content="{{ $meta['og_type'] }}">
        <meta inertia="og:image" property="og:image" content="{{ $meta['og_image'] }}">
        <meta inertia="og:image:alt" property="og:image:alt" content="{{ $meta['og_image_alt'] }}">

        <meta inertia="twitter:card" name="twitter:card" content="summary_large_image">
        <meta inertia="twitter:title" name="twitter:title" content="{{ $meta['title'] }}">
        <meta inertia="twitter:description" name="twitter:description" content="{{ $meta['description'] }}">
        <meta inertia="twitter:image" name="twitter:image" content="{{ $meta['og_image'] }}">
        <meta inertia="twitter:image:alt" name="twitter:image:alt" content="{{ $meta['og_image_alt'] }}">
        @if (!empty($meta['structured_data']))
            <script type="application/ld+json" inertia="structured-data">
                {!! json_encode($meta['structured_data'], JSON_HEX_TAG | JSON_HEX_APOS | JSON_HEX_AMP | JSON_HEX_QUOT) !!}
            </script>
        @endif
    @endif

    <meta property="og:site_name" content="WEHLO">
    <meta property="og:locale" content="en_US">
</head>

<body class="font-sans antialiased golos-text">
    @inertia
</body>

<style>
    .golos-text {
        font-family: "Golos Text", sans-serif;
        font-style: normal;
    }
</style>

</html>
