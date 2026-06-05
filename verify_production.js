import { GoogleGenAI } from "@google/genai";
import fetch from "node-fetch";

async function run() {
  console.log("Checking production API proxy...");
  try {
    const res = await fetch("http://localhost:3000/api/gemini/v1beta/models/gemini-2.5-flash:generateContent", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contents: [{ parts: [{ text: "Hello" }] }] })
    });

    console.log("Status:", res.status);
    if(res.status === 200) {
      console.log("SUCCESS: Proxy correctly forwarded request");
    } else {
      console.log("FAILED:", await res.text());
    }
  } catch (e) {
    console.log("Error:", e.message);
  }
}
run();
