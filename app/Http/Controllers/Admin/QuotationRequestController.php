<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\QuotationRequest;
use Illuminate\Http\JsonResponse;
use Inertia\Inertia;
use Inertia\Response;

class QuotationRequestController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/QuotationRequests/Index');
    }

    public function getQuotationRequests(): JsonResponse
    {
        return response()->json([
            'data' => QuotationRequest::latest()->get(),
        ]);
    }

    public function destroy(QuotationRequest $quotationRequest): JsonResponse
    {
        $quotationRequest->delete();

        return response()->json(['message' => 'Quotation request deleted successfully']);
    }
}
