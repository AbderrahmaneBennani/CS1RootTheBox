<?php
// TASK 2: SQUIRRELMAIL MOCK
// Credentials matching the scenario
$valid_user = "admin";
$valid_pass = "S3cretSquirrel!"; // This password comes from the decrypted PCAP

$error = "";

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $user = $_POST['login_username'] ?? '';
    $pass = $_POST['secretkey'] ?? ''; // SquirrelMail uses 'secretkey' as the password field name

    if ($user === $valid_user && $pass === $valid_pass) {
        // SUCCESS: Show the Inbox with the Flag
        echo "<!DOCTYPE html><html><head><title>SquirrelMail - Inbox</title>";
        echo "<style>body{font-family:Arial,sans-serif;} table{width:100%;border-collapse:collapse;} th,td{border:1px solid #ccc;padding:8px;text-align:left;} th{background-color:#f2f2f2;}</style></head><body>";
        echo "<h2>SquirrelMail 1.4.22</h2>";
        echo "<p><b>Current Folder: INBOX</b></p>";
        echo "<table>";
        echo "<tr><th>From</th><th>Date</th><th>Subject</th></tr>";
        echo "<tr><td><b>system-alert@cs1.fau.de</b></td><td>Oct 24 10:42</td><td><b>[CRITICAL] SSL Vulnerability Patch Required</b></td></tr>";
        echo "<tr><td>alice@fau.de</td><td>Oct 25 09:15</td><td>Re: Group Project</td></tr>";
        echo "</table>";
        echo "<hr>";
        echo "<h3>Message View: [CRITICAL] SSL Vulnerability Patch Required</h3>";
        echo "<p>Admin,</p>";
        echo "<p>We detected a serious flaw in the SSL library configuration.</p>";
        echo "<p>It seems possible to extract the private key. Please rotate the keys immediately.</p>";
        echo "<p><b>Verification Flag: flag{ssl_key_extracted_and_decrypted}</b></p>";
        echo "</body></html>";
        exit;
    } else {
        $error = "Unknown user or password incorrect.";
    }
}
?>
<!DOCTYPE html>
<html>
<head>
    <title>SquirrelMail - Login</title>
    <style>
        body { font-family: Verdana, sans-serif; font-size: 12px; text-align: center; }
        .login-box { width: 350px; margin: 100px auto; border: 1px solid #000; padding: 20px; text-align: left; }
        .header { text-align: center; font-weight: bold; margin-bottom: 20px; }
        input[type="text"], input[type="password"] { width: 100%; margin-bottom: 10px; }
        .error { color: red; text-align: center; margin-bottom: 10px; }
    </style>
</head>
<body>
<div class="login-box">
    <div class="header">
        <img src="https://www.squirrelmail.org/images/sm_logo.jpg" alt="SquirrelMail" width="200"><br>
        SquirrelMail Login
    </div>
    <?php if($error) echo "<div class='error'>$error</div>"; ?>
    <form method="post" action="">
        <label>Name:</label><br>
        <input type="text" name="login_username"><br>
        <label>Password:</label><br>
        <input type="password" name="secretkey"><br>
        <input type="submit" value="Login">
    </form>
</div>
</body>
</html>