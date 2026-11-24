<?php
/* Recovery logic tests use a memory-only mail callback: no real email is sent. */

declare(strict_types=1);
define('STYLUS_RECOVERY_TEST', true);
require __DIR__ . '/../api/edit-recovery.php';

function expect(bool $condition, string $message): void
{
    if (!$condition) throw new RuntimeException($message);
}

function rejects(callable $callback, int $status): void
{
    try { $callback(); } catch (RecoveryError $error) { expect($error->status === $status, 'Unexpected error status'); return; }
    throw new RuntimeException('Expected rejected request');
}

$state = ['devices' => [], 'rates' => []];
$id = str_repeat('a', 64);
$auth = ['email' => 'contact@sebastiaan.com.au', 'salt' => 'b0b535c65863fa8fe9b95f1b95c8ab65', 'hash' => 'ead4afcabd63227efb06caff6756400fcddd5a4568ad98e59f8d3ff4e2d005ed', 'iterations' => 600000];
expect(hash_pbkdf2('sha256', '0000', hex2bin($auth['salt']), 600000, 64) === $auth['hash'], 'PHP and browser hashes disagree');
$config = ['url' => 'https://atlas.example.test/', 'from' => 'noreply@example.test'];
$mail = [];
$send = function (...$arguments) use (&$mail): bool { $mail[] = $arguments; return true; };
$call = function (array $input, int $now = 10000) use (&$state, $id, $config, $send): array {
    return recoveryAction($state, ['id' => $id, ...$input], $config, $now, '127.0.0.1', $send);
};
$call(['action' => 'register', 'auth' => $auth]);
$call(['action' => 'register', 'auth' => $auth]);
rejects(fn() => $call(['action' => 'register', 'auth' => [...$auth, 'email' => 'other@example.test']]), 409);
expect($state['devices'][hash('sha256', $id)]['auth'] === $auth, 'Registration replaced credentials');
$call(['action' => 'request']);
expect($mail[0][0] === $auth['email'], 'Wrong reset recipient');
preg_match('/#edit-reset=([a-f0-9]{64})\.([a-f0-9]{64})/', $mail[0][2], $match);
expect($match[1] === hash('sha256', $id), 'Wrong browser binding');
$token = $match[2];
expect(!str_contains(json_encode($state), $token), 'Plaintext token stored');
rejects(fn() => $call(['action' => 'request'], 10001), 429);
rejects(fn() => $call(['action' => 'complete', 'token' => $token, 'password' => 'new-secret'], 10900), 400);
rejects(fn() => $call(['action' => 'complete', 'token' => str_repeat('0', 64), 'password' => 'new-secret']), 400);
rejects(fn() => $call(['action' => 'complete', 'id' => str_repeat('b', 64), 'token' => $token, 'password' => 'new-secret']), 404);
$result = $call(['action' => 'complete', 'token' => $token, 'password' => 'new-secret'], 10002);
expect($result['auth']['salt'] !== $auth['salt'], 'Reset reused salt');
expect(hash_equals($result['auth']['hash'], hash_pbkdf2('sha256', 'new-secret', hex2bin($result['auth']['salt']), 600000, 64)), 'Reset password does not verify');
rejects(fn() => $call(['action' => 'complete', 'token' => $token, 'password' => 'another-secret']), 400);
$updated = [...$result['auth'], 'email' => 'changed@example.test'];
rejects(fn() => $call(['action' => 'settings', 'password' => '0000', 'auth' => $updated]), 403);
$call(['action' => 'settings', 'password' => 'new-secret', 'auth' => $updated]);
$call(['action' => 'request'], 10070);
expect($mail[1][0] === 'changed@example.test', 'Recovery email was not updated');
$call(['action' => 'settings', 'password' => 'new-secret', 'auth' => $updated]);
expect($state['devices'][hash('sha256', $id)]['token'] === null, 'Settings change did not invalidate outstanding token');
rejects(fn() => recoveryAuth([...$auth, 'email' => "safe@example.test\r\nBcc:bad@example.test"]), 400);
rejects(fn() => recoveryAuth([...$auth, 'salt' => 'bad']), 400);
rejects(function () use (&$state, $id, $config): void {
    recoveryAction($state, ['id' => $id, 'action' => 'request'], $config, 10140, '127.0.0.1', fn() => false);
}, 502);
expect($state['devices'][hash('sha256', $id)]['token'] === null, 'Failed mail enabled a token');

/* The global registration budget prevents unlimited anonymous device creation. */

$fresh = ['devices' => [], 'rates' => []];
for ($i = 0; $i < 20; $i++) recoveryAction($fresh, ['action' => 'register', 'id' => hash('sha256', (string)$i), 'auth' => $auth], $config, 20000, 'ip-' . $i, $send);
rejects(function () use (&$fresh, $auth, $config, $send): void {
    recoveryAction($fresh, ['action' => 'register', 'id' => hash('sha256', 'extra'), 'auth' => $auth], $config, 20000, 'different-ip', $send);
}, 429);
echo "PASS: PHP hash parity, registration, token expiry/single-use/browser binding, password/email updates, header validation, mail failure and rate limits\n";

/* Unsafe deployment settings must fail closed before any mail is attempted. */

putenv('STYLUS_ATLAS_PUBLIC_URL=https://atlas.example.test/');
putenv('STYLUS_ATLAS_MAIL_FROM=noreply@example.test');
putenv('STYLUS_ATLAS_PRIVATE_DIR=' . sys_get_temp_dir());
rejects(fn() => recoveryConfig(['DOCUMENT_ROOT' => sys_get_temp_dir()]), 503);
putenv('STYLUS_ATLAS_PRIVATE_DIR');
rejects(fn() => recoveryConfig(['DOCUMENT_ROOT' => dirname(__DIR__)]), 503);
echo "PASS: private storage configuration fails closed\n";
