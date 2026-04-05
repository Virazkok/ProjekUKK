<?php

namespace App\Helpers;

class Layout
{
    public static function get(string $page, ?string $role = null): string
    {
        $role = $role ?? auth()->user()?->role ?? 'guest';
        $layouts = config('app_layouts', []);
        $fallback = 'sidebar';

        if (! isset($layouts[$page])) {
            return $fallback;
        }

        $config = $layouts[$page];

        if (is_string($config)) {
            return $config;
        }

        if (is_array($config)) {
            return $config[$role] ?? $config['default'] ?? $fallback;
        }

        return $fallback;
    }
}
