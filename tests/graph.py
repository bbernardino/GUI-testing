import pandas as pd

df = pd.read_csv('times.csv')
means = df.groupby(['test', 'tool'])['seconds'].mean().unstack()

means.plot.bar().get_figure().savefig('plot.png')