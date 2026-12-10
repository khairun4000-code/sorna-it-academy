<?php
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate');

$dbFile = __DIR__ . '/sia_database.json';

function load_db($file) {
    if (!file_exists($file)) {
        return null;
    }
    $raw = @file_get_contents($file);
    if (!$raw) return null;
    $decoded = json_decode($raw, true);
    return is_array($decoded) ? $decoded : null;
}

function save_db($file, $data) {
    $tmp = $file . '.tmp';
    file_put_contents($tmp, json_encode($data, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT), LOCK_EX);
    rename($tmp, $file);
}

$action = isset($_GET['action']) ? $_GET['action'] : 'ping';

if ($action === 'ping') {
    echo json_encode(['ok' => true, 'engine' => 'php-json', 'hasData' => file_exists($dbFile)]);
    exit;
}

$db = load_db($dbFile);

if ($action === 'get_state') {
    if (!$db) {
        echo json_encode(['ok' => true, 'empty' => true]);
        exit;
    }
    // Strip admin hash before returning state
    $publicState = $db;
    unset($publicState['adminPinHash']);
    echo json_encode(['ok' => true, 'empty' => false, 'state' => $publicState]);
    exit;
}

$input = json_decode(file_get_contents('php://input'), true);
if (!is_array($input)) $input = [];

if ($action === 'sync_state') {
    $incoming = isset($input['state']) && is_array($input['state']) ? $input['state'] : null;
    if (!$incoming) {
        http_response_code(400);
        echo json_encode(['ok' => false, 'error' => 'Invalid state payload']);
        exit;
    }
    if ($db && isset($db['adminPinHash'])) {
        $incoming['adminPinHash'] = $db['adminPinHash'];
    }
    save_db($dbFile, $incoming);
    echo json_encode(['ok' => true]);
    exit;
}

echo json_encode(['ok' => false, 'error' => 'Unknown action']);
