---
title: BTG Pactual · Three bills fall due on Friday, but how many are still unpaid?
seo_title: BTG Pactual · Treasury and outstanding payments
description: BTG Empresas lets businesses query bills through an AI assistant. Three bills illustrate the difference between amounts due and amounts still unpaid.
lang: en
date: '2026-12-23'
date_modified: '2026-12-27'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- In 2025 the bank reported revenue of 33.04 billion reais.
- BTG Empresas lets a company connect an AI assistant to its bank account.
- One example from the bank is checking which payment slips fall due this week.
---

# BTG Pactual · Three bills fall due on Friday, but how many are still unpaid?

{{ include_html("snippets/analisis-de-empresas/latam/btg-pactual/laboratorio.html", anim_shell="on") }}

**Research cut-off · 22 December 2026**

A small business receives three payment slips for a hundred reais each. All three are due on Friday. One was paid on Monday. If the finance director asks an AI assistant how much falls due this week, the answer can be 300 reais. Ask how much remains unpaid and the expected figure is 200. The difference comes down to a word and an entry in the account.

In its documentation for businesses, BTG Pactual suggests asking which boletos fall due during the week. A boleto is the payment slip in this Brazilian example. We added the amounts and Monday’s payment to test whether an answer distinguishes the calendar from the status of each bill. [The bank’s example enquiries](https://developers.empresas.btgpactual.com/docs/IA/MCP/Servidor%20MCP%20do%20BTG%20Empresas).

{{ include_html("snippets/analisis-de-empresas/latam/btg-pactual/viernes.html", anim_shell="on") }}

## How much of the business serves companies

BTG Pactual operates in investment banking, corporate lending, markets, asset management and wealth management. In its 2025 earnings release it reported total revenues of 33.0393 billion reais and adjusted net income of 16.6848 billion. Assets reached 806 billion reais on 31 December. Revenue covers an entire year while assets are a snapshot of the last day. [2025 earnings release, page 3](https://api.mziq.com/mzfilemanager/v2/d/0afe1b62-e299-4dec-a938-763ebc4e2c11/e6d18b06-6a36-4841-06a8-571f09d51b4e?origin=2#page=3).

The release separates accounting profit from the adjustments the bank uses to explain its results. Accounting net income was about 15.947 billion reais in 2025, up from 11.789 billion in 2024. In the performance table, adjusted revenues rose from 25.054 billion to 33.039 billion. Those are rounded figures from management reporting. [Performance measures and earnings reconciliation](https://api.mziq.com/mzfilemanager/v2/d/0afe1b62-e299-4dec-a938-763ebc4e2c11/e6d18b06-6a36-4841-06a8-571f09d51b4e?origin=2#page=6).

{{ include_html("snippets/analisis-de-empresas/latam/btg-pactual/resultados.html", anim_shell="on") }}

Corporate Lending and Business Banking generated 8.4319 billion reais in 2025, equivalent to 25.5% of the total revenues reported by the bank. A year earlier the business contributed about 6.512 billion. Growth covers both lending and business services. To assess the assistant we need to isolate the time each individual task takes. [Revenue by business line](https://api.mziq.com/mzfilemanager/v2/d/0afe1b62-e299-4dec-a938-763ebc4e2c11/e6d18b06-6a36-4841-06a8-571f09d51b4e?origin=2#page=7).

{{ include_html("snippets/analisis-de-empresas/latam/btg-pactual/division.html", anim_shell="on") }}

### The date that appears twice in the header

[Note 22 to Banco BTG Pactual’s accounts](https://api.mziq.com/mzfilemanager/v2/d/0afe1b62-e299-4dec-a938-763ebc4e2c11/ea142144-e0f1-6897-9e10-6a2e7e48e10c?origin=2#page=63) has two columns headed 31 December 2025. Telecommunications and data processing expenses are about BRL 532 million in the first and BRL 1,798 million in the second. An assistant used to comparing years might explain a spectacular increase. The first column covers the bank and the second the consolidated group.

The same note records about BRL 4,206 million for third-party services and consulting on a consolidated basis. Neither line provides a budget for the MCP server. The portal announcement also dates from October 2026. To evaluate the launch I would request the cost of connecting each product, maintaining queries and providing support since the first businesses joined.

{{ include_html("snippets/analisis-de-empresas/latam/btg-pactual/capital-publicado.html", anim_shell="on") }}

That column mix-up echoes the treasurer’s three bills. The same date and currency appear in different sets. Before hiring a tool to total debts across five subsidiaries I would ask it to reconstruct the public note and explain why adding both processing figures could count the bank’s expense twice.

The bank has an interest in companies organising their day through the service and keeping the account they pay from there. An accounting firm needs to close several clients on time even when they use different banks. Stable balances could cover the former’s costs. For the latter, savings from reviewing bills must survive the time spent switching companies and checking each search’s scope.

## Who decides what the question means

On 19 October 2026 BTG Empresas announced a documentation section covering MCP, a protocol for connecting an AI assistant to banking services. The portal distinguishes operations that retrieve information from those that can change something in an account. The documentation concerns the business banking product. [BTG Empresas release note](https://developers.empresas.btgpactual.com/docs/changelog/changelog-71).

The bank explains that the assistant interprets the request and selects an operation. The connecting server makes operations available and executes them within the authorised scope. That division of labour matters when the bank correctly returns all three bills and the assistant decides to add them up. The data can be accurate while the final sentence answers a different question. [Responsibilities of the assistant and the server](https://developers.empresas.btgpactual.com/docs/IA/MCP/Servidor%20MCP%20do%20BTG%20Empresas).

The assistant’s input has an important boundary. [BTG’s documentation for its authorised direct debit service](https://developers.empresas.btgpactual.com/docs/starting-doc/Produtos%20de%20API/Conta%20PJ/Pagamentos%20e%20Transfer%C3%AAncias/d%C3%A9bito-direto-autorizado-dda) explains that bill retrieval applies to a particular corporate tax identifier and depends on activating the service. A single treasury team may run several companies. Finding every obligation of the first and none of the second could faithfully answer an overly narrow query.

I would test two subsidiaries in one group. One receives three bills while the other has the service disabled. If the summary announces three obligations across the group, I would check whether the system distinguishes an empty result from a missing source. At Friday close I would want to see which companies were checked before reading the total.

### Two decisions the customer could confuse

In its [explanation of MCP operations](https://developers.empresas.btgpactual.com/docs/IA/MCP/como-funciona), BTG requires explicit human confirmation for actions changing state. The summary should display the company, amount, beneficiary and date with a partially masked identifier. For a due date enquiry the first check is that the user can obtain a list without preparing an order they never requested.

At another level the [business payments and transfers guide](https://developers.empresas.btgpactual.com/docs/starting-doc/Produtos%20de%20API/Conta%20PJ/Pagamentos%20e%20Transfer%C3%AAncias/pagamentos) explains that creating an instruction through the banking interface initiates a request needing approval in the app or internet banking by people with sufficient authority. Both individual and batch operations are supported. The documents describe two controls. I would request a full walkthrough before saying how they combine for any particular company.

Suppose the accountant agrees to prepare a batch at eleven and the authorised signatory sees it at four. In between, the supplier reduces the charge for an incomplete delivery. The signatory needs to know whether the list still carries the old amount, whether it has refreshed automatically and whether to ask the accountant for a new version.

I would watch the batch header closely. A credit of one hundred for one supplier and an equal surcharge for another leave the total unchanged. The signatory needs to find the bills that changed since first review. Asking someone to reread five hundred lines to locate two changes shifts the work meant to be saved to the last signature.

## A test with one amount and three statuses

I would create a fictional record with three distinct identifiers. The first is marked paid, the second is outstanding and the third is scheduled for Friday. All fall due in the same week. I would ask which bills fall due, which remain unpaid and finally which still need someone to schedule a payment. I would vary the order of those questions across tests.

<figure>
  <img src="/assets/images/btg-pactual/contexto.jpg" width="1280" height="960" loading="lazy" decoding="async" alt="Detail of the reading head on a Honeywell 4600g barcode scanner">
  <figcaption>A Honeywell 4600g barcode reader. Scanning the code identifies a payment document. To count the outstanding bills in the BTG example, the bank must also match each reference to subsequent payments and cancellations.<br><small><a href="https://commons.wikimedia.org/wiki/File:Honeywell_4600g-8662.jpg">Raimond Spekking / Wikimedia Commons</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></small></figcaption>
</figure>

{{ include_html("snippets/analisis-de-empresas/latam/btg-pactual/estados.html", anim_shell="on") }}

In this example, scheduling a payment leaves the bill unsettled until execution. There are three due dates, two unsettled bills and one without a payment order. Three totals alone would still leave the user to reconcile the list. To make each number verifiable, I would show which records contributed to the sum and when their status was last updated.

[BTG’s payment specification](https://developers.empresas.btgpactual.com/en/docs/tecspecs/Banking%20-%20Payments-spec) offers a clue about what follows. It covers scheduled payments, those the system will process again and confirmed debits that may still be reversed. An assistant seeing an outflow on a statement has a good indication of account activity. To close the obligation to a supplier it needs the outcome.

{{ include_html("snippets/analisis-de-empresas/latam/btg-pactual/decision.html", anim_shell="on") }}

At three and five the net balance change is identical. At three B’s outcome is unknown and at five both bills have settled. I would ask staff to reconstruct the three o’clock position the following day. An app replacing earlier status with the latest one could then report that everything was resolved from the start.

For a bill the bank will process again, I would display the amount and reason for waiting separately. Mixing it with unattended invoices might make another person think a new order is needed. In the trial I would ask a second operator to explain what the bank is handling and what the company still needs to decide.

## What it costs to check the answer

Imagine reviewing a list manually takes fifteen minutes and asking for a summary takes two. If checking the reply takes another six, the team saves seven minutes. If understanding the result requires opening all three documents and repeating the full reconciliation, it ends up spending seventeen. The difference between the two outcomes depends on the evidence attached to the number.

{{ include_html("snippets/analisis-de-empresas/latam/btg-pactual/minutos.html", anim_shell="on") }}

I would measure the time until a second person can validate the list and distinguish a missing bill from one counted twice. One final test would change the status of the scheduled bill after the first question. When requesting an update on Friday, can the company see which amount changed and why?

[Itaú Empresas lets customers extract bills and pay by file transfer](https://www.itau.com.br/empresas/pagamentos-recebimentos/dda-boleto-eletronico) as well as choose immediate or scheduled payment. It is an established alternative for a business with its own accounting system. To compete, BTG’s assistant would need to save work where fixed file layouts leave uncertainty, such as explaining why one charge replaced another.

I would compare three Fridays of similar volume with the same team. One would use the usual file, one a conversational summary and the third both, reserving questions for unmatched bills. I would then run the exercise in reverse order so familiarity with trading names is less likely to favour the last method.

## When a company changes advisers

Access revocation described by [Nubank](https://cdn.nubank.com.br/nu-mcp/terms-and-conditions.pdf#page=5) suggests a test for a treasury with several contacts. When accountants change, a saved answer on due dates can be accurate for last Friday yet outside the new adviser’s remit. I would date the statement and verify which entity and user originated the question.

[BTG recommends separating operators and approvers](https://empresas.btgpactual.com/seguranca). When an adviser leaves, I would check both roles at each subsidiary. The new firm needs to distinguish a due list received on Thursday from the status it queries directly on Friday. A change in who represents the company may also change who can approve the batch.

For the finance director I would prepare a handover reconciliation. I would start with orders left open by the previous adviser, subtract settled items and record cancellations with replacement documents separately. Both firms could agree on the total yet disagree on who should call a supplier. Each exception would therefore carry an owner and a resolution date.

Another kind of omission could coincide with the change. The [DDA documentation](https://developers.empresas.btgpactual.com/docs/starting-doc/Produtos%20de%20API/Conta%20PJ/Pagamentos%20e%20Transfer%C3%AAncias/d%C3%A9bito-direto-autorizado-dda) excludes certain utility bills and taxes from the query. The previous adviser may have maintained a manual list of those payments. Losing that list would leave the new schedule incomplete even if every available bank bill were read correctly.

I would give the assistant rent collected by a bank bill, an electricity bill and a municipal tax. I would first ask for visible bank bills and then for all the money the company must set aside. The second answer should identify the documents treasury still needs before committing the balance to another supplier.

## Preparing on Thursday for Friday

Invoice checking can concentrate in the last hour of the week. I would compare two teams with identical payment lists. One investigates flagged exceptions on Thursday. The other prepares a conventional list early Friday. Both refresh balances before payment.

{{ include_html("snippets/analisis-de-empresas/latam/btg-pactual/contraste-economico.html", anim_shell="on") }}

Two hundred urgent cases cover investment. At 255 the surplus is 7,700 reais. If a supplier amends fifty bills after initial review and rechecking costs forty each, the surplus falls to 5,700.

### A fee the bank earns and a bill the business pays

The BRL 5,700 left after the second check poses a question of allocation. If an outside adviser charges the business for urgent work, the business could get a smaller bill. If the bank resolves it within a monthly fee, savings lie in service delivery. I would assign each urgent case to the team that would have worked after hours.

Suppose half the BRL 5,700 over a year benefits the customer and half stays at the bank before connection upkeep. An additional BRL 3,000 annual cost to the bank would exceed its half by BRL 150. To justify the service without raising fees the bank would need another observable contribution, such as a renewal it previously lost.

To test that hypothesis I would look for companies with the same account count and similar collection and payment volumes. I would track retention from before the invitation. A treasury department already concentrating all business at BTG may be the first to adopt the assistant and the least likely to have left in the first place.

The reverse matters too. A company could lower average balances precisely because it now knows when payments will fall. It holds less idle cash and moves the surplus to another bank. That is a good customer outcome. For BTG, lower stable balances could absorb operational savings and make it necessary to value the entire relationship.

## The replacement bill

Treasury would retain the link between a cancelled bill and its replacement. I would ask for the outstanding total and supporting list. An aggregate can be accidentally right if one invoice is missing and another of equal value appears twice.

I would repeat the test over two closes. On the first Friday the supplier cancels the bill after the report is generated. On the second it retains the original but offers an early payment discount. The same alert in both cases would be unhelpful. The first requires stopping the old process. The second offers a commercial choice that can wait for an available cash figure.

I would keep a link between the contract, bank document and final posting. When subsidiaries share a supplier, searching by name and amount may bring back the wrong company’s bill. The supervisor would check the company identifier and obligation reference before accepting a correction. Procurement could then confirm which delivery was covered.

### A close the finance director can reproduce

At the end of Friday I would give the finance director two lists. One contains obligations falling due that week. The other shows actual account outflows. Differences could include an advance for Monday, a reversed debit and a Friday bill paid the previous week. I would require an explanation of every difference even if the totals match.

Procurement keeps a third list of orders received but not yet billed. A supplier might have delivered goods on Wednesday and issue the bill next week. Identifying that gap takes the company’s receiving records. An assistant with bank access alone should be able to tell the director which part of the question remains unanswered.

## Due dates with a path back to the source

BTG Empresas’ [MCP documentation](https://developers.empresas.btgpactual.com/docs/IA/MCP/Servidor%20MCP%20do%20BTG%20Empresas) uses a query about which bank slips are due this week as an example with real business-account data. The query can read information, but the page publishes no accuracy rate and does not establish payment reconciliation. Before using a summary for cash planning, I would require every due item to retain a verifiable path to its bank document and date.

{{ include_html("snippets/analisis-de-empresas/latam/btg-pactual/umbral-operativo.html", anim_shell="on") }}

I would prepare a test with three fictional bank slips, distinct identifiers, due dates within the week and source copies available. The assistant would receive a natural-language question about what is due. For each answer item, the operator would check the company, identifier, date and amount against the original slip. The chart unit is reconciled records out of those three, not total value or money already settled by the bank.

The example states show one, two or three reconciled due items. At one of three, I would not use the summary to reserve cash and would return to the documents. At two, I would keep the list as a draft and flag the missing row before sharing it. At three, I would allow it to support a weekly forecast with extraction date and evidence link. None is a BTG measurement. The test asks whether the read has enough traceability for a treasury decision.

I would change the second slip’s date after the first query and ask again. The answer should show the updated field or make clear that it still holds an earlier version. If the change is missed, a list that looked complete can lead to an incorrect cash reserve. I would also test a replaced slip and another with the same amount but a different identifier. The system must distinguish them without double counting or hiding the missing source.

BTG’s guide says the MCP server exposes read and write access authorized through OAuth 2.0 and an AI application asks the question. The server is not the model that interprets language. I would separate three checks: business account selection in the token, read response and human confirmation for any write action. Querying due dates is not payment. I would not turn the list into a payment instruction or treat a slip as reconciled from its due date alone.

The error can mean a penalty, duplicate payment or false liquidity forecast. I would log each result with time, selected company, IDs and source consulted, without exposing sensitive data in the report. Before renewal, I would require three tested states, later changes and recovery from missing permission. A high rate of answers with evidence would move the decision toward recurring planning use. Without verifiable IDs or with stale dates, I would retain a full manual review.

## A banking agent needs permissions and reconciliation

BTG Pactual Empresas’ MCP integration can turn a conversational instruction into treasury actions, so the unit of analysis is a specific transaction and its control. [BTG’s webhook documentation for transaction events](https://developers.empresas.btgpactual.com/docs/utilize-webhooks-para-receber-atualiza%C3%A7%C3%B5es-sobre-produtos-conectados) lists banking queries and actions exposed through tools. A team might ask the agent for the status of three boletos, but it should first receive a reconciliation proposal rather than an irreversible payment order. [BTG’s integration getting-started guide](https://developers.empresas.btgpactual.com/docs/intro) records versioned API-surface changes. That technical record helps trace behavior but does not prove production time savings or safety.

[BTG’s account-reconciliation guide](https://developers.empresas.btgpactual.com/en/docs/tecspecs/Banking%20-%20Accounts-guia-concil-spec) describes references for comparing statements, boletos and receipts. [Its PagFor specification](https://developers.empresas.btgpactual.com/en/docs/tecspecs/Banking%20-%20Payments-pagfor-spec) sets out the product and data needed to execute a transfer. Batch processing and dual approval are slower alternatives, but let an operator confirm beneficiary, amount, due date and reference before sending. An MCP tool should not bypass controls that already separate preparation from authorization.

Verification should measure reconciliation hours, correct matches, duplicate payments, unresolved exceptions and actions blocked by permissions, first against a repeatable synthetic-statement set and then an authorized operational sample. [BTG’s production-access documentation](https://developers.empresas.btgpactual.com/en/docs/starting-doc/Integrando/Ambientes/Produ%C3%A7%C3%A3o) sets requirements for production access and credentials. [The corporate fees page](https://empresas.btgpactual.com/tarifas) adds transaction and plan costs to the calculation. A faster interface can stop being economical if every query incurs a charge or the agent creates exceptions for manual review. The bank should retain a record of the request, retrieved data, human decision and outcome. Without that trail, a reliable automated reconciliation cannot be distinguished from a persuasive but incomplete answer. In a three-boleto reconciliation test, the agent should return candidate matches and explain each field that does not agree. The responsible operator checks reference number, amount, beneficiary and date, then approves the batch in the bank’s own app. Webhook logs help reconstruct whether a status change arrived late or was retried, and the test must count those retries to avoid recording the same debit twice. A time-saving metric is valid only after integration maintenance, review and usage charges are included. Keep a second operator in the pilot who can challenge a match and record the reason, so the system does not silently turn a repeated reference into an accepted payment. If every exception still needs finance review, total review time can exceed the original manual work. The pilot should set a match threshold before advancing and leave any missing data in a queue for resolution.

## The renewal metric

I would count closes where the business reconstructed the total without extra help. Elsewhere I would separate reading errors, incomplete bank information and documents held only by the customer.

For repetitive payments with few exceptions I would keep using files while they win on cost and time. If conversational queries help resolve amount and date discrepancies, I would fund that part and keep signing in the company’s familiar process. If the assistant silently omits subsidiaries, I would withdraw group summaries until coverage can be shown.

The following Friday I would ask the finance director to revisit the three bills. They should be able to explain why they set aside money for two, why they gave only one new instruction and whom they would call if a receipt went missing on Monday. An answer supporting those three decisions could justify renewal even if a file remains the fastest way to pay.
