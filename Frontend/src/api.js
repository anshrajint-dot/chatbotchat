import axios from "axios";

export const sendVoiceText = async (text) => {
  const res = await axios.post("http://localhost:5000/voice", { text });
  return res.data.reply;
};
