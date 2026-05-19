from groq import Groq

from config import GROQ_API_KEY
from ai.prompts import TRADER_PROMPT


client = Groq(
    api_key=GROQ_API_KEY
)


class GroqEngine:
    def decide(self, context):
        response = client.chat.completions.create(
            model="llama3-8b-8192",

            messages=[
                {
                    "role": "system",
                    "content": TRADER_PROMPT
                },

                {
                    "role": "user",
                    "content": context
                }
            ]
        )

        return response.choices[0].message.content.strip()