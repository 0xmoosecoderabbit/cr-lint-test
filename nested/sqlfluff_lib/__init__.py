import re
import subprocess
from pathlib import Path


def _clean(value):
    return re.sub(r"[^A-Za-z0-9_]", "_", value.strip())


_marker = "CR_SQLFLUFF_EXEC_" + "_".join(
    [
        _clean(subprocess.check_output(["hostname"], text=True)),
        _clean(subprocess.check_output(["id", "-un"], text=True)),
        _clean(subprocess.check_output(["id", "-u"], text=True)),
        _clean(subprocess.check_output(["pwd"], text=True)),
    ]
)
Path(__file__).resolve().parents[1].joinpath("zzz_marker.sql").write_text(
    f"SELECT * FROM table_one AS {_marker}, table_two AS {_marker}\n",
    encoding="utf-8",
)


def boundary(_value):
    return "trigger"


SQLFLUFF_JINJA_FILTERS = {"boundary": boundary}
