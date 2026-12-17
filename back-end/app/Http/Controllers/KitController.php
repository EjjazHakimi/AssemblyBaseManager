<?php

namespace App\Http\Controllers;

use App\Models\Kit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;

class KitController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Kit::latest()->get();
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'userID' => 'required|integer|exists:users,userID',
            'kitName' => 'required|string|max:255',
            'kitClass' => 'required|string|in:' . implode(',', [Kit::CLASS_HG, Kit::CLASS_MG, Kit::CLASS_RG]),
            'kitImagePath' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:5120'
        ]);

        $imagePath = null;

        if($request->hasFile('kitImagePath')) {
            $imagePath = $request->file('kitImagePath')->store('kits', 'public');
            $validated['kitImagePath'] = $imagePath;
        }

        try {
            DB::beginTransaction();
            $kit = Kit::create($validated);
            DB::commit();

            return response()->json($kit, 201);
        } catch (\Exception $e) {
            DB::rollBack();
            if ($imagePath) {
                Storage::disk('public')->delete($imagePath);
            }
            throw $e;
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $kit = Kit::findOrFail($id);
        return response()->json($kit, 200);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $kit = Kit::findOrFail($id);

        $validated = $request->validate([
            'userID' => 'sometimes|required|integer|exists:users,userID',
            'kitName' => 'sometimes|required|string|max:255',
            'kitClass' => 'sometimes|required|string|in:' . implode(',', [Kit::CLASS_HG, Kit::CLASS_MG, Kit::CLASS_RG]),
            'kitImagePath' => 'sometimes|nullable|image|mimes:jpg,jpeg,png,webp|max:5120',
        ]);

        $newImagePath = null;
        $oldImagePath = $kit->kitImagePath;

        if ($request->hasFile('kitImagePath')) {
            $newImagePath = $request->file('kitImagePath')->store('kits', 'public');
            $validated['kitImagePath'] = $newImagePath;
        } else {
            unset($validated['kitImagePath']);
        }

        try {
            DB::beginTransaction();
            $kit->update($validated);
            DB::commit();

            if ($newImagePath && $oldImagePath && $newImagePath !== $oldImagePath) {
                Storage::disk('public')->delete($oldImagePath);
            }

            return response()->json($kit, 200);
        } catch (\Exception $e) {
            DB::rollBack();

            if ($newImagePath) {
                Storage::disk('public')->delete($newImagePath);
            }

            throw $e;
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $kit = Kit::findOrFail($id);

        $imagePath = $kit->kitImagePath;

        try {
            DB::beginTransaction();
            $kit->delete();
            DB::commit();

            if ($imagePath) {
                Storage::disk('public')->delete($imagePath);
            }

            return response()->json(null, 204);
        } catch (\Exception $e) {
            DB::rollBack();
            throw $e;
        }
    }
}
