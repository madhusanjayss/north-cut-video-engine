from pathlib import Path
s=Path('finish.py').read_text('utf-8-sig').split('for i in range(17)')[0].replace('Base,Arial,56','Base,Arial,86').replace('740,884,887','840,840.48,842.65,843.12,843.65,884,887,682.36').replace('hit(t,1472,.065,.063)','hit(t,461,.048/(1+(t-658.54)*4),.048,.73)').replace('for r in a:\n if r',"""for t in [286,287.55,288.35,290.85,292.44,684.4,731,732.9,736,736.4,738,738.42,746,747,788,791.4]:
 hit(t,99 if t>290 else 622,.066,.14,.68)
for r in a:
 if r""").replace('0.05:sample','0.028:sample')
exec(s)
