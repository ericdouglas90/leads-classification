import { env } from "../config.js";

export async function sendWhatsAppTextMessage(to: string, message: string): Promise<void> {
  if (!env.whatsappAccessToken || !env.whatsappPhoneNumberId) {
    return;
  }

  const url = `https://graph.facebook.com/v21.0/${env.whatsappPhoneNumberId}/messages`;

  await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${env.whatsappAccessToken}`
    },
    body: JSON.stringify({
      messaging_product: "whatsapp",
      to,
      type: "text",
      text: { body: message }
    })
  });
}