
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").replace(/[\r\n]/g, "").trim();
    const subject = String(body.subject ?? "").replace(/[\r\n]/g, " ").trim();
    const message = String(body.message ?? "").trim();

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { success: false, message: "Tous les champs sont obligatoires." },
        { status: 400 }
      );
    }

    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASSWORD?.replace(/\s/g, "");
    const to = process.env.CONTACT_EMAIL;
    const host = process.env.SMTP_HOST;
    const port = Number(process.env.SMTP_PORT);

    if (!user || !pass || !to || !host || !port) {
      return NextResponse.json(
        { success: false, message: "L'envoi d'e-mails n'est pas configuré." },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: {
        user,
        pass,
      },
    });

    const senderName = name.replace(/["<>]/g, "");

    await transporter.sendMail({
      from: `"${senderName}" <${email}>`,
      to,
      replyTo: email,
      envelope: {
        from: user,
        to,
      },
      subject,
      text: `Nom : ${name}\nAdresse e-mail : ${email}\n\nMessage :\n${message}`,
    });

    return NextResponse.json({
      success: true,
      message: "Votre message a été envoyé avec succès.",
    });

  } catch (error) {
    console.error("Erreur envoi email :", error);

    return NextResponse.json(
      { success: false, message: "Erreur lors de l'envoi du message." },
      { status: 500 }
    );
  }
}
