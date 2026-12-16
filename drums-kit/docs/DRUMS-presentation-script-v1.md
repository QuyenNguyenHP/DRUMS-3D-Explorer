# DRUMS Kit — presentation script

**For:** customers, buyers, installers and new colleagues.
**Time:** about 10 minutes, plus questions.
**How to read it:** say the text in normal type. Lines in *[brackets]* are what you click or point at; do not read them aloud.
Short sentences, simple words. Pause at each "/".

---

## 0. Opening (about 1 minute)

*[Open the page. Tab: **Overview**. Model: **EDA**. View **01**.]*

> Good morning, everyone. / Today I will show you **DRUMS**.
>
> DRUMS means **Daikai Remote Ubiquitous Monitoring System**. / It lets you **watch your engines from the office**.
>
> I will show you two pages. / First, **Overview**: what DRUMS does and where the data goes. / Then, **Arrangement**: where DRUMS sits on the ship and how we connect the cables.
>
> We have **two models**. / *[point at MODEL: EDA / EAD]* / **DRUMS-EDA** is a small wall cabinet. It reads the engines directly. / **DRUMS-EAD** is a plate inside the AMS console. It reads the engines through the AMS.

*[Point at the ENGINES box (top right).]*

> Here you can set the number of engines on your ship, from two to six. / The pictures and cable lists change with it.

---

## Part 1 — Overview (about 3.5 minutes)

### View 01 · What DRUMS is

*[Whole diagram is lit. Move your hand from left to right.]*

> This is the full picture, / from the **engine room**, / to **your screen** on shore.
>
> On the left is the **ship**. / On the right is the **shore**.
>
> DRUMS reads the engine data, / keeps it on board, / and sends it to shore. / Then you can see every engine in a **web dashboard**.
>
> One important point: / **DRUMS only reads data.** / It does **not** control the engines. / It cannot start or stop anything.

*[Point at the three key lines in the middle.]*

> Three things to remember: / it **reads only**, / it **keeps recording** if the internet is down, / and the data is **encrypted** before it leaves the ship.

*[Point at the colour key.]*

> The line colours: / **red** is power, / **yellow** is RS-422 from the engines, / **blue** is network cable, / **orange** is data going to shore.

### View 02 · On board

*[Click **02** in the bottom bar. The ship side lights up.]*

**EDA:**
> On the ship, / each engine has an **engine control unit**, we call it the **ECU**. / One **yellow RS-422 cable** goes from each ECU to the DRUMS cabinet.
>
> The **AMS** also connects to DRUMS, with a **network cable**.
>
> DRUMS has **two power supplies**: / a **primary supply** and a **backup supply**, / both **24 volts DC**. / If one is lost, the other keeps DRUMS running.

**EAD:** *[switch the model to EAD]*
> With EAD, the engines are already connected to the **AMS**. / So DRUMS does **not** need any new cable to the engines. / DRUMS reads everything **from the AMS**, with **one network cable**. / Power is the same as EDA: / a primary and a backup supply, 24 volts DC.

*[Switch back to EDA.]*

### View 03 · Sending data to shore

*[Click **03**.]*

> DRUMS saves the readings in **files**. / It makes them small, / **locks them with encryption**, / and sends them through the **ship's internet** to the **Daikai server**.
>
> If the internet stops, / **no problem**. / DRUMS keeps recording on board, / and sends the data later.

### View 04 · Dashboard on shore

*[Click **04**. Point at the dashboard picture.]*

> On shore, / **owners**, **superintendents** and **Daikai service** log in to the **DRUMS web dashboard**.
>
> You see the **whole fleet**, / a **page for each engine** with live values, / and **history graphs** for every signal.
>
> So you can check your engines **anytime**, **from anywhere**.

---

## Part 2 — Arrangement (about 5 minutes)

*[Click the **Arrangement** tab. This is a 3D view.]*

> Now let me show you **where DRUMS goes on the ship**, / and **how the cables run**.
>
> This is a 3D picture. / You can **drag** to turn it, / **scroll** to zoom, / and **click any cable** to see what it is and where it goes.

### DRUMS-EDA

#### View 01 · DRUMS-EDA

*[Model **EDA**. View **01**: the cabinet.]*

> This is the **DRUMS-EDA cabinet**. / It is **400 by 600 millimetres**, / and it is **IP65**, so it is protected from dust and water.
>
> On the door you see **three lamps** for the power supplies, / and a **touch screen** with live engine data.

*[Tick **Open cabinet door**.]*

> Let me open the door. / Inside, on the left, are the **switches and power parts**. / On the top rail are the **data gateways**, one for each engine, / the **network switch**, / and the **DRUMS computer**. / At the bottom is the **terminal block**, where the ship cables land.

*[Untick the door.]*

#### View 02 · DRUMS in the ECR

*[Click **02**.]*

> The cabinet hangs on the wall of the **engine control room**, the **ECR**.
>
> All cables come on the **cable tray**, / go down the wall, / and enter from the **bottom of the cabinet**.
>
> Please keep **600 millimetres free in front**, / and mount the cabinet with its bottom at **1.3 metres or more**, / so the service engineer can work easily.

#### View 03 · RS-422: engines to DRUMS

*[Click **03**. Yellow cables light up. Click one yellow cable.]*

> These **yellow cables** carry the engine data. / There is **one cable per engine**, / type **TTYC-4C**, / from the ECU, / along the cable tray, / into the DRUMS cabinet.
>
> When I click a cable, / you see its type, / and where it starts and ends.

#### View 04 · 24 VDC power

*[Click **04**. Red cables light up.]*

> These **red cables** are power. / One from the **primary supply**, / one from the **backup supply**. / Each one is **24 volts DC, up to 6 amps**, / on a **TPYC-4, 4 square millimetre** cable.

#### View 05 · Ethernet cable

*[Click **05**.]*

> This **blue cable** comes from the ship's **network server rack**. / It gives DRUMS its **internet connection**.

#### View 06 · AMS to DRUMS: Modbus TCP

*[Click **06**.]*

> And this **blue cable** links the **AMS** to DRUMS. / It runs **under the ECR floor** / and up the wall into the cabinet.

### DRUMS-EAD

*[Click model **EAD**.]*

#### View 01 · DRUMS-EAD

> This is **DRUMS-EAD**. / It is a **small plate**, **313 by 313 millimetres**, / mounted **inside the AMS console**.
>
> On it, from left to right: / the **switch**, / the **breaker**, / the **power supply**, / the **DRUMS computer**, / and the **network switch**. / The **terminal block** is below.

#### View 02 · DRUMS in the ECR

*[Click **02**.]*

> The AMS console stands in the **engine control room**. / DRUMS sits **inside it**, **next to the AMS**.

#### View 03 · RS-422: engines to AMS

*[Click **03**.]*

> These **yellow cables** go from each engine to the **AMS**. / This is the **ship's own cabling**, from the AMS maker. / **DRUMS does not need any extra cable to the engines.**

#### View 04 · 24 VDC power

*[Click **04**.]*

> Power is **the same as EDA**: / a **primary** and a **backup** supply, **24 volts DC**. / They come from the ECR wall, / along the cable tray, / and into the console. / The primary lands on **plus and minus**, / the backup on **terminals 3 and 4**.

#### View 05 · Ethernet cable

*[Click **05**.]*

> One network cable from the **server rack** to **port 4** of the DRUMS network switch. / This is the internet. / DRUMS gets its address **automatically**.

#### View 06 · AMS to DRUMS: Modbus TCP

*[Click **06**.]*

> And **inside the console**, / **one short network cable** from the **AMS** to the **DRUMS computer**. / That is how DRUMS reads all the data.

---

## 3. Closing (about 30 seconds)

*[Go back to **Overview**, view **01**.]*

> So, to sum up:
>
> **One**, / DRUMS **reads** your engine data. It never controls.
> **Two**, / it **records** on board, even without internet.
> **Three**, / it sends the data **safely** to shore.
> **Four**, / you see your engines **anytime**, **anywhere**.
>
> For the ship, / the installation is simple: / **power**, / **one network cable** for the internet, / and the **data cables**.
>
> Thank you. / Any questions?

---

## Short answers to common questions

| Question | Answer |
|---|---|
| Can DRUMS stop or change my engine? | No. DRUMS only reads data. It never controls anything. |
| What if the ship has no internet for a while? | DRUMS keeps recording on board and sends the data later. |
| Is the data safe? | Yes. It is encrypted before it leaves the ship. |
| Which model do I need? | **EDA** if DRUMS reads the engines directly. **EAD** if the engines are already on the AMS. |
| How many engines? | The page shows 2 to 6. Our drawings today are for 3 engines; for more, we confirm the details for your ship. |
| What does the shipyard supply? | The cables to DRUMS: power (primary and backup), network, and for EDA the engine cables. Daikai connects them inside DRUMS and starts the system. |
| How often is data recorded and sent? | It is set for each vessel. *(Give the values only after they are approved.)* |

---

## Tips for the presenter

- **Say it slowly.** Stop for one second at each "/".
- **Point, then talk.** Click the view first, wait for the picture to settle, then speak.
- **Use the colours.** People remember "red is power, yellow is engines, blue is network".
- **For a printout,** use **Poster view → Save PNG** on the Arrangement page.
- **Keep internal details out.** Terminal numbers, IP addresses and core colours are for installers, not for buyers.
