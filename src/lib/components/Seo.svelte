<script>
  const SITE = 'https://klanglandet.se';

  let { title, description, path = '/', noindex = false, jsonLd = null } = $props();

  const fullTitle = $derived(title === 'Klanglandet' ? title : `${title} | Klanglandet`);
  const url = $derived(`${SITE}${path}`);
  // JSON-LD is static data written in this repo; escaping "<" keeps it from
  // ever closing the surrounding <script> element.
  const jsonLdScript = $derived(
    jsonLd
      ? `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}<\/script>`
      : ''
  );
</script>

<svelte:head>
  <title>{fullTitle}</title>
  <meta name="description" content={description} />
  {#if noindex}
    <meta name="robots" content="noindex" />
  {:else}
    <link rel="canonical" href={url} />
  {/if}

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="sv_SE" />
  <meta property="og:site_name" content="Klanglandet" />
  <meta property="og:title" content={fullTitle} />
  <meta property="og:description" content={description} />
  <meta property="og:url" content={url} />
  <meta property="og:image" content="{SITE}/og-image.jpg" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={fullTitle} />
  <meta name="twitter:description" content={description} />
  <meta name="twitter:image" content="{SITE}/og-image.jpg" />

  {#if jsonLdScript}
    {@html jsonLdScript}
  {/if}
</svelte:head>
