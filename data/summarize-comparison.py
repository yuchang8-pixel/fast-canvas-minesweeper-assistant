import json
import statistics
from pathlib import Path

data = json.loads(Path(__file__).with_name('version-comparison-reported.json').read_text(encoding='utf-8'))
summary = {}
for version in ('2.2.0', '3.1.0'):
    batches = [batch for batch in data['batches'] if batch['version'] == version]
    wins = [value for batch in batches for value in batch['wins']]
    losses = [value for batch in batches for value in batch['losses']]
    total = len(wins) + len(losses)
    summary[version] = {
        'attempts': total, 'wins': len(wins), 'losses': len(losses),
        'win_rate': len(wins) / total,
        'mean_success_display_seconds': statistics.mean(wins),
        'median_success_display_seconds': statistics.median(wins),
        'min_success_display_seconds': min(wins),
        'max_success_display_seconds': max(wins),
    }
old = summary['2.2.0']['mean_success_display_seconds']
new = summary['3.1.0']['mean_success_display_seconds']
summary['descriptive_comparison'] = {
    'old_mean_divided_by_new_mean': old / new,
    'relative_reduction_in_mean_display_time': 1 - new / old,
    'paired_boards': False,
    'note': 'Rounded website readings; observational version comparison, not isolated algorithm speedup.',
}
print(json.dumps(summary, ensure_ascii=False, indent=2))
