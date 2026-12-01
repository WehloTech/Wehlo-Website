<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <title>Request for Quotation</title>
</head>
<body style="margin:0;padding:24px;background:#f8fafc;font-family:Arial,Helvetica,sans-serif;color:#0f172a;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;">
        <tr>
            <td style="padding:24px 28px;border-bottom:1px solid #e2e8f0;">
                <h1 style="margin:0;font-size:20px;color:#1d4ed8;">New quotation request</h1>
                <p style="margin:6px 0 0;font-size:14px;color:#475569;">Submitted from wehlo.net/weather-stations</p>
            </td>
        </tr>
        <tr>
            <td style="padding:20px 28px;">
                <h2 style="margin:0 0 10px;font-size:15px;">Requested stations</h2>
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:14px;">
                    @foreach ($quote['items'] as $item)
                        <tr>
                            <td style="padding:6px 0;border-bottom:1px solid #f1f5f9;">{{ $item['name'] }}</td>
                            <td style="padding:6px 0;border-bottom:1px solid #f1f5f9;text-align:right;font-weight:bold;">&times; {{ $item['quantity'] }}</td>
                        </tr>
                    @endforeach
                </table>

                <h2 style="margin:22px 0 10px;font-size:15px;">Project</h2>
                <p style="margin:0 0 4px;font-size:14px;"><strong>Procurement / funding:</strong> {{ $quote['procurement'] }}</p>
                <p style="margin:0;font-size:14px;"><strong>Project location:</strong> {{ $quote['location'] ?: 'Not specified' }}</p>

                <h2 style="margin:22px 0 10px;font-size:15px;">Contact</h2>
                <p style="margin:0 0 4px;font-size:14px;"><strong>Name:</strong> {{ $quote['name'] }}</p>
                <p style="margin:0 0 4px;font-size:14px;"><strong>Position:</strong> {{ $quote['position'] ?: 'Not specified' }}</p>
                <p style="margin:0 0 4px;font-size:14px;"><strong>Organization:</strong> {{ $quote['organization'] }}</p>
                <p style="margin:0 0 4px;font-size:14px;"><strong>Email:</strong> {{ $quote['email'] }}</p>
                <p style="margin:0;font-size:14px;"><strong>Contact number:</strong> {{ $quote['phone'] ?: 'Not specified' }}</p>

                @if (!empty($quote['notes']))
                    <h2 style="margin:22px 0 10px;font-size:15px;">Additional details</h2>
                    <p style="margin:0;font-size:14px;white-space:pre-line;">{{ $quote['notes'] }}</p>
                @endif
            </td>
        </tr>
        <tr>
            <td style="padding:16px 28px;border-top:1px solid #e2e8f0;font-size:12px;color:#64748b;">
                The requester agreed to be contacted about this quotation. Reply to this email to respond to them directly.
            </td>
        </tr>
    </table>
</body>
</html>
