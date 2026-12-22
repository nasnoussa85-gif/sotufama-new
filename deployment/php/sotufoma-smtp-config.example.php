<?php
// Copy as sotufoma-smtp-config.php OUTSIDE the public web root.
// Provide actual values from your hosting provider. Never commit real credentials.
return [
  'host'       => 'smtp.example.com',
  'port'       => 587,
  'secure'     => 'tls',
  'verify_tls' => true,
  'user'       => 'user@example.com',
  'pass'       => 'CHANGE_ME',
  'from'       => 'user@example.com',
  'from_name'  => 'SOTUFOMA NEW',
  'to'         => 'recipient@example.com'
];
