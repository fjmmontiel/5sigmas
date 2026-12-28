---
title: Bradesco · Fifteen reais, sorry, fifty
seo_title: Bradesco · Fifteen reais, sorry, fifty
description: Bradesco uses generative AI on its BIA platform. How to test whether a spoken payment correction preserves the payee and the final amount.
lang: en
date: '2026-12-23'
date_modified: '2026-12-24'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- At Brazil’s Bradesco bank, BIA understands voice and text requests.
- Bradesco created its assistant in 2016 to handle customer enquiries.
- In 2025 it introduced generative models on its own platform.
---

# Bradesco · Fifteen reais, sorry, fifty

{{ include_html("snippets/analisis-de-empresas/latam/bradesco/laboratorio.html", anim_shell="on") }}

**Research cut-off · 22 December 2026**

You ask the bank’s assistant to prepare a payment of fifteen reais. Before the sentence ends you correct the amount to fifty. The payee stays the same. What should the screen show just before asking you to confirm?

The dialogue is a test proposed by 5Sigmas. Its setting comes from Bradesco. The Brazilian bank says its assistant BIA interprets text and voice requests and supports Pix transfers, account statement queries and bill payments. [2025 Form 20-F, digital channels](https://www.sec.gov/Archives/edgar/data/1160330/000129281426001753/bbdform20f_2025.htm).

{{ include_html("snippets/analisis-de-empresas/latam/bradesco/importe.html", anim_shell="on") }}

## The business behind the conversation

Bradesco offers accounts, loans, payments and insurance. One way to understand its scale is to separate what it earns on loans and investments from what it pays for funding. In 2025 it reported R&#36;267.113 billion of interest and similar income. Corresponding expenses reached R&#36;193.844 billion. [Consolidated statements, note 27](https://www.sec.gov/Archives/edgar/data/1160330/000129281426001753/bbdform20f_2025.htm).

Net interest income rose from roughly R&#36;67.455 billion in 2024 to R&#36;73.270 billion in 2025, up 8.6%. Fee and commission income reached R&#36;31.074 billion, up 9.7%. Each line is rounded independently. [Annual comparison and note 28](https://www.sec.gov/Archives/edgar/data/1160330/000129281426001753/bbdform20f_2025.htm).

{{ include_html("snippets/analisis-de-empresas/latam/bradesco/banco.html", anim_shell="on") }}

The cost of repeating an instruction arises elsewhere. When someone leaves the screen and calls, the bank uses two channels for a single transaction. Catching an error before confirmation might take a question lasting seconds. Comparing those experiences requires following the instruction and the customer’s time across both channels.

### The price of keeping two channels open

In [Bradesco’s intangible asset schedule](https://www.sec.gov/Archives/edgar/data/1160330/000129281426001753/bbdform20f_2025.htm), software additions net of reductions came to roughly BRL 4,947 million in 2025 against BRL 3,650 million in 2024. Annual amortisation rose from BRL 1,789 million to BRL 2,792 million. The carrying amount of software at the end of 2025 reached BRL 12,441 million. These figures cover the bank and are rounded to the nearest million.

{{ include_html("snippets/analisis-de-empresas/latam/bradesco/capital-publicado.html", anim_shell="on") }}

The accounting policy in that filing sets conditions for recognising internal development as an asset. After launch, changes increasing future benefits may qualify for capitalisation while other work goes to expense. To understand the monthly cost of keeping BIA running I would also ask for processing bills and hours spent investigating payment complaints.

Some investment serves several journeys. A merchant receiving a Pix needs to identify the credit whether the buyer spoke to BIA or used the form. Receipt generation and subsequent enquiries can share infrastructure. In valuing voice I would charge the project for the additional work of interpreting speech, retaining the correction and checking that the user saw the final details.

The cost most liable to grow with volume is investigating cases where sender and recipient tell different stories. If one sends fifty and the other expected fifteen, the bank needs the last proposal the customer accepted. A perfect transcript of the opening sentence would do little good without the screen displayed after the correction.

## From questions to instructions

BIA started in 2016 to support customer service. According to the bank, in 2025 its architecture began using generative models on an in-house platform. The report lists the mobile app, WhatsApp, corporate portal, automated telephone response and internal tools. [BIA history and architecture](https://www.sec.gov/Archives/edgar/data/1160330/000129281426001753/bbdform20f_2025.htm).

[Bradesco’s customer guide](https://banco.bradesco/bia/index.shtm) describes services in the app and on WhatsApp. Checking a balance and preparing a transfer are different tasks for an assistant. One returns information. The other requires it to retain at least the amount and payee while the user speaks, hesitates or changes their mind.

{{ include_html("snippets/analisis-de-empresas/latam/bradesco/canal.html", anim_shell="on") }}

[Bradesco’s paper on trusted AI](https://banco.bradesco/assets/classic/pdf/sustentabilidade/trusted-ai.pdf#page=5) dates a generative application in BIA Agências to 2023, helping managers with credit recovery and personal lending. The audience matters. Staff have other tools and can consult the customer before acting. A direct conversation with an account holder leaves less room for a professional to notice an ambiguous phrase.

In the [2024 integrated report](https://banco.bradesco/assets/classic/pdf/sustentabilidade/bradesco-relatorio-integrado-2024.pdf#page=48), the bank already described Pix transfers and debt renegotiation on WhatsApp. It reported 2.6 billion interactions since BIA launched. That volume covers years of different enquiries. To estimate the frequency of voice corrections I would ask for the messages that produced a draft payment and the number of times users edited that draft.

That sequence changes how I would look for a return on generative models in 2025. Customers could already initiate a transaction on that channel. Incremental gains would need to appear in requests the earlier version struggled with, fewer screen changes or a clearer confirmation. Comparing with a time when the whole channel was unavailable would overstate the latest technical change.

## What should change after a correction?

Return to the example. We start with a fictional payee and a small amount. Then we change just the number. The check has two parts. The original amount should disappear as the current selection. The chosen name should stay. A reply acknowledging the correction can sound flawless while the screen still shows fifteen.

{{ include_html("snippets/analisis-de-empresas/latam/bradesco/cambio.html", anim_shell="on") }}

I would start in a mock-up unable to send funds. Repeat the same phrases in text and aloud. For each case record the last explicit amount, expected payee and what the final screen displays. When a sentence breaks off before giving a new amount, check whether the assistant asks for clarification.

[Bradesco advertises delivery of the receipt](https://banco.bradesco/facilita/) in the WhatsApp conversation after a Pix transfer initiated by voice or text. That gives the trial another checkpoint. In simulated transactions I would compare four amounts independently. What the person intended to send, what appeared on the final confirmation screen, what was recorded and what the receipt showed. Agreement between the last two can conceal a mistake in the first two.

A second group would type the same correction. If typing reproduces the failure, I would examine how the order persists between turns before funding another speech recognition upgrade. If the problem is confined to audio, reading the transcripts closely could distinguish a misheard number from a pause mistaken for the end of the instruction.

The [Banco Central do Brasil document on Pix user experience](https://bcb.gov.br/content/estabilidadefinanceira/pix/Regulamento_Pix/IV_RequisitosMinimosparaExperienciadoUsuario.pdf#page=16) lists the amount and transaction identifier among receipt fields. I would use that identifier to test two payments for the same amount. A delay in delivering proof could cause a second enquiry to surface the first payment and make it appear duplicated. Comparing identifiers settles that question without reinterpreting audio.

### What happens in a pause

In Portuguese I would test “quinze reais para a Rosa, desculpa, cinquenta”. I would leave a long pause after the first amount and another after the apology. Moving the silence reveals whether the system presents a proposal while the person is still speaking and whether it can withdraw it when the second part arrives. The example below shows the behaviour I would ask the product team to deliver.

{{ include_html("snippets/analisis-de-empresas/latam/bradesco/decision.html", anim_shell="on") }}

An apology may interrupt an order for reasons unrelated to the amount. Someone who named the wrong person could be looking for the right contact. In the incomplete case I would also treat Rosa as provisional and keep the order unavailable for submission until the customer reviews all details. The goal is to ensure silence never counts as consent.

I would repeat the test with a voice message followed by a typed correction. Two notes sent seconds apart could reach the bank at times different from when the customer composed them. On opening the test receipt, the reviewer should be able to tell which version was visible at acceptance and which message arrived later.

A final variant starts on a phone and ends on a computer. The account holder leaves a draft for fifteen open, corrects it to fifty on another device and returns to the first. What will they see when trying to continue from the old screen? I would require a fresh display of the current details before offering confirmation again.

## When another question is worthwhile

Take a hundred complete instructions and ten more missing the new amount. An assistant that asks for extra confirmation in exactly those ten cases produces longer conversations than one that takes everything as understood. To see which helps more, separate necessary from unnecessary questions and count discrepancies that reach the final screen.

{{ include_html("snippets/analisis-de-empresas/latam/bradesco/duda.html", anim_shell="on") }}

The next time a bank announces a shorter payment conversation, ask which turn it removed. Was it repetition of a clear detail or the opportunity to correct a number?

The cost of asking depends on circumstances. For someone using voice because small numbers are hard to read, forcing a search through twenty lines could remove the channel’s benefit. I would compare a readout requested by the account holder with a screen highlighting amount and recipient and working with their usual screen reader.

In a crowded carriage, hearing an amount aloud may be uncomfortable. The same customer might prefer silent review and a later return. I would record the share who return and finish on another channel. Classifying every pause as abandonment would tempt the team to shorten the very time some customers use to check payment.

## What survives a correction

Top-ups at [ICICI Bank](https://www.icici.bank.in/personal-banking/payments/bill-payments-and-recharges/online-recharge/faqs) illustrate the cost of getting the amount right and the number wrong. I would test the reverse correction in BIA. The user changes the amount but retains the recipient. A second version adds a long pause before “sorry”. A third corrects twice. The benchmark is the last complete instruction the person confirms.

### Three ways to give the same order

[Banco do Brasil announced audio initiation of Pix on WhatsApp](https://www.bb.com.br/pbb/pagina-inicial/imprensa/n/62685/BB%20lan%C3%A7a%20Pix%20no%20WhatsApp) at launch. It also described reading a QR code submitted as an image. I would use those two possibilities to design a combined test. The spoken request names Rosa and the printed code belongs to the shop where she works. The useful question is which account holder should receive the money.

[Nubank explains](https://www.blog.nubank.com.br/pix-por-audio-mensagem/) that its app accepts the name of someone already in contacts or a Pix key and requires confirmation. I would test two contacts with the same name for small and large amounts in a test environment. The acceptable number of questions may depend on how much information the person has to distinguish them without revealing anyone else’s details.

Across all three banks I would keep the request and correction identical. The comparison would end once customers locate the identifier of the single confirmed transaction unaided. An interface recognising speech first but leaving people hunting for proof for five minutes could lose over that full journey. Public descriptions leave this ranking open.

[Bradesco’s Pix guide](https://banco.bradesco/cidadania-financeira/educacao-financeira/organize-suas-financas/conheca-o-pix/) lets us make the test harder using the existing product. The same account holder can supply a key or traditional branch and account details. I would try two successive instructions to pay for the same service. The first mentions a key associated with a phone number and the second gives bank details printed at the foot of an invoice.

One customer could have switched ways of identifying the account because the phone number just changed. Another wants to send a second transfer. I would therefore distinguish editing the destination of a draft from starting another order explicitly. I would check whether someone returning to the app ten minutes later can tell how many instructions remain open and in whose name.

At a small shop I would also ask the recipient. Two fifty-real credits in the same minute are common when goods have the same price. To hand over the right package, the employee must associate the credit with a particular sale. A test ending when the sender recognises the shop name leaves out the work the merchant must do to balance the till.

## Resolving uncertainty by voice

The bank can return an ambiguous payment to its usual form or ask for just the amount again. I would compare the share needing human assistance on both paths. I would include later contacts from people asking whether two payments went through.

{{ include_html("snippets/analisis-de-empresas/latam/bradesco/contraste-economico.html", anim_shell="on") }}

At 640 enquiries the surplus is 4,200 reais. Another 140 checks at the same cost exhaust it. Before celebrating shorter dialogue I would count customers reopening their history several times after finishing.

I would add another limit to the economic example. If BRL 4,200 is saved and each complex investigation takes three hours of team time costing BRL 100 an hour fully loaded, fourteen investigations consume the entire margin. That calculation covers review work alone. Any customer compensation would be tracked separately together with time to recover funds.

To avoid double counting I would assign each payment to a single service case. A call leading to investigation includes the first employee’s work and subsequent hours. In the monthly accounts I would check whether the thirty reais for the enquiry already form part of the full case cost. Adding them twice would penalise the channel that routes concerns more effectively.

Changing technology adds another cost curve. If each release needs reassessment in the app, phone banking and messaging, testing could absorb a cheaper minute rate. [Bradesco describes its approach to using multiple cloud providers](https://www.bradescori.com.br/o-bradesco/cliente-no-centro/). I would request annual bids covering the same reviews and continuity requirements.

## What a second reviewer hears

Payments would prepare authorised examples and two reviewers would label final intent separately. Disagreement would require asking the user for confirmation in the trial. Forcing one answer when even people disagree rewards guessing.

I would evaluate one order with its entire correction history. Two reviewers labelling individual phrases could find “fifteen” and “fifty” equally correct. After reading the full conversation they should be able to explain whether the second amount replaced the first, referred to another payment or came from someone else’s example being read aloud.

I would separate people correcting themselves before seeing the proposal from those spotting a system error on screen. Both groups produce an identical edit in the record. In the first, accepting the change without repeating every step is convenient. In the second, the customer just performed a quality check that failed inside the bank.

To judge a new version I would reserve conversations never used during tuning and examples built by speakers from several regions of Brazil. I would report outcomes by channel and correction type, keeping sample counts visible. An excellent percentage on eight voice messages from one group says little about expected performance for that group at scale.

## The next BIA release

I would replay the same examples after changing speech recognition or text interpretation. Retaining the intermediate transcript distinguishes a misheard amount from a correct transcript applied to the previous field.

I would keep three investment decisions open. If receipt enquiries decline and corrected amounts reach confirmation intact, I would expand the trial in that channel. If initial requests improve but changes fail, I would retain voice for drafting and return edits to the form while the conversation is fixed.

The third decision comes if the receipt and the order seen by the customer differ. I would halt that variant and bring operations, support and product together to reconstruct the first case, including device switches. Confidence would return when the team could trace Rosa’s fifty reais from correction through to a single posting the bank could explain.
