import csv
import subprocess
import time

long_tests = ["build_hut", "fail_hut", "gather_wood"]
tools = ["playwright", "selenium"]
runs = 2

with open("long_times.csv", "w", newline="") as f:
    writer = csv.writer(f)
    writer.writerow(["tool", "long_test", "run", "seconds"])

    for test in long_tests:
        for tool in tools:
            for run in range(1, runs + 1):
                start = time.perf_counter()
                subprocess.run(["node", f"{tool}/{test}.js"])
                elapsed = time.perf_counter() - start
                writer.writerow([tool, test, run, elapsed])
