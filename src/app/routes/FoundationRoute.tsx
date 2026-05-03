import { siteConfig } from '../../shared/config/siteConfig'

export function FoundationRoute() {
  return (
    <section className="surface-card space-y-4" aria-labelledby="foundation-title">
      <p className="eyebrow">Osnova na platformata</p>
      <h1 id="foundation-title" className="page-title">
        {siteConfig.defaultTitle}
      </h1>
      <p className="lead">
        Ova e pocetnata aplikaciska osnova za javnata strana na platformata.
        Narednite prikazni ke gi dodadat pocetnata strana, temite, prebaruvanjeto
        i objavenite sodrzini.
      </p>
    </section>
  )
}