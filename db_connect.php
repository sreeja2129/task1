<?php
$servername = "localhost";
$username = "root";   // default XAMPP user
$password = "";       // default XAMPP password
$dbname = "portfolio_db";

$conn = mysqli_connect($servername, $username, $password, $dbname);

if (!$conn) {
    die("Connection failed: " . mysqli_connect_error());
}
?>
