<?php

namespace App\Http\Controllers\Admin;

use App\Models\News;
use Inertia\Inertia;
use App\Models\Category;
use App\Models\NewsCategory;
use App\Support\PublicImageOptimizer;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use Illuminate\Support\Str;

class NewsController extends Controller
{
    public function index()
    {

        return Inertia::render('Admin/News/Index');
    }

    public function getNews()
    {
        $news = News::orderBy('date_implemented', 'desc')->get();

        return response()->json([
            'data' => $news
        ]);
    }

    public function create()
    {
        $categories = Category::all();

        return Inertia::render('Admin/News/Create', ['categories' => $categories]);
    }


    public function store(Request $request, PublicImageOptimizer $imageOptimizer)
    {
        $validated = $request->validate([
            'title' => 'required|string',
            'location' => 'required|string',
            'date_implemented' => 'required|date',
            'description' => 'required|string',
            'image_alt' => $request->hasFile('image')
                ? 'required|string|max:255'
                : 'nullable|string|max:255',
            'image' => 'nullable|image|max:10240',
            'categories' => 'array|required',
            'categories.*' => 'exists:category,id',
        ]);

        if ($request->hasFile('image')) {
            $validated['image'] = $imageOptimizer->store($request->file('image'));
        }

        // Add slug to validated
        $validated['slug'] = Str::slug($validated['title'] ?? 'untitled');

        // Create record
        $news = News::create($validated);

        // Save categories
        foreach ($validated['categories'] as $catId) {
            NewsCategory::create([
                'news_id' => $news->id,
                'category_id' => $catId,
            ]);
        }

        return redirect()->route('news.index')->with('success', 'News created successfully');
    }

    public function edit(News $news)
    {
        $categories = Category::all();
        $selectedCategories = $news->categories->pluck('id')->toArray(); // Changed from 'category' to 'categories'

        return Inertia::render('Admin/News/Edit', [
            'news' => [
                ...$news->toArray(),
                'selected_categories' => $selectedCategories,
            ],
            'categories' => $categories,
        ]);
    }

    public function update(Request $request, $id, PublicImageOptimizer $imageOptimizer)
    {
        $validated = $request->validate([
            'title' => 'required|string',
            'location' => 'required|string',
            'date_implemented' => 'required|date',
            'description' => 'required|string',
            'image_alt' => $request->hasFile('image')
                ? 'required|string|max:255'
                : 'nullable|string|max:255',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:10240',
            'categories' => 'array|required',
            'categories.*' => 'exists:category,id',
        ]);

        $news = News::findOrFail($id);
        $oldImage = $news->image;

        if ($request->hasFile('image')) {
            $validated['image'] = $imageOptimizer->store($request->file('image'));
        } else {
            unset($validated['image']);
        }

        $validated['slug'] = Str::slug($validated['title'] ?? 'untitled');

        $news->update($validated);

        if ($request->hasFile('image') && $oldImage && file_exists(public_path($oldImage))) {
            unlink(public_path($oldImage));
        }

        // Delete old categories
        NewsCategory::where('news_id', $news->id)->delete();

        // Save new categories
        foreach ($validated['categories'] as $catId) {
            NewsCategory::create([
                'news_id' => $news->id,
                'category_id' => $catId,
            ]);
        }

        return redirect()->route('news.index')->with('success', 'News updated successfully.');
    }

    public function destroy($id)
    {
        $news = News::findOrFail($id);
        $news->delete();

        return response()->json(['message' => 'News deleted successfully']);
    }
}
