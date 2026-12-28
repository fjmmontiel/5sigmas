---
title: "Unicaja. From a NICA enquiry to a resolved banking task"
description: "What NICA usage tells us and how to measure the cost of resolving a banking task with the assistant."
date: 2026-12-03
date_modified: '2026-12-26'
lang: en
seo_title: "Unicaja. From a NICA enquiry to a resolved banking task"
video_date: 2026-12-21
video_takeaways:
  - "A payment batch can remain pending after one signature."
  - "One task can take several sessions."
  - "Include follow-up queries and human support in the cost."
---

# Unicaja. From a NICA enquiry to a resolved banking task

{{ include_html("snippets/analisis-de-empresas/unicaja/laboratorio.html", anim_shell="on") }}

*Evidence cut-off · 21 December 2026*

A company prepares a batch payment to its suppliers. The employee who prepared it finds the instruction in digital banking, but one of the two signatories asks where to check the outstanding authorisations. The second signatory will not be available until the afternoon. From the screen, the employee asks the assistant how to proceed. Imagine that she receives a clear explanation and finds the relevant option. It remains to be seen whether the instruction has been prepared correctly, whether both signatories give the authorisations required of them and whether the bank ultimately processes it.

This is a hypothetical scene. Unicaja has announced NICA content specifically for businesses and changes to transactions requiring multiple signatures. Its public sources do not describe a process in which NICA executes this batch payment or collects both signatures. The situation illustrates a distinction that matters to the bank's business. Helping someone find a transaction can save time. To know whether that time translates into a resolved task, one must follow the instruction and any subsequent contacts.

[Unicaja, Digital Banking for Businesses, December 2026][U1] · [Unicaja Key][U2]

## Four steps and two authorisations

In the first step, the employee identifies the task. She can look for instructions on batch payments or ask in natural language about outstanding signatures. Unicaja describes NICA as an assistant that helps with enquiries and banking tasks. Google Cloud says it helps and teaches customers to carry out more than a hundred operations, and mentions enquiries about income and expenditure by category. In the imagined case, a useful answer would explain where to find the function and what information is needed. The public documentation contains no inventory confirming the precise instructions available for each type of batch payment. [Unicaja, NICA, November 2026][U3] · [Google Cloud, Unicaja case study][U4]

In the second step, the employee checks the details of the instruction in digital banking. Amounts, accounts and recipients need checking before signing. Suppose the company operates under several contracts and the instruction has been prepared under the correct one. Access to multiple contracts and the consolidated business view feature among the improvements announced by Unicaja. Advice that leads to the wrong contract may mean repeating work, however convincing the answer sounds. Useful evidence would retain the selected contract and the reason for any correction, subject to the appropriate access controls. [Unicaja, Digital Banking for Businesses][U1]

In the third step, the authorised people act. In our example, the company's rules require two signatures. Each signatory reviews the instruction and uses the authorisation method applicable to them. Unicaja Key allows a device to be linked and transactions to be confirmed using biometrics or a signing PIN when biometrics are unavailable. The product page also describes single-use SMS codes when the device is not linked. The availability of these methods does not establish that NICA signs, replaces an authorised signatory or can change the company's mandates. [Unicaja Key, frequently asked questions][U2]

The fourth step is to check the final status. A prepared instruction may await the second signature. A signed instruction may require further checks before execution. An evaluation would need to distinguish these states and record whether the customer enquires again, calls or needs help from a relationship manager. A delay caused by the second signatory's absence has a different explanation from one caused by incorrect instructions. Counting both as assistant failures would obscure where the bank should intervene.

This leaves a concrete question. How many businesses that asked for help completed the intended task within the time they needed, without correcting avoidable errors? NICA sessions provide an initial measure of usage. To answer the question, the conversation needs to be linked to the outcome of the task, respecting access permissions and the purpose for which the data are processed.

{{ include_html("snippets/analisis-de-empresas/unicaja/firma.html", anim_shell="on") }}

## What the sessions count

On 3 November 2026, Unicaja reported more than 33,000 monthly NICA sessions and more than a hundred possible banking operations. The announcement places the assistant within its digital transformation programme. A session may contain several questions about the same task or end before the customer performs it. One person may open several sessions. The published figure gives neither the number of unique customers nor the breakdown by type of enquiry. It also omits the precise period used to calculate the monthly figure. [Unicaja, awards and NICA][U3]

Google Cloud describes the scope using a verb that matters when interpreting those hundred operations. NICA helps customers carry them out and explains how. The provider mentions enquiries about expenditure and income by category and advice on financial health. Its customer case study records more than 295,000 conversations since launch and more than 1.5 million Dialogflow interactions in six months. It also mentions more than 25 flows and the detection of 110 intents. An intent is a category of what the person wants to do. A flow may contain several exchanges. [Google Cloud, Unicaja case study][U4]

The dates of the provider's six-month period are unknown. Nor is it clear whether a Dialogflow interaction corresponds to a turn, whether a conversation can span several sessions or whether the two documents remove duplicates in the same way. Dividing interactions by conversations would produce an average without an established common period. Multiplying monthly sessions by twelve would produce a projection assuming constant usage. The November announcement lacks the series needed to test that assumption.

{{ include_html("snippets/analisis-de-empresas/unicaja/unidades.html", anim_shell="on") }}

The hundred operations also do not amount to a hundred transactions executed by the assistant. A verifiable list would distinguish at least three capabilities. The first directs the customer to a screen or explains a procedure. The second retrieves information the customer is authorised to see. The third changes a banking state and requires knowing which authorisation permits it. The documentation provides examples of guidance and enquiries. To classify execution, we would need the specification for each operation, its permissions and the confirmation record. The sources reviewed do not publish that specification.

{{ include_html("snippets/analisis-de-empresas/unicaja/consulta-gestion.html", anim_shell="on") }}

The distinction changes the meaning of a satisfactory session. If the company asks where to download a receipt and finds it, the assistant may have fulfilled its purpose without generating a transaction. If it asks how to pay and ends up speaking to a relationship manager, the session may have been useful if it spared the customer from repeating the details. Measuring only completed payments would miss the first outcome. Measuring only answers received would call the second task finished too soon.

## From pilot to current tool

The report for the first half of 2024 already described NICA as a communication channel with contextual support. In the same document, Unicaja presented an AI lab that had tested a conversational banking prototype with a limited group of users who struggled with traditional digital channels. The prototype covered balance enquiries, card activation and deactivation, Bizum, receiving pension payments and contacting an agent. The list belongs to the pilot. Its value lies in documenting what was tried with that group. The note contains no list of functions available today to all customers. [Unicaja, 2Q24 report, p. 19][U5]

The technical development also has dates. At the April 2025 shareholders' meeting, the chief executive described NICA as an AI assistant that was not yet generative. By September 2026 the bank was speaking of generative AI. Google Cloud explains a hybrid architecture combining API connections to internal systems, Dialogflow CX, Gemini capabilities and BigQuery. The provider says work is under way to move more functions to generative AI. The sources place the change between two public descriptions. The date on which each function began using each technology remains open. [Unicaja, 2025 shareholders' meeting, p. 4 of the PDF][U6] · [Unicaja, September 2026][U7] · [Google Cloud][U4]

That architecture makes it possible to combine a natural-language answer with information from banking systems. A technical integration can read an authorised data item, retrieve instructions or initiate a process. Each use has different consequences. In a balance enquiry, the account and identity must correspond to the customer. In an instruction with several signatories, the system must also apply each person's authority and preserve the status of the authorisations. The sources do not detail how this boundary is implemented for each NICA operation.

The integration history helps explain the starting point. The legal merger with Liberbank was completed in July 2021. In May 2022 Unicaja announced technological and operational integration on a common platform, with Bizum and instant transfers restored. According to the bank, 2,300 employees from Liberbank received prior training averaging 148 hours. The CNMC had authorised the merger with commitments, including advance notice of changes to fees and conditions. The common platform widened the base on which to build digital services. Integration also affected customers' terms and continuity of service. [Unicaja, legal merger][U8] · [CNMC, authorisation][U9] · [Unicaja, technological integration][U10]

## Growth in the business channel

The 1 December announcement puts growth in digital business transactions at 53% in the first nine months of 2026 compared with the same period in 2025. In parallel, NICA had been handling more than 6,000 monthly business sessions in the latest quarter cited. The bank says usage increased tenfold after it added content specific to this segment. The publication gives no dates for that latest quarter and does not identify how many transactions followed a session. The 53% figure describes the entire business channel. [Unicaja, Digital Banking for Businesses][U1]

During the same process, the bank revamped the consolidated business view, introduced access to multiple contracts and changed workflows for batch payments, taxes, international transfers and multiple signatures. It also mentions commercial discounting, financing and digital factoring. These changes may facilitate transactions without the customer opening NICA. One company may use the assistant to learn a new function and then operate for months without consulting it. Another may open several sessions because it cannot complete the task. The observed volume allows for both stories.

<figure>
  <img src="/assets/images/unicaja/malaga.jpg" width="1200" height="675" loading="lazy" decoding="async" alt="Two signs on the façade of Unicaja headquarters in Málaga">
  <figcaption><strong>Unicaja headquarters in Málaga.</strong> Unicaja reports NICA usage and figures for its entire business banking channel. Connecting the two requires data on individual tasks.<br><small><a href="https://commons.wikimedia.org/wiki/File:Sede_Unicaja_M%C3%A1laga.webp">Carcarcv5 · Wikimedia Commons</a> · 2025-06-09 · <a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0 1.0</a> · JPEG</small></figcaption>
</figure>

The bank also reports a 36.5-point improvement in overall digital NPS from January to September 2026. The measure covers the general digital experience, and the announcement does not give NPS for NICA users by type of task. An improvement in satisfaction may accompany changes in navigation, availability or products. To link it to the assistant, one would need to know who used it, what task they were trying to resolve and how they rated the experience afterwards. The comparison should include those who abandoned the task or moved to personal assistance. [Unicaja, business digital experience][U1]

Another figure warrants a close reading. Google Cloud mentions an average reduction of eight minutes in call duration and a fall in the number of calls received. The provider's case study also describes analytics and customer service work begun in 2022. It publishes neither the sample nor a comparator that isolates NICA's effect. Applying eight minutes of savings to each monthly session would multiply different units and attribute an unproven result to the assistant. The business opportunity exists if contacts or handling time fall without shifting work to another channel. Measuring that requires linked records of those contacts. [Google Cloud, Unicaja case study][U4]

## What it costs to resolve a task

A hypothetical calculation shows why repeat contact matters. Suppose there are a thousand comparable business tasks. Without conversational assistance, the average total cost of support and processing is €4 per task, including the usual subsequent contacts. The group would cost €4,000. With NICA, assume an average initial cost of €2.50, including the infrastructure and initial support allocated to each task. The first stage would total €2,500. Additional interventions and the costs of maintaining the service remain to be counted.

Suppose 150 tasks generate a subsequent contact costing €4 on average and another 100 require specialist escalation at an additional €6 each. To avoid double counting, the groups are mutually exclusive and their costs represent work beyond the initial stage. Repeat contact adds €600 and escalation another €600. The total reaches €3,700, €300 less than for the unassisted group. If monitoring and maintenance excluded from the initial cost add €200 per thousand tasks, the saving would be €100.

Now change the subsequent behaviour. If 250 tasks generate repeat contact and 150 require specialist escalation, at the same unit costs, contacts add €1,000 and escalations €900. With the initial €2,500 and €200 for maintenance, the cost reaches €4,600. The difference becomes negative by €600. The number of initial sessions could be identical. The economic conclusion changes because more customers need additional work. None of these amounts comes from Unicaja.

{{ include_html("snippets/analisis-de-empresas/unicaja/coste.html", anim_shell="on") }}

A calculation using real data would need to include the cost of abandoned cases and corrections. A task ending with a signature pending for reasons unrelated to the channel needs a different classification from an instruction redone because of incorrect guidance. The cost of the customer's time also matters. An accounting saving for the bank can coexist with more minutes of work for the company. A useful report would show the cost to the bank, the customer's time and the final outcome separately.

The decisive unit would be cost per correctly resolved task. If the bank spends €3,900 on a thousand attempts and resolves 900, the cost per resolution is about €4.33. If the alternative costs €4,000 and resolves 950, its cost is about €4.21. Lower total spending can conceal a worse outcome. Before comparing these ratios, one would need to define resolution and how long to allow for observing it.

{{ include_html("snippets/analisis-de-empresas/unicaja/resueltas.html", anim_shell="on") }}

## Cases that test the answer

One company may ask about an international transfer without specifying the currency or destination. Another may have a prepared instruction requiring two signatures and a last-minute change. In the first case, clarification might be enough to guide the enquiry. In the second, the evaluator would need to verify the instruction's status when the data changed and whether previous authorisations remained valid under the applicable procedure. The evaluation needs cases of varying complexity. Mixing simple enquiries with multi-step operations can improve the average even as the hardest cases deteriorate.

Some customers cannot use biometrics or have yet to link their device. The Unicaja Key documentation describes alternative confirmation methods. A test should observe whether the assistant's explanation leads to the method available to that person and whether the customer understands when another channel is needed. The Key page does not establish that NICA automatically recognises all these states. That capability would need its own verification. [Unicaja Key][U2]

Another limit arises when the answer is correct and the operation subsequently fails. The cause may be unavailability, insufficient permission or a discrepancy in the data. If the customer asks again, the second contact deserves to be recorded alongside the first. The quality of the explanation can be evaluated separately from system availability and compliance with banking rules. The team can then see which part of the process to correct.

Seven days of follow-up would detect relatively prompt repeat contacts, although some tasks take longer. For batch payments or pending signatures, the window would need to reflect the actual timetable of the operation. It would also be useful to observe whether the relationship manager receives enough context and whether the customer must repeat the enquiry. Early escalation of a complex case can improve service. Penalising every human intervention would encourage the prolonging of conversations that require authorisation or professional judgement.

## The second contact about the same request

Unicaja reported more than 33,000 monthly NICA sessions and over a hundred possible banking operations. [The announcement on awards and rollout](https://www.unicajabanco.com/content/unicajacorporacion/es/es/home-corporacion/sala-de-comunicacion/buscador-noticias/2026/11/tres-premios-internacionales-por-la-transformacion-digital--nica) does not say how many tasks were resolved or how many people had to ask again. A repeat contact about the same task can reveal that the conversation did not close the case.

{{ include_html("snippets/analisis-de-empresas/unicaja/umbral-operativo.html", anim_shell="on") }}

A customer asks how to download a statement and later needs to correct a transaction detail. The first question may end with a useful answer. The second may require authentication, permissions or human confirmation. Counting both as two active sessions does not show whether the person completed a task or had to return to the channel. The bank’s announcement also does not attribute aggregate changes in Business Banking activity to NICA. The boundary is clear: it gives a usage figure, not a task-level resolution or savings rate.

The proposed measure is the share of tasks with a new contact about the same issue within seven days. The denominator would be all tasks started with NICA, classified by operation and risk. The comparator would be a similar cohort using the usual channel, with equivalent hours, authentication and complexity. A linked record would capture session, task, answer, referral, confirmed transaction and repeat contact. A system can increase referrals and still improve service if risky enquiries reach a person with enough context. The bank should therefore report escalations, abandonment and repeat contacts alongside the rate.

The chart models repeat contacts per hundred hypothetical tasks. Fewer repeats could mean more complete answers, although it could also mean the customer gave up. An increase after assistance would suggest that the conversation did not remove the problem or caused confusion. A rollout decision should combine repeat contacts with correctly completed tasks and total time per case. If repeats fall and an independent review confirms quality, the usefulness case gains support. If contacts fall because more customers abandon, the isolated measure would lead to the wrong conclusion.

## Rosetta works on internal knowledge

Unicaja describes Rosetta as a platform connecting code, processes, documentation and dependencies in a knowledge graph. Teams can consult how systems work and trace the origin of data. The bank reported pilots in 2025 to refactor JCL instructions, with programming time savings of more than 80% and code accuracy close to 100%. In May 2026 it expected to incorporate around 600 applications already in production during the year. [Unicaja, Rosetta, May 2026][U11]

In its third-quarter report, the bank reported more than 70,000 connected and documented technology elements. It declared an approximate 50% reduction in onboarding and the learning curve for new starters and external firms, and a 95% saving in time and cost in data-origin audits. Each figure refers to a different task. The sources do not publish samples and full costs that would allow the figures to be reproduced. Documented elements do not equate to migrated applications either. [Unicaja, 3Q26 report, p. 21][U12]

Rosetta may help teams understand the dependencies of a digital banking change. To claim it reduces NICA errors, one would need to identify which assistant components use that knowledge, which changes benefited and which incidents were avoided. The documentation reviewed does not establish that chain. Engineering work has its own cost and outcome. Adding its declared savings to customer service savings would produce a figure without a common scope.

## A test that could contradict the promise

I would compare equivalent business tasks before offering help. Where feasible and authorised, I would assign access to the additional help across comparable groups, keeping ordinary support channels available. I would record task type, complexity, relevant permissions and initial status. Prior assignment avoids comparing only those who chose to open NICA with those who already knew how to perform the operation. For companies with several signatories, assignment would need to remain consistent across participants in the same task.

Follow-up would distinguish guidance received, enquiry completed, instruction prepared, signatures pending, execution and cancellation. Each task would have its own definition of success. An information enquiry can be resolved without leaving an instruction. A batch payment requires checking its status and the expected authorisations. I would record human intervention and subsequent contacts alongside the time and cost of each stage. Task identification should be limited to the necessary data and the permissions of those conducting the evaluation.

I would publish results by task type and difficulty, with case counts and uncertainty around the differences. Cases without follow-up would be identified as such. If the improvement disappears when repeat contacts are included, the savings hypothesis would be weakened. If resolution improves without costs falling, the bank could assess the benefit to customers and the additional effort required to provide it. An increase in errors in sensitive operations would require a review of expansion even if the overall average were favourable.

The 2025–2027 plan envisages close to €250 million in additional investment in technology and AI. Public information groups infrastructure, modernisation and data together. Unicaja describes a combination of its own infrastructure and third-party capabilities, and collaborations with Deloitte and NVIDIA in conversational banking. The budget covers a broader transformation. The reports reviewed give no separate cost for NICA or revenue attributed to its sessions. [Unicaja, 2024 results and strategic plan][U13] · [Unicaja, technology and data centre][U14] · [Unicaja, technology collaboration][U15]

{{ include_html("snippets/analisis-de-empresas/unicaja/capital-publicado.html", anim_shell="on") }}

In the first nine months of 2026 the group reported €543 million in consolidated profit and an efficiency ratio of 45.8%, rounded to 46% in its highlights. Net interest income rose 3% and impairment losses on financial assets fell 21.6% year on year. These movements help explain the financial result. The efficiency ratio aggregates the group's income and expenses. Measuring NICA's performance would require separating attributable costs and observing which tasks changed thanks to the help. [Unicaja, 3Q26 report, pp. 4–5 and 14][U12]

Return to the company's batch payment. The employee finds the right screen and the first signatory authorises the instruction. The second arrives in the afternoon. If the payment is processed on time and nobody needs to repeat the enquiry, there will be an outcome to compare with the usual process. If the second signatory receives incorrect guidance and calls the relationship manager, that contact forms part of the cost of resolving the task. The published sessions show that NICA is used. The next decisive figures would show how many tasks finish correctly, how much effort they require and what changes for the customer when they ask for help.

## Also in the collection

- [A person's authority in business banking tasks](18_bankinter.md)
- [What a digital channel covers and how it preserves the route to a person](05_caixabank.md)
- [Who executes a transaction initiated in natural language](13_amadeus.md)

[U1]: https://www.unicajabanco.com/ca/sala-de-comunicacion/buscador-noticias/2026/12/aumento-del-53--de-las-transacciones-de-empresas-desde-el-canal- "Unicaja, Digital Banking for Businesses, December 2026"
[U2]: https://www.unicajabanco.es/es/banca-digital/unicaja-key "Unicaja Key"
[U3]: https://www.unicajabanco.com/content/unicajacorporacion/es/es/home-corporacion/sala-de-comunicacion/buscador-noticias/2026/11/tres-premios-internacionales-por-la-transformacion-digital--nica "Unicaja, NICA, November 2026"
[U4]: https://cloud.google.com/customers/unicajabanco?hl=es-419 "Google Cloud, Unicaja case study"
[U5]: https://www.unicajabanco.com/content/dam/unicaja/unicaja-corporacion/documentos-corporacion/inversores-y-accionistas/informes-financieros/2024/segundo-trimestre/informe-financiero-2T2024.pdf#page=19 "Unicaja, 2Q24 report"
[U6]: https://www.unicajabanco.com/content/dam/unicaja/unicaja-corporacion/documentos-corporacion/junta-general-de-accionistas/2025-ordinaria/intervencion-del-consejero-delegado.pdf#page=4 "Unicaja, 2025 shareholders' meeting"
[U7]: https://www.unicajabanco.com/content/unicajacorporacion/es/ca/home-corporacion/sala-de-comunicacion/buscador-noticias/2026/09/global-finance-reconoce-a-unicaja-como-mejor-banco-en-transforma "Unicaja, digital transformation, September 2026"
[U8]: https://www.unicajabanco.com/es/sala-de-comunicacion/buscador-noticias/2021/07/unicaja-banco-culmina-la-integracion-legal-de-liberbank-que-conv "Unicaja, legal merger"
[U9]: https://www.cnmc.es/prensa/concentracion-Unicaja-Liberbank-20210629 "CNMC, authorisation"
[U10]: https://www.unicajabanco.com/es/sala-de-comunicacion/buscador-noticias/2022/05/unicaja-banco-culmina-la-integracion-tecnologica-y-operativa-con "Unicaja, technological integration"
[U11]: https://www.unicajabanco.com/es/sala-de-comunicacion/buscador-noticias/2026/05/avance-en-la-industrializacion-de-su-ingenieria-de-software-con- "Unicaja, Rosetta"
[U12]: https://www.unicajabanco.com/content/dam/unicaja/unicaja-corporacion/documentos-corporacion/inversores-y-accionistas/informes-financieros/2026/tercer-trimestre/informe-financiero-3T2026.pdf#page=21 "Unicaja, 3Q26 report"
[U13]: https://www.unicajabanco.com/es/sala-de-comunicacion/buscador-noticias/2025/02/unicaja-incrementa-su-beneficio-un-115--en-2024--hasta-los-573-m "Unicaja, 2024 results"
[U14]: https://www.unicajabanco.com/es/sala-de-comunicacion/buscador-noticias/2026/06/refuerzo-de-la-seguridad-tecnologica-e-incremento-de-las-capacid "Unicaja, technology and data centre"
[U15]: https://www.unicajabanco.com/content/unicajacorporacion/es/es/home-corporacion/sala-de-comunicacion/buscador-noticias/2026/03/avance-hacia-un-modelo-de-banco-conversacional--con-el-apoyo-de- "Unicaja, Deloitte and NVIDIA"
