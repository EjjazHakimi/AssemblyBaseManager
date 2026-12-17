<?php

use App\Http\Controllers\KitController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;

Route::apiResource('users', UserController::class);
Route::apiResource('kits', KitController::class);
