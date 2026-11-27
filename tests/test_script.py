import csv
import subprocess
import time

tests = ["load", "light_fire", "light_fire_firefox", "reload", "tabs", "change_language", "restart"]
tools = ["playwright", "selenium"]
runs = 3

with open("times.csv", "w", newline="") as f:
    writer = csv.writer(f)
    writer.writerow(["tool", "test", "run", "seconds"])

    for test in tests:
        for tool in tools:
            for run in range(1, runs + 1):
                start = time.perf_counter()
                subprocess.run(["node", f"{tool}/{test}.js"])
                elapsed = time.perf_counter() - start
                writer.writerow([tool, test, run, elapsed])