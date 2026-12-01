<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('banner', function (Blueprint $table) {
            $table->string('image_alt')->nullable()->after('image');
        });

        Schema::table('news', function (Blueprint $table) {
            $table->string('image_alt')->nullable()->after('image');
        });

        Schema::table('case_study', function (Blueprint $table) {
            $table->string('image_alt')->nullable()->after('image');
        });
    }

    public function down(): void
    {
        Schema::table('banner', function (Blueprint $table) {
            $table->dropColumn('image_alt');
        });

        Schema::table('news', function (Blueprint $table) {
            $table->dropColumn('image_alt');
        });

        Schema::table('case_study', function (Blueprint $table) {
            $table->dropColumn('image_alt');
        });
    }
};
