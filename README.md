# Mujtaba Laith — IT & Network Infrastructure Knowledge Hub
# مجتبى ليث — مركز معرفة تقنية المعلومات والبنية التحتية

**Live site / الموقع:** https://mujtaba-it.pages.dev

A free, bilingual (Arabic / English) static website that shares practical IT and network-infrastructure knowledge from hands-on work in Basra, Iraq: real troubleshooting cases, an interactive network visualization, and a library of PDF field guides.

موقع ثابت مجاني بالعربية والإنجليزية يشارك معرفة عملية في الشبكات والبنية التحتية، من واقع العمل الميداني في البصرة، العراق: حالات تشخيص حقيقية، ومشهد شبكة تفاعلي، ومكتبة أدلة PDF.

---

## What's inside / المحتوى

- **Interactive network scene** — ISP → FortiGate 100F → Cisco core → LAN (illustrative, not a live network).
- **Troubleshooting case studies** — how to read symptoms and use a differential test to narrow down causes (e.g. one switch port learning dozens of MAC addresses).
- **PDF knowledge library (9 guides)** — FortiGate, Cisco, Windows Server, RADIUS, CCTV, monitoring (PRTG), protocols, controllers, core stack. Each guide is also readable page-by-page on the site.
- **Bilingual** — Arabic (default) and English under `/en/`.

## Project structure / هيكل المشروع

```
index.html          Arabic home page
en/                 English pages
pdf/                The PDF guides
assets/             CSS, JavaScript, images, page previews of the guides
sitemap.xml         SEO
robots.txt          SEO
_headers            Cloudflare Pages security and cache headers
```

## Run locally / التشغيل محلياً

No build step and no dependencies. Open the folder in VS Code and run `index.html` with the Live Server extension, or:

```bash
python -m http.server 8000
# then open http://localhost:8000
```

## Deploy / النشر

Hosted on **Cloudflare Pages**. Connect this repository, leave the build command empty, and set the output directory to the repository root.

## License / الرخصة

- **Code** (HTML, CSS, JavaScript): [MIT](LICENSE)
- **Guides and written content** (PDFs, case studies): free to share and adapt with attribution to *Mujtaba Laith* (CC BY 4.0).

The guides are for learning and revision; configuration details may differ by firmware version and device model.

## Contact / التواصل

- LinkedIn: https://www.linkedin.com/in/mujtaba-l/
- Website: https://mujtaba-it.pages.dev

Corrections and suggestions are welcome through Issues and Pull Requests. / التصحيحات والاقتراحات مرحّب بها عبر Issues و Pull Requests.


## Source snapshot / النسخة المصدرية

This branch contains the extracted V33 archive (108 website files). It is a historical snapshot, not a claim that the live Cloudflare site runs V33. No production deployment is performed by this workflow.
