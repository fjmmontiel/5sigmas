---
title: WEG · What made the motor shake?
seo_title: WEG · What made the motor shake?
description: What changed at Honda’s Manaus plant with WEG sensors and how to test whether a diagnosis arrives in time to order spare parts.
lang: en
date: '2026-12-23'
date_modified: '2026-12-23'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- WEG says Honda installed its sensors to track equipment remotely.
- The equipment sends vibration, temperature and running hours.
- A separate WEG product uses AI to flag possible mechanical faults.
---

# WEG · What made the motor shake?

**Research cut-off · 22 December 2026**

Eduardo Sodré, who headed electrical operations at Honda in Manaus, gave a concrete example of what had changed at the factory. His team could perform certain inspections without climbing onto running equipment. In a plant making motorcycles and parts across three shifts, the technician’s location matters as much as the frequency of a reading. [Case published by WEG on 20 December 2025](https://guides.weg.net/institutional/BR/pt/news/produtos-e-solucoes/honda-adota-sensores-weg-para-elevar-eficiencia-e-confiabilidade).

Honda had installed WEGscan100 sensors and the WEG Motion Fleet Management platform. The sensors track vibration, temperature and running hours. A gateway sends readings to the cloud so the team can monitor the machine remotely. Once the line on the chart starts rising, who works out why?

{{ include_html("snippets/analisis-de-empresas/latam/weg/lectura.html", anim_shell="on") }}

## From selling motors to following them for years

Brazilian manufacturer WEG makes electric motors, drives, generators, transformers and automation equipment. It ended 2025 with net revenue of R$40.8 billion and factories in 18 countries. Its catalogue covered more than 1,500 product lines. [WEG corporate profile, December 2025 figures](https://ri.weg.net/en/WEG/Corporate-Profile/).

A factory can accumulate motors from different suppliers over decades. If monitoring each make required a different tool, someone would have to assemble the alerts before deciding what to inspect at the next shutdown. WEG describes its Motor Specialist module as a tool for motors from any manufacturer. [Module description and compatibility](https://static.weg.net/medias/downloadcenter/h5b/hc7/WEG-WEGscan-brochure-50135372-es.pdf#page=12).

{{ include_html("snippets/analisis-de-empresas/latam/weg/escala.html", anim_shell="on") }}

The potential commercial advantage lies in the installed base. To measure it we would want the number of connected motors made by third parties, how many customers pay for advanced analysis and how many renew. Consolidated revenue includes the rest of the catalogue and leaves all three questions open.

## A vibration can come from outside

Imagine two motors bolted to a shared frame. One starts to vibrate and the other sensor also registers a rise. If maintenance receives two independent alerts it may end up inspecting two machines for a single incident. Knowing which motor was running when the signal changed provides a clue that peak vibration hides.

{{ include_html("snippets/analisis-de-empresas/latam/weg/origen.html", anim_shell="on") }}

WEG says its machine learning algorithms recognise operating patterns and deviations. Listed mechanical indicators include imbalance, misalignment, advanced bearing failure and external vibration. A separate component evaluates energy consumption. [Platform documentation, page 8](https://static.weg.net/medias/downloadcenter/h3d/he5/WEG-motion-fleet-management-50115180-es.pdf#page=8) and [AI features](https://static.weg.net/medias/downloadcenter/h5b/hc7/WEG-WEGscan-brochure-50135372-es.pdf#page=12).

The catalogue and the customer’s account answer different questions. The Manaus story documents installation of sensors and the platform. Sodré discusses maintenance and risk exposure. Attributing a particular repair to the algorithm would require its original diagnosis and subsequent workshop confirmation. [Honda experience as reported by WEG](https://guides.weg.net/institutional/BR/pt/news/produtos-e-solucoes/honda-adota-sensores-weg-para-elevar-eficiencia-e-confiabilidade).

{{ include_html("snippets/analisis-de-empresas/latam/weg/evidencia.html", anim_shell="on") }}

## The workshop test

Suppose there are forty alerts in a month and twenty-four match a confirmed fault. Twelve came before the spare parts order deadline. The first fraction, 24 out of 40, describes observed precision. The second, 12 out of 24, tells us which share of correct alerts arrived in time for that order.

{{ include_html("snippets/analisis-de-empresas/latam/weg/taller.html", anim_shell="on") }}

I would also check repair logs for failures that never triggered an alert. If the diagnosis arrives after the last parts truck leaves, it can be technically correct and still leave the factory waiting. How much time did the crew actually have to act?
