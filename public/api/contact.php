<?php
// public/api/contact.php

header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  http_response_code(405);
  echo json_encode(['ok' => false, 'error' => 'Method not allowed'], JSON_UNESCAPED_UNICODE);
  exit;
}

$raw = file_get_contents('php://input');
$data = json_decode($raw, true);
if (!is_array($data)) {
  $data = $_POST;
}

$pick = function(array $arr, array $keys, string $default = ''): string {
  foreach ($keys as $key) {
    if (isset($arr[$key])) {
      $value = trim((string)$arr[$key]);
      if ($value !== '') return $value;
    }
  }
  return $default;
};

$cleanHeader = function(string $value): string {
  return trim(str_replace(["\r", "\n"], '', $value));
};

$limit = function(string $value, int $max): string {
  if (function_exists('mb_substr')) return mb_substr($value, 0, $max, 'UTF-8');
  return substr($value, 0, $max);
};

$language = strtolower($pick($data, ['language', 'lang'], 'es'));
$language = in_array($language, ['es', 'en'], true) ? $language : 'es';

$name = $limit($pick($data, ['name', 'nombre', 'fullName']), 120);
$email = $limit($pick($data, ['email', 'correo', 'mail']), 180);
$intent = $limit($pick($data, ['intent', 'interest', 'quiero', 'tipoInteres', 'interestType']), 160);
$message = $limit($pick($data, ['message', 'mensaje', 'notes', 'comentarios']), 4000);
$honeypot = $pick($data, ['website', 'url', 'company_website']);
$formStartedAt = (int) $pick($data, ['formStartedAt'], '0');
$ip = $_SERVER['REMOTE_ADDR'] ?? '';
$userAgent = $_SERVER['HTTP_USER_AGENT'] ?? '';

$errorText = function(string $es, string $en) use ($language): string {
  return $language === 'en' ? $en : $es;
};

if ($honeypot !== '') {
  http_response_code(400);
  echo json_encode(['ok' => false, 'error' => $errorText('No se pudo enviar', 'Could not send')], JSON_UNESCAPED_UNICODE);
  exit;
}

if ($formStartedAt > 0 && (time() - (int) floor($formStartedAt / 1000)) < 3) {
  http_response_code(429);
  echo json_encode(['ok' => false, 'error' => $errorText('Por favor espera unos segundos antes de enviar.', 'Please wait a few seconds before sending.')], JSON_UNESCAPED_UNICODE);
  exit;
}

$rateFile = sys_get_temp_dir() . '/annia_contact_' . sha1($ip ?: 'unknown') . '.json';
$recentSubmissions = [];
if (is_readable($rateFile)) {
  $stored = json_decode((string) file_get_contents($rateFile), true);
  if (is_array($stored)) $recentSubmissions = $stored;
}
$now = time();
$recentSubmissions = array_values(array_filter($recentSubmissions, function($timestamp) use ($now) {
  return is_numeric($timestamp) && ($now - (int) $timestamp) < 900;
}));
if (count($recentSubmissions) >= 5) {
  http_response_code(429);
  echo json_encode(['ok' => false, 'error' => $errorText('Demasiados envíos recientes. Intenta de nuevo más tarde.', 'Too many recent submissions. Please try again later.')], JSON_UNESCAPED_UNICODE);
  exit;
}
$recentSubmissions[] = $now;
@file_put_contents($rateFile, json_encode($recentSubmissions), LOCK_EX);

if ($name === '') {
  http_response_code(400);
  echo json_encode(['ok' => false, 'error' => $errorText('El nombre es obligatorio.', 'Name is required.')], JSON_UNESCAPED_UNICODE);
  exit;
}

if ($email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
  http_response_code(400);
  echo json_encode(['ok' => false, 'error' => $errorText('Email inválido.', 'Invalid email.')], JSON_UNESCAPED_UNICODE);
  exit;
}

if ($message === '') {
  http_response_code(400);
  echo json_encode(['ok' => false, 'error' => $errorText('El mensaje es obligatorio.', 'Message is required.')], JSON_UNESCAPED_UNICODE);
  exit;
}

$sendMail = function(string $to, string $subject, string $body, string $from, string $replyTo = '') use ($cleanHeader): bool {
  $headers = [];
  $headers[] = 'MIME-Version: 1.0';
  $headers[] = 'Content-Type: text/plain; charset=UTF-8';
  $headers[] = 'Content-Transfer-Encoding: 8bit';
  $headers[] = 'From: ' . $cleanHeader($from);
  if ($replyTo !== '') $headers[] = 'Reply-To: ' . $cleanHeader($replyTo);

  $encodedSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';
  return mail($to, $encodedSubject, $body, implode("\r\n", $headers));
};

$adminTo = 'info@annia.no';
$fromBranded = 'ANNiA <info@annia.no>';
$safeEmail = $cleanHeader($email);

$adminSubject = $language === 'en' ? 'New contact request — ANNiA' : 'Nueva solicitud de contacto — ANNiA';
$adminBody = $language === 'en' ? "New contact request\n\n" : "Nueva solicitud de contacto\n\n";
$adminBody .= ($language === 'en' ? 'Name: ' : 'Nombre: ') . $name . "\n";
$adminBody .= 'Email: ' . $email . "\n";
if ($intent !== '') $adminBody .= ($language === 'en' ? 'Intent: ' : 'Quiero: ') . $intent . "\n";
$adminBody .= ($language === 'en' ? "Message:\n" : "Mensaje:\n") . $message . "\n\n";
$adminBody .= "---- Metadata ----\n";
$adminBody .= 'Language: ' . $language . "\n";
$adminBody .= 'IP: ' . $ip . "\n";
$adminBody .= 'User-Agent: ' . $userAgent . "\n";
$adminBody .= 'Submitted at: ' . gmdate('c') . "\n";

$adminSent = $sendMail($adminTo, $adminSubject, $adminBody, $fromBranded, $safeEmail);
if (!$adminSent) {
  http_response_code(500);
  echo json_encode(['ok' => false, 'error' => $errorText('No se pudo enviar. Por favor escríbenos a info@annia.no.', 'Could not send. Please email us at info@annia.no.')], JSON_UNESCAPED_UNICODE);
  exit;
}

if ($language === 'en') {
  $userSubject = 'ANNiA — We received your message';
  $userBody = "Hi " . $name . ",\n\n"
    . "Thank you for contacting ANNiA. We received your message and will reply shortly.\n\n"
    . ($intent !== '' ? "Interest: " . $intent . "\n" : '')
    . "\nYou can reply to this email if you want to add more context.\n\n"
    . "— ANNiA\nhttps://annia.no\n";
} else {
  $userSubject = 'ANNiA — Recibimos tu mensaje';
  $userBody = "Hola " . $name . ",\n\n"
    . "Gracias por contactar a ANNiA. Recibimos tu mensaje y te contestaremos en breve.\n\n"
    . ($intent !== '' ? "Interés: " . $intent . "\n" : '')
    . "\nPuedes responder a este correo si quieres agregar más contexto.\n\n"
    . "— ANNiA\nhttps://annia.no\n";
}

$userSent = $sendMail($email, $userSubject, $userBody, $fromBranded, 'info@annia.no');

echo json_encode(['ok' => true, 'user_confirmation_sent' => (bool) $userSent], JSON_UNESCAPED_UNICODE);
