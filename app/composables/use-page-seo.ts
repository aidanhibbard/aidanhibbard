export default (title: string, description: string) => {
  const site = useSiteConfig()

  useSeoMeta({
    title,
    description,
    author: site.name,
    ogTitle: title,
    ogDescription: description,
    twitterCard: 'summary_large_image',
    twitterTitle: title,
    twitterDescription: description,
  })
  defineOgImage('Portfolio', { title, siteName: site.name }, { alt: `${title} | ${site.name}` })
}
