import { projects, site } from "../lib/data";
export default function sitemap() { return ["", ...projects.map(p => `/projects/${p.slug}`)].map(path => ({ url: site.url + path })); }
