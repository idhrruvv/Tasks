<?php
$conn = new mysqli("localhost", "root", "", "form_task");

if ($conn->connect_error) {
  die("Connection failed: " . $conn->connect_error);
}
// else
// {
//     echo "connected";
// }
?>
