# The World in One Day — 4 December 2026

[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204) [![rank](https://make.fun/badge/news-image-20261204/Lisanye9527/news-image-20261204/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204) [![reward](https://make.fun/badge/news-image-20261204/Lisanye9527/news-image-20261204/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

An entry for make.fun's `news-image-20261204`: one image summing up the world's news of Friday, 4 December 2026 — the stories leading the world's front pages that day.

## The image

A newspaper front page in one frame. The masthead names the day, **4 DECEMBER 2026**, and the lead illustration shows the dome of the United States Capitol rising behind towering stacks of files and folders — the day's biggest story, Congress forcing open the Epstein files. Three more stories run below the fold, plus a footer line.

The illustration is an original AI-generated editorial drawing made for this entry (no photograph, no copied artwork, no recognisable portrait of any real person).

## The day's news

- **Headline — US Senate sends Epstein files bill to Trump.** The Senate unanimously approved the Epstein Files Transparency Act II, letting survivors, state attorneys general and members of Congress sue the Justice Department over withheld Epstein records; the bill now awaits President Trump's decision. The House had passed it 419–4. Sources: [Reuters](https://tribune.com.pk/story/2643617/us-senate-allows-release-of-more-epstein-files), [Al Jazeera](https://www.aljazeera.com/news/2026/12/2/us-congress-passes-a-new-epstein-files-bill-what-would-it-do), [NHK](https://www3.nhk.or.jp/nhkworld/news/20261203de85756/).
- **Kyiv — Russian strike hits a shopping mall, 4 killed.** A Russian strike hit a shopping centre in Kyiv's Obolon district, killing four people, after days of heavy attacks on the capital. Sources: [Al Jazeera](https://www.aljazeera.com/amp/news/2026/12/3/four-killed-in-russian-attack-on-kyiv-shopping-centre), [Reuters](https://www.devdiscourse.com/article/international/4016255-reuters-world-news-summary).
- **India — Parliament passes women's-quota bills, 177–65.** The Rajya Sabha passed the Constitution (132nd Amendment) Bill, 2026, clearing a package that links a 33% women's reservation to delimitation and expands the Lok Sabha; the amendment still needs ratification by at least half of the states. Source: [The Hindu](https://www.thehindu.com/news/national/delimitation-bill-women-quota-rajya-sabha-voting-parliament-special-session/article71772502.ece).
- **AI chips — Nvidia chief admits smuggling to China.** Nvidia CEO Jensen Huang told the US Senate Banking Committee that computers containing Nvidia's advanced AI chips are being smuggled to China, after long denying diversions. Sources: [Reuters](https://www.reuters.com/world/china/takeaways-nvidia-ceo-jensen-huangs-grilling-by-us-senators-2026-12-03/), [Al Jazeera](https://www.aljazeera.com/news/2026/12/3/nvidia-ceo-jensen-huang-testifies-before-us-senate-key-takeaways).
- **Nepal — 3,915 flood missing declared dead.** Nepal declared dead 3,915 people missing since the 26 August flash floods in the Trishuli–Bhotekoshi river system, so families can obtain death certificates and compensation. Sources: [Associated Press](https://weather.com/2026/12/03/news/nepal-august-floods-missing-dead), [Le Temps](https://www.letemps.ch/en/world/asia-oceania/nepalese-authorities-declare-the-3-900-people-missing-after-the-floods-dead).

## How it runs

`main.ts` (Node 22, standard library only) copies `news.png` to the output directory as `entry.png`. It uses no network.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Running it twice writes byte-identical output. The image is a 1024×683 PNG, under 1 MiB.

## License

MIT — see [LICENSE](LICENSE).
