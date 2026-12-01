<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PengaturanSanggar extends Model
{
    protected $table = 'pengaturan_sanggar';

    protected $fillable = ['informasi'];

    protected function casts(): array
    {
        return ['informasi' => 'array'];
    }
}
