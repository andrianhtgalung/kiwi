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
 *
 * Akun & pesan (butuh login lewat cookie sesi):
 *   POST register       -> buat akun (JSON: username, password, display?)
 *   POST login          -> masuk (JSON: username, password)
 *   POST logout         -> keluar
 *   GET  me             -> info akun yang sedang masuk (user: null kalau belum)
 *   GET  users          -> cari pengguna (?q=)
 *   GET  conversations  -> daftar percakapan + jumlah pesan belum dibaca
 *   GET  messages       -> isi percakapan (?with=username&after=id)
 *   POST send           -> kirim pesan (JSON: to, text)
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

/* ---------- akun & pesan: helper ---------- */
const MAX_MSG_CHARS    = 1000;   // panjang maksimal satu pesan
const MAX_LOGIN_TRIES  = 8;      // gagal login per IP+nama pengguna ...
const ATTEMPT_WINDOW   = 600;    // ... dalam rentang detik ini
// File data akun/pesan diawali baris PHP yang menolak akses langsung. Jadi tetap aman
// walau server tidak membaca .htaccess (misalnya php -S): kalau dibuka lewat URL, hasilnya 403.
const GUARD = "<?php http_response_code(403); exit; ?>\n";

$USERS_FILE = $DATA_DIR . '/users.php';
$MSGS_FILE  = $DATA_DIR . '/messages.php';
$TRIES_FILE = $DATA_DIR . '/attempts.php';

function readSecure(string $file, $default) {
    if (!is_file($file)) return $default;
    $raw = file_get_contents($file);
    if ($raw === false) return $default;
    $pos = strpos($raw, "\n");
    if ($pos === false) return $default;
    $data = json_decode(substr($raw, $pos + 1), true);
    return $data === null ? $default : $data;
}
function writeSecure(string $file, $data): void {
    $json = json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    if (file_put_contents($file, GUARD . $json, LOCK_EX) === false) {
        fail(500, 'Gagal menulis data. Periksa izin folder data/.');
    }
}
// Jalankan $fn dengan kunci eksklusif supaya baca-ubah-tulis tidak saling menimpa.
function locked(callable $fn) {
    global $DATA_DIR;
    $fh = fopen($DATA_DIR . '/.lock', 'c');
    if (!$fh) fail(500, 'Gagal membuat berkas kunci di folder data/.');
    flock($fh, LOCK_EX);
    $result = $fn();
    flock($fh, LOCK_UN);
    fclose($fh);
    return $result;
}
function cleanUsername($s): string { return strtolower(trim((string)$s)); }
function publicUser(array $u): array { return ['username' => $u['username'], 'display' => $u['display']]; }
function publicMsg(array $m, string $me): array {
    return ['id' => $m['id'], 'mine' => $m['from'] === $me, 'text' => $m['text'], 'time' => $m['time']];
}
function currentUser(): array {
    global $SESSION_USER, $USERS_FILE;
    if (!$SESSION_USER) fail(401, 'Silakan masuk dulu.');
    $users = readSecure($USERS_FILE, []);
    if (!isset($users[$SESSION_USER])) fail(401, 'Akun tidak ditemukan. Silakan masuk lagi.');
    return $users[$SESSION_USER];
}
// mode: 'count' (hitung saja) | 'add' (catat kegagalan) | 'clear' (hapus catatan). Mengembalikan jumlah kegagalan.
function attemptsTouch(string $key, string $mode): int {
    global $TRIES_FILE;
    return locked(function () use ($key, $mode, $TRIES_FILE) {
        $now = time();
        $all = readSecure($TRIES_FILE, []);
        foreach ($all as $k => $list) {
            $list = array_values(array_filter((array)$list, fn($t) => $t > $now - ATTEMPT_WINDOW));
            if ($list) $all[$k] = $list; else unset($all[$k]);
        }
        if ($mode === 'add') $all[$key][] = $now;
        if ($mode === 'clear') unset($all[$key]);
        if ($mode !== 'count') writeSecure($TRIES_FILE, $all);
        return count($all[$key] ?? []);
    });
}

/* ---------- sesi (cookie httponly, SameSite=Lax) ---------- */
$https      = !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off';
$cookiePath = rtrim(dirname(dirname($_SERVER['SCRIPT_NAME'] ?? '/api/api.php')), '/\\');
if ($cookiePath === '') $cookiePath = '/';
session_name('gelombang_sid');
session_cache_limiter('');
session_set_cookie_params([
    'lifetime' => 0, 'path' => $cookiePath, 'secure' => $https,
    'httponly' => true, 'samesite' => 'Lax',
]);
session_start();
$SESSION_USER = $_SESSION['u'] ?? null;
// Sesi dikunci selama request berjalan; lepas lebih awal kalau tidak perlu menulis.
if (!in_array($_GET['action'] ?? '', ['login', 'register', 'logout'], true)) session_write_close();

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

    /* ===== akun ===== */

    case 'register': {
        requireMethod('POST');
        $in = bodyJson();
        $username = cleanUsername($in['username'] ?? '');
        $password = (string)($in['password'] ?? '');
        if (!preg_match('/^[a-z0-9_]{3,20}$/', $username)) {
            fail(400, 'Nama pengguna 3–20 karakter: huruf, angka, dan garis bawah (_).');
        }
        if (strlen($password) < 6)  fail(400, 'Kata sandi minimal 6 karakter.');
        if (strlen($password) > 72) fail(400, 'Kata sandi maksimal 72 karakter.');
        $display = cleanText($in['display'] ?? '', 40) ?: $username;
        $hash = password_hash($password, PASSWORD_DEFAULT);

        $user = locked(function () use ($username, $display, $hash, $USERS_FILE) {
            $users = readSecure($USERS_FILE, []);
            if (isset($users[$username])) fail(409, 'Nama pengguna sudah dipakai.');
            $u = ['username' => $username, 'display' => $display, 'hash' => $hash, 'created' => date('c')];
            $users[$username] = $u;
            writeSecure($USERS_FILE, $users);
            return $u;
        });
        session_regenerate_id(true);
        $_SESSION['u'] = $username;
        respond(['ok' => true, 'user' => publicUser($user)], 201);
    }

    case 'login': {
        requireMethod('POST');
        $in = bodyJson();
        $username = cleanUsername($in['username'] ?? '');
        $password = (string)($in['password'] ?? '');
        $key = sha1(($_SERVER['REMOTE_ADDR'] ?? '-') . '|' . $username);
        if (attemptsTouch($key, 'count') >= MAX_LOGIN_TRIES) {
            fail(429, 'Terlalu banyak percobaan masuk. Coba lagi beberapa menit lagi.');
        }
        $users = readSecure($USERS_FILE, []);
        $u = $users[$username] ?? null;
        // verifikasi tetap dijalankan walau akun tidak ada, supaya waktu responsnya serupa
        $ok = password_verify($password, $u['hash'] ?? password_hash('kata-sandi-palsu', PASSWORD_DEFAULT));
        if (!$u || !$ok) {
            attemptsTouch($key, 'add');
            usleep(400000);
            fail(401, 'Nama pengguna atau kata sandi salah.');
        }
        attemptsTouch($key, 'clear');
        session_regenerate_id(true);
        $_SESSION['u'] = $username;
        respond(['ok' => true, 'user' => publicUser($u)]);
    }

    case 'logout': {
        requireMethod('POST');
        $_SESSION = [];
        session_destroy();
        respond(['ok' => true]);
    }

    case 'me': {
        $users = readSecure($USERS_FILE, []);
        $u = $SESSION_USER ? ($users[$SESSION_USER] ?? null) : null;
        respond(['ok' => true, 'user' => $u ? publicUser($u) : null]);
    }

    /* ===== pesan ===== */

    case 'users': {
        $me = currentUser()['username'];
        $q = mb_strtolower(trim((string)($_GET['q'] ?? '')));
        if ($q === '') respond(['ok' => true, 'users' => []]);
        $hits = [];
        foreach (readSecure($USERS_FILE, []) as $u) {
            if ($u['username'] === $me) continue;
            $pos = mb_strpos(mb_strtolower($u['username'] . ' ' . $u['display']), $q);
            if ($pos === false) continue;
            $hits[] = ['u' => publicUser($u), 'pos' => $pos];
        }
        usort($hits, fn($a, $b) => ($a['pos'] <=> $b['pos']) ?: strcmp($a['u']['username'], $b['u']['username']));
        respond(['ok' => true, 'users' => array_slice(array_column($hits, 'u'), 0, 20)]);
    }

    case 'conversations': {
        $me = currentUser()['username'];
        $users = readSecure($USERS_FILE, []);
        $convs = [];
        $unread = 0;
        foreach (readSecure($MSGS_FILE, []) as $m) {
            if ($m['from'] !== $me && $m['to'] !== $me) continue;
            $peer = (string)($m['from'] === $me ? $m['to'] : $m['from']);
            if (!isset($users[$peer])) continue;
            $c = $convs[$peer] ?? ['peer' => $peer, 'unread' => 0];
            $c['last'] = $m;
            if ($m['to'] === $me && empty($m['read'])) { $c['unread']++; $unread++; }
            $convs[$peer] = $c;
        }
        $list = array_values($convs);
        usort($list, fn($a, $b) => $b['last']['id'] <=> $a['last']['id']);
        $out = array_map(fn($c) => [
            'peer'   => publicUser($users[$c['peer']]),
            'last'   => ['text' => mb_substr($c['last']['text'], 0, 80), 'mine' => $c['last']['from'] === $me, 'time' => $c['last']['time']],
            'unread' => $c['unread'],
        ], $list);
        respond(['ok' => true, 'conversations' => $out, 'unread' => $unread]);
    }

    case 'messages': {
        $me = currentUser()['username'];
        $peer = cleanUsername($_GET['with'] ?? '');
        $users = readSecure($USERS_FILE, []);
        if ($peer === $me || !isset($users[$peer])) fail(404, 'Pengguna tidak ditemukan.');
        $after = max(0, (int)($_GET['after'] ?? 0));

        $all = readSecure($MSGS_FILE, []);
        $needMark = false;
        foreach ($all as $m) {
            if ($m['from'] === $peer && $m['to'] === $me && empty($m['read'])) { $needMark = true; break; }
        }
        if ($needMark) {   // membuka percakapan = menandai pesan dari lawan bicara sudah dibaca
            $all = locked(function () use ($peer, $me, $MSGS_FILE) {
                $fresh = readSecure($MSGS_FILE, []);
                foreach ($fresh as $i => $m) {
                    if ($m['from'] === $peer && $m['to'] === $me && empty($m['read'])) $fresh[$i]['read'] = true;
                }
                writeSecure($MSGS_FILE, $fresh);
                return $fresh;
            });
        }
        $list = [];
        $unread = 0;
        foreach ($all as $m) {
            if ($m['to'] === $me && empty($m['read'])) $unread++;
            $between = ($m['from'] === $me && $m['to'] === $peer) || ($m['from'] === $peer && $m['to'] === $me);
            if ($between && $m['id'] > $after) $list[] = publicMsg($m, $me);
        }
        if ($after === 0) $list = array_slice($list, -200);
        respond(['ok' => true, 'peer' => publicUser($users[$peer]), 'messages' => $list, 'unread' => $unread]);
    }

    case 'send': {
        requireMethod('POST');
        $me = currentUser()['username'];
        $in = bodyJson();
        $to = cleanUsername($in['to'] ?? '');
        $users = readSecure($USERS_FILE, []);
        if (!isset($users[$to])) fail(404, 'Penerima tidak ditemukan.');
        if ($to === $me) fail(400, 'Tidak bisa mengirim pesan ke diri sendiri.');

        $text = str_replace(["\r\n", "\r"], "\n", (string)($in['text'] ?? ''));
        $text = preg_replace('/[^\P{Cc}\n]+/u', '', $text);   // buang karakter kontrol, baris baru dipertahankan
        if ($text === null) fail(400, 'Pesan mengandung karakter yang tidak valid.');
        $text = trim($text);
        if ($text === '') fail(400, 'Pesan tidak boleh kosong.');
        if (mb_strlen($text) > MAX_MSG_CHARS) fail(400, 'Pesan maksimal ' . MAX_MSG_CHARS . ' karakter.');

        $msg = locked(function () use ($me, $to, $text, $MSGS_FILE) {
            $all = readSecure($MSGS_FILE, []);
            $now = time();
            $recent = 0;   // batasi pengiriman beruntun: maksimal 10 pesan per 10 detik
            for ($i = count($all) - 1; $i >= 0; $i--) {
                if (strtotime($all[$i]['time']) < $now - 10) break;
                if ($all[$i]['from'] === $me) $recent++;
            }
            if ($recent >= 10) fail(429, 'Terlalu cepat. Tunggu sebentar sebelum mengirim lagi.');
            $last = $all ? end($all) : null;
            $m = [
                'id' => ($last['id'] ?? 0) + 1, 'from' => $me, 'to' => $to,
                'text' => $text, 'time' => date('c'), 'read' => false,
            ];
            $all[] = $m;
            writeSecure($MSGS_FILE, $all);
            return $m;
        });
        respond(['ok' => true, 'message' => publicMsg($msg, $me)], 201);
    }

    default:
        fail(404, 'Aksi tidak dikenal. Gunakan: ping, state, save, songs, upload, delete, register, login, logout, me, users, conversations, messages, send.');
}
