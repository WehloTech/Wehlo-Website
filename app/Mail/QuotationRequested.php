<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Address;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class QuotationRequested extends Mailable
{
    use Queueable, SerializesModels;

    /**
     * @param  array<string, mixed>  $quote  Validated request data.
     */
    public function __construct(public array $quote)
    {
    }

    public function envelope(): Envelope
    {
        $units = collect($this->quote['items'])->sum('quantity');

        return new Envelope(
            replyTo: [new Address($this->quote['email'], $this->quote['name'])],
            subject: sprintf(
                'Request for Quotation: WEHLO Automated Weather Stations (%d unit%s) - %s',
                $units,
                $units === 1 ? '' : 's',
                $this->quote['organization']
            ),
        );
    }

    public function content(): Content
    {
        return new Content(
            view: 'emails.quotation-request',
            with: ['quote' => $this->quote],
        );
    }
}
