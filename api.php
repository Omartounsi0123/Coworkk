<?php
header("X-Debug-Api: cowork-api-1");
header("Access-Control-Allow-Origin: http://localhost:5173"); // Vite
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Content-Type: application/json; charset=UTF-8");

// Preflight request (browser sends OPTIONS first)
if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
  http_response_code(204);
  exit;
}

$path = $_GET["path"] ?? "";

$spaces = [
  [
    "id" => "s1",
    "name" => "The Station",
    "city" => "Ariana",
    "price" => 25,
    "status" => "Disponible",
    "type" => "Poste Nomade"
  ],
  [
    "id" => "s2",
    "name" => "Startup Haus",
    "city" => "Tunis",
    "price" => 40,
    "status" => "Complet",
    "type" => "Bureau Privé"
  ],
  [
    "id" => "s3",
    "name" => "Cogite",
    "city" => "Lac 1",
    "price" => 35,
    "status" => "Disponible",
    "type" => "Salle de Réunion"
  ]
];

if ($path === "spaces" || $path === "") {
  echo json_encode(["spaces" => $spaces], JSON_UNESCAPED_UNICODE);
  exit;
}

http_response_code(404);
echo json_encode(["error" => "Unknown path", "path" => $path], JSON_UNESCAPED_UNICODE);