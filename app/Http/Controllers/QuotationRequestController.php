<?php

namespace App\Http\Controllers;

use App\Mail\QuotationRequested;
use App\Models\QuotationRequest;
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

        // Log the request first so it shows in the admin even if the email fails.
        $record = QuotationRequest::create(collect($data)->except('agree')->all());

        try {
            Mail::to(config('inquiries.to'))
                ->cc(config('inquiries.cc'))
                ->send(new QuotationRequested($data));
            $record->update(['email_status' => 'sent']);
        } catch (Throwable $e) {
            $record->update(['email_status' => 'failed']);
            Log::error('Quotation request email failed', [
                'quotation_request_id' => $record->id,
                'error' => $e->getMessage(),
            ]);
        }

        return response()->json(['message' => 'Quotation request sent.']);
    }
}
