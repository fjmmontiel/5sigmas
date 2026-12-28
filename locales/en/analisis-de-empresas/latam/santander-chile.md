---
title: Santander Chile · Who approved delivery charges?
seo_title: Santander Chile · Who approved delivery charges?
description: Santander and Visa tested AI agents buying books in Chile. What happens when shipping takes the total above the customer’s approved limit?
lang: en
date: '2026-12-23'
date_modified: '2026-12-24'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- In March 2026 Santander and Visa announced a test in five countries.
- Agents bought books in Chile and chocolates in Brazil.
- The test included recording the buyer’s consent.
---

# Santander Chile · Who approved delivery charges?

{{ include_html("snippets/analisis-de-empresas/latam/santander-chile/laboratorio.html", anim_shell="on") }}

**Research cut-off · 22 December 2026**

You ask an AI agent to buy a book. The limit is 20,000 Chilean pesos including delivery. It finds a copy for 19,000. At checkout, shipping adds another 2,000. The best sign that the agent understood the assignment would be finding the book still in the basket.

The price is fictional. A book purchase in Chile really was part of the [Santander and Visa trial announced on 12 March 2026](https://banco.santander.cl/saladecomunicacion/noticias/negocios/detalles/santander-y-visa-completan-en-latinoamerica-los-primeros-pagos-gestionados-integramente-por-agentes-de-ia). The agents also bought books in Argentina, Mexico and Uruguay. In Brazil the order was for chocolates.

{{ include_html("snippets/analisis-de-empresas/latam/santander-chile/libro.html", anim_shell="on") }}

## The size of the Chilean bank

Banco Santander-Chile and its affiliates recorded operating income of 2,891,434 million Chilean pesos in 2025, up from 2,622,870 million in 2024. Net interest income reached 1,746,869 million and net fee income came to 595,831 million. [Consolidated income statements, PDF page 13](https://banco.santander.cl/uploads/000/058/714/51632aed-c5ef-4dd5-a04f-7beb1557f447/original/EEFF_Banco_Santander_Chile_122025.pdf#page=13).

{{ include_html("snippets/analisis-de-empresas/latam/santander-chile/ingresos.html", anim_shell="on") }}

Net fees accounted for about 21 of every hundred pesos of operating income. They cover multiple services. An open question is how much it would cost the bank to handle a dispute over a delegated purchase. [Calculation from the bank’s accounts](https://banco.santander.cl/uploads/000/058/714/51632aed-c5ef-4dd5-a04f-7beb1557f447/original/EEFF_Banco_Santander_Chile_122025.pdf#page=13).

{{ include_html("snippets/analisis-de-empresas/latam/santander-chile/peso.html", anim_shell="on") }}

### How much software goes on the books and how much ages

[Note 15 to the financial statements](https://banco.santander.cl/uploads/000/058/714/51632aed-c5ef-4dd5-a04f-7beb1557f447/original/EEFF_Banco_Santander_Chile_122025.pdf#page=113) puts a price on part of the bank’s technical capacity. Santander recorded CLP 52,868 million of software additions in 2025, up from CLP 44,559 million in 2024. Looking only at the carrying amount would show an increase of CLP 2,806 million, from CLP 88,669 million to CLP 91,475 million. The gap between the two measures matters when valuing a new product.

{{ include_html("snippets/analisis-de-empresas/latam/santander-chile/capital-publicado.html", anim_shell="on") }}

The [following page](https://banco.santander.cl/uploads/000/058/714/51632aed-c5ef-4dd5-a04f-7beb1557f447/original/EEFF_Banco_Santander_Chile_122025.pdf#page=114) reports CLP 47,855 million of amortisation in 2025. The bank also recognised impairment on obsolete software. For delegated purchases I would ask how long connections to shops will last. If a bookshop changes payment providers next year, how much integration work will carry over and how much will the bank have to pay for again?

Additions cover the bank’s software portfolio. The trial was announced in March of the following year and the release gives no Chilean price tag. I would separate the initial cost of recording consent, the cost of checking each attempt and the work of helping buyers months later. The latter two depend on different volumes, payment attempts and cases reaching support.

## What the five-country trial tested

According to [Santander](https://banco.santander.cl/saladecomunicacion/noticias/negocios/detalles/santander-y-visa-completan-en-latinoamerica-los-primeros-pagos-gestionados-integramente-por-agentes-de-ia), the pilot used Visa Intelligent Commerce in a controlled environment. It tested how buyer consent was recorded and how merchants and payment networks worked together. The public account identifies what was bought and where. To evaluate the spending limit in our example we would also need to see the purchases that stopped.

{{ include_html("snippets/analisis-de-empresas/latam/santander-chile/piloto.html", anim_shell="on") }}

Return to the same book and change only delivery. Free delivery leaves a thousand pesos to spare. A thousand pesos for shipping uses the entire budget. At two thousand, the original permission falls short. In that last case the system should ask for a new decision before paying.

{{ include_html("snippets/analisis-de-empresas/latam/santander-chile/limite.html", anim_shell="on") }}

Several decisions hide behind the word buy. An agent could select a title, prepare the order and pause for the customer to release the payment credential. Another might get permission for a narrowly defined task with fewer interventions. To assess the Chilean trial I would ask for an anonymised screen recording showing the points at which the buyer had to act.

In its [production readiness guide](https://developer.visa.com/docs/visa-intelligent-commerce/production-readiness), Visa calls for a check that the transaction matches the instructions before a credential is requested. Unless Visa grants an exception, the consumer must review the details and explicitly approve release of the token to the merchant. Those are the terms of the guide reviewed here. The pilot announcement leaves the exact sequence of the Chilean purchase open.

This distinction changes the product worth funding. If the buyer must return to the phone, finding the right edition, comparing delivery options and preparing an accurate basket could be the assistant’s most valuable tasks. I would measure how long readers take to check the proposal and how often they edit the basket before signing off.

I would run the same journey for a pre-order. The title is reserved today at a fixed price and payment is requested when the book comes out in two months. Visa’s guide distinguishes the validity of instructions from that of the authentication session. The shop needs to know who will contact the buyer again if permission expires before the first box arrives.

## What an issuer tests and a bookstore sees

In Brazil, [Visa named Santander among five Agentic Ready participants](https://www.visa.com.br/sobre-a-visa/noticias-visa/nova-sala-de-imprensa/visa-agentic-ready-comercio-agentico-brasil.html), alongside Banco do Brasil, Bradesco, Dock and XP. The programme tests payments initiated by agents. Separately, [Visa and Santander described an authentication trial with Click to Pay](https://www.visa.com.br/sobre-a-visa/noticias-visa/nova-sala-de-imprensa/visa-santander-piloto-autenticacao-click-to-pay-passkey.html). These initiatives help distinguish a payment credential from the task a customer assigns an assistant. The Brazilian releases do not identify which components the Chilean bookstore used.

I would request two baskets costing exactly the same. One contains the requested Spanish edition and the other a cheaper English translation with express shipping. The final amounts are indistinguishable. A useful test would retain edition identifier and deadline alongside price. An issuer can check some attributes without seeing detail held only by the catalogue.

For a bookstore, the opportunity could be recovering baskets abandoned during checkout. I would alternate conventional and assisted paths among eligible buyers with titles in stock and equivalent deadlines. I would count books delivered and retained through the return period, deducting help with edition errors and collection costs. That margin belongs to the merchant. The bank would separately estimate income and processing costs.

[Visa’s documentation on purchase instructions](https://developer.visa.com/docs/visa-intelligent-commerce/concepts) explains how to evidence an authorised instruction in a dispute. That is a product capability. To establish what was recorded for the Chilean book purchase I would request the receipt for that order and the instruction the agent accepted. Visa’s capability description alone leaves the pilot’s actual record fields open.

Two orders can meet the same overall cap while delivering incompatible outcomes. One buys a hardback with regular shipping. The other delivers a digital edition immediately at the same price. For a physical gift, the second fails even if the statement is flawless. I would compare item description and delivery method alongside amount and measure days to settle each return.

### Santander knows the other side of the counter too

When proposing a partner for Getnet Chile, [Santander reported](https://banco.santander.cl/saladecomunicacion/noticias/detalles/santander-chile-propone-incorporar-a-pagonxt-como-socio-estrategico-de-getnet-chile-para-potenciar-su-liderazgo-en-el-mercado-de-pagos-local) that the company had more than 316,000 active terminals nationwide. [Getnet’s 2025 integrated report](https://banco.santander.cl/uploads/000/059/665/4e6534a0-9336-4403-b3ff-4f80ac3a662c/original/2603_Getnet_Memoria2025_consolidado.pdf#page=10) puts its year-end share above 22% of installed terminals and close to 20% of transactions processed. Each percentage uses a different denominator.

A terminal on the counter tells us little about the number of booksellers able to answer a digital query about an order. The same report describes Web Checkout for websites and apps. I would first find out how many merchants using it can return a basket identifier alongside the total and keep it through the last refund.

The group’s position would let it propose a test with two comparable merchants, one connected to Getnet and another to a different provider. I would count the investigations the issuer can close with the records supplied by each. If the advantage relies on manually consulting an internal group system, extending the operation to other shops changes the economics radically.

In September 2026 [Mastercard reported live transactions with six banks operating in Chile](https://newsroom.mastercard.com/news/latin-america/es/sala-de-prensa/comunicados-de-prensa/pr-es/2026/septiembre/la-inteligencia-artificial-ya-no-solo-recomienda-comienza-a-comprar-y-pagar/) through its own infrastructure. The announcement establishes an alternative for issuers and leaves each bank’s recurring volume open. To compare networks I would ask both to handle the same shipping complaint. How quickly can each return the version of the order the customer accepted?

## A record of a purchase that never happened

The shop keeps a receipt when it takes payment. For a transaction that stopped, I would look for an equivalent record with the approved limit, final amount and reason for stopping. It would distinguish a correct refusal from a technical failure.

I would measure how many in-budget orders went through and how many over-budget orders stopped. Can the customer reconstruct both decisions equally easily?

The costliest failure for a reader could come when the confirmation screen disappears. The issuer has placed a hold, the shop is still preparing its reply and the agent reads silence as a failed attempt. Trying again at that point could leave less money available on a debit card just before another bill falls due.

{{ include_html("snippets/analisis-de-empresas/latam/santander-chile/decision.html", anim_shell="on") }}

I would want buyers to see a status enquiry while they wait. It should show when the purchase was attempted, whether the shop has confirmed the order and whether the bank still has a hold in place. A message such as “we’re checking your order” needs a time for the next check and an owner if the shop remains silent.

## Two moments to reconsider

In external access offered by [Nubank](https://cdn.nubank.com.br/nu-mcp/terms-and-conditions.pdf#page=1), customers can withdraw permission. In shopping the key question is how much the merchant executed first. I would compare latest consent time with order confirmation and payment acceptance. A cancellation can arrive between those events.

[Visa’s technical workflow](https://developer.visa.com/docs/visa-intelligent-commerce/workflows) distinguishes the outcome of a transaction from closure of the instruction. An agent can report cancellation of one transaction while leaving its parent instruction active. That deserves a user test. When buyers pressed “cancel”, did they expect to stop one attempt at a shop or withdraw the request to find the book at any bookseller?

I would show customers withdrawing a request after the first failure every order still in progress. The history should distinguish the shop that declined the order, the one still checking stock and the one that already handed a parcel to the carrier. Each calls for a different response and only the last needs to work out who pays return shipping.

I would have an independent team review cases spanning withdrawal. It would get original records from each participant, with time zones and precision. If two messages arrive within the same second and apps only store whole seconds, the sequence may be impossible to establish. The bank should know how often that uncertainty arises before scaling up.

## Asking for consent again

When shipping changes the product can show previous and revised totals together. I would compare that screen with a full summary requiring line-by-line review. Both require a fresh decision for changes beyond authority. The measurable difference is later support demand.

{{ include_html("snippets/analisis-de-empresas/latam/santander-chile/contraste-economico.html", anim_shell="on") }}

Avoiding 4,200 enquiries leaves 3.6 million. At 30,000 to clarify a disputed purchase, another 120 disputes consume that difference. Spending beyond authority remains a failure even at a positive overall balance.

### What the bank keeps from an order

At a shop with 10,000 eligible visits, raising conversion from 4% to 4.5% would add fifty purchases. At CLP 20,000 each, that is another million in volume. This is a hypothetical gross sales figure for the bookshop. For the issuer I would start again, identifying how many purchases reached one of its cards and which displaced another payment by the same customer.

Suppose thirty sales are new to Santander cards and each contributes CLP 150 after variable costs. Incremental contribution comes to CLP 4,500. A single dispute at the assumed cost above would consume the margin on two hundred sales. That scale explains why I would ask for the cost of investigating a shipment before projecting revenue from thousands of purchases.

I would repeat the exercise for acquiring at Getnet, using merchant revenue earned by the acquirer and the work of reconciling refunds. An order appearing in both systems counts once when measuring volume. In adding results I would remove internal transfers and check how much of the economics accrues to each company.

I would follow the cohort at least until the merchant’s return period ends and complaints from those buyers arrive. Closing the exercise at day-end would favour whichever version collects payment fastest. I would also calculate margin per invited buyer, including those who left when the assistant asked for a second confirmation.

## The bookseller splitting delivery

I would test a basket of two books shipping from different warehouses. The payments lead would reconstruct the authorised total, partial charges and funds released on cancellation. Each charge needs an explanation and their sum must respect the customer’s decision.

A second test should include free shipping for orders of two books or more. If the shop cancels one because it is out of stock and charges shipping on the other, the total could still fall below the approved amount. The deal has nevertheless changed. I would want to see whether the customer accepts the cost of receiving the available copy or prefers to wait.

The shop needs the titles to pack the order. The bank’s support team might only need a verifiable reference to the basket version and a delivery breakdown. I would measure how often that minimal record resolves complaints before allowing a customer’s reading history to travel to everyone involved in payment.

## A partial return

[Getnet offers full and partial cancellations online through Web Checkout](https://www.getnet.cl/producto/web-checkout). A shop with its own online store can buy that functionality today. Santander’s pilot does not identify the bookseller’s particular gateway. I would use Getnet’s feature as a benchmark for assessing what the agent adds to the service the merchant can already provide.

Suppose an order contains a CLP 12,000 atlas and a CLP 8,000 novel. A promotion takes CLP 2,000 off the pair. The shop allocates the discount in proportion to price, bringing the atlas to CLP 10,800 and the novel to CLP 7,200. The buyer returns the novel and asks the agent to check the credit. Where was the allocation rule stored?

An assistant keeping only list prices might open a complaint over the CLP 800 gap. At scale, that misunderstanding shifts work from the bookshop to the issuer. To investigate it, I would retain the promotion calculation shown at checkout, the policy in force at that point and the amount the shop sent to the gateway.

I would vary a single condition in round two. The shop applies the entire CLP 2,000 discount to the cheaper copy. The credit now comes to CLP 6,000. The original charge is still CLP 18,000 in both orders. To settle them, the agent must find the terms of each sale even though both show the same title, buyer and card total.

I would count unnecessary complaints and underpayments that went unnoticed. Merchants may be keen to reduce the former. Cardholders care especially about the latter. I would report both so that the team charged with reducing calls has to account for buyers who stopped calling before getting all their money back.

I see three possible investment decisions. With fewer abandoned baskets and stable complaint costs, I would expand the trial to merchants with simple catalogues. If buyers appreciate selection but often correct delivery, I would keep the prepared basket and leave the last step on the usual screen. If orders repeat after withdrawal, I would suspend retries until each case can be reconstructed.

The most revealing disclosure on the pilot would reconcile a hundred consecutive requests from instruction to final statement. It would include those ending without a charge, holds released late and partial refunds still outstanding. The number of customers who delegated another purchase after a return would round out the evidence on trust.

I would follow the order through refunding a single copy. Where the customer can identify the returned book but the statement gives only an aggregate, I would request a matching reference from the merchant before expanding.
