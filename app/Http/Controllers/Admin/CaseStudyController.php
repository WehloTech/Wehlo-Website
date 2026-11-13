<?php

namespace App\Http\Controllers\Admin;

use Inertia\Inertia;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use App\Models\CaseStudy;
use App\Support\PublicImageOptimizer;

class CaseStudyController extends Controller
{
    public function index()
    {

        return Inertia::render('Admin/CaseStudy/Index');
    }

    public function getCaseStudy()
    {
        $case_study = CaseStudy::orderBy('date_implemented', 'desc')->get();

        return response()->json([
            'data' => $case_study
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/CaseStudy/Create');
    }


    public function store(Request $request, PublicImageOptimizer $imageOptimizer)
    {
        $validated = $request->validate([
            'title' => 'required|string',
            'location' => 'required|string',
            'date_implemented' => 'required|date',
            'partner' => 'required|string',
            'duration' => 'required|string',
            'description' => 'required|string',
            'image_alt' => 'required|string|max:255',
            'image' => 'required|image|mimes:jpeg,png,jpg,gif,webp|max:10240'
        ]);

        $validated['image'] = $imageOptimizer->store($request->file('image'));

        CaseStudy::create($validated);

        return redirect()->route('case_study.index')->with('success', 'Case Study created successfully');
    }

    public function edit(CaseStudy $case_study)
    {

        return Inertia::render('Admin/CaseStudy/Edit', compact('case_study'));
    }

    public function update(Request $request, $id, PublicImageOptimizer $imageOptimizer)
    {
        $validated = $request->validate([
            'title' => 'required|string',
            'location' => 'required|string',
            'date_implemented' => 'required|date',
            'partner' => 'required|string',
            'duration' => 'required|string',
            'description' => 'required|string',
            'image_alt' => $request->hasFile('image')
                ? 'required|string|max:255'
                : 'nullable|string|max:255',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:10240'
        ]);

        $case_study = CaseStudy::findOrFail($id);
        $oldImage = $case_study->image;

        if ($request->hasFile('image')) {
            $validated['image'] = $imageOptimizer->store($request->file('image'));
        } else {
            unset($validated['image']);
        }

        $case_study->update($validated);

        if ($request->hasFile('image') && $oldImage && file_exists(public_path($oldImage))) {
            unlink(public_path($oldImage));
        }

        return redirect()->route('case_study.index')->with('success', 'Case Study updated successfully.');
    }

    public function destroy($id)
    {
        $case_study = CaseStudy::findOrFail($id);
        $case_study->delete();

        return response()->json(['message' => 'Case Study deleted successfully']);
    }
}
