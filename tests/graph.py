import pandas as pd

data_frame = pd.read_csv('times.csv')
means = data_frame.groupby(['test', 'tool'])['seconds'].mean().unstack()

graph = means.plot.bar(title='Mean run times for Selenium and Playwright\n on test cases with low number of branches')
graph.set_xlabel('test case')
graph.set_ylabel('mean time (sec)')
fig = graph.get_figure()
fig.tight_layout()
fig.savefig('plot.png')