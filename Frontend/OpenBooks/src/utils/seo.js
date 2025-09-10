export function setDocumentTitle(title) {
  if (typeof document !== 'undefined' && title) {
    document.title = `${title} | OpenBooks`;
  }
}

export function setMetaDescription(description) {
  if (typeof document === 'undefined') return;
  let tag = document.querySelector('meta[name="description"]');
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute('name', 'description');
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', description || 'OpenBooks - Librairie numérique moderne');
}

export function setCanonical(url) {
  if (typeof document === 'undefined') return;
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url || window.location.href);
}

export function setOpenGraph({ title, description, url, image }) {
  if (typeof document === 'undefined') return;
  const set = (name, content, property = true) => {
    const selector = property ? `meta[property='${name}']` : `meta[name='${name}']`;
    let tag = document.querySelector(selector);
    if (!tag) { tag = document.createElement('meta'); document.head.appendChild(tag); }
    if (property) tag.setAttribute('property', name); else tag.setAttribute('name', name);
    tag.setAttribute('content', content || '');
  };
  if (title) set('og:title', title);
  if (description) set('og:description', description);
  set('og:type', 'website');
  set('og:url', url || window.location.href);
  if (image) set('og:image', image);
}

export function setTwitter({ title, description, image }) {
  if (typeof document === 'undefined') return;
  const set = (name, content) => {
    let tag = document.querySelector(`meta[name='${name}']`);
    if (!tag) { tag = document.createElement('meta'); tag.setAttribute('name', name); document.head.appendChild(tag); }
    tag.setAttribute('content', content || '');
  };
  set('twitter:card', 'summary_large_image');
  if (title) set('twitter:title', title);
  if (description) set('twitter:description', description);
  if (image) set('twitter:image', image);
}

export function setStructuredData(data) {
  if (typeof document === 'undefined') return;
  let script = document.querySelector('script[type="application/ld+json"]');
  if (!script) {
    script = document.createElement('script');
    script.setAttribute('type', 'application/ld+json');
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}

export function setViewport(content = 'width=device-width, initial-scale=1') {
  if (typeof document === 'undefined') return;
  let tag = document.querySelector('meta[name="viewport"]');
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute('name', 'viewport');
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export function setSEO({ title, description, url, image, structuredData, viewport }) {
  try {
    setDocumentTitle(title);
    setMetaDescription(description);
    setCanonical(url);
    setOpenGraph({ title, description, url, image });
    setTwitter({ title, description, image });
    if (structuredData) setStructuredData(structuredData);
    if (viewport !== false) setViewport(viewport);
  } catch (error) {
    console.warn('SEO setup failed:', error);
  }
}
