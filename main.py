from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os

HOST = "127.0.0.1"
PORT = 8000


class ProjectHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=os.getcwd(), **kwargs)

    def log_message(self, format, *args):
        return


def main():
    os.chdir(os.path.dirname(os.path.abspath(__file__)))

    server = ThreadingHTTPServer((HOST, PORT), ProjectHandler)
    print("AI Tic-Tac-Toe mini app is running.")
    print(f"Open this link in your browser: http://{HOST}:{PORT}")
    print("Press Ctrl+C to stop the server.")

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nServer stopped.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
