# 포트폴리오 미리보기 서버
# 실행:  python3 serve.py   →  http://localhost:5173
#
# 파이썬 기본 서버(http.server)는 영상의 "중간 부분만 달라"는 요청(Range)을
# 지원하지 않아서, 영상 재생바를 옮겨도 그 지점으로 이동하지 않습니다.
# 이 서버는 그 요청을 지원해서 재생바 이동이 정상으로 됩니다.
import os
import re
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

PORT = 5173
ROOT = os.path.dirname(os.path.abspath(__file__))


class RangeHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def end_headers(self):
        self.send_header("Accept-Ranges", "bytes")
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()

    def send_head(self):
        rng = self.headers.get("Range")
        path = self.translate_path(self.path)
        if not rng or not os.path.isfile(path):
            return super().send_head()
        m = re.match(r"bytes=(\d*)-(\d*)", rng)
        if not m:
            return super().send_head()
        size = os.path.getsize(path)
        start = int(m.group(1)) if m.group(1) else max(0, size - int(m.group(2) or 0))
        end = int(m.group(2)) if m.group(1) and m.group(2) else size - 1
        end = min(end, size - 1)
        if start >= size or start > end:
            self.send_response(416)
            self.send_header("Content-Range", f"bytes */{size}")
            self.end_headers()
            return None
        f = open(path, "rb")
        f.seek(start)
        self.send_response(206)
        self.send_header("Content-Type", self.guess_type(path))
        self.send_header("Content-Range", f"bytes {start}-{end}/{size}")
        self.send_header("Content-Length", str(end - start + 1))
        self.end_headers()
        self._remaining = end - start + 1
        return f

    def copyfile(self, source, outputfile):
        remaining = getattr(self, "_remaining", None)
        if remaining is None:
            return super().copyfile(source, outputfile)
        try:
            while remaining > 0:
                chunk = source.read(min(64 * 1024, remaining))
                if not chunk:
                    break
                outputfile.write(chunk)
                remaining -= len(chunk)
        except (BrokenPipeError, ConnectionResetError):
            pass  # 재생바를 옮기면 브라우저가 이전 요청을 끊는데, 정상입니다
        finally:
            self._remaining = None

    def log_message(self, fmt, *args):
        pass  # 터미널이 요청 기록으로 가득 차지 않게


if __name__ == "__main__":
    print(f"포트폴리오 서버: http://localhost:{PORT}  (끄려면 Ctrl + C)")
    ThreadingHTTPServer(("", PORT), RangeHandler).serve_forever()
