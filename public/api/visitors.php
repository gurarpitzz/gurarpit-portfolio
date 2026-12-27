<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
header('Pragma: no-cache');
header('X-Content-Type-Options: nosniff');

$BASE_COUNT = 1000;
$MAX_HASHES = 25000;

$primaryPath = __DIR__ . '/.visitors-store.json';
$fallbackPath = rtrim(sys_get_temp_dir(), '/\\') . '/gurarpit_unique_visitors.json';

function open_store(string $primary, string $fallback) {
    $fp = @fopen($primary, 'c+');
    if ($fp !== false) {
        return $fp;
    }
    return @fopen($fallback, 'c+');
}

$method = strtoupper($_SERVER['REQUEST_METHOD'] ?? 'GET');
if ($method === 'OPTIONS') {
    http_response_code(204);
    exit;
}

$shouldCount = ($method === 'POST') || (isset($_GET['hit']) && $_GET['hit'] === '1');
$counted = false;
$count = $BASE_COUNT;

$fp = open_store($primaryPath, $fallbackPath);
if ($fp !== false) {
    if (flock($fp, LOCK_EX)) {
        rewind($fp);
        $raw = stream_get_contents($fp);
        $data = is_string($raw) && $raw !== '' ? json_decode($raw, true) : null;

        if (!is_array($data)) {
            $data = ['count' => $BASE_COUNT, 'hashes' => []];
        }

        $count = isset($data['count']) && is_numeric($data['count'])
            ? max($BASE_COUNT, (int) $data['count'])
            : $BASE_COUNT;
        $hashes = isset($data['hashes']) && is_array($data['hashes'])
            ? array_values(array_filter($data['hashes'], 'is_string'))
            : [];

        if ($shouldCount) {
            $forwarded = $_SERVER['HTTP_X_FORWARDED_FOR'] ?? '';
            $ip = $_SERVER['HTTP_CF_CONNECTING_IP']
                ?? ($forwarded !== '' ? trim(explode(',', $forwarded)[0]) : '')
                ?: ($_SERVER['REMOTE_ADDR'] ?? 'unknown');
            $ua = $_SERVER['HTTP_USER_AGENT'] ?? 'unknown';
            $fingerprint = substr(hash('sha256', $ip . '|' . $ua . '|gurarpit-in-v1'), 0, 16);

            if (!in_array($fingerprint, $hashes, true)) {
                $hashes[] = $fingerprint;
                if (count($hashes) > $MAX_HASHES) {
                    $hashes = array_slice($hashes, -$MAX_HASHES);
                }
                $count += 1;
                $counted = true;

                $encoded = json_encode(['count' => $count, 'hashes' => $hashes]);
                if ($encoded !== false) {
                    ftruncate($fp, 0);
                    rewind($fp);
                    fwrite($fp, $encoded);
                    fflush($fp);
                }
            }
        }

        flock($fp, LOCK_UN);
    }
    fclose($fp);
}

echo json_encode([
    'count' => $count,
    'counted' => $counted,
]);
