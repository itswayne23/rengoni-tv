<?php

use App\Http\Controllers\Api\AdminAuthController;
use App\Http\Controllers\Api\AdminCmsController;
use App\Http\Controllers\Api\PublicController;
use Illuminate\Support\Facades\Route;

// Public corporate broadcaster endpoints
Route::get('/bootstrap', [PublicController::class, 'bootstrap']);
Route::post('/inquiries', [PublicController::class, 'submitInquiry']);

// Admin authentication
Route::post('/admin/login', [AdminAuthController::class, 'login']);

Route::middleware('admin.auth')->prefix('admin')->group(function () {
    Route::get('/me', [AdminAuthController::class, 'me']);
    Route::post('/logout', [AdminAuthController::class, 'logout']);
    Route::post('/upload', [AdminCmsController::class, 'upload']);

    Route::post('/programmes', [AdminCmsController::class, 'storeProgramme']);
    Route::put('/programmes/{id}', [AdminCmsController::class, 'updateProgramme']);
    Route::delete('/programmes/{id}', [AdminCmsController::class, 'destroyProgramme']);

    Route::post('/announcements', [AdminCmsController::class, 'storeAnnouncement']);
    Route::put('/announcements/{id}', [AdminCmsController::class, 'updateAnnouncement']);
    Route::delete('/announcements/{id}', [AdminCmsController::class, 'destroyAnnouncement']);

    Route::post('/gallery', [AdminCmsController::class, 'storeGallery']);
    Route::put('/gallery/{id}', [AdminCmsController::class, 'updateGallery']);
    Route::delete('/gallery/{id}', [AdminCmsController::class, 'destroyGallery']);

    Route::post('/documents', [AdminCmsController::class, 'storeDocument']);
    Route::put('/documents/{id}', [AdminCmsController::class, 'updateDocument']);
    Route::delete('/documents/{id}', [AdminCmsController::class, 'destroyDocument']);

    Route::put('/settings', [AdminCmsController::class, 'updateSettings']);

    Route::get('/inquiries', [AdminCmsController::class, 'listInquiries']);
    Route::patch('/inquiries/{id}/read', [AdminCmsController::class, 'markInquiryRead']);
    Route::delete('/inquiries/{id}', [AdminCmsController::class, 'destroyInquiry']);
});
