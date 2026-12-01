<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('quotation_requests', function (Blueprint $table) {
            $table->id();
            $table->json('items');
            $table->string('procurement');
            $table->string('location')->nullable();
            $table->string('name');
            $table->string('position')->nullable();
            $table->string('organization');
            $table->string('email');
            $table->string('phone')->nullable();
            $table->text('notes')->nullable();
            // "sent" or "failed", so requests are never lost when SMTP is down.
            $table->string('email_status')->default('pending');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('quotation_requests');
    }
};
