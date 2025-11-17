<?php

use App\Http\Controllers\PlaceController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ImageController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/
Route::post('/upload', [ImageController::class, 'store']);
Route::get('/upload', [ImageController::class, 'index']);
Route::delete('/images/{type}/{filename}', [ImageController::class, 'destroyImage']);
Route::get('/images', [ImageController::class, 'index']);

Route::post('/uploadPlace', [PlaceController::class, 'store']);
Route::get('/uploadPlace', [PlaceController::class, 'index']);
Route::delete('/place-images/{type}/{filename}', [PlaceController::class, 'destroyImage']);
Route::get('/place-images', [PlaceController::class, 'index']);