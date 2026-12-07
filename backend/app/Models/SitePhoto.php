<?php

namespace App\Models;

use App\Models\Concerns\HasTranslations;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

/**
 * Photo d'un emplacement du site public (voir config/site.php, clé « photos »).
 * Le fichier est rangé sur le disque « uploads », la description est traduite.
 */
class SitePhoto extends Model
{
    use HasTranslations;

    public const DISK = 'uploads';

    /** @var list<string> */
    protected array $translatable = ['alt'];

    protected $guarded = ['id'];

    /** @return array<string, array{label: string, hint: string, ratio: string}> */
    public static function slots(): array
    {
        /** @var array<string, array{label: string, hint: string, ratio: string}> $slots */
        $slots = config('site.photos', []);

        return $slots;
    }

    public static function isSlot(string $slot): bool
    {
        return array_key_exists($slot, self::slots());
    }

    public function url(): ?string
    {
        return $this->path ? Storage::disk(self::DISK)->url($this->path) : null;
    }

    /** Supprime le fichier de l'image (la description est conservée). */
    public function deleteFile(): void
    {
        if ($this->path) {
            Storage::disk(self::DISK)->delete($this->path);
            $this->path = null;
        }
    }
}
