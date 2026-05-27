import os
import requests
from django.core.mail.backends.base import BaseEmailBackend
from django.conf import settings

class BrevoEmailBackend(BaseEmailBackend):
    def send_messages(self, email_messages):
        print("[BrevoEmailBackend] send_messages called with:", email_messages)
        if not email_messages:
            print("[BrevoEmailBackend] No email messages to send.")
            return 0

        api_key = os.getenv('BREVO_API_KEY')
        if not api_key:
            api_key = getattr(settings, 'BREVO_API_KEY', None)

        if not api_key:
            print("[BrevoEmailBackend] BREVO_API_KEY is missing!")
            raise ValueError("BREVO_API_KEY is not configured in environment variables or Django settings.")

        headers = {
            'accept': 'application/json',
            'api-key': api_key,
            'content-type': 'application/json',
        }

        sent_count = 0
        for message in email_messages:
            try:
                sender_email = message.from_email or getattr(settings, 'DEFAULT_FROM_EMAIL', None) or os.getenv('EMAIL_HOST_USER')
                to_list = [{"email": to_email} for to_email in message.to]
                if not to_list:
                    print("[BrevoEmailBackend] No recipients for message:", message)
                    continue

                payload = {
                    "sender": {"email": sender_email, "name": "Aphrodite Team"},
                    "to": to_list,
                    "subject": message.subject,
                }

                html_content = None
                if hasattr(message, 'alternatives') and message.alternatives:
                    for alt in message.alternatives:
                        if alt[1] == 'text/html':
                            html_content = alt[0]
                            break

                if html_content:
                    payload["htmlContent"] = html_content
                    payload["textContent"] = message.body
                else:
                    payload["textContent"] = message.body

                print(f"[BrevoEmailBackend] Sending payload: {payload}")
                response = requests.post(
                    'https://api.brevo.com/v3/smtp/email',
                    headers=headers,
                    json=payload,
                    timeout=15
                )
                print(f"[BrevoEmailBackend] Response: {response.status_code} {response.text}")
                if response.status_code == 201:
                    sent_count += 1
                else:
                    print(f"[BrevoEmailBackend] Failed to send email: {response.text}")
            except Exception as e:
                print(f"[BrevoEmailBackend] Exception: {e}")

        return sent_count