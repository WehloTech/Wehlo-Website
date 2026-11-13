<?php

namespace App\Support;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;
use RuntimeException;

class PublicImageOptimizer
{
    private const MAX_DIMENSION = 1920;
    private const WEBP_QUALITY = 82;

    public function store(UploadedFile $upload): string
    {
        $directory = public_path('images/uploads');

        if (!is_dir($directory) && !mkdir($directory, 0755, true) && !is_dir($directory)) {
            throw new RuntimeException('Unable to create the public image upload directory.');
        }

        if ($upload->getMimeType() === 'image/gif') {
            $filename = Str::uuid() . '.gif';
            $upload->move($directory, $filename);

            return '/images/uploads/' . $filename;
        }

        if (!function_exists('imagewebp')) {
            throw new RuntimeException('GD with WebP support is required to optimize uploaded images.');
        }

        $contents = file_get_contents($upload->getRealPath());
        $imageInfo = $contents === false ? false : getimagesizefromstring($contents);

        if ($imageInfo === false) {
            throw ValidationException::withMessages([
                'image' => 'The uploaded image could not be processed.',
            ]);
        }

        [$width, $height] = $imageInfo;

        if ($width * $height > 50000000) {
            throw ValidationException::withMessages([
                'image' => 'The uploaded image dimensions are too large to process.',
            ]);
        }

        $source = imagecreatefromstring($contents);

        if ($source === false) {
            throw ValidationException::withMessages([
                'image' => 'The uploaded image could not be processed.',
            ]);
        }

        $optimized = $source;
        $filename = Str::uuid() . '.webp';
        $destination = $directory . DIRECTORY_SEPARATOR . $filename;

        try {
            $scale = min(1, self::MAX_DIMENSION / max($width, $height));

            if ($scale < 1) {
                $optimizedWidth = max(1, (int) round($width * $scale));
                $optimizedHeight = max(1, (int) round($height * $scale));
                $optimized = imagecreatetruecolor($optimizedWidth, $optimizedHeight);

                if ($optimized === false) {
                    throw new RuntimeException('Unable to allocate memory for image optimization.');
                }

                imagealphablending($optimized, false);
                imagesavealpha($optimized, true);
                $transparent = imagecolorallocatealpha($optimized, 0, 0, 0, 127);
                imagefilledrectangle($optimized, 0, 0, $optimizedWidth, $optimizedHeight, $transparent);

                if (!imagecopyresampled(
                    $optimized,
                    $source,
                    0,
                    0,
                    0,
                    0,
                    $optimizedWidth,
                    $optimizedHeight,
                    $width,
                    $height
                )) {
                    throw new RuntimeException('Unable to resize the uploaded image.');
                }
            } else {
                imagealphablending($source, false);
                imagesavealpha($source, true);
            }

            if (!imagewebp($optimized, $destination, self::WEBP_QUALITY)) {
                throw new RuntimeException('Unable to encode the uploaded image as WebP.');
            }

            return '/images/uploads/' . $filename;
        } catch (\Throwable $exception) {
            if (file_exists($destination)) {
                unlink($destination);
            }

            throw $exception;
        } finally {
            if ($optimized !== false && $optimized !== $source) {
                imagedestroy($optimized);
            }

            imagedestroy($source);
        }
    }
}
