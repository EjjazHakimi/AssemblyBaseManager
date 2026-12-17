<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Kit extends Model
{
    protected $table = 'kits';
    protected $primaryKey = 'kitID';

    const CLASS_HG = 'High Grade';
    const CLASS_MG = 'Master Grade';
    const CLASS_RG = 'Real Grade';

    protected $fillable = [
        'userID',
        'kitName',
        'kitClass',
        'kitImagePath',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class, 'userID', 'userID');
    }
}
