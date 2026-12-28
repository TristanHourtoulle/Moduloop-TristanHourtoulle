import { Resend } from "resend";
import ResetPassword from "../../../emails/ResetPassword";

function createResendClient(): Resend {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error("RESEND_API_KEY is not set");
  }
  return new Resend(apiKey);
}

export async function POST(request: Request) {
  try {
    const resend = createResendClient();
    const { receiver, resetCode, firstname } = await request.json();

    const data = await resend.emails.send({
      from: "Moduloop <no-reply@moduloop-impact.fr>",
      to: receiver,
      subject: "Réinitialisation de votre mot de passe Moduloop-Impact",
      react: ResetPassword({
        date: new Date().toLocaleDateString(),
        code: resetCode,
        firstName: firstname,
      }),
    });

    return new Response(JSON.stringify({ success: true, data }), {
      status: 200,
    });
  } catch (error: any) {
    console.error("Error sending email:", error);
    return new Response(
      JSON.stringify({ success: false, error: error.message }),
      { status: 500 }
    );
  }
}
