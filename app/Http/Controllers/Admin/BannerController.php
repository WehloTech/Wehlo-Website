<?php

namespace App\Http\Controllers\Admin;

use Inertia\Inertia;
use App\Models\Banner;
use App\Support\PublicImageOptimizer;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;

class BannerController extends Controller
{
    public function index()
    {

        return Inertia::render('Admin/Banner/Index');
    }

    public function getBanners()
    {
        $banners = Banner::orderBy('created_at', 'desc')->get();

        return response()->json([
            'data' => $banners
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/Banner/Create');
    }


    public function store(Request $request, PublicImageOptimizer $imageOptimizer)
    {
        $validated = $request->validate([
            'title' => 'nullable|string',
            'description' => 'nullable|string',
            'image_alt' => 'required|string|max:255',
            'image' => 'required|image|max:10240'
        ]);

        $validated['title'] = $validated['title'] ?? '.';
        $validated['description'] = $validated['description'] ?? '<p>.</p>';

        $validated['image'] = $imageOptimizer->store($request->file('image'));

        Banner::create($validated);

        return redirect()->route('banner.index')->with('success', 'Banner created successfully');
    }

    public function edit(Banner $banner)
    {

        return Inertia::render('Admin/Banner/Edit', compact('banner'));
    }

    public function update(Request $request, $id, PublicImageOptimizer $imageOptimizer)
    {
        $validated = $request->validate([
            'title' => 'nullable|string',
            'description' => 'nullable|string',
            'image_alt' => $request->hasFile('image')
                ? 'required|string|max:255'
                : 'nullable|string|max:255',
            'image' => 'nullable|image|max:10240'
        ]);

        $banner = Banner::findOrFail($id);
        $oldImage = $banner->image;

        if ($request->hasFile('image')) {
            $validated['image'] = $imageOptimizer->store($request->file('image'));
        } else {
            unset($validated['image']);
        }

        $banner->update($validated);

        if ($request->hasFile('image') && $oldImage && file_exists(public_path($oldImage))) {
            unlink(public_path($oldImage));
        }

        return redirect()->route('banner.index')->with('success', 'Banner updated successfully.');
    }

    public function destroy($id)
    {
        $banner = Banner::findOrFail($id);
        $banner->delete();

        return response()->json(['message' => 'Banner deleted successfully']);
    }
}
