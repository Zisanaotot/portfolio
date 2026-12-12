import json
import os
import re
from http.server import BaseHTTPRequestHandler
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen


EMAIL_PATTERN = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")
MAX_BODY_SIZE = 16_384


class handler(BaseHTTPRequestHandler):
    def _respond(self, status, payload):
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_POST(self):
        try:
            content_length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            self._respond(400, {"error": "Invalid request."})
            return

        if content_length <= 0 or content_length > MAX_BODY_SIZE:
            self._respond(413, {"error": "Your message is too large."})
            return

        try:
            payload = json.loads(self.rfile.read(content_length))
        except (json.JSONDecodeError, UnicodeDecodeError):
            self._respond(400, {"error": "Please send a valid message."})
            return

        if not isinstance(payload, dict):
            self._respond(400, {"error": "Please send a valid message."})
            return

        name = payload.get("name")
        email = payload.get("email")
        message = payload.get("message")
        if not all(isinstance(value, str) for value in (name, email, message)):
            self._respond(400, {"error": "Please complete all fields."})
            return

        name, email, message = name.strip(), email.strip(), message.strip()
        if not name or len(name) > 100:
            self._respond(400, {"error": "Please enter a name under 100 characters."})
            return
        if len(email) > 254 or not EMAIL_PATTERN.fullmatch(email):
            self._respond(400, {"error": "Please enter a valid email address."})
            return
        if not message or len(message) > 5000:
            self._respond(400, {"error": "Please enter a message under 5,000 characters."})
            return

        api_key = os.environ.get("RESEND_API_KEY")
        recipient = os.environ.get("CONTACT_EMAIL")
        sender = os.environ.get("RESEND_FROM_EMAIL")
        if not api_key or not recipient or not sender:
            self._respond(503, {"error": "The contact form is not configured yet. Please try again later."})
            return

        email_data = {
            "from": sender,
            "to": [recipient],
            "reply_to": email,
            "subject": "New portfolio message from {}".format(name),
            "text": "From: {} <{}>\n\n{}".format(name, email, message),
        }
        request = Request(
            "https://api.resend.com/emails",
            data=json.dumps(email_data).encode("utf-8"),
            headers={
                "Authorization": "Bearer {}".format(api_key),
                "Content-Type": "application/json",
            },
            method="POST",
        )
        try:
            with urlopen(request, timeout=10) as response:
                if response.status < 200 or response.status >= 300:
                    self._respond(502, {"error": "Your message could not be sent right now."})
                    return
        except (HTTPError, URLError, TimeoutError) as error:
            print("Contact email delivery failed: {}".format(error))
            self._respond(502, {"error": "Your message could not be sent right now. Please try again."})
            return

        self._respond(200, {"ok": True})
