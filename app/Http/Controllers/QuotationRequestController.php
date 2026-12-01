<?php

namespace App\Http\Controllers;

use App\Mail\QuotationRequested;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Throwable;

class QuotationRequestController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        // Honeypot: real visitors never see or fill this field.
        if (filled($request->input('website'))) {
            return response()->json(['message' => 'Quotation request sent.']);
        }

        $data = $request->validate([
            'items' => 'required|array|min:1|max:10',
            'items.*.name' => 'required|string|max:100',
            'items.*.quantity' => 'required|integer|min:1|max:99',
            'procurement' => 'required|string|max:100',
            'location' => 'nullable|string|max:120',
            'name' => 'required|string|max:120',
            'position' => 'nullable|string|max:120',
            'organization' => 'required|string|max:160',
            'email' => 'required|email|max:160',
            'phone' => 'nullable|string|max:40',
            'notes' => 'nullable|string|max:2000',
            'agree' => 'accepted',
        ]);

        // Optional fields may be omitted entirely; give the email template a value for each.
        $data += array_fill_keys(['location', 'position', 'phone', 'notes'], null);

        try {
            Mail::to(config('inquiries.to'))
                ->cc(config('inquiries.cc'))
                ->send(new QuotationRequested($data));
        } catch (Throwable $e) {
            Log::error('Quotation request email failed', ['error' => $e->getMessage()]);

            return response()->json([
                'message' => 'We could not send your request right now. Please try again in a few minutes.',
            ], 502);
        }

        return response()->json(['message' => 'Quotation request sent.']);
    }
}
