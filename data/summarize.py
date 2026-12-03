import csv, statistics
from pathlib import Path
rows=list(csv.DictReader((Path(__file__).with_name("reported-trials.csv")).open(encoding="utf-8")))
for name in dict.fromkeys(r["condition"] for r in rows):
    group=[r for r in rows if r["condition"]==name]
    wins=[float(r["website_display_seconds"]) for r in group if r["outcome"]=="win"]
    print(name, {"attempts":len(group), "wins":len(wins), "win_rate":len(wins)/len(group), "mean_success_seconds":statistics.mean(wins), "median_success_seconds":statistics.median(wins), "fastest_success_seconds":min(wins), "slowest_success_seconds":max(wins)})
