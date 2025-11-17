<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;

class ImageController extends Controller
{
    public function store(Request $request)
    {
        if ($request->hasFile('image')) {
            $type = $request->input('type', 'normal'); // favorite or normal pic?

            // Save to public/uploads/{type}/
            $directory = public_path("uploads/{$type}");
            if (!file_exists($directory)) {
                mkdir($directory, 0777, true);
            }

            $file = $request->file('image');
            $filename = time() . '_' . $file->getClientOriginalName();
            $file->move($directory, $filename);

            $url = asset("uploads/{$type}/{$filename}");

            return response()->json([
                'message' => 'Image uploaded successfully',
                'url' => $url
            ], 200);
        }

        return response()->json(['error' => 'No image uploaded'], 400);
    }

    public function index(Request $request)
    {
        $type = $request->query('type', 'normal');
        $path = public_path("uploads/{$type}");
        $directory = public_path("uploads/{$type}");

        if (!file_exists($path)) {
            return response()->json([]);
        }

        $files = glob($path . '/*.*');

        $urls = Cache::remember(
            "images_{$type}",
            60,
            function () use ($type, $directory) {
                $files = glob("{$directory}/*.*");
                return array_map(
                    fn($file) => asset("uploads/{$type}/" . basename($file)),
                    $files
                );
            }
        );
        $urls = array_map(
            function ($file) use ($type) {
                return asset("uploads/{$type}/" . basename($file));
            },
            $files
        );

        return response()->json($urls);
    }
    public function destroyImage($type, $filename)
    {
        $filePath = public_path("uploads/{$type}/{$filename}");

        if (file_exists($filePath)) {
            unlink($filePath);
            return response(["message" => "Image deleted"], 200);
        }
        return response()->json(['error' => 'File path not found'], 404);
    }
}
