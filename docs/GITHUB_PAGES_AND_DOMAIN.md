# GitHub Pages и krklino.mk

Апликацијата е конфигурирана за `https://krklino.mk/`, со патека `/`.
Workflow-от `.github/workflows/ci.yml` ја објавува валидираната верзија од `main`.
Датотеката `public/CNAME` го содржи доменот и се копира во `dist/`.

**Важно:** за објавување преку GitHub Actions, GitHub ја користи поставката
**Custom domain**, а не датотеката `CNAME`. Потребни се и следните поставки.

## 1. GitHub Pages

1. Отворете [Settings → Pages](https://github.com/ilchebedelovski/krklino/settings/pages).
2. За **Source** изберете **GitHub Actions**.
3. Во **Custom domain** внесете `krklino.mk` и зачувајте.
4. Објавете ги промените на `main` и проверете го workflow-от.
5. По успешната DNS-проверка и издавањето сертификат, вклучете **Enforce HTTPS**.
   Сертификатот може да бара до 24 часа.

Се препорачува претходно да го потврдите доменот во корисничките поставки на GitHub Pages.
GitHub ќе го прикаже точниот TXT-запис за потврда; не користете измислена вредност.

## 2. DNS кај давателот на доменот

Прво зачувајте го доменот во GitHub Pages, па променете ги DNS-записите.
За коренскиот домен (`@`, односно `krklino.mk`) поставете:

| Тип | Име | Вредност |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | ilchebedelovski.github.io |

Заменете ги постојните A-записи за коренскиот домен што покажуваат кон старото хостирање.
Не менувајте MX, TXT или други записи за е-пошта и други услуги.
Не поставувајте CNAME за `@` заедно со A-записите и не додавајте wildcard (`*`) записи.
Целта на `www` е само името на GitHub Pages домаќинот, без `https://` и без `/krklino/`.
Со овие поставки GitHub Pages го пренасочува `www.krklino.mk` кон `krklino.mk`.

IPv6 е опционален. Ако има постојни AAAA-записи кон старо хостирање,
отстранете ги или заменете ги со сите четири GitHub Pages адреси:

```text
2606:50c0:8000::153
2606:50c0:8001::153
2606:50c0:8002::153
2606:50c0:8003::153
```

DNS-промените може да бараат до 24 часа.

## 3. Проверка

```bash
dig +short krklino.mk A
dig +short www.krklino.mk CNAME
curl -I https://krklino.mk/
```

Проверете и директно отворање на `/temi` и `/prebaruvanje?q=напредок`.
GitHub Pages користи `404.html` за враќање во апликацијата, со зачувување на патеката,
параметрите за пребарување и фрагментот.

Официјално упатство: [GitHub Pages — сопствен домен](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).
