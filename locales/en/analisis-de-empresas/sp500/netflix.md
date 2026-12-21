---
title: Netflix · How it uses AI
seo_title: "Netflix AI use cases in TV recommendations and promotional clips"
description: Discover what to watch on TV · Find clips suitable for promoting a title
lang: en
date: '2026-12-03'
video_date: 2026-12-04
date_modified: '2026-12-03'
hide:
- navigation
---

# Netflix · How it uses AI

**Research cutoff:** December 3, 2026.

**Which parts of Netflix does AI change?** On TV, AI Discover tests a way to ask for recommendations based on what a viewer feels like watching. In promotional asset preparation, MediaFM helps shortlist clips using information from each scene. Netflix reports a limited rollout in the first case and technical evaluation results in the second. [Netflix, AI Discover, 3 Nov 2026](https://about.netflix.com/en/news/introducing-ai-discover) · [Netflix TechBlog, MediaFM, evaluation](https://netflixtechblog.com/mediafm-the-multimodal-ai-foundation-for-media-understanding-at-netflix-e8c28df82e2d?source=rss------machine_learning-5)


{{ include_html("snippets/analisis-de-empresas/sp500/netflix/recorrido.html", anim_shell="on") }}

## What the company had before generative AI

Netflix already deployed models to production before the generative layer in AI Discover. In 2024 it described Metaflow as shared infrastructure for bringing data and machine learning applications to production. In 2025 it introduced improvements to TV recommendations and a separate, opt-in trial of generative search on iOS, with a different scope. [Netflix TechBlog, ML platform, 7 Mar 2024](https://netflixtechblog.com/supporting-diverse-ml-systems-at-netflix-2d2e6b6d205d?source=rss----2615bd06b42e--data_science) · [Netflix, TV experience, 2025](https://about.netflix.com/en/news/unveiling-our-innovative-new-tv-experience)

## What changed in two processes

**Process 1 · Discover what to watch on TV.** Netflix already ranked titles and rows using preference and viewing signals. In AI Discover, viewers choose and refine a theme, and a new layer combines generative models with recommendation systems. Netflix began with a small U.S. group using English on supported TVs. It did not disclose the group size, incremental plays or retention impact. [Netflix, AI Discover, 3 Nov 2026](https://about.netflix.com/en/news/introducing-ai-discover) · [Netflix TechBlog, engineering AI Discover, 17 Nov 2026](https://netflixtechblog.com/engineering-ai-discover-e244944cdc38?source=rss-c3aeaf49d8a4------2)

**Process 2 · Find clips suitable for promoting a title.** Netflix’s prior baselines included SeqCLIP, based on visual information. MediaFM combines video, audio and timed text to help teams find clips. The reported test measured average precision retrieving clips rated by annotators, with 6–10 positives per title and a 1:3 positive-to-negative ratio. Netflix reports improvements over its benchmarks in that test. Teams use results as decision inputs, and the company notes that rollout stages vary by task. [Netflix TechBlog, MediaFM, evaluation](https://netflixtechblog.com/mediafm-the-multimodal-ai-foundation-for-media-understanding-at-netflix-e8c28df82e2d?source=rss------machine_learning-5)

## Who captures value and what can be measured

Netflix reported $12.874 billion in revenue and a 34.6% operating margin in the third quarter of 2026. It attributed growth primarily to subscriptions, with contributions from advertising and foreign exchange. AI Discover’s value would depend on whether it helps members find titles and continue using the service. In clip selection, the relevant measure is editorial work avoided at equivalent quality. The letter attributes no financial effect to either workflow. [Netflix, Q3 2026 shareholder letter, 20 Oct](https://www.sec.gov/Archives/edgar/data/1065280/000106528026000290/ex991_q326.htm) · [Netflix, AI Discover, 3 Nov 2026](https://about.netflix.com/en/news/introducing-ai-discover) · [Netflix TechBlog, MediaFM, evaluation](https://netflixtechblog.com/mediafm-the-multimodal-ai-foundation-for-media-understanding-at-netflix-e8c28df82e2d?source=rss------machine_learning-5)

## What could change through 2028

Through 2028, AI Discover could be compared with theme filters and the existing recommender, controlling for catalog and device, to measure time to play, satisfaction and retention per exposed account. For MediaFM, an alternative is editorial selection assisted by tags or video models. A title-level test could measure cost and review minutes per approved clip alongside blindly rated quality. [Netflix TechBlog, engineering AI Discover, 17 Nov 2026](https://netflixtechblog.com/engineering-ai-discover-e244944cdc38?source=rss-c3aeaf49d8a4------2) · [Netflix TechBlog, MediaFM, evaluation](https://netflixtechblog.com/mediafm-the-multimodal-ai-foundation-for-media-understanding-at-netflix-e8c28df82e2d?source=rss------machine_learning-5)

[Explore all company analyses](../index.md)
