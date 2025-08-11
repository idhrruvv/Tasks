<?php
require 'db.php';

$name = trim($_POST['name'] ?? '');
$email = trim($_POST['email'] ?? '');
$message = trim($_POST['message'] ?? '');
$gender = $_POST['gender'] ?? '';
$agree = isset($_POST['agree']) ? 1 : 0;

// Server-side validation
$errors = [];

if (empty($name) || empty($email) || empty($message) || empty($gender) || !$agree) {
    $errors[] = "All fields are required and policy must be accepted.";
}

// Check if email exists
$stmt = $conn->prepare("SELECT id FROM contacts WHERE email = ?");
$stmt->bind_param("s", $email);
$stmt->execute();
$stmt->store_result();

if ($stmt->num_rows > 0) {
    $errors[] = "Email already exists.";
}
$stmt->close();

if (!empty($errors)) {
    echo "<h3>Error:</h3><ul>";
    foreach ($errors as $e) {
        echo "<li>" . htmlspecialchars($e) . "</li>";
    }
    echo "</ul><a href='index.html'>Go Back</a>";
    exit;
}

// Insert into DB
$stmt = $conn->prepare("INSERT INTO contacts (name, email, gender, message, agree_policy) VALUES (?, ?, ?, ?, ?)");
$stmt->bind_param("ssssi", $name, $email, $gender, $message, $agree);

if ($stmt->execute()) {
    header("Location: list.php");
    exit;
} else {
    echo "Error: " . $stmt->error;
}

$stmt->close();
$conn->close();
?>
