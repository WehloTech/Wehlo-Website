<?php

use Inertia\Inertia;
use Illuminate\Support\Facades\Route;
use Illuminate\Foundation\Application;
use App\Http\Controllers\PageController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\QuotationRequestController;
use App\Http\Controllers\Admin\NewsController;
use App\Http\Controllers\Admin\BannerController;
use App\Http\Controllers\Admin\CategoryController;
use App\Http\Controllers\Admin\CaseStudyController;
use App\Http\Controllers\Admin\ContactUsController;
use App\Http\Controllers\Admin\NewsletterController;
use App\Http\Controllers\Admin\QuotationRequestController as AdminQuotationRequestController;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/


Route::get('/', [PageController::class, 'homepage'])->name('homepage');
Route::get('/about_us', [PageController::class, 'about_us'])->name('about_us');
Route::get('/contact_us', [PageController::class, 'contact_us'])->name('contact_us');
Route::get('/cases', [PageController::class, 'cases'])->name('cases');
Route::get('/cases_details/{id}', [PageController::class, 'cases_details'])->name('cases_details');
Route::get('/blogs', [PageController::class, 'blogs'])->name('blogs');
Route::get('/blogs_details/{slug}', [PageController::class, 'blogs_details'])->name('blogs_details');
Route::get('/platform', [PageController::class, 'platform'])->name('platform');
Route::get('/weather-stations', [PageController::class, 'weather_stations'])->name('weather_stations');
Route::get('/dashboards', [PageController::class, 'dashboards'])->name('platform.dashboard');
Route::get('/sitemap.xml',[PageController::class,'sitemap'])->name('sitemap');

Route::get('/banners/data', [BannerController::class, 'getBanners'])->name('banners.data');
Route::get('/category/data', [CategoryController::class, 'getCategory'])->name('category.data');
Route::get('/case_study/data', [CaseStudyController::class, 'getCaseStudy'])->name('case_study.data');
Route::get('/news/data', [NewsController::class, 'getNews'])->name('news.data');
Route::post('/contact/store', [ContactUsController::class, 'storeContact'])->name('store.contacts');
Route::post('/newsletter/store', [NewsletterController::class, 'storeNewsletter'])->name('store.newsletter');
Route::post('/quotation-request', [QuotationRequestController::class, 'store'])
    ->middleware('throttle:5,1')
    ->name('quotation.request');



Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::redirect('/admin', '/admin/banner');

Route::middleware('auth')->prefix('admin')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    // Visitor submissions (personal data) are admin-only. Keep these above the
    // resource routes so "data" isn't matched as a record id.
    Route::get('/contacts/data', [ContactUsController::class, 'getContacts'])->name('contacts.data');
    Route::get('/newsletter/data', [NewsletterController::class, 'getNewsletter'])->name('newsletter.data');
    Route::get('/quotation-requests/data', [AdminQuotationRequestController::class, 'getQuotationRequests'])->name('quotation-requests.data');

    Route::resource('/contacts', ContactUsController::class)->except('store');
    Route::resource('/quotation-requests', AdminQuotationRequestController::class)->only(['index', 'destroy']);
    Route::resource('/newsletter', NewsletterController::class)->except('store');
    Route::resource('/banner', BannerController::class);
    Route::resource('/category', CategoryController::class);
    Route::resource('/case_study', CaseStudyController::class);
    Route::resource('/news', NewsController::class);
});

require __DIR__ . '/auth.php';
