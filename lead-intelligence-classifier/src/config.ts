import "dotenv/config";

export const env = {
  port: Number(process.env.PORT ?? 3333),
  openAiApiKey: process.env.OPENAI_API_KEY ?? "",
  openAiModel: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
  whatsappVerifyToken: process.env.WHATSAPP_VERIFY_TOKEN ?? "",
  whatsappAccessToken: process.env.WHATSAPP_ACCESS_TOKEN ?? "",
  whatsappPhoneNumberId: process.env.WHATSAPP_PHONE_NUMBER_ID ?? "",
  whatsappAutoReply: (process.env.WHATSAPP_AUTO_REPLY ?? "false").toLowerCase() === "true",
  corsOrigin: process.env.CORS_ORIGIN ?? "*"
};