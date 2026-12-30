import json
import contextlib
import io
import os
import sys
import tempfile
from pathlib import Path

class LimitedText(io.StringIO):
    def write(self, s):
        if self.tell() + len(s) > 32000:
            raise RuntimeError("Output limit exceeded")
        return super().write(s)

def normal_output(value):
    return value.replace("\r\n", "\n").rstrip("\n")

def equal_value(actual, expected):
    # Booleans must be booleans, numeric int/float equivalents are accepted.
    if isinstance(expected, bool):
        return type(actual) is bool and actual == expected
    if expected is None:
        return actual is None
    if isinstance(expected, (int, float)):
        return type(actual) in (int, float) and actual == expected
    if isinstance(expected, dict):
        return isinstance(actual, dict) and actual.keys() == expected.keys() and all(equal_value(actual[k], v) for k, v in expected.items())
    if isinstance(expected, list):
        return isinstance(actual, list) and len(actual) == len(expected) and all(equal_value(a, b) for a, b in zip(actual, expected))
    return type(actual) is type(expected) and actual == expected

def evaluate(payload):
    results = []
    for idx, case in enumerate(payload["cases"]):
        output, errors = LimitedText(), LimitedText()
        original_stdin, old_cwd = sys.stdin, os.getcwd()
        scope = {"__name__": "__main__"}
        actual, error = None, None
        try:
            with tempfile.TemporaryDirectory() as folder:
                try:
                    os.chdir(folder)
                    for path, content in case.get("files", {}).items():
                        Path(path).write_text(content, encoding="utf-8")
                    sys.stdin = io.StringIO(case.get("input", ""))
                    with contextlib.redirect_stdout(output), contextlib.redirect_stderr(errors):
                        exec(compile(payload["code"], "solution.py", "exec"), scope)
                        if payload["kind"] == "function":
                            args = case["args"].copy()
                            for index in case.get("tuple_args", []):
                                args[index] = tuple(args[index])
                            fn = scope.get(payload["function"])
                            if not callable(fn):
                                raise NameError("Define the function " + payload["function"] + "()")
                            actual = fn(*args)
                        else:
                            actual = normal_output(output.getvalue())
                    if payload["kind"] == "stdout":
                        passed = actual == normal_output(case["expected"])
                    else:
                        passed = equal_value(actual, case["expected"])
                    try:
                        json.dumps(actual, allow_nan=False)
                    except (TypeError, ValueError):
                        actual = repr(actual)[:1000]
                    result={"passed":passed,"actual":actual,"stdout":output.getvalue()[:2000],"error":None}
                finally:
                    os.chdir(old_cwd)
            results.append(result)
        except BaseException as e:
            error = f"{type(e).__name__}: {e}"
            if isinstance(e, SyntaxError):
                error += f" (line {e.lineno})"
            results.append({"passed":False,"actual":None,"stdout":output.getvalue()[:2000],"error":error[:1000]})
        finally:
            sys.stdin = original_stdin
            os.chdir(old_cwd)
    return results

def grade_json(payload_json):
    return json.dumps(evaluate(json.loads(payload_json)), ensure_ascii=False, allow_nan=False)
