/* import OpenAI from "openai";
import { OPENAI_API_KEY } from "../assets/asserts";
const client = new OpenAI({
  apiKey: OPENAI_API_KEY,  dangerouslyAllowBrowser: true
});

export default client;
 */

import OpenAI from "openai";

const client = new OpenAI({
  apiKey: import.meta.env.VITE_GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
  dangerouslyAllowBrowser: true
});

export default client;