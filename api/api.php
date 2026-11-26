<?php
/**
 * Gelombang — API sederhana berbasis file JSON (tanpa database).
 *
 * Endpoint (semua lewat api/api.php?action=...):
 *   GET  ping    -> cek server hidup
 *   GET  state   -> ambil playlist, lagu disukai, riwayat, dan pengaturan
 *   POST save    -> simpan state (body: JSON)
 *   GET  songs   -> daftar lagu yang sudah diunggah
 *   POST upload  -> unggah lagu (multipart: file, title, artist, duration)
 *   POST delete  -> hapus lagu unggahan (body: JSON {"id": "..."})
 */

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

const MAX_UPLOAD_BYTES = 50 * 1024 * 1024;   // 50 MB per file
const MAX_STATE_BYTES  = 512 * 1024;         // 512 KB untuk data state
const ALLOWED_EXT      = ['mp3', 'wav', 'ogg', 'm4a', 'aac', 'flac', 'opus', 'webm'];

$ROOT       = dirname(__DIR__);
$DATA_DIR   = $ROOT . '/data';
$MUSIC_DIR  = $ROOT . '/music';
$STATE_FILE = $DATA_DIR . '/state.json';
$SONGS_FILE = $DATA_DIR . '/songs.json';

foreach ([$DATA_DIR, $MUSIC_DIR] as $dir) {
    if (!is_dir($dir) && !mkdir($dir, 0775, true)) {
        fail(500, "Folder $dir tidak bisa dibuat. Periksa izin folder.");
    }
}

/* ---------- helper ---------- */
function respond($data, int $code = 200): void {
    http_response_code($code);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}
function fail(int $code, string $msg): void {
    respond(['ok' => false, 'error' => $msg], $code);
}
function requireMethod(string $method): void {
    if ($_SERVER['REQUEST_METHOD'] !== $method) fail(405, "Gunakan metode $method.");
}
function readJson(string $file, $default) {
    if (!is_file($file)) return $default;
    $raw = file_get_contents($file);
    $data = json_decode($raw, true);
    return $data === null ? $default : $data;
}
function writeJson(string $file, $data): void {
    $json = json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT);
    if (file_put_contents($file, $json, LOCK_EX) === false) {
        fail(500, 'Gagal menulis data. Periksa izin folder data/.');
    }
}
function cleanText($s, int $max = 120): string {
    $s = trim(strip_tags((string)$s));
    $s = preg_replace('/\s+/u', ' ', $s);
    return mb_substr($s, 0, $max);
}
function bodyJson(): array {
    $raw = file_get_contents('php://input');
    if (strlen($raw) > MAX_STATE_BYTES) fail(413, 'Data terlalu besar.');
    $data = json_decode($raw, true);
    if (!is_array($data)) fail(400, 'Body harus berupa JSON yang valid.');
    return $data;
}
function iniBytes(string $v): int {
    $v = trim($v); $n = (int)$v; $u = strtolower(substr($v, -1));
    return $u === 'g' ? $n << 30 : ($u === 'm' ? $n << 20 : ($u === 'k' ? $n << 10 : $n));
}

/* ---------- router ---------- */
$action = $_GET['action'] ?? '';

switch ($action) {

    case 'ping':
        respond([
            'ok' => true,
            'php' => PHP_VERSION,
            'maxUpload' => min(MAX_UPLOAD_BYTES, iniBytes(ini_get('upload_max_filesize')), iniBytes(ini_get('post_max_size'))),
        ]);

    case 'state':
        respond(['ok' => true, 'state' => readJson($STATE_FILE, null)]);

    case 'save': {
        requireMethod('POST');
        $in = bodyJson();
        $ids = fn($a) => array_values(array_filter((array)$a, fn($x) => is_string($x) && preg_match('/^[a-z0-9]{1,40}$/i', $x)));
        $playlists = [];
        foreach ((array)($in['playlists'] ?? []) as $p) {
            if (!is_array($p) || empty($p['id'])) continue;
            $playlists[] = [
                'id'     => cleanText($p['id'], 40),
                'name'   => cleanText($p['name'] ?? 'Playlist', 60) ?: 'Playlist',
                'desc'   => cleanText($p['desc'] ?? '', 200),
                'tracks' => $ids($p['tracks'] ?? []),
            ];
        }
        $state = [
            'likes'     => $ids($in['likes'] ?? []),
            'playlists' => $playlists,
            'recent'    => array_slice($ids($in['recent'] ?? []), 0, 12),
            'volume'    => max(0, min(1, (float)($in['volume'] ?? 0.75))),
            'muted'     => (bool)($in['muted'] ?? false),
            'shuffle'   => (bool)($in['shuffle'] ?? false),
            'repeat'    => in_array($in['repeat'] ?? 'off', ['off', 'all', 'one'], true) ? $in['repeat'] : 'off',
            'panel'     => (bool)($in['panel'] ?? true),
            'savedAt'   => date('c'),
        ];
        writeJson($STATE_FILE, $state);
        respond(['ok' => true, 'savedAt' => $state['savedAt']]);
    }

    case 'songs': {
        $songs = readJson($SONGS_FILE, []);
        // buang entri yang filenya sudah tidak ada
        $songs = array_values(array_filter($songs, fn($s) => is_file($MUSIC_DIR . '/' . basename($s['file'] ?? ''))));
        respond($songs);
    }

    case 'upload': {
        requireMethod('POST');
        if (empty($_FILES['file'])) {
            fail(413, 'File tidak diterima. Kemungkinan ukurannya melebihi post_max_size di php.ini.');
        }
        $f = $_FILES['file'];
        $errors = [
            UPLOAD_ERR_INI_SIZE   => 'File melebihi upload_max_filesize di php.ini.',
            UPLOAD_ERR_FORM_SIZE  => 'File terlalu besar.',
            UPLOAD_ERR_PARTIAL    => 'File hanya terunggah sebagian. Coba lagi.',
            UPLOAD_ERR_NO_FILE    => 'Tidak ada file yang dipilih.',
            UPLOAD_ERR_NO_TMP_DIR => 'Folder sementara PHP tidak ada.',
            UPLOAD_ERR_CANT_WRITE => 'Gagal menulis file ke disk.',
        ];
        if ($f['error'] !== UPLOAD_ERR_OK) fail(400, $errors[$f['error']] ?? 'Unggahan gagal.');
        if ($f['size'] > MAX_UPLOAD_BYTES) fail(413, 'Ukuran file maksimal 50 MB.');

        $ext = strtolower(pathinfo($f['name'], PATHINFO_EXTENSION));
        if (!in_array($ext, ALLOWED_EXT, true)) {
            fail(415, 'Format tidak didukung. Gunakan: ' . implode(', ', ALLOWED_EXT) . '.');
        }

        $id   = 's' . bin2hex(random_bytes(6));
        $file = $id . '.' . $ext;
        if (!move_uploaded_file($f['tmp_name'], $MUSIC_DIR . '/' . $file)) {
            fail(500, 'Gagal menyimpan file ke folder music/.');
        }

        $base = pathinfo($f['name'], PATHINFO_FILENAME);
        $song = [
            'id'       => $id,
            'file'     => $file,
            'title'    => cleanText($_POST['title'] ?? $base) ?: $base,
            'artist'   => cleanText($_POST['artist'] ?? 'File lokal') ?: 'File lokal',
            'duration' => round(max(0, (float)($_POST['duration'] ?? 0)), 2),
            'size'     => (int)$f['size'],
            'uploaded' => date('c'),
        ];
        $songs = readJson($SONGS_FILE, []);
        $songs[] = $song;
        writeJson($SONGS_FILE, $songs);
        respond($song, 201);
    }

    case 'delete': {
        requireMethod('POST');
        $id = (string)(bodyJson()['id'] ?? '');
        if (!preg_match('/^s[a-f0-9]{12}$/', $id)) fail(400, 'ID lagu tidak valid.');
        $songs = readJson($SONGS_FILE, []);
        $keep = [];
        $found = false;
        foreach ($songs as $s) {
            if (($s['id'] ?? '') === $id) {
                $found = true;
                $path = $MUSIC_DIR . '/' . basename($s['file']);
                if (is_file($path)) unlink($path);
            } else {
                $keep[] = $s;
            }
        }
        if (!$found) fail(404, 'Lagu tidak ditemukan.');
        writeJson($SONGS_FILE, $keep);
        respond(['ok' => true]);
    }

    default:
        fail(404, 'Aksi tidak dikenal. Gunakan: ping, state, save, songs, upload, delete.');
}
