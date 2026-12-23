<?php

namespace App\Support;

use DOMDocument;
use DOMElement;
use DOMNode;

class PembersihHtml
{
    /** @var array<string, list<string>> */
    private const TAG_DIIZINKAN = [
        'p' => ['style'],
        'br' => [],
        'h2' => ['style'],
        'h3' => ['style'],
        'h4' => ['style'],
        'strong' => [],
        'b' => [],
        'em' => [],
        'i' => [],
        'u' => [],
        's' => [],
        'del' => [],
        'blockquote' => [],
        'ul' => [],
        'ol' => [],
        'li' => [],
        'a' => ['href', 'target', 'rel'],
        'img' => ['src', 'alt', 'title'],
        'hr' => [],
        'pre' => [],
        'code' => [],
        'figure' => [],
        'figcaption' => [],
        'span' => [],
    ];

    /** @var list<string> */
    private const TAG_DIHAPUS = ['script', 'style', 'iframe', 'object', 'embed', 'form', 'input', 'button', 'svg'];

    public static function bersihkan(?string $html): ?string
    {
        if ($html === null || trim($html) === '') {
            return null;
        }

        $sebelum = libxml_use_internal_errors(true);
        $dom = new DOMDocument('1.0', 'UTF-8');
        $dom->loadHTML(
            '<?xml encoding="utf-8" ?><div id="wadah-pembersih">'.$html.'</div>',
            LIBXML_HTML_NOIMPLIED | LIBXML_HTML_NODEFDTD | LIBXML_NONET,
        );
        libxml_clear_errors();
        libxml_use_internal_errors($sebelum);

        $wadah = $dom->getElementById('wadah-pembersih');
        if (! $wadah instanceof DOMElement) {
            return null;
        }

        self::bersihkanAnak($wadah);

        $hasil = '';
        foreach ($wadah->childNodes as $anak) {
            $hasil .= $dom->saveHTML($anak);
        }

        $hasil = trim($hasil);

        return $hasil === '' ? null : $hasil;
    }

    private static function bersihkanAnak(DOMNode $induk): void
    {
        $daftarAnak = [];
        foreach ($induk->childNodes as $anak) {
            $daftarAnak[] = $anak;
        }

        foreach ($daftarAnak as $anak) {
            if ($anak->nodeType === XML_COMMENT_NODE) {
                $induk->removeChild($anak);

                continue;
            }

            if (! $anak instanceof DOMElement) {
                continue;
            }

            $tag = strtolower($anak->tagName);

            if (in_array($tag, self::TAG_DIHAPUS, true)) {
                $induk->removeChild($anak);

                continue;
            }

            self::bersihkanAnak($anak);

            if (! array_key_exists($tag, self::TAG_DIIZINKAN)) {
                while ($anak->firstChild !== null) {
                    $induk->insertBefore($anak->firstChild, $anak);
                }
                $induk->removeChild($anak);

                continue;
            }

            $atributDiizinkan = self::TAG_DIIZINKAN[$tag];
            $atributHapus = [];

            foreach ($anak->attributes as $atribut) {
                $nama = strtolower($atribut->name);
                if (! in_array($nama, $atributDiizinkan, true)) {
                    $atributHapus[] = $atribut->name;
                }
            }

            foreach ($atributHapus as $nama) {
                $anak->removeAttribute($nama);
            }

            if ($tag === 'a') {
                $href = trim($anak->getAttribute('href'));
                if (! self::tautanAman($href)) {
                    $anak->removeAttribute('href');
                }
                if ($anak->getAttribute('target') === '_blank') {
                    $anak->setAttribute('rel', 'noopener noreferrer');
                } else {
                    $anak->removeAttribute('target');
                    $anak->removeAttribute('rel');
                }
            }

            if ($tag === 'img') {
                $src = trim($anak->getAttribute('src'));
                if (! self::sumberGambarAman($src)) {
                    $induk->removeChild($anak);

                    continue;
                }
            }

            if ($anak->hasAttribute('style')) {
                $gaya = trim($anak->getAttribute('style'));
                if (preg_match('/^text-align\s*:\s*(left|center|right|justify)\s*;?$/i', $gaya, $cocok)) {
                    $anak->setAttribute('style', 'text-align: '.strtolower($cocok[1]));
                } else {
                    $anak->removeAttribute('style');
                }
            }
        }
    }

    private static function tautanAman(string $url): bool
    {
        if ($url === '') {
            return false;
        }

        if (str_starts_with($url, '/') || str_starts_with($url, '#')) {
            return ! str_starts_with($url, '//');
        }

        return (bool) preg_match('/^(https?:|mailto:|tel:)/i', $url);
    }

    private static function sumberGambarAman(string $url): bool
    {
        if ($url === '') {
            return false;
        }

        if (str_starts_with($url, '/media/')) {
            return ! str_starts_with($url, '//');
        }

        return (bool) preg_match('/^https:\/\//i', $url);
    }
}
