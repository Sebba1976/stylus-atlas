<?php
/* Browser-specific password recovery using the host's PHP mail transport. */

declare(strict_types=1);

final class RecoveryError extends RuntimeException
{
    public function __construct(public int $status, string $message) { parent::__construct($message); }
}

/* Validate stored PBKDF2 credentials and prevent mail-header injection. */

function recoveryAuth(mixed $auth): array
{
    if (!is_array($auth) || !is_string($auth['email'] ?? null) || strlen($auth['email']) > 254 ||
        preg_match('/[\r\n]/', $auth['email']) || !filter_var($auth['email'], FILTER_VALIDATE_EMAIL) ||
        !is_string($auth['salt'] ?? null) || !preg_match('/^[a-f0-9]{32}$/D', $auth['salt']) ||
        !is_string($auth['hash'] ?? null) || !preg_match('/^[a-f0-9]{64}$/D', $auth['hash']) ||
        ($auth['iterations'] ?? null) !== 600000) {
        throw new RecoveryError(400, 'Invalid recovery settings.');
    }
    return array_intersect_key($auth, array_flip(['email', 'salt', 'hash', 'iterations']));
}

function recoveryPassword(mixed $password): string
{
    if (!is_string($password) || strlen($password) > 1024) throw new RecoveryError(400, 'Invalid password.');
    return $password;
}

/* Persist rate counters even when a request fails; no client IP is stored in plaintext. */

function recoveryLimit(array &$state, string $key, int $maximum, int $now): void
{
    $bucket = $state['rates'][$key] ?? ['start' => $now, 'count' => 0];
    if ($now - $bucket['start'] >= 3600) $bucket = ['start' => $now, 'count' => 0];
    if ($bucket['count'] >= $maximum) throw new RecoveryError(429, 'Too many requests. Try again later.');
    $bucket['count']++;
    $state['rates'][$key] = $bucket;
}

/* Registration never changes an existing browser identity or sends an email. */

function recoveryAction(array &$state, array $input, array $config, int $now, string $ip, callable $send): array
{
    $action = $input['action'] ?? '';
    if ($action === 'status') return ['available' => true];
    $id = $input['id'] ?? '';
    if (!is_string($id) || !preg_match('/^[a-f0-9]{64}$/D', $id)) throw new RecoveryError(400, 'Invalid browser identity.');
    $key = hash('sha256', $id);
    $ipKey = hash('sha256', $ip);
    if ($action === 'register') {
        $auth = recoveryAuth($input['auth'] ?? null);
        if (isset($state['devices'][$key])) {
            if ($state['devices'][$key]['auth'] != $auth) throw new RecoveryError(409, 'Recovery settings differ from this browser. Request a reset to the last saved recovery address.');
            return ['registered' => true];
        }
        recoveryLimit($state, 'register-ip-' . $ipKey, 5, $now);
        recoveryLimit($state, 'register-all', 20, $now);
        if (count($state['devices']) >= 1000) throw new RecoveryError(503, 'Recovery storage is full. Contact the site owner.');
        $state['devices'][$key] = ['auth' => $auth, 'lastSend' => 0, 'token' => null];
        return ['registered' => true];
    }
    if (!isset($state['devices'][$key])) throw new RecoveryError(404, 'This browser has not been registered for email recovery.');
    $device =& $state['devices'][$key];

    if ($action === 'settings') {
        recoveryLimit($state, 'password-' . $key, 10, $now);
        recoveryLimit($state, 'password-ip-' . $ipKey, 30, $now);
        $password = recoveryPassword($input['password'] ?? null);
        $hash = hash_pbkdf2('sha256', $password, hex2bin($device['auth']['salt']), 600000, 64);
        if (!hash_equals($device['auth']['hash'], $hash)) throw new RecoveryError(403, 'Incorrect recovery password.');
        $device['auth'] = recoveryAuth($input['auth'] ?? null);
        $device['token'] = null;
        return ['updated' => true];
    }

    /* Tokens are random, stored only as hashes, valid for 15 minutes and single-use. */

    if ($action === 'request') {
        recoveryLimit($state, 'mail-ip-' . $ipKey, 5, $now);
        recoveryLimit($state, 'mail-all', 20, $now);
        if ($now - $device['lastSend'] < 60) throw new RecoveryError(429, 'Wait a minute before requesting another reset email.');
        $device['lastSend'] = $now;
        $token = bin2hex(random_bytes(32));
        $link = $config['url'] . '#edit-reset=' . $key . '.' . $token;
        $message = "A password reset was requested for Stylus Atlas on this browser.\r\n\r\n" .
            "Open this link in the same browser/profile within 15 minutes:\r\n" . $link .
            "\r\n\r\nIf you did not request this, ignore this email. Your password has not changed.\r\n";
        // No caller-supplied subject, body, sender or mail command arguments.
        if (!$send($device['auth']['email'], 'Stylus Atlas editing password reset', $message,
            ['From' => $config['from'], 'Content-Type' => 'text/plain; charset=UTF-8'])) {
            throw new RecoveryError(502, 'The host could not accept the reset email. Contact the site owner.');
        }
        $device['token'] = ['hash' => hash('sha256', $token), 'expires' => $now + 900];
        return ['message' => 'The host accepted the reset email for delivery. Check your inbox and spam folder.'];
    }

    if ($action === 'complete') {
        recoveryLimit($state, 'token-' . $key, 10, $now);
        $token = $input['token'] ?? '';
        if (!is_string($token) || !preg_match('/^[a-f0-9]{64}$/D', $token) ||
            !$device['token'] || $device['token']['expires'] <= $now ||
            !hash_equals($device['token']['hash'], hash('sha256', $token))) {
            throw new RecoveryError(400, 'This reset link is invalid, expired or already used. Request a new email.');
        }
        $password = recoveryPassword($input['password'] ?? null);
        if (strlen($password) < 4) throw new RecoveryError(400, 'Use at least 4 characters.');
        $salt = bin2hex(random_bytes(16));
        $device['auth']['salt'] = $salt;
        $device['auth']['hash'] = hash_pbkdf2('sha256', $password, hex2bin($salt), 600000, 64);
        $device['token'] = null;
        return ['auth' => $device['auth']];
    }
    throw new RecoveryError(400, 'Unknown recovery action.');
}

/* Require an explicit trusted URL, sender and private directory outside the web root. */

function recoveryConfig(array $server): array
{
    $url = getenv('STYLUS_ATLAS_PUBLIC_URL') ?: '';
    $from = getenv('STYLUS_ATLAS_MAIL_FROM') ?: '';
    $privateSetting = getenv('STYLUS_ATLAS_PRIVATE_DIR') ?: '';
    $directory = $privateSetting ? realpath($privateSetting) : false;
    $parts = parse_url($url);
    $loopback = is_array($parts) && in_array($parts['host'] ?? '', ['localhost', '127.0.0.1', '[::1]'], true);
    if (!filter_var($url, FILTER_VALIDATE_URL) || !is_array($parts) ||
        (($parts['scheme'] ?? '') !== 'https' && !(($parts['scheme'] ?? '') === 'http' && $loopback)) ||
        isset($parts['user']) || isset($parts['pass']) || isset($parts['query']) || isset($parts['fragment']) ||
        preg_match('/[\r\n]/', $from) || !filter_var($from, FILTER_VALIDATE_EMAIL) ||
        !$directory || !is_dir($directory) || !is_writable($directory) || !function_exists('mail')) {
        throw new RecoveryError(503, 'Email recovery is not configured on this host.');
    }
    $publicRoots = [realpath($server['DOCUMENT_ROOT'] ?? ''), realpath(__DIR__ . '/..')];
    foreach ($publicRoots as $root) {
        $private = strtolower(str_replace('\\', '/', $directory));
        $root = $root ? rtrim(strtolower(str_replace('\\', '/', $root)), '/') : '';
        if ($root && ($private === $root || str_starts_with($private, $root . '/'))) {
            throw new RecoveryError(503, 'Recovery storage must be outside the public web directory.');
        }
    }
    $origin = $parts['scheme'] . '://' . $parts['host'] . (isset($parts['port']) ? ':' . $parts['port'] : '');
    return ['url' => $url, 'from' => $from, 'directory' => $directory, 'origin' => $origin];
}

/* File locks and atomic replacement keep simultaneous token consumption single-use. */

function recoveryEndpoint(): void
{
    ini_set('display_errors', '0');
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    header('Referrer-Policy: no-referrer');
    header('X-Content-Type-Options: nosniff');
    $lock = null;
    try {
        if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') throw new RecoveryError(405, 'Use POST.');
        if (strtolower(trim(explode(';', $_SERVER['CONTENT_TYPE'] ?? '')[0])) !== 'application/json') throw new RecoveryError(415, 'Use JSON.');
        $config = recoveryConfig($_SERVER);
        if (($_SERVER['HTTP_ORIGIN'] ?? '') !== $config['origin']) throw new RecoveryError(403, 'Origin not allowed.');
        $raw = file_get_contents('php://input', false, null, 0, 16385);
        if ($raw === false || strlen($raw) > 16384) throw new RecoveryError(413, 'Request too large.');
        $input = json_decode($raw, true, 32, JSON_THROW_ON_ERROR);
        if (!is_array($input)) throw new RecoveryError(400, 'Invalid request.');
        umask(0077);
        $lock = fopen($config['directory'] . '/edit-recovery.lock', 'c');
        if (!$lock || !flock($lock, LOCK_EX)) throw new RuntimeException('Cannot lock recovery storage');
        $path = $config['directory'] . '/edit-recovery.json';
        $state = is_file($path) ? json_decode(file_get_contents($path), true, 64, JSON_THROW_ON_ERROR) : ['devices' => [], 'rates' => []];
        if (!is_array($state['devices'] ?? null) || !is_array($state['rates'] ?? null)) throw new RuntimeException('Invalid recovery storage');
        $now = time();
        foreach ($state['rates'] as $key => $bucket) if ($now - $bucket['start'] >= 3600) unset($state['rates'][$key]);
        $failure = null;
        try {
            $result = recoveryAction($state, $input, $config, $now, $_SERVER['REMOTE_ADDR'] ?? '',
                static fn($to, $subject, $message, $headers) => @mail($to, $subject, $message, $headers));
        } catch (RecoveryError $error) { $failure = $error; }
        $temporary = $path . '.' . bin2hex(random_bytes(8)) . '.tmp';
        $json = json_encode($state, JSON_THROW_ON_ERROR);
        if (file_put_contents($temporary, $json) !== strlen($json) || !rename($temporary, $path)) throw new RuntimeException('Cannot save recovery storage');
        if ($failure) throw $failure;
        echo json_encode($result, JSON_THROW_ON_ERROR);
    } catch (RecoveryError $error) {
        http_response_code($error->status);
        echo json_encode(['error' => $error->getMessage()]);
    } catch (JsonException $error) {
        http_response_code(400);
        echo json_encode(['error' => 'Invalid recovery data. No password was reset.']);
    } catch (Throwable $error) {
        http_response_code(503);
        echo json_encode(['error' => 'Recovery service unavailable. Contact the site owner.']);
    } finally {
        if (is_resource($lock)) { flock($lock, LOCK_UN); fclose($lock); }
    }
}

if (!defined('STYLUS_RECOVERY_TEST')) recoveryEndpoint();
