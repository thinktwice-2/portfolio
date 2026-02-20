<?php
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require 'src/Exception.php';
require 'src/PHPMailer.php';
require 'src/SMTP.php';

if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $name    = $_POST["name"] ?? "";
    $email   = $_POST["email"] ?? "";
    $phone   = $_POST["phone"] ?? "";
    $subject = $_POST["subject"] ?? "New Contact Message";
    $message = $_POST["message"] ?? "";

    $mail = new PHPMailer(true);

    try {
        // 🔧 SMTP SETTINGS
        $mail->isSMTP();
        $mail->Host       = 'smtp.gmail.com';
        $mail->SMTPAuth   = true;

        // 🔴 REPLACE WITH YOUR REAL GMAIL + APP PASSWORD
        $mail->Username   = 'owusuisaac3659@gmail.com';
        $mail->Password   = 'zgocvnrwtsbpnuth';

        $mail->SMTPSecure = 'tls';
        $mail->Port       = 587;

        // 📩 EMAIL SETTINGS
        $mail->setFrom('owusuisaac3659@gmail.com', 'Website Contact');
        $mail->addAddress('owusuisaac3659@gmail.com');   // where messages go

        $mail->addReplyTo($email, $name);

        $mail->isHTML(true);
        $mail->Subject = $subject;

        $mail->Body = "
            <h3>New Contact Message</h3>
            <p><strong>Name:</strong> $name</p>
            <p><strong>Email:</strong> $email</p>
            <p><strong>Phone:</strong> $phone</p>
            <p><strong>Message:</strong><br>$message</p>
        ";

        $mail->send();
        echo "success";

    } catch (Exception $e) {
        echo "error";
    }
}
?>
