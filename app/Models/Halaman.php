<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Halaman extends Model
{
    protected $table = 'halaman';

    protected $fillable = ['slug', 'judul', 'pengantar', 'bagian'];

    protected function casts(): array
    {
        return ['bagian' => 'array'];
    }
}
