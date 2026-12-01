import { handleSalonChatRequest } from "../src/lib/salonChatService.js";

export default async function handler(req, res) {
  return handleSalonChatRequest(req, res, process.env);
}
