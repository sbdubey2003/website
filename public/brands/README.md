# N4T Original Brand Logos (`public/brands/`)

This directory stores the local vector (`.svg`) and lossless-optimized raster (`.webp`) brand marks rendered in `components/BrandLogos.tsx`, `components/ChannelPartners.tsx`, `components/WhyChooseUs.tsx`, and `components/Services.tsx`.

## Replacing or Adding Custom Brand Logos

1. Drop your official brand artwork file here (prefer transparent `.svg`, `.webp`, or `.png`).
2. To replace an existing OEM mark cleanly without changing component code, overwrite its matching filename below:
   - `dell.svg`, `hp.svg`, `lenovo.svg`, `asus.svg`, `apple.svg`
   - `canon.svg`, `epson.svg`, `brother.svg`
   - `cisco.svg`, `dlink.svg`, `fortinet.svg`, `sophos.svg`, `ubiquiti.svg`
   - `schneider.svg`, `apc.svg`, `commscope.webp`, `molex.svg`, `netrack.svg`
   - `hikvision.svg`, `cpplus.webp`, `dahua.svg`, `honeywell.svg`, `essl.webp`, `zkteco.webp`
   - `microsoft.svg`, `intel.svg`, `westerndigital.svg`, `seagate.svg`
3. If adding a brand with a new filename or extension (for example `valrack.png`), register its slug, `src`, natural `width`, `height`, and keyword matchers inside `BRAND_ASSET_CATALOG` in `components/BrandLogos.tsx` and rebuild with `npm run build`.
