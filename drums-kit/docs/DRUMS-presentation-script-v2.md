# DRUMS — kịch bản thuyết trình (v2)

**Dành cho:** khách hàng, chủ tàu, nhà máy đóng tàu, đồng nghiệp mới.
**Thời gian:** khoảng 9 phút, cộng thời gian hỏi đáp.
**Mục tiêu:** sau buổi trình bày, người nghe nhớ được 3 điều:
1. **DRUMS là cả một hệ thống**: phần cứng trên tàu + nền tảng trên bờ (server, phân tích dữ liệu, AI, dashboard).
2. **Phần cứng trên tàu có 2 model, EDA (tiêu chuẩn) và EAD**: giống nhau ở CPU và đường gửi dữ liệu về bờ, khác ở nguồn dữ liệu, chất lượng dữ liệu, giá và công lắp đặt.
3. **Lắp ở đâu, nối những cáp gì**: phần này xem trên tab Arrangement 3D.

**Cách đọc:**
- Dòng `> ...` là **câu nói** bằng tiếng Anh, có thể đọc nguyên văn. Dấu "/" là chỗ ngắt hơi.
- Dòng **🇻🇳 Ý chính** là nội dung cần truyền tải. Khi trình bày bằng tiếng Việt, nói theo ý này.
- Dòng *[trong ngoặc vuông]* là thao tác click hoặc chỉ tay, **không đọc ra**.

> Bản cũ (Overview cũ, tách riêng EDA/EAD) vẫn còn ở `DRUMS-presentation-script-v1.md`.

---

## 0. Mở đầu (khoảng 1 phút)

*[Mở trang. Tab **Overview**, xem số **01**. Hai khung DRUMS-EDA và DRUMS-EAD đang sáng.]*

> Good morning, everyone. / Today I will show you **DRUMS**, / the **Daikai Remote Ubiquitous Monitoring System**.
>
> DRUMS lets you **watch your ship's machinery from the office**, / anytime, from anywhere.
>
> Today I will focus on **one part of DRUMS**: / the **hardware we install on the ship**. / But first, / let me show you the **whole system**.

🇻🇳 **Ý chính:** Giới thiệu tên DRUMS. Báo trước rằng hôm nay tập trung vào **phần cứng lắp trên tàu**, nhưng sẽ cho thấy bức tranh toàn hệ thống trước.

---

## Phần 1 — Overview: 3 màn hình (khoảng 4 phút)

### View 01 · DRUMS

*[Hai khung DRUMS-EDA và DRUMS-EAD sáng, phần còn lại mờ. Đưa tay từ khung xanh ON BOARD sang khung cam ON SHORE.]*

> **DRUMS**, the **Daikai Remote Ubiquitous Monitoring System**, / is a **complete monitoring system**.
>
> It has **two halves**. / *[chỉ bên trái]* On board, / a **hardware unit** that **collects the data** / from the engines and machinery. / *[chỉ bên phải]* And on shore, / a **platform** that **stores** the data, / **analyses** it, / and shows you **the insights**.

*[Chỉ vào ô NOTE ở panel bên phải.]*

> One very important point: / **DRUMS only reads data.** / It **never controls**, / never starts or stops / any engine or machinery.

*[Chỉ lần lượt vào hai khung đang sáng.]*

> For the hardware on board, / there are **two models**: / **EDA** / *[khung trên]* / and **EAD** / *[khung dưới]*. / Today I will show you **both**, / and how they differ.

🇻🇳 **Ý chính:** DRUMS là **hệ thống giám sát hoàn chỉnh**: phần cứng trên tàu thu thập dữ liệu máy móc, nền tảng trên bờ lưu trữ, phân tích và đưa ra thông tin hữu ích. DRUMS **chỉ đọc**, không bao giờ điều khiển, khởi động hay dừng máy. Phần cứng có **2 model: EDA và EAD**.

---

### View 02 · What the two models share

*[Click **02**. Hai khung DRUMS sáng, cùng với đường Ethernet, Vessel internet và toàn bộ khung ON SHORE · DRUMS PLATFORM.]*

> Before we look at the differences, / let me show you **what the two models share**.
>
> *[chỉ hai khung DRUMS]* **Both** are built around **the same DRUMS CPU**, / a **computer board made by Daikai**. / So the core of the system is **the same**.
>
> *[đưa tay theo đường xanh → Vessel internet → đường cam → Daikai server]* And **both** send the data **the same way**: / through the **ship's internet**, / to the **Daikai data server**.
>
> *[chỉ khung ON SHORE]* There, / the **same DRUMS platform** / stores, / analyses, / and shows the data, / whichever model is on board.

🇻🇳 **Ý chính:** Hai model **dùng chung một CPU DRUMS** (board máy tính do Daikai làm), và **cùng gửi dữ liệu qua internet của tàu về data server Daikai**. Trên bờ là **cùng một nền tảng DRUMS**, dù tàu lắp model nào.

---

### View 03 · What is different

*[Click **03**. Hai làn EDA và EAD sáng (máy, AMS, cáp, khung DRUMS), phía bờ mờ. Chỉ vào nhãn xanh **STANDARD** cạnh DRUMS-EDA.]*

> Now, / what is **different**?
>
> First: / **DRUMS-EDA is our standard model.**
>
> The difference is **where the data comes from**. / *[chỉ cáp vàng làn trên]* **DRUMS-EDA** collects data **directly from the engines**, / *[chỉ mũi tên DRUMS → AMS]* and it also **sends the engine data to the AMS**. / *[chỉ AMS → EAD làn dưới]* **DRUMS-EAD** collects data **through the AMS**.
>
> That decides **the data quality**, / **the data collection interval**, / **the cost of the DRUMS unit**, / and **the installation work**.

*[Chỉ thẻ DRUMS-EDA trong mục PROS AND CONS.]*

> With **EDA**, / we get the **raw data** straight from each engine, / and it is **fast**: / we can read the data **as often as every two seconds**.
>
> The other side: / EDA is **only for newbuilding projects**, / and the installation and wiring / need **more coordination** / between the **shipyard**, / the **ship designer**, / the **AMS maker** / and **Daikai**.

*[Chỉ thẻ DRUMS-EAD.]*

> With **EAD**, / the hardware is **simpler**, / and the installation is **simple**: / we only need **one cable** to the AMS.
>
> The other side: / the data is **not raw engine data**. / We get the values **as the AMS provides them**, / and the **data rate is limited by the AMS**.

> So, / for a **newbuilding** and the **best data**: / **EDA**, our standard. / For a **simple installation**, / when the AMS data is enough: / **EAD**.

🇻🇳 **Ý chính:**
- **DRUMS-EDA là model tiêu chuẩn.** Khác nhau ở **nguồn dữ liệu**: EDA đọc trực tiếp từng máy **và gửi dữ liệu sang AMS** (mũi tên DRUMS → AMS), EAD lấy dữ liệu qua AMS. Điều này quyết định **chất lượng dữ liệu, chu kỳ thu thập, giá thiết bị DRUMS và công lắp đặt**.
- **EDA, ưu điểm:** lấy được **dữ liệu raw** từ máy, tốc độ nhanh, **tối đa mỗi 2 giây**. **Nhược điểm:** **chỉ áp dụng cho dự án đóng mới**, lắp ráp và đấu dây cần **phối hợp nhiều hơn giữa nhà máy đóng tàu, đơn vị thiết kế tàu, hãng AMS và Daikai**.
- **EAD, ưu điểm:** thiết bị **đơn giản**, lắp đặt **đơn giản** (chỉ 1 dây nối với AMS). **Nhược điểm:** dữ liệu **không phải raw** từ máy, **tốc độ bị giới hạn bởi AMS**.
- **Chốt:** tàu đóng mới, muốn dữ liệu tốt nhất thì chọn EDA (tiêu chuẩn); muốn lắp đặt đơn giản và dữ liệu AMS là đủ thì chọn EAD.

---

## Phần 2 — Arrangement (khoảng 4 phút)

*[Click tab **Arrangement**. Đây là cảnh 3D. Nút **MODEL: EDA / EAD** xuất hiện trên đầu trang.]*

> Now let me show you **where DRUMS goes on the ship**, / and **how the cables run**. / You can **drag** to turn the view, / **scroll** to zoom, / and **click any cable** to see what it is.

🇻🇳 **Ý chính:** Cho khách thấy DRUMS nằm ở đâu và cáp đi thế nào. Kéo để xoay, cuộn để zoom, click cáp để xem chi tiết.

### DRUMS-EDA *(model EDA)*

| View | Thao tác | Câu nói | 🇻🇳 Ý chính |
|---|---|---|---|
| 01 | Tick **Open cabinet door** | > Inside: / **power parts** on the left, / **one gateway per engine**, / the **network switch** / and the **DRUMS computer** on top, / the **terminal block** below. | Mở cửa tủ, chỉ các khối bên trong. |
| 02 | Bỏ tick cửa | > The cabinet hangs on the **ECR wall**. / All cables come on the **cable tray** / and enter from the **bottom**. / Keep **600 mm free in front**. | Tủ treo tường ECR, cáp vào từ đáy, chừa 600 mm phía trước. |
| 03 | Click 1 cáp vàng | > **Yellow**: / one **TTYC-4C** cable from **each engine** to DRUMS. | Mỗi máy 1 cáp tín hiệu. |
| 04 | | > **Red**: / **primary and backup** power, **24 V DC**. | 2 nguồn, chính + dự phòng. |
| 05 | | > **Blue**: / the **internet** cable from the server rack. | Cáp internet. |
| 06 | | > And the **AMS** link: / DRUMS **sends the engine data to the AMS**, / on a cable under the ECR floor. | Cáp DRUMS → AMS: DRUMS **gửi** dữ liệu máy sang AMS. |

### DRUMS-EAD *(bấm model EAD)*

| View | Thao tác | Câu nói | 🇻🇳 Ý chính |
|---|---|---|---|
| 01 | | > **DRUMS-EAD**: / a **313 by 313 mm plate** / inside the **AMS console**. | Tấm nhỏ trong console AMS. |
| 02 | | > The console is in the **ECR**. / DRUMS sits **next to the AMS**. | Nằm cạnh AMS. |
| 03 | | > **Yellow**: / engines to the **AMS**. / This is the **ship's own cabling**. / **No extra cable for DRUMS.** | Dùng dây sẵn có, không kéo thêm. |
| 04 | | > **Power**: / the same as EDA, / **primary and backup**, 24 V DC. | Nguồn giống EDA. |
| 05 | | > **Internet**: / one cable from the server rack. | 1 cáp internet. |
| 06 | | > And **one short cable** from the AMS to DRUMS, / **inside the console**. | 1 cáp ngắn AMS → DRUMS. |

---

## 3. Kết (khoảng 1 phút)

*[Quay lại tab **Overview**, view **02**, để thấy cả phần cứng lẫn nền tảng trên bờ.]*

> To sum up:
>
> **One**, / DRUMS is a **complete system**: / hardware on board, / and a platform on shore with **data analysis and AI**.
> **Two**, / on board we have **two models**. / **EDA**, our **standard**, / reads the engines **directly**: / raw data, every two seconds. / **EAD** reads them **through the AMS**: / simpler hardware, simple installation.
> **Three**, / both **only read**, / both **keep recording offline**, / both send **encrypted** data to the **same platform**.
> **Four**, / installation is simple: / **power**, / **internet**, / and the **data cables**, / and for EAD / just **one short cable** from the AMS.
>
> Thank you. / Any questions?

🇻🇳 **Ý chính:** Tóm tắt 4 điểm: (1) hệ thống hoàn chỉnh, có phân tích dữ liệu và AI; (2) 2 model: EDA tiêu chuẩn, dữ liệu raw mỗi 2 giây; EAD đọc qua AMS, thiết bị và lắp đặt đơn giản; (3) giống nhau: chỉ đọc, ghi khi mất mạng, mã hoá, cùng nền tảng; (4) lắp đặt đơn giản.

---

## Hỏi đáp thường gặp

| Câu hỏi | Trả lời (EN) | 🇻🇳 Ý chính |
|---|---|---|
| Which model do I need? | **EDA** is our standard: raw engine data, as often as every 2 seconds. EDA is for newbuilding projects. **EAD** has simpler hardware and a simple installation, if the data from your AMS is enough. We check your ship's drawings first. | Mặc định giới thiệu EDA (tàu đóng mới). EAD khi cần lắp đặt đơn giản và dữ liệu AMS là đủ. Luôn nói sẽ **kiểm tra bản vẽ tàu** trước. |
| Can DRUMS stop or change my engine? | No. DRUMS only reads. It never controls anything. | Không, chỉ đọc. |
| What if there is no internet? | DRUMS keeps recording on board and sends later. | Vẫn ghi, gửi sau. |
| Is the data safe? | Yes, it is encrypted before it leaves the ship. | Có mã hoá. |
| What does the AI do? | On shore, the platform analyses the data: trends, comparisons between engines, early warnings. *(Chỉ nói các tính năng đã được duyệt để giới thiệu với khách.)* | Phân tích trên bờ. Không hứa tính năng chưa có. |
| How many engines? | The page shows 2 to 6. Our reference drawings are for 3; for more we confirm the details. | Bản vẽ chuẩn 3 máy; nhiều hơn thì xác nhận thêm. |
| What does the shipyard supply? | The cables to DRUMS: power (primary + backup), internet, and for EDA the engine and AMS cables. Daikai connects inside DRUMS and commissions it. | Xưởng kéo cáp tới DRUMS, Daikai đấu nối bên trong và chạy thử. |
| How often is data recorded and sent? | It is set per vessel. *(Chỉ đưa con số khi đã được duyệt.)* | Cài đặt theo từng tàu. |

---

## Mẹo khi luyện tập

- **Luyện theo 3 câu xương sống** trước, rồi mới thêm chi tiết: *"DRUMS is a whole system."* / *"Same CPU, same way to shore."* / *"EDA is our standard: raw data every 2 seconds. EAD is simpler, through the AMS."*
- **Click trước, nói sau.** Đợi hình ổn định khoảng 1 giây rồi mới nói.
- **Dùng màu:** "red is power, yellow is engine data, blue is network, orange goes to shore".
- **Overview không có nút chọn model:** EDA và EAD luôn hiện cùng nhau. Nút EDA / EAD chỉ có ở tab **Arrangement**.
- **Với khách hàng:** bỏ qua số terminal, địa chỉ IP, màu lõi cáp. Những thông tin đó dành cho thợ lắp đặt.
- **Luôn nhắc lại** ở đầu và cuối: phần cứng chỉ là **một phần**; DRUMS còn có **phần mềm, phân tích dữ liệu và AI** trên bờ.
- **Tự bấm giờ:** Overview khoảng 4 phút là vừa.
