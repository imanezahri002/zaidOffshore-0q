
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const { name, email, subject, message } = await request.json();

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { success: false, message: "Tous les champs sont obligatoires." },
        { status: 400 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: true,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD,
      },
    });

    await transporter.sendMail({
      from: `"Formulaire de contact" <${process.env.SMTP_USER}>`,
      to: process.env.CONTACT_EMAIL,
      replyTo: email,
      subject: `Nouveau message : ${subject}`,
      text: `
Nom : ${name}
Email : ${email}

Message :
${message}
      `,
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
