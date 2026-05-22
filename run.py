import http.server
import os
import socket
import socketserver
import threading
import time
import webbrowser
from pathlib import Path

SITE_DIR = Path(__file__).resolve().parent / "site"
START_PAGE = "index.html"
PORT = 8000


def find_free_port(start):
    port = start
    while port < start + 20:
        s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        try:
            s.bind(("127.0.0.1", port))
            s.close()
            return port
        except OSError:
            s.close()
            port += 1
    return start


def main():
    if not SITE_DIR.is_dir():
        print("Не найдена папка site/")
        return

    os.chdir(SITE_DIR)
    port = find_free_port(PORT)
    url = "http://localhost:" + str(port) + "/" + START_PAGE

    handler = http.server.SimpleHTTPRequestHandler
    httpd = socketserver.ThreadingTCPServer(("127.0.0.1", port), handler)

    print("=" * 50)
    print("  Tengri Avia")
    print("  Адрес: " + url)
    print("  Остановить: Ctrl+C")
    print("=" * 50)

    t = threading.Thread(target=httpd.serve_forever, daemon=True)
    t.start()
    time.sleep(0.3)
    webbrowser.open(url)

    try:
        while True:
            time.sleep(1)
    except KeyboardInterrupt:
        print("\nОстановка...")
        httpd.shutdown()


if __name__ == "__main__":
    main()
