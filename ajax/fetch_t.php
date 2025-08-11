<?php
include "db.php";

$result = $conn->query("SELECT id, name FROM college_teachers");

echo "<table>";
echo "<h3> College Teacher Name</h3>";
foreach($result as $row)
{
  echo  "<tr><td>$row[id]</td></tr>";
  echo  "<tr><td>$row[name]</td></tr>";
}
 
echo "</table>";

?>
