# DRUMS — Hồ sơ tổng hợp dự án

**Ngày tổng hợp:** 28/11/2026  
**Ngôn ngữ:** Tiếng Việt; giữ tên kỹ thuật tiếng Anh để dễ đối chiếu.  
**Chủ thể:** Dự án DRUMS của Daikai Engineering Pte Ltd và công việc của Quyen Nguyen Duy.  
**Mục đích:** Lưu lại kiến thức dự án, quá trình phát triển, quyết định kỹ thuật, triển khai, sản xuất và định hướng để tra cứu hoặc chuyển ngữ cảnh cho một cuộc trò chuyện AI mới.

## 1. Phạm vi và cách đọc

Bản này tổng hợp các cuộc trò chuyện cũ truy xuất được trong ứng dụng, kết hợp đọc tài liệu và một số phần mã nguồn tại máy. Danh mục nguồn nằm cuối file. Đây là bản tổng hợp kiến thức có căn cứ trong những nguồn đã đọc, không phải bản sao toàn bộ lịch sử tin nhắn hay xác nhận tình trạng của từng thiết bị đang chạy ngoài hiện trường.

Các thông tin được hiểu theo ba mức:

- **Bạn đã cung cấp hoặc xác nhận:** Mô tả dự án, yêu cầu, số liệu, nội dung email hoặc quyết định của bạn trong trao đổi cũ. Những thông tin này phản ánh thời điểm trao đổi.
- **Có trong tài liệu/mã nguồn tại máy:** Có cấu hình hoặc cách triển khai cụ thể trong bản local đã đọc ngày 28/11/2026. Chưa đồng nghĩa bản đó đã triển khai lên server hay tàu.
- **Ý tưởng/đề xuất/chưa xác minh:** Kiến trúc được đề xuất, mục tiêu tương lai, nội dung do AI trước đây diễn giải hoặc thông tin chưa có hồ sơ gốc để kiểm chứng.

Một số chat chứa ảnh, bản vẽ, BOM, PDF hoặc script đính kèm mà nội dung không xuất hiện trong phần lịch sử trả về. Bản này không suy đoán nội dung những tệp đó. Các thông số linh kiện từng được AI nhận diện qua ảnh cũng không được coi là datasheet đã kiểm chứng.

## 2. DRUMS là gì?

**DRUMS = Daikai Remote Ubiquitous Monitoring System.** Đây là tên bạn đã cung cấp nhiều lần và được dùng nhất quán trong dự án.

DRUMS là hệ thống thu thập dữ liệu và giám sát từ xa cho động cơ diesel, máy phát điện, thiết bị trên tàu và các ứng dụng công nghiệp. Hệ thống kết nối với cảm biến hoặc hệ thống điều khiển có sẵn, thu thập thông số vận hành, lưu trữ dữ liệu và cung cấp giao diện theo dõi, biểu đồ và khả năng phân tích.

Những thông số thường được nhắc tới gồm nhiệt độ, áp suất, tốc độ động cơ, tải, giờ chạy, trạng thái vận hành, alarm, trip và lỗi cảm biến/truyền thông. Vibration là một hướng đo lường được đề cập trong giới thiệu và kế hoạch nâng cấp; chưa có căn cứ để kết luận mọi bộ DRUMS đã có cảm biến rung.

Nguồn gốc ứng dụng rõ nhất là **marine**, đặc biệt động cơ và máy phát Daihatsu. Định hướng sau này mở rộng sang nhà máy điện, bơm, máy nén, máy sản xuất và hệ thống phụ trợ.

### 2.1. Giá trị mà bạn muốn DRUMS đem lại

- Theo dõi thiết bị từ xa, giảm phụ thuộc vào việc có người đứng trực tiếp tại máy.
- Giữ lịch sử vận hành để xem lại sự cố, đánh giá tình trạng và hỗ trợ bảo trì.
- Tập trung dữ liệu nhiều tàu, nhiều động cơ và nhiều nhóm khách hàng.
- Nhận biết điều kiện bất thường và hỗ trợ điều tra nguyên nhân.
- Phát triển dần từ thu thập dữ liệu sang phân tích hiệu suất, anomaly detection và AI hỗ trợ kỹ thuật.
- Có thể tùy biến phần cứng, giao tiếp, dữ liệu, dashboard và logic giám sát theo thiết bị.

Các lợi ích như giảm downtime hay tối ưu bảo trì là mục tiêu sử dụng; chưa tìm thấy bộ số liệu đo hiệu quả để công bố mức cải thiện cụ thể.

### 2.2. Vai trò của bạn

Trong phần giới thiệu bạn từng mô tả mình phụ trách DRUMS từ **designing and manufacturing đến commissioning**. Những trao đổi khác cho thấy bạn tham gia:

- Thiết kế PCB, lựa chọn linh kiện, CPU và vỏ cơ khí.
- Làm panel/tủ điện, triển khai bản vẽ, lắp ráp và đấu dây.
- Cấu hình Linux, mạng, Modbus, script và firmware.
- Xây dựng luồng dữ liệu, database, dashboard và website.
- QC, thử nghiệm, burn-in, đóng gói và giao hàng.
- Lắp đặt, commissioning, xử lý sự cố và bảo trì trên tàu.
- Chuẩn bị tài liệu chứng nhận và làm việc với ClassNK/DNV.
- Bàn giao tài khoản, hướng dẫn khách hàng và thuyết trình sản phẩm.

## 3. Hai model EDA và EAD

Bạn xác nhận DRUMS có **hai model: EDA và EAD** trong chat “Cấu trúc folder DRUMS”.

Những dấu vết đã tìm được:

| Model | Thông tin có căn cứ |
| --- | --- |
| EDA | Có trao đổi sản xuất và QC bộ DRUMS-EDA cho DB66-02; có trao đổi ClassNK về thử nghiệm môi trường cho DRUMS-EDA; album có ảnh được đặt tên DRUMS_EDA_DB6602. |
| EAD | Album có ảnh EAD H429 và ảnh EAD lắp dưới console điều khiển/cảnh báo động cơ trong ECR. |

Chưa tìm đủ hồ sơ để xác nhận tên đầy đủ của hai chữ viết tắt, bảng so sánh chức năng chính thức, BOM chuẩn, kích thước, công suất tiêu thụ hoặc quy tắc chọn model. Không tự suy ra hai model chỉ khác nhau về tủ, số kênh hay loại giao tiếp.

## 4. Kiến trúc tổng thể

### 4.1. Luồng chức năng chung

```text
Động cơ / máy phát / thiết bị / cảm biến
                  │
          AMS, MCP hoặc các I/O
                  │
         DRUMS CPU / field panel
                  │
       Thu thập → xử lý → lưu tại chỗ
                  │
       CSV → ZIP → mã hóa thành ASC
                  │
        Internet / truyền tệp bảo mật
                  │
         Server tiếp nhận / xử lý
                  │
        Database / kho dữ liệu lịch sử
                  │
        API → Dashboard / biểu đồ
                  │
        Phân tích / cảnh báo theo phạm vi triển khai
```

Đây là sơ đồ tổng hợp chức năng từ nhiều giai đoạn; không khẳng định mọi dự án dùng cùng một máy chủ, database hay chu kỳ truyền.

### 4.2. Nguồn dữ liệu và giao tiếp hiện trường

Các nguồn/kết nối đã xuất hiện trong trao đổi:

- **AMS — Alarm Monitoring System:** DRUMS lấy dữ liệu từ hệ thống giám sát/cảnh báo của tàu, có trao đổi cụ thể với Terasaki AMS.
- **MCP — Main Control Panel:** Hướng triển khai tại nhà máy điện lấy dữ liệu máy phát từ MCP.
- **Modbus TCP:** Giao tiếp qua Ethernet, dùng trong script và mô phỏng QC.
- **Modbus RTU/RS-485:** Giao tiếp nối tiếp tới các thiết bị hoặc junction box, tùy thiết kế.
- **PT100/RTD 3 dây → ADAM-6015 → Modbus TCP → CPU:** Chuỗi được thảo luận khi làm topology.
- **HMI:** Hiển thị dữ liệu, trạng thái hệ thống và các thông báo thao tác CPU trong một số phiên bản.

Trong ví dụ script DG1, CPU dùng Modbus client để đọc nguồn dữ liệu và ghi trạng thái hiển thị vào HMI. Vai trò client/server phải xác định theo từng kết nối; không mặc định HMI luôn là client.

RTD 3 dây là loại cảm biến/cách đấu dây, RS-485 là lớp vật lý, còn Modbus RTU/TCP là giao thức. Đây là các khái niệm bạn đã hỏi để đặt nhãn topology cho đúng.

### 4.3. Kiến trúc cloud từng thảo luận

Nhóm chat “DRUMS Topology, Oracle Heatwave & Tableau” cho thấy bạn đã làm việc với:

- OCI — Oracle Cloud Infrastructure.
- Máy chủ xử lý tệp được gọi là DAIKAIVM01 trong topology cũ; một trao đổi sau có tên DaikaiProdVM.
- Oracle Object Storage/lakehouse trong phương án dữ liệu được trao đổi.
- MySQL/Oracle HeatWave.
- Tableau để xây dựng và cung cấp dashboard.
- Website daik.ai để khách hàng truy cập.

Luồng từng được thảo luận là **DRUMS → server xử lý file → kho lưu trữ → HeatWave → Tableau → người dùng**. Không đủ căn cứ từ lịch sử để khẳng định toàn bộ cấu hình hạ tầng này còn nguyên như cũ. Các diễn giải cũ của AI về số VM, vị trí Tableau và cách HeatWave được triển khai có chỗ thiếu nhất quán; cần topology/as-built hiện hành để chốt.

## 5. Phần cứng, panel và mạng

### 5.1. Những nhóm phần cứng đã được đề cập

- CPU/board do đội ngũ thiết kế, lắp ráp, cấu hình và kiểm thử.
- Raspberry Pi/Linux; Raspberry Pi 5 được bạn nêu rõ trong hướng triển khai nhà máy điện.
- PCB, linh kiện điện tử, soldering, vỏ PCB in 3D.
- Tủ điện, HMI/touchscreen, mounting plate, DIN rail, terminal và nhãn dây.
- Nguồn điện kép, phần tử dự phòng nguồn và đèn báo.
- Gateway Modbus, Ethernet switch, cáp mạng và cáp dữ liệu.
- Thiết bị lưu trữ và khả năng xuất dữ liệu qua USB trong một số script.
- Router 4G và kết nối internet của tàu.

Trong chat nhận diện thiết bị panel, AI cũ đã nhắc **Advantech EKI-1222**, **TDK-Lambda DRM40**, **Phoenix Contact relay 2903361** và **EM12-T**. Đây là đầu mối tra cứu BOM, chưa phải danh mục linh kiện chính thức được xác minh. Bản này không sử dụng lại các thông số điện, chứng chỉ hoặc tính năng redundancy mà AI cũ gán cho từng mã hàng.

### 5.2. Cấu hình mạng trong ví dụ QC

Bạn từng đưa cấu hình kiểm tra:

| Thiết bị | IP trong ví dụ QC |
| --- | --- |
| DAG1 | 192.168.100.11 |
| DAG2 | 192.168.100.12 |
| DAG3 | 192.168.100.13 |
| HMI | 192.168.100.14 |

Đây là cấu hình cho tình huống đã trao đổi, không phải địa chỉ chuẩn bắt buộc cho mọi bộ DRUMS.

### 5.3. Kết nối internet

Các tình huống thực tế đã được nêu:

- Đổi USB 4G sang 4G Advanced Router để cải thiện độ ổn định.
- Lấy internet từ mạng tàu; có trường hợp chuyển sang Starlink.
- Chờ shipyard kéo cáp internet từ Starlink tới DRUMS.
- Dùng 4G router để cấu hình khi internet chính chưa sẵn sàng.
- Tàu có internet không có nghĩa cáp đã được nối tới DRUMS.

Mất kết nối AMS và mất internet là hai loại sự cố riêng: một loại làm gián đoạn thu thập, loại còn lại làm gián đoạn truyền dữ liệu/truy cập từ xa.

## 6. Dữ liệu giám sát

### 6.1. Các nhóm thông số analog

| Hệ thống | Thông số từng được yêu cầu theo dõi |
| --- | --- |
| Air | Boost air temperature; control air pressure; starting air pressure. |
| Fuel oil | Nhiệt độ và áp suất FO tại đầu vào động cơ; chênh áp lọc nếu có dữ liệu. |
| Exhaust gas | Nhiệt độ khí xả từng cylinder; T/C inlet 1/2; T/C outlet. |
| HT/LT cooling water | Nhiệt độ, áp suất tại các vị trí inlet/outlet có tín hiệu. |
| Lubrication oil | Nhiệt độ/áp suất LO inlet/outlet; filter differential pressure; LO cho turbocharger. |
| Vận hành | Engine speed, T/C speed, load kW/ekW, running hours. |
| Mở rộng | Vibration, rack reading và các kênh thiết bị khác theo khả năng nguồn dữ liệu. |

Đơn vị trong dữ liệu cũ gồm `deg C`, `MPa`, `min-1`, `kW`, `hrs`, `10xHour`, `ON/OFF`. Việc quy đổi giờ chạy hoặc đơn vị phải dựa trên channel list và logic từng máy; không suy ra chỉ từ tên hiển thị.

### 6.2. Các nhóm digital

- Engine running và ready to start.
- Overspeed stop/trip, LO pressure low stop, HT cooling-water high-temperature stop.
- Emergency stop và tình trạng mạch emergency stop/solenoid.
- Start failure, priming pump thermal failure, priming LO pressure low, priming pump running.
- LO filter differential pressure high, LO for T/C pressure low, FO leak tank level high.
- System/control/safety module failure.
- Link tới ECD/remote I/O failure.
- Temperature/pressure/speed/load sensor failure.

DRUMS hiển thị hoặc thu thập tín hiệu trip không có nghĩa DRUMS là hệ thống thực hiện trip. Không có đủ bằng chứng để mô tả DRUMS như bộ điều khiển bảo vệ hoặc điều khiển từ xa động cơ.

### 6.3. Danh sách 6DK-28 đã trao đổi

Trong “Confirm DRUMS Datapoints”, bạn cung cấp bảng ban đầu **8 analog + 17 digital = 25 điểm**, sau đó yêu cầu thêm **engine speed và T/C speed**, đồng thời bổ sung digital từ ảnh.

8 analog ban đầu là LO inlet temperature, jacket CW outlet temperature, exhaust T/C inlet/outlet temperature, LO inlet pressure, jacket CW inlet pressure, starting-air inlet pressure và FO inlet pressure.

17 digital ban đầu gồm DC 24V working source; start failure; overspeed trip; LO low-pressure trip; CFW high-temperature trip; circuit trouble/break; safety sensor circuit break; emergency-stop circuit break; control-air low pressure; LO tank low level; FO leaked tank high level; T/C LO low pressure; LO filter differential high; priming LO low pressure; priming pump overload; FO filter differential high; priming pump running.

Các ngưỡng trong bảng cũ chỉ là giá trị gắn với bản vẽ/tình huống đó. Bản tổng hợp này không dùng chúng như bộ setpoint chung của DRUMS. Chưa chốt tổng số digital cuối cùng vì ảnh bổ sung không được đọc lại trong lượt tổng hợp này.

### 6.4. 42 digital của Trương Minh

Bạn yêu cầu đưa 42 digital value lên Engine Page và ánh xạ với database. Danh mục hiện có trong `backend_config.json` được chép ở Phụ lục B, gồm địa chỉ kênh, nhóm và tên hiển thị. Các địa chỉ đó là metadata của cấu hình ứng dụng; không dùng trực tiếp như hướng dẫn đấu dây hay tính offset Modbus.

## 7. Chu kỳ thu thập, truyền và hiển thị

DRUMS không có một chu kỳ chung cho mọi khâu và mọi tàu.

| Thời điểm/ngữ cảnh | Thông tin từng được trao đổi |
| --- | --- |
| Giới thiệu tháng 5/2025 | Ví dụ 112 điểm, 56 điểm mỗi động cơ, ghi mỗi 2 giây; khoảng 11,2 KB/CSV, khoảng 24 MB thô/giờ, nén và mã hóa khoảng 1 MB/giờ. Đây là số liệu bạn cung cấp cho một cấu hình cụ thể. |
| AMS NDY-1271, tháng 7/2025 | Thu dữ liệu 3 DG từ AMS mỗi 5 giây. |
| Đề nghị với Terasaki | Muốn AMS phản hồi 0,5 giây và mở thêm Modbus points cho main engine/thiết bị khác; chưa có bằng chứng mọi tàu đã được đổi. |
| Chat tháng 10/2026 về thử interval | Bạn nói sẽ trở lại 60 giây cho Trương Minh và 30 giây cho H429 sau thử nghiệm mức tối thiểu. |
| Dịch vụ nhận ASC | Yêu cầu một remote PC gửi ASC vào VM mỗi khoảng 3 phút. |
| Web local | Một số vòng polling mặc định 2 giây hoặc nhận interval từ backend; fleet overview từng yêu cầu nghỉ 10 giây sau mỗi chu kỳ hoàn tất. |
| AIS local | Frontend làm mới khoảng 60 giây; backend giới hạn kiểm tra nguồn AIS khoảng 5 phút theo README. |

**Polling của browser không phải tần suất đo, và tần suất đo không phải tần suất upload.** Vì vậy một dashboard tải lại mỗi 2 giây vẫn có thể hiển thị một mẫu đã thu từ trước.

Trong trao đổi với Deepark/Michael Wong, đội ngũ lưu ý việc đổi từ 1 phút sang 3–5 giây tăng số dòng truy vấn 12–20 lần, ảnh hưởng graph, chatbot và độ nhất quán dữ liệu huấn luyện anomaly detection. Bạn đề xuất giới hạn đồ thị khoảng **350 điểm trong khoảng thời gian chọn**, đồng thời giữ dữ liệu thô để phân tích sâu. Đây là yêu cầu tối ưu đã trao đổi, chưa nên coi số 350 là giới hạn đã áp dụng cho mọi graph.

## 8. Script CPU, CSV, ZIP, ASC và truyền dữ liệu

### 8.1. Các script/chức năng từng được phân tích

| Tên hoặc chủ đề | Vai trò trong lịch sử |
| --- | --- |
| Modbus DG1 Monitoring / DG Data Logger | Đọc analog/digital, xử lý dữ liệu, cập nhật HMI và ghi CSV. |
| HMI_Log_CSV | Trao đổi về script ghi log; file gốc không có đầy đủ nội dung trong phần lịch sử đọc lại. |
| Pulse | Có file script đính kèm được yêu cầu giải thích; chưa đủ nội dung để chốt cơ chế cụ thể. |
| zip.py | Gom/nén dữ liệu trước khi mã hóa. |
| Encrypt01.py | Mã hóa ZIP thành ASC bằng GPG theo luồng đã trao đổi. |
| send_asc_scp | Theo dõi thư mục ASC và gửi tệp qua SCP. |

### 8.2. Những đặc điểm có trong code bạn từng gửi

- Dùng Python, `pymodbus`, `asyncio`, `threading` và trong một số phiên bản có `schedule`.
- Có `read_discrete_inputs` để đọc alarm/status.
- Có xử lý Repose/inhibit, ví dụ kết hợp alarm bit với `not RP...`; phải đối chiếu logic máy trước khi diễn giải trạng thái.
- Có giải mã float 32-bit, byte/word order và các thanh ghi chiếm hai register.
- Có lịch ghi dữ liệu 2 giây hoặc 5 giây ở các ví dụ khác nhau.
- CSV có thông tin IMO, engine serial, channel number, mô tả, timestamp, value và unit, tùy phiên bản.
- Có script xử lý USB: kiểm tra kết nối/mount, copy ASC, ghi thông báo trạng thái vào HMI.
- Có khởi tạo/xóa các coil thông báo vận hành như mounted/unmounted, in operation, shutting down, restarting và serial link failure.

Không hợp nhất những đoạn code này thành một firmware chuẩn duy nhất vì chúng thuộc các cấu hình và thời điểm khác nhau.

### 8.3. Mã hóa

Luồng đã được trao đổi là **CSV → ZIP → GPG/OpenPGP → ASC**. File ASC là dữ liệu mã hóa được bọc dạng ASCII armor; bản thân đuôi `.asc` không chứng minh thuật toán hay việc kiểm tra chữ ký đã được thực hiện.

Các trao đổi cũ nói tới public/private key, khóa phiên, `--armor` và khả năng ký số. Chưa đọc lại đầy đủ script mã hóa đang triển khai để xác nhận thuật toán, key size, lựa chọn ký số hay chính sách quản lý khóa hiện tại. Vì vậy không ghi AES/RSA hoặc chữ ký số như cấu hình đã xác nhận cho mọi bộ DRUMS.

### 8.4. Gửi dữ liệu

Theo phần phân tích script `send_asc_scp` trong chat cũ:

1. Theo dõi thư mục ASC bằng watchdog.
2. Khi xuất hiện ASC mới, gọi SCP để upload.
3. Nếu truyền thành công, xóa file ở thư mục gửi.
4. Khi script khởi động, quét gửi các file còn tồn.

Phần giải thích cũ lưu ý chưa có vòng retry định kỳ rõ ràng cho mọi lỗi truyền. Vì vậy cơ chế giữ file khi mất mạng và gửi bù cần đối chiếu script thực tế, không mặc định đã bảo đảm không mất dữ liệu. Cổng SSH/SCP có thể được cấu hình khác mặc định tùy môi trường.

## 9. Pipeline dữ liệu trên server

### 9.1. Luồng cũ được ghi trong README

```text
ASC đầu vào → giải mã + unzip → CSV → merge CSV → import MySQL → archive
```

README của thư mục `improve data ingestion` mô tả ba service riêng: decrypt/unzip, merge CSV và import database; có các thư mục dữ liệu vào, CSV giải nén, merge, archive và system log.

### 9.2. Luồng mới có trong mã nguồn local

`process_asc_to_db.py` thể hiện hướng gộp pipeline và tối ưu dữ liệu mới nhất:

- Quét thư mục nguồn, chờ file ổn định rồi copy vào nơi xử lý.
- Có lịch sử copy lưu SQLite và xử lý trùng tên/nội dung.
- Có giải mã, giải nén CSV và kiểm tra đường dẫn file trong ZIP.
- Chọn nhóm CSV có **timestamp lớn nhất ở cuối tên file** trong gói.
- Import CSV trực tiếp vào MySQL theo batch.
- Dọn các bản ghi cũ hơn theo cặp **SerialNo + ChannelDescription**.
- Có retry, logging và chế độ chạy liên tục.

Bạn đã yêu cầu bỏ bước tạo/archive merged CSV và archive ASC trong luồng tối ưu; sau giải nén import ngay rồi clean database. Bạn cũng yêu cầu xóa nguồn sau copy trong một cấu hình thử `/input/Qtest`. Đây là thay đổi riêng cho luồng đó, không phải chính sách xóa chung mọi nguồn.

**Điểm phân biệt quan trọng:** pipeline giữ giá trị mới nhất phục vụ snapshot/latest data. Nó không thể được xem là kho lưu toàn bộ lịch sử. Lịch sử cần bảng/pipeline lưu trữ riêng; không suy ra rằng dữ liệu đã bị clean ở bảng latest vẫn còn ở nơi khác nếu chưa kiểm tra.

### 9.3. Dịch vụ copy ASC riêng

Trong “Add ASC file sync service”, yêu cầu của bạn là nhận ASC từ `/input/H429` và `/input/dubai_sky`, copy vào `~/instance_Data`. Đã có file `asc_file_copier.py` và unit systemd trong thư mục local.

Những hành vi đã được triển khai/báo cáo trong chat đó gồm chờ file ổn định, copy an toàn, tránh ghi đè file khác nội dung, lưu lịch sử để không copy trùng sau restart và tự khởi động lại service khi lỗi. Chưa kiểm tra service đang chạy trên VM thực tế trong lượt tổng hợp này.

### 9.4. Schema và làm sạch dữ liệu

Các trường có trong code import hiện tại:

`IMO_No`, `SerialNo`, `ChannelNo`, `ChannelDescription`, `TimeStamp`, `TimeStampOriginal`, `Value`, `ValueOriginal`, `Unit`, `FileName`, `AlertId`.

Bạn từng xử lý CSV có dòng tên file tách riêng, ví dụ dòng kế tiếp bắt đầu `,,H429-...csv`; yêu cầu gộp tên file vào cuối dòng measurement, giữ nguyên CSV gốc và ghi kết quả sang thư mục khác. Có lần output CSV rỗng hoặc gộp sai vị trí, nên đã sửa lại script.

Bạn cũng đã gặp MySQL báo bảng cần primary key khi `sql_require_primary_key` bật. Đây là một vấn đề cụ thể từng phát sinh trong pipeline, không phải bằng chứng mọi bảng hiện đều đã được rà soát schema.

## 10. Database, Tableau và website

### 10.1. Giai đoạn Tableau

Bạn từng muốn tiếp nhận việc xây dashboard bằng Tableau, có Romel định hướng và Charlie hỗ trợ. Các chủ đề đã trao đổi gồm:

- Kết nối Tableau Desktop tới MySQL HeatWave.
- Phân biệt Tableau Desktop, Server, Cloud và Public.
- Live connection so với extract, refresh, calculated fields và parameters.
- Nhúng Tableau vào website; cân nhắc WordPress hoặc website hiện có.
- Truy vấn SQL theo channel description/number và dữ liệu tàu.

Website **daik.ai** được bạn nêu là nơi khách hàng truy cập DRUMS. Trong một email bàn giao cũ, bạn giải thích cần thu đủ dữ liệu và tạo dashboard, có thể mất vài tuần trước khi tài khoản truy cập sẵn sàng. Đây là tình huống bàn giao cụ thể, không phải SLA chung.

### 10.2. Web tự phát triển hiện có

Thư mục chính đã tìm được:

`C:\Users\duyqu\Desktop\githup\DRUMS_Web_simple_version`

Stack được ghi trong README và cấu trúc source:

- Frontend: React 19, Vite 6, React Router, Material UI, Tailwind CSS, ECharts và Recharts.
- Backend: Python Flask, Flask-CORS, PyMySQL.
- MySQL phục vụ phần giám sát; một API lịch sử riêng hỗ trợ SQLite.
- Frontend development thường ở cổng 5173, Flask ở 8001.
- Node 20+ và Python 3.10+ được nêu trong README.

```text
DRUMS_Web_simple_version/
├─ frontend/
│  ├─ src/pages/
│  ├─ src/components/
│  ├─ src/services/
│  ├─ src/hooks/
│  └─ public/                SVG, background, album, ảnh kỹ thuật
├─ backend/
│  ├─ app.py
│  ├─ database_api_overview.py
│  ├─ database_api_engine.py
│  ├─ engine_mapping_config.py
│  ├─ auth_api.py / auth_store.py / session_secret.py
│  ├─ config_api.py
│  ├─ tracking_api.py
│  ├─ backend_config.json
│  ├─ vessel_tracking_config.json
│  └─ database/
└─ reference/               Brief và tài liệu giới thiệu
```

Tên page và route đã đổi qua nhiều lần. Đối chiếu `App.jsx` local hiện tại:

| Route | Chức năng/cách dùng hiện có |
| --- | --- |
| `/` | Fleet overview, theo dõi tải động cơ của các tàu. |
| `/engine` | Trang chi tiết động cơ. |
| `/graph` | Biểu đồ xu hướng. |
| `/tracking-vessel` | Bản đồ AIS. |
| `/about` | Giới thiệu DRUMS, năng lực và ảnh triển khai. |
| `/admin` | Quản lý tài khoản; yêu cầu admin. |
| `/admin/config` | Cấu hình backend; yêu cầu admin. |
| `/pressure_trend`, `/exh_temp_trend`, `/fo-consumption`, `/alarms` | Cùng dùng thành phần Graph trong bản local, chưa phải bằng chứng đã có module chuyên biệt hoàn chỉnh. |

README cũ có đoạn nói `/engine` chuyển về overview; `App.jsx` hiện đã có EnginePage riêng. Bản này ưu tiên mã nguồn hiện tại cho cấu trúc route.

### 10.3. Cấu hình theo tàu và động cơ

`backend_config.json` chứa các nhóm cấu hình database, vessels, overview/history trend và mapping. Mỗi tàu có thể có:

- Nhãn/tên tàu, database, channel table, latest data table và bảng lịch sử.
- Danh sách động cơ với `key`, `label`, `serialNo`.
- Mapping analog/SVG và mapping digital.
- Tham chiếu một bộ mapping dùng chung hoặc mapping riêng theo engine.

Bạn xác nhận DB45-01 và DB66-02 cùng nhóm Trương Minh, còn Dubai Sky/Eco/Nature cùng nhóm Emarat; có thể dùng chung database và latest_data_table theo công ty. Channel table, data table và engine serial phải xác định riêng theo tàu.

## 11. Dashboard và tương tác đã phát triển

### 11.1. Fleet overview

- Mỗi tàu là một card, dùng icon tàu.
- Các vòng gauge tải cho DG1/DG2/DG3; bạn muốn nhãn và giá trị ekW nằm trong vòng.
- Có timestamp theo tàu, không dùng một nhãn chung gây hiểu nhầm cho toàn fleet.
- Trong một yêu cầu, scale hiển thị là 0–600 ekW; không coi đây là rated power của tất cả DG.
- Dữ liệu cũ hơn 30 phút được yêu cầu đánh dấu stale; bạn cũng yêu cầu bỏ badge STALE ngay cạnh DG trong một lần chỉnh bố cục.

### 11.2. Engine Page

- Nền hình động cơ và SVG đặt chồng khớp vị trí.
- Zoom cần đồng bộ background và SVG.
- Hiển thị vessel, engine, serial và timestamp rõ ràng.
- Lấy latest timestamp từ `latest_data_table`, sau đó lấy dữ liệu phù hợp và map lên SVG — đây là luồng bạn yêu cầu để giảm thời gian tải.
- Mapping theo tên channel, có alias và bộ mapping theo nhóm/tàu/động cơ.
- Các giá trị không có kênh phù hợp giữ `--`, tránh dùng alarm On/Off thay cho giá trị đo analog.

Với H429 PORT/STBD, bạn đã xác nhận **Starting Air dùng số 2** và **H.T. F.W. TEMP. là nhiệt độ HT đầu ra**. Một số ô chưa có tín hiệu tương ứng, như LT cooling-water pressure và running hours trong mapping main engine được ghi chú tại README, giữ trống.

### 11.3. Lịch sử analog và digital

- Bấm một giá trị trên SVG để chọn kênh xem biểu đồ.
- Có chọn From/To theo UTC; bạn muốn mặc định khoảng 24 giờ và bỏ các nút chọn nhanh 1h/6h/24h ở phiên bản đã trao đổi.
- Có loading khi lấy dữ liệu và yêu cầu zoom đồ thị không bị tự co lại.
- Digital đã được phát triển theo hướng bấm dòng trạng thái để mở lịch sử dạng step line.
- Chọn một điểm trên biểu đồ sẽ tải snapshot động cơ tại timestamp đó, đồng bộ cả SVG, digital và timestamp.
- Có thao tác **Return to live**.

Chat triển khai báo kiểm tra cú pháp và mapping đã qua, nhưng một số test backend đầy đủ khi đó không chạy được vì thiếu Flask. Bản tổng hợp không chạy lại ứng dụng hay xác nhận các tương tác đó trên server thật.

### 11.4. Ưu tiên giao diện của bạn

- Tông navy/cyan, tối và phù hợp bối cảnh kỹ thuật hàng hải.
- Bố cục gọn, vuông vức, dropdown đồng đều, hạn chế khoảng trống thừa.
- Tên trang, label và tiếng Anh cần ngắn, rõ nghĩa.
- Giữ ảnh kỹ thuật/ảnh tàu thật để thể hiện năng lực thực tế.
- Tách component dùng lại: header, footer, account dropdown, selector, gauge, chart.
- Admin/config chỉ xuất hiện trong account dropdown và chỉ cho admin truy cập.
- Trong một trao đổi gần đây, bạn chọn DB66-02 làm vessel mặc định cho Engine và Graph.

## 12. Vessel Tracking

Bạn muốn theo dõi khoảng **6–20 tàu**, tìm theo IMO, ưu tiên AIS miễn phí/mở và tích hợp DRUMS. Ban đầu đã trao đổi React, Python FastAPI, Leaflet và project VesselTrackingMap; sau đó bản DRUMS local tích hợp adapter qua Flask.

Các đặc điểm đã yêu cầu hoặc có trong source/README:

- OpenStreetMap Standard làm bản đồ nền.
- Leaflet, với bản thư viện đặt trong `frontend/public/vendor/leaflet`.
- `GET /api/tracking/vessels` và `backend/vessel_tracking_config.json`.
- OpenWaters là nguồn được adapter local sử dụng.
- Tìm tên/MMSI/IMO và lọc tàu có tọa độ.
- Marker dạng tàu có hướng, xoay theo course AIS; trường hợp thiếu hướng được phân biệt.
- Tooltip khi hover, popup khi click; tên tàu, tốc độ, hướng và thời gian ghi nhận.
- Hiển thị thời gian tương đối như “5 minutes ago” cùng thời gian tuyệt đối.
- Bạn yêu cầu bỏ latitude/longitude khỏi phần hiển thị và bỏ khối Vessel Details để tăng chiều cao map.
- Nếu nguồn AIS lỗi tạm thời, giữ vị trí đã lưu thay vì làm mất dữ liệu hiển thị.

Vị trí AIS là quan sát đã lưu, không phải bảo đảm vị trí tức thời. Không đồng nhất timestamp AIS với timestamp dữ liệu động cơ.

## 13. Tài khoản, cấu hình và triển khai web

### 13.1. Tài khoản và phân quyền

- Có `admin` và `user`.
- Kho tài khoản local lưu JSON; mật khẩu được băm.
- Admin có thể xem, tạo và xóa user; có chặn xóa chính mình hoặc admin cuối cùng theo README.
- Token đăng nhập liên quan tới `DRUMS_SECRET_KEY`; cần giữ khóa ổn định qua restart và các worker.
- Passkey từng được bạn hỏi trong bối cảnh DRUMS login, nhưng chưa có bằng chứng bản web local đã triển khai đăng nhập passkey.

### 13.2. Chỉnh cấu hình

- Admin đọc/lưu JSON backend qua API.
- Có revision để tránh ghi đè cấu hình đã đổi; xung đột trả mã 409.
- Ghi file tạm rồi thay thế cấu hình.
- Mã `config_api.py` hiện có bước lên lịch restart service sau khi lưu.
- Nếu restart tự động thất bại, phản hồi cho biết file đã lưu và cần restart thủ công.

Điểm này đã tiến triển so với đoạn README cũ nói giao diện không tự restart; cần đọc code và phần bổ sung cuối README để hiểu hành vi hiện tại.

### 13.3. Cách triển khai đã được hướng dẫn

```text
Internet → Apache HTTPS
             ├─ frontend/dist
             └─ /api → Gunicorn/Flask :8001 → database
```

README có ví dụ VPS Ubuntu, Apache reverse proxy, Gunicorn và systemd. Ngoài ra bạn đã hỏi chạy frontend cổng cố định để trỏ Cloudflare Tunnel vào; trong cách development đó, Vite proxy `/api` về Flask.

Domain `drums.dqtech.cloud` xuất hiện trong ví dụ triển khai; `daik.ai` xuất hiện trong trao đổi truy cập khách hàng. Không có kiểm tra online trong lượt này để xác nhận domain nào đang phục vụ bản nào.

### 13.4. Giới hạn đã thấy trong tài liệu local

- Một số API dữ liệu được README ghi là chưa có kiểm tra token tại backend; màn hình login frontend không tự bảo vệ API.
- Tài khoản lưu JSON và khóa ghi cấu hình trong tiến trình hạn chế cách tăng số worker.
- Các trang route báo cáo/alarms có thể mới là Graph dùng chung.
- API SQLite cần file/schema có sẵn; không tự tạo dữ liệu mẫu.

Đây là ghi nhận phạm vi phiên bản local, không phải kết quả audit bảo mật toàn hệ thống DRUMS.

## 14. Hướng DRUMS local cho nhà máy điện

Trong chat “Giải pháp DRUMS Raspberry Pi”, bạn mô tả một dự án **4 máy phát Daihatsu, mỗi máy 1.500 kWe**:

- DRUMS lấy thông số vận hành từ MCP.
- CPU là Raspberry Pi 5, chạy Linux.
- Cần lưu dữ liệu local và hiển thị trên màn hình cảm ứng.
- Bạn nêu SQLite là database mong muốn trong bối cảnh đó.
- Muốn có biểu đồ, đồ thị, dữ liệu thời gian thực và lịch sử.
- Sau khi coi phần thu thập từ MCP đã xong, bạn muốn tách công việc database/backend/frontend thành phần triển khai riêng.

Bạn cũng hỏi cách chia backend thành tag, historian, alarm, event, trend service; API live/alarms/trends/devices/system; ingest worker và aggregate worker.

Đây là hướng dự án đã mô tả, chưa có bằng chứng toàn bộ hệ thống local đã hoàn thành. Không nhập nhằng với bản web Flask/MySQL đang có.

Trong chat “Xây dựng database DRUMS cục bộ”, AI cũ đề xuất **PostgreSQL + FastAPI + React**, các bảng equipment/signals/measurements/alarms và phân giải dữ liệu theo khung thời gian. PostgreSQL/FastAPI là phương án đề xuất, chưa phải stack bạn đã chốt thay thế SQLite/Flask.

## 15. AI, chatbot và anomaly detection

Các hướng đã trao đổi:

- Deep learning/machine learning sử dụng lịch sử vận hành.
- Anomaly detection theo tàu/thiết bị.
- Chatbot hỗ trợ xem hoặc giải thích dữ liệu.
- Local AI kết hợp tài liệu kỹ thuật, operating limits và dữ liệu thực tế.
- Phân tích tình trạng, tạo báo cáo và notification có ngữ cảnh.
- Tách dữ liệu đo dạng số khỏi kho tài liệu phục vụ truy xuất kiến thức; Qdrant từng được AI đề xuất cho tài liệu.

Tháng 10/2026 có trao đổi cho thấy chatbot đã là một thành phần cần xét tác động khi đổi collection interval; anomaly detection cho các tàu đang bàn được nói là sẽ thêm sau. Tuy nhiên chưa đọc code AI, model, pipeline huấn luyện, kết quả kiểm định hay endpoint đang chạy.

Trong website/brief gần đây, bạn chấp nhận cách diễn đạt **AI theo từng dự án**, tránh nói mọi tính năng AI đều đã triển khai. Phân biệt:

| Chức năng | Cách hiểu phù hợp với nguồn |
| --- | --- |
| Rule-based monitoring | Đánh giá điều kiện/ngưỡng đã cấu hình. |
| AI-assisted analysis | Kết hợp dữ liệu với kiến thức thiết bị để hỗ trợ điều tra. |
| Anomaly detection | Cần dữ liệu, độ phân giải và mô hình phù hợp; chưa xác nhận triển khai phổ quát. |
| Predictive maintenance | Định hướng giá trị, chưa có bằng chứng độ chính xác/lợi ích định lượng. |

Không dùng việc tìm kiếm tài liệu làm bằng chứng model đã được huấn luyện; không dùng nội dung marketing làm bằng chứng tính năng đã chạy end-to-end.

## 16. Sản xuất và quản lý tri thức

### 16.1. Công việc sản xuất bạn đã nêu

1. Mua tủ/thùng, HMI, thiết bị điện và linh kiện.
2. Thiết kế mạch PCB, chuẩn bị linh kiện và lắp ráp board.
3. Thiết kế/in 3D vỏ PCB và chi tiết gá.
4. Gia công panel, khoan/cắt HMI và mounting plate.
5. Tạo CPU, nạp/cập nhật code và cấu hình CPU.
6. Triển khai bản vẽ, lắp thiết bị và đấu dây.
7. Kiểm tra chức năng và mô phỏng dữ liệu.
8. Burn testing, lập report và QC.
9. Đóng gói, giao hàng và hồ sơ bàn giao.

Bạn muốn bảng theo dõi chi tiết sản xuất DRUMS. Các cột tiến độ, người phụ trách, ngày dự kiến/thực tế, vật tư và kết quả kiểm tra là hướng tổ chức AI từng đề xuất; chưa có căn cứ rằng một hệ quản lý sản xuất cụ thể đã được áp dụng chính thức.

### 16.2. Kho hồ sơ để đào tạo sản xuất

Bạn muốn lưu tập trung datasheet components, CPU scripts, PDF drawings, 3D files, photos, documents/catalogue và README, đồng thời tách EDA/EAD.

Các nhóm tài liệu đã được đề xuất trong trao đổi:

- Tổng quan sản phẩm và thông tin từng model.
- BOM/datasheet và nhà cung cấp.
- Schematic, wiring, terminal mapping, panel layout và revision.
- PCB/Gerber, file cơ khí/3D và ảnh lắp ráp.
- CPU image, scripts, firmware version, network và Modbus mapping.
- SOP tạo CPU, cấu hình, lắp đặt, wiring và testing.
- Burn-in report, QC checklist, defect/NCR và corrective action.
- Installation/commissioning/troubleshooting/maintenance.
- Hồ sơ từng tàu/serial và lessons learned.
- Packaging/delivery và tài liệu đào tạo.

Đây là cấu trúc tri thức bạn muốn xây dựng; không khẳng định toàn bộ tài liệu đã có.

## 17. QC và thử nghiệm

### 17.1. Checklist bạn yêu cầu

- Đối chiếu wiring với bản vẽ.
- Kiểm tra nhãn dây, terminal và nhãn sản phẩm.
- Kiểm tra cáp dữ liệu và cáp mạng.
- Kiểm tra hai nguồn, đèn PL1/PL2/PL3 và hành vi khi mất từng nguồn.
- Kiểm tra IP của DAG/HMI.
- Dùng Modbus Slave để mô phỏng dữ liệu.
- Đối chiếu giá trị mô phỏng với HMI và database.

Theo mô tả QC của bạn: PL1 là đèn báo cấp nguồn chung; PL2/PL3 báo hai nguồn. Khi ngắt một nguồn, kỳ vọng nguồn còn lại duy trì hệ thống, PL1 vẫn sáng và đèn nhánh bị mất nguồn chuyển trạng thái. Đây là yêu cầu kiểm tra của panel đã trao đổi, cần sơ đồ nguồn thực tế để áp dụng.

### 17.2. Burn-in

Bạn đã làm nội dung “DRUMS Burn Test Report”, muốn dùng ảnh thật của DRUMS và ảnh test setup. Chưa xác minh được thời lượng, nhiệt độ, tải thử hoặc acceptance criteria chính thức. Ví dụ 24 giờ từng do AI đề xuất trong kế hoạch sản xuất không được coi là yêu cầu đã phê duyệt.

### 17.3. QC DB66-02

Trong trao đổi tháng 11/2025, bạn nói đã hoàn thành DRUMS-EDA cho DB66-02 và dự kiến shipout tuần đầu tháng 12; cần sắp xếp QC với Aye Min và Kayo-san. Đây là kế hoạch tại thời điểm đó, chưa có biên bản ký để xác nhận ngày giao hàng thực tế.

## 18. Chứng nhận, tiêu chuẩn và tài liệu

### 18.1. DNV và ClassNK là hai giai đoạn cần giữ riêng

- Tháng 5/2025: bạn hỏi chuẩn bị DNV Certificate và DRUMS Compliance Summary; trong nội dung giới thiệu từng nêu mục tiêu DNV Type Approval khoảng tháng 9/2025.
- Tháng 6–8/2025: có trao đổi trực tiếp về ClassNK Type Approval Certificate và cybersecurity, cùng chuẩn bị hồ sơ UR E27.
- Tháng 1/2026: có email ClassNK giải thích nhánh E10/E22 và việc thử môi trường cho DRUMS-EDA.
- Trong kế hoạch đầu 2026, bạn muốn đưa mục tiêu NK Type Approval vào năm 2026 lên đầu báo cáo.

**Chưa có chứng chỉ được cấp, số chứng chỉ hoặc phạm vi chứng nhận để xác nhận DRUMS đã đạt DNV/NK.** Không chuyển mục tiêu cũ thành kết quả đã hoàn thành.

### 18.2. Nội dung email ClassNK trong lịch sử

Email tháng 6/2025, ref `25ME0208-KMi`, được bạn dán vào chat, nói về TAC theo UR E27 và nhấn mạnh năng lực an ninh phải đáp ứng ở phần onboard ngay cả khi hệ thống dùng cloud. Email cũng phân biệt kiểm tra tuân thủ với đánh giá tính năng nâng cao của sản phẩm.

Email lịch sử có các mức phí 600.000 JPY + thuế cho phạm vi cơ bản và 800.000 JPY + thuế khi gồm phạm vi bổ sung, chưa gồm một số chi phí surveyor/cơ sở sản xuất. Đây chỉ là thông tin của email năm 2025, không phải báo giá còn hiệu lực.

Email ngày 09/01/2026, ref `26ME0005-YuS`, được bạn dán vào chat, nêu cách xét E10/E22 tùy DRUMS có là một phần AMS hay không, đề xuất nhánh E10 và Form-7-1 trong trường hợp đang trao đổi. Quy trình thư nêu: review test plan trước, sau khi phê duyệt mới thử và nộp report. Thư cũng đề cập thử có surveyor hoặc phòng thử nghiệm có phạm vi công nhận phù hợp khi không có surveyor.

Phần này ghi nhận trao đổi dự án trong quá khứ, không diễn giải thành yêu cầu pháp quy/chứng nhận hiện hành cho mọi cấu hình DRUMS.

### 18.3. Hồ sơ đã được bạn hỏi hoặc chuẩn bị

- Hardware/software inventory, BOM và DRUMS Compliance Summary.
- Network topology, asset/interface inventory, wiring và panel layout.
- Secure development lifecycle.
- Security configuration guidelines.
- Maintenance and verification plan.
- Incident response and recovery information.
- Management of change plan.
- Test plan, environmental testing quotation và test report.
- Biểu mẫu được nhắc trong các nhánh trao đổi: Form 7-10 và Form 7-1; không coi hai mẫu có cùng mục đích.

Trong tài liệu compliance năm 2025, bạn từng yêu cầu giữ danh mục IEC 60204-1, IEC 61010-1, IEC 61000-6-2/6-4 và IP65 (EN 60529). Đây là danh mục từng đề nghị đưa vào tài liệu, chưa phải kết quả thử hoặc xác nhận phù hợp.

### 18.4. Topology và ranh giới an ninh

Bạn đã hỏi cách thể hiện CPU, switch, AMS, RTU, RTD module, USB hub và adapter OPT1-DB9 trong hồ sơ. Điểm cần lưu là phân biệt thiết bị truyền thông, phụ kiện đấu nối và ngoại vi HMI; nội dung topology phải khớp asset inventory và đường dữ liệu thực tế. Không sử dụng các khẳng định cũ của AI như “class sẽ không yêu cầu” làm kết luận được ClassNK chấp thuận.

## 19. Tàu, fleet và triển khai

### 19.1. Số lượng theo từng thời điểm

| Nguồn/thời điểm | Số liệu |
| --- | --- |
| Báo cáo kế hoạch tháng 1/2026 | Bạn nêu 13 units đã triển khai; dự kiến thêm khoảng 20 units tới 2030. |
| About local, dẫn nguồn presentation V7 ngày 03/03/2026 | Supply records 15 tàu: Emarat 6, Jemla 1, Vitol 4, Truongminh 4. |

Hai số liệu khác thời điểm và cách đếm; không kết luận chúng mâu thuẫn và không dùng chúng như số lượng đang online ngày 28/11/2026.

### 19.2. Những tình huống hiện trường cụ thể

| Tàu/dự án | Thông tin lịch sử có căn cứ |
| --- | --- |
| Marine Tina | Sau cập nhật CPU và ổn định internet, bạn báo DRUMS online trở lại, dữ liệu về database bình thường. Có trao đổi thay USB 4G bằng router và cập nhật firmware. Ghi chú “256B” cho dung lượng lưu trữ có khả năng lỗi gõ; chưa xác nhận là 256 GB. |
| Marine Tina & Marine Queenie | Service report inspection ngày 22–23/05/2025. |
| Marine Queenie | Có yêu cầu attendance bảo trì CPU, cập nhật firmware mới và nêu không tính phí theo nội dung khách hàng đề nghị. Chưa có xác nhận kết quả attendance trong nguồn đã đọc. |
| Dubai World | Bạn nói lên tàu ngày 01/06/2025 tại Singapore, DRUMS hoạt động bình thường nhưng chưa cắm cáp mạng nên không truyền về server. |
| Truong Minh Dream 01 | Bạn và Romel lên tàu ngày 23/06/2025 để kết nối internet cho DRUMS. |
| DB66-01 | Trao đổi 2026 nói cần chủ tàu bố trí cáp internet; không suy ra đã xong sau đó. |
| DB66-02 | Có sản xuất/QC, commissioning và bàn giao tài khoản/hướng dẫn cho Trương Minh; chi tiết ngày hoàn thành phải đối chiếu hồ sơ. |
| H429 / Shanaya | Có mapping DG1–DG3 và main engine PORT/STBD trong web local. |
| FDV3000 | Bạn hỏi cách làm việc với shipowner/shipyard về DRUMS khi lịch commissioning dự kiến tháng 7 hoặc 8/2026. |
| Bandar Abadi | Có trao đổi PO/shipment và phối hợp với Smita/Romel; chưa đủ dữ liệu kết luận tình trạng giao hàng. |

NDY-1271 được thảo luận là cấu hình lấy dữ liệu 3 Daihatsu DG từ Terasaki AMS. Trong trao đổi riêng, bạn ghi Dubai Nature = NDY-1272 và Dubai Eco = NDY-1273. Các chuỗi NDY/NYD có lỗi gõ ở vài chat; cần đối chiếu hull list trước khi ghép định danh chính thức.

### 19.3. Handover khách hàng

Bạn từng làm việc với Technical Manager Mr. Hoạch của Trương Minh về tài khoản và Operation Manual, đồng thời sẵn sàng hướng dẫn/presentation nếu cần. Tài khoản truy cập phải đi cùng danh sách vessel, dữ liệu khả dụng và hướng dẫn sử dụng; nội dung liên hệ cá nhân và thông tin đăng nhập không được chép vào bản tổng hợp này.

## 20. Sự cố và kinh nghiệm vận hành

Những mẫu sự cố đã xuất hiện:

1. **Thiếu cáp internet dù CPU vẫn hoạt động:** Điển hình Dubai World; cần phân biệt phần thu thập với phần truyền dữ liệu.
2. **Mất AMS link:** Có trao đổi nói mẫu cuối là ngày 21/05, cần kiểm tra kết nối và thay đổi AMS.
3. **Không truy cập từ xa:** Có yêu cầu crew kiểm tra internet và quay video panel 10–15 giây để xem đèn trạng thái.
4. **CPU/firmware/storage cần cập nhật:** Đã được đưa vào công việc bảo trì thực tế.
5. **Giá trị bất thường chưa chứng minh lỗi DRUMS:** Một report nêu T/C exhaust inlet 820 °C, air reservoir low pressure và sensor abnormal. Bạn muốn nhận xét kiểm tra sensor; chưa đủ bằng chứng để kết luận đó là nhiệt độ thật hay chắc chắn sensor hỏng.
6. **Mapping sai/thiếu alias hoặc không đúng serial:** Có thể khiến SVG không lên dữ liệu dù database có bản ghi.
7. **Snapshot/latest khác dữ liệu lịch sử:** Cần giữ rõ timestamp, serial và nguồn bảng.
8. **Tăng sampling làm tăng tải toàn hệ:** Phải xét graph, chatbot, training resolution và truy vấn.
9. **CSV lỗi định dạng hoặc output rỗng:** Cần kiểm tra đúng cột, dòng tiếp nối và giữ bản gốc.
10. **Đổi host/key/cấu hình CPU:** Có trao đổi đổi hostname PI NDY1273 sang NDY1274 và lỗi SSH host key sau thay đổi thiết bị; chưa phải quy trình cấu hình chuẩn hóa.

## 21. Định hướng và mục tiêu từng đặt ra

- Hoàn thiện NK Type Approval trong mục tiêu năm 2026.
- Mở rộng số lượng triển khai tới năm 2030 theo báo cáo đầu 2026.
- Nâng cấp vibration sensing và rack reading.
- Đề xuất compression sensor từng xuất hiện nhưng bạn đã yêu cầu loại khỏi bản báo cáo kế hoạch đó.
- Mở rộng dữ liệu từ DG sang main engines và thiết bị khác qua AMS/Modbus.
- Tăng độ ổn định internet và khả năng lưu dữ liệu tại chỗ.
- Chuẩn hóa sản xuất, QC, burn-in và bộ hồ sơ đào tạo.
- Phát triển website và dashboard tự chủ, thao tác lịch sử analog/digital đồng bộ.
- Phát triển local database/touchscreen cho ứng dụng nhà máy điện.
- AI theo thiết bị, chatbot, anomaly detection và báo cáo có ngữ cảnh.
- Định vị DRUMS là nền tảng công nghiệp có thể tùy chỉnh, với marine là kinh nghiệm triển khai đã có.

Đây là danh sách mục tiêu lịch sử, chưa được cập nhật lại thành roadmap đã chốt ở thời điểm tổng hợp.

## 22. Truyền thông và tài liệu giới thiệu

Bạn đã chuẩn bị nhiều bản giới thiệu DRUMS: khoảng 20 giây, 45 giây và presentation 8–10 phút; có yêu cầu speaker notes để luyện nói tiếng Anh.

Các thông điệp đã được bạn sử dụng/chấp nhận:

- “From Board Design to Intelligent Monitoring”; source About hiện dùng biến thể “From PCB Design to Intelligent Monitoring”.
- “Your Equipment. Your Requirements. Our Engineering.”
- “Marine Experience. Industrial Potential.”
- Năm chức năng: Collect, Store, Visualize, Analyze, Notify.
- Sáu năng lực: CPU board; field panel; equipment integration/commissioning; server/data storage; dashboard; AI-assisted analysis/reporting/alerts.

Bạn muốn có infographic kiến trúc và ảnh thật: PCB, lắp ráp CPU, panel mở, bản vẽ, lắp trên tàu và dashboard. Ảnh thật là bằng chứng triển khai; workflow AI minh họa cần ghi là minh họa.

Trong một lần làm slide, bạn yêu cầu dùng logo DQ.TECH, màu xanh/cam và logo các hãng tàu. Đây là lựa chọn cho bộ slide đó, không thay thế kết luận rằng sản phẩm DRUMS thuộc Daikai hay thay toàn bộ theme web navy/cyan.

## 23. Những điều còn thiếu để có hồ sơ chính thức đầy đủ

- Danh sách toàn bộ units/serial, model, khách hàng, tàu, ngày giao và ngày commissioning.
- Định nghĩa chính thức EDA/EAD và BOM/model revision tương ứng.
- Schematic/as-built, thông số CPU, PSU, enclosure và interface đã phê duyệt.
- Firmware/script/image đang chạy trên từng tàu và lịch sử thay đổi.
- Topology cloud hiện hành và nguồn dữ liệu thực tế của từng dashboard.
- Retention policy, bản sao lưu, restore test và mối liên hệ bảng latest với kho lịch sử.
- Chu kỳ sampling/upload/aggregation đang áp dụng cho từng installation.
- Hồ sơ test, burn-in/QC/FAT có ký xác nhận.
- Kết quả và phạm vi chứng nhận DNV/NK, nếu đã được cấp.
- Danh sách kênh, scaling, unit, alarm polarity/inhibit và setpoint theo máy.
- Code/model/deployment và kết quả kiểm định chatbot/anomaly detection/AI.
- Trạng thái production hiện tại của website, API và từng domain.

Không có dữ liệu trong lần tổng hợp này không có nghĩa hạng mục đó chưa tồn tại; chỉ có nghĩa chưa đủ nguồn để khẳng định.

## 24. Ngữ cảnh nhanh để dùng với AI lần sau

DRUMS là Daikai Remote Ubiquitous Monitoring System của Daikai Engineering Pte Ltd. Quyen Nguyen Duy tham gia thiết kế, sản xuất, phần mềm, commissioning, bảo trì và hồ sơ chứng nhận. Có hai model EDA/EAD nhưng cần hồ sơ gốc để phân biệt chính xác. Ứng dụng chủ yếu là giám sát động cơ/máy phát trên tàu, đang mở rộng sang công nghiệp và nhà máy điện.

Luồng dữ liệu đã có nhiều phiên bản: Modbus/AMS/MCP → CPU Linux → CSV/ZIP/GPG ASC → truyền tệp → xử lý server → MySQL/HeatWave → Tableau hoặc web React/Flask. Bản web local nằm ở `DRUMS_Web_simple_version`, tách frontend/backend, có fleet overview, engine SVG, analog/digital history, graph, tracking AIS, admin/config và About. Có pipeline riêng chỉ giữ latest value; phải phân biệt với historian.

Mọi số liệu triển khai, chu kỳ thu thập, model mapping và chứng nhận cần gắn với nguồn và thời điểm. Không khẳng định AI, predictive maintenance, remote engine control hoặc chứng nhận đã hoàn tất chỉ dựa trên nội dung giới thiệu. Khi thay đổi code hoặc dữ liệu, đọc cấu hình hiện tại và đối chiếu hệ thống thực tế trước.

## Phụ lục A. Các nguồn mã/tài liệu local đã đối chiếu

1. `C:\Users\duyqu\Desktop\githup\DRUMS_Web_simple_version\README.md` — kiến trúc web, chạy local, API và triển khai; có vài đoạn đã cũ so với code.
2. `...\reference\DRUMS_About_Page_Codex_Brief.md` — định vị sản phẩm, nội dung website, phạm vi AI và ảnh thực tế.
3. `...\frontend\src\App.jsx` — route hiện có.
4. `...\frontend\src\pages\About.jsx` — năng lực, application, gallery và supply records dẫn nguồn presentation V7 ngày 03/03/2026.
5. `...\frontend\src\pages\EnginePage.jsx` — snapshot, polling, digital và lịch sử.
6. `...\frontend\src\hooks\usePolledPagePayload.js` — cơ chế polling.
7. `...\backend\backend_config.json` — tàu, động cơ, bảng dữ liệu và mappings; thông tin đăng nhập không được đưa vào file này.
8. `...\backend\database_api_engine.py` — mapping và snapshot động cơ.
9. `...\backend\config_api.py` — revision, validate, lưu cấu hình và lên lịch restart.
10. `...\backend\database\README.md` — schema template SQLite.
11. `C:\Users\duyqu\Documents\improve data ingestion\README.md` — mô tả pipeline cũ ba service.
12. `...\process_asc_to_db.py` — pipeline local hiện tại, import trực tiếp và giữ latest.
13. `...\asc_file_copier.py` cùng các unit systemd — copy ASC và vận hành service.

Ký hiệu `...` nối tiếp thư mục dự án tương ứng. Các đường dẫn dùng để tra cứu, không khẳng định file đã được triển khai lên môi trường production.

## Phụ lục B. Danh mục digital và cấu hình tàu hiện có

Phần dưới được trích tự động từ cấu hình local ngày tổng hợp. Tên kênh giữ nguyên để tiện tìm trong code. Đây là ảnh chụp cấu hình, không phải xác nhận tàu đang online hay toàn bộ channel đã được commissioning.

### B1. 42 digital signals

| Channel | Tên hiển thị | Nhóm |
| --- | --- | --- |
| 10001 | Lub oil filter diff. press - High | Lubrication & fuel |
| 10009 | Lub. oil for turbocharger pressure - Low | Lubrication & fuel |
| 10012 | Fuel oil leak tank level - High | Lubrication & fuel |
| 10017 | Engine run | Operating status |
| 10018 | Ready to start | Operating status |
| 10019 | Over speed (stop) | Shutdown & safety |
| 10020 | High temp. cooling water outlet temp. (stop) - High | Shutdown & safety |
| 10021 | Lub oil inlet pressure (stop) - Low | Shutdown & safety |
| 10023 | Emergency stop (Remote / Local) | Shutdown & safety |
| 10024 | Start failure | Starting & priming |
| 10025 | Priming pump thermal failure | Starting & priming |
| 10026 | Priming lub. oil pressure (Low) | Starting & priming |
| 10027 | Priming pump run | Starting & priming |
| 10033 | System failure | Control & communication |
| 10034 | Control module failure | Control & communication |
| 10035 | Safety module failure | Control & communication |
| 10036 | Link to engine condition display failure | Control & communication |
| 10037 | Link to remote I/O-1 failure | Control & communication |
| 10038 | Link to Remote I/O-2 failure | Control & communication |
| 10059 | Emergency stop switch of external | Shutdown & safety |
| 10060 | Emergency stop switch on ECD | Shutdown & safety |
| 10061 | High temp. cooling water temp. switch (High temp) | Shutdown & safety |
| 10062 | Lub. oil pressure switch (Low press) | Shutdown & safety |
| 10064 | Emergency stop solenoid valve | Shutdown & safety |
| 10067 | Lub. oil engine inlet temp. sensor failure | Sensor failure |
| 10068 | High temp. cooling water engine outlet temp. sensor failure | Sensor failure |
| 10070 | No.1 cylinder exhaust gas temp. sensor failure | Cylinder sensor failure |
| 10071 | No.2 cylinder exhaust gas temp. sensor failure | Cylinder sensor failure |
| 10072 | No.3 cylinder exhaust gas temp. sensor failure | Cylinder sensor failure |
| 10073 | No.4 cylinder exhaust gas temp. sensor failure | Cylinder sensor failure |
| 10074 | No.5 cylinder exhaust gas temp. sensor failure | Cylinder sensor failure |
| 10075 | No.6 cylinder exhaust gas temp. sensor failure | Cylinder sensor failure |
| 10078 | Exhaust gas T/C inlet 1 temp. sensor failure | Sensor failure |
| 10079 | Exhaust gas T/C inlet 2 temp. sensor failure | Sensor failure |
| 10080 | Exhaust gas T/C outlet temp. sensor failure | Sensor failure |
| 10081 | High temp. cooling water pressure inlet sensor failure | Sensor failure |
| 10083 | Low temp. cooling water pressure inlet sensor failure | Sensor failure |
| 10084 | Starting air pressure sensor failure | Sensor failure |
| 10085 | Fuel oil engine inlet pressure sensor failure | Sensor failure |
| 10089 | Lub oil engine inlet pressure sensor failure | Sensor failure |
| 10090 | All speed pickup sensor failure | Sensor failure |
| 10091 | Load input failure | Sensor failure |

### B2. Danh sách tàu, database và bảng

| Key tàu | Tên tàu | Database | Channel table | Latest table | History/data table |
| --- | --- | --- | --- | --- | --- |
| H429 | Shanaya | jemla | jemla_channel | jemla_increment | silver_shanaya |
| DB45-01 | Truong Minh Dream 05 | truongminh | truongminh_channel | truongminh_increment | silver_truong_minh_dream_05 |
| DB66-02 | Truong Minh Dream 02 | truongminh | truongminh_channel | truongminh_increment | silver_truong_minh_dream_02 |
| Dubai Sky | Dubai Sky | emarat_v2 | dubai_channel | dubai_increment | silver_dubai_sky |
| Dubai Eco | Dubai Eco | emarat_v2 | dubai_channel_Q | dubai_increment | silver_dubai_eco |
| Dubai World | Dubai World | emarat_v2 | dubai_channel_Q | dubai_increment | silver_dubai_world |
| Dubai Earth | Dubai Earth | emarat_v2 | dubai_channel_Q | dubai_increment | silver_dubai_earth |
| Dubai Ocean | Dubai Ocean | emarat_v2 | dubai_channel_Q | dubai_increment | silver_dubai_ocean |
| Dubai Nature | Dubai Nature | emarat_v2 | dubai_channel | dubai_increment | silver_dubai_nature |

### B3. Engine serial trong cấu hình

| Tàu | Engine | Serial/định danh cấu hình |
| --- | --- | --- |
| H429 | DG1 | DG1 DE618Z5178 |
| H429 | DG2 | DG2 DE618Z4812 |
| H429 | DG3 | DG3 DE618Z4863 |
| H429 | PORT | PORT DK636E0039 |
| H429 | STBD | STBD DK636E0038 |
| DB45-01 | DG1 | DG1 DE618Z4641 |
| DB45-01 | DG2 | DG2 DE618Z4642 |
| DB45-01 | DG3 | DG3 DE618Z4643 |
| DB66-02 | DG1 | DG1 DE618Z4585 |
| DB66-02 | DG2 | DG2 DE618Z4586 |
| DB66-02 | DG3 | DG3 DE618Z4587 |
| Dubai Sky | DG1 | DG1 DE618Z5340 |
| Dubai Sky | DG2 | DG2 DE618Z5341 |
| Dubai Sky | DG3 | DG3 DE618Z5342 |
| Dubai Eco | DG1 | DG1 DE618Z5166 |
| Dubai Eco | DG2 | DG2 DE618Z5167 |
| Dubai Eco | DG3 | DG3 DE618Z5168 |
| Dubai World | DG1 | DG1 DE618Z5038 |
| Dubai World | DG2 | DG2 DE618Z5039 |
| Dubai World | DG3 | DG3 DE618Z5040 |
| Dubai Earth | DG1 | DG1 DE618Z5246 |
| Dubai Earth | DG2 | DG2 DE618Z5247 |
| Dubai Earth | DG3 | DG3 DE618Z5248 |
| Dubai Ocean | DG1 | DG1 DE618Z5306 |
| Dubai Ocean | DG2 | DG2 DE618Z5307 |
| Dubai Ocean | DG3 | DG3 DE618Z5308 |
| Dubai Nature | DG1 | DG1 DE618Z5057 |
| Dubai Nature | DG2 | DG2 DE618Z5058 |
| Dubai Nature | DG3 | DG3 DE618Z5059 |

## Phụ lục C. Danh mục cuộc trò chuyện đã đọc

Đã truy xuất và đọc nội dung từ **88 cuộc trò chuyện liên quan hoặc hỗ trợ đối chiếu** sau khi rà danh mục 2.564 chat ChatGPT đang có trong lịch sử truy xuất được, cùng danh mục Codex và chat lưu trữ. Số 2.564 là số mục lịch sử đã rà tên/dự án, không phải số chat đã đọc toàn bộ nội dung. Việc lựa chọn dựa trên tên, dự án DRUMS và các chủ đề liên quan; có thể còn chat tiêu đề chung chưa được nhận diện.

Với chat ChatGPT, đã đọc các lượt trả về; những chat được chọn đều không báo còn trang lượt cũ ở cuối lần đọc. Với Codex, đã đọc các trang lượt liên quan và tiếp tục lấy trang cũ khi có; một số lượt vẫn có thể rút gọn tool output hoặc item dài. Bản tổng hợp dùng nội dung trao đổi và code local để đối chiếu, không khẳng định đã khôi phục đầy đủ từng command, hình ảnh hay tệp đính kèm.

Ngày bên dưới là ngày cập nhật cuối được công cụ trả về, theo UTC+8; không mặc định là ngày diễn ra tất cả sự kiện trong chat. Tên chat được giữ nguyên. Chat ChatGPT có liên kết để mở lại; chat Codex có mã để tìm trong ứng dụng.

| # | Cập nhật cuối | Nguồn | Cuộc trò chuyện |
| --- | --- | --- | --- |
| C01 | 19/05/2025 | chatgpt | [DRUMS System Explanation](https://chatgpt.com/c/682aa3a3-63b0-8000-b30f-eb1768c00bfe) |
| C02 | 20/05/2025 | chatgpt | [DNV Certification Documentation Requirements](https://chatgpt.com/c/682be789-a018-8000-9e86-eca6ac769831) |
| C03 | 20/05/2025 | chatgpt | [Giới thiệu DRUMS V2.5](https://chatgpt.com/c/682bf596-4f6c-8000-b7c3-3a86e4c950ce) |
| C04 | 24/05/2025 | chatgpt | [DRUMS Data Collection Update](https://chatgpt.com/c/683187a7-ae88-8000-9c14-bbbfbcaef620) |
| C05 | 25/05/2025 | chatgpt | [DRUMS System Introduction](https://chatgpt.com/c/6832be91-aec0-8000-a978-52f2ea38ad6a) |
| C06 | 26/05/2025 | chatgpt | [Giải thích mã Python](https://chatgpt.com/c/68341afa-1cf0-8000-a690-5bf6e0f458de) |
| C07 | 26/05/2025 | chatgpt | [Giải thích lệnh enumerate](https://chatgpt.com/c/68348b2f-6e0c-8000-aa84-52897239c44d) |
| C08 | 27/05/2025 | chatgpt | [DRUMS Inspection Report Correction](https://chatgpt.com/c/6835157f-0d0c-8000-897f-4e9cf0319d73) |
| C09 | 02/06/2025 | chatgpt | [Connect Tableau to Website](https://chatgpt.com/c/683d6251-b850-8000-89ad-9d30cf5eee94) |
| C10 | 05/06/2025 | chatgpt | [zip.py](https://chatgpt.com/c/683417b5-246c-8000-94e2-84fac73f799a) |
| C11 | 05/06/2025 | chatgpt | [TAC and Cybersecurity Certification](https://chatgpt.com/c/6840f5e9-2250-8000-86f3-0cda3cdc607d) |
| C12 | 13/06/2025 | chatgpt | [Modbus DG1 Monitoring](https://chatgpt.com/c/68230d34-8a8c-8000-9916-5849aae8b63f) |
| C13 | 14/06/2025 | chatgpt | [Code HMI_Log_CSV](https://chatgpt.com/c/683415fa-8bf0-8000-ae7c-39d580354b7d) |
| C14 | 25/06/2025 | chatgpt | [Drums System Internet Integration](https://chatgpt.com/c/685b982b-966c-8000-92a1-95b398b18fc6) |
| C15 | 30/06/2025 | chatgpt | [Dashboard Tableau Request](https://chatgpt.com/c/6861e143-72e4-8000-81cc-d29be2246f45) |
| C16 | 30/06/2025 | chatgpt | [DRUMS Network Topology Analysis](https://chatgpt.com/c/6861ed98-46e8-8000-8a2f-a11a01a396fe) |
| C17 | 30/06/2025 | chatgpt | [Connect Tableau to HeatWave](https://chatgpt.com/c/6861fb5f-d820-8000-b6a3-2648450ae4f8) |
| C18 | 30/06/2025 | chatgpt | [DRUMS Hardware Inventory Submission](https://chatgpt.com/c/68621d3d-72a0-8000-8f56-8a25461fb685) |
| C19 | 30/06/2025 | chatgpt | [Công thức tính toán Tableau](https://chatgpt.com/c/6862960c-ed30-8000-b32c-7d815dc94d27) |
| C20 | 02/07/2025 | chatgpt | [DRUMS Interface Configuration Inquiry](https://chatgpt.com/c/6864ca9b-95c0-8000-aa22-10f3dddd85a1) |
| C21 | 02/07/2025 | chatgpt | [Link WordPress Tableau iCloud](https://chatgpt.com/c/6864e7db-1a50-8000-9a55-05456680f03b) |
| C22 | 02/07/2025 | chatgpt | [Hiển thị Tableau trên website](https://chatgpt.com/c/6864e886-2838-8000-931c-39425aef3739) |
| C23 | 02/07/2025 | chatgpt | [DRUMS AMS Modbus Update](https://chatgpt.com/c/6864dbb0-d1d0-8000-80ea-7584d5eb3095) |
| C24 | 04/07/2025 | chatgpt | [What is Tableau Exchange](https://chatgpt.com/c/6867d05d-bc38-8000-8513-b9a6f9210be6) |
| C25 | 06/07/2025 | chatgpt | [Heatwave là gì](https://chatgpt.com/c/6869ee71-2564-8000-8847-52660d7d1255) |
| C26 | 06/07/2025 | chatgpt | [Giới thiệu Oracle và HeatWave](https://chatgpt.com/c/6869eeb1-6ec0-8000-8c42-d4da6ece5b64) |
| C27 | 08/07/2025 | chatgpt | [Giới thiệu Tableau Server](https://chatgpt.com/c/686cace9-fb64-8000-b9ee-6799e126733f) |
| C28 | 11/07/2025 | chatgpt | [Kiểm tra DRUMS tàu Dubai World](https://chatgpt.com/c/68706fec-44a4-8000-ab37-8c710bba4b37) |
| C29 | 18/07/2025 | chatgpt | [Diesel Engine Dashboard Design](https://chatgpt.com/c/687994a7-a598-8000-a1fb-cb7d911248ef) |
| C30 | 19/07/2025 | chatgpt | [Pulse](https://chatgpt.com/c/683416a2-16b8-8000-9632-2ba2fada991f) |
| C31 | 21/07/2025 | chatgpt | [AMS Modbus configuration update](https://chatgpt.com/c/687db02b-4108-8000-a01c-cc2a0cbb3123) |
| C32 | 22/07/2025 | chatgpt | [Giải thích về server cloud HeatWave](https://chatgpt.com/c/687ee691-1d2c-8000-8732-61d5250cdaa1) |
| C33 | 01/08/2025 | chatgpt | [Ghi log dữ liệu cảm biến](https://chatgpt.com/c/6862558c-164c-8000-a1ab-5c8b23a79c1f) |
| C34 | 05/08/2025 | chatgpt | [Bài thuyết trình DRUMS](https://chatgpt.com/c/6890d208-91c0-832c-bc39-ab2e6b27084b) |
| C35 | 05/08/2025 | chatgpt | [DRUMS system introduction](https://chatgpt.com/c/6890df28-69e0-8328-b7db-c69a1559a73c) |
| C36 | 07/08/2025 | chatgpt | [ClassNK Type Approval Process](https://chatgpt.com/c/68945d9d-adf0-8333-a0e9-ebaf0fe5f625) |
| C37 | 07/08/2025 | chatgpt | [ClassNK Type Approval Process](https://chatgpt.com/c/68946a18-2b30-8323-bd9e-b100f55800ee) |
| C38 | 15/09/2025 | chatgpt | [Change DRUMS identifier](https://chatgpt.com/c/68c767f3-94f4-8321-b573-4f43ea78d4c1) |
| C39 | 20/10/2025 | chatgpt | [Phân tích thiết bị DRUMS Panel](https://chatgpt.com/c/68f59150-3440-8321-877b-7cc916e97fcb) |
| C40 | 20/10/2025 | chatgpt | [Check DRUMS shipment status](https://chatgpt.com/c/68f5b570-2978-8321-b268-8cfd8aefcea1) |
| C41 | 17/11/2025 | chatgpt | [QC checklist tối ưu DRUMS](https://chatgpt.com/c/691ac618-3ccc-8320-9c7f-a3152e655fa6) |
| C42 | 18/11/2025 | chatgpt | [DRUMS passkey recovery](https://chatgpt.com/c/691c183a-9028-8323-b16e-26c91131c21d) |
| C43 | 22/12/2025 | chatgpt | [Kế hoạch sản xuất DRUMS](https://chatgpt.com/c/6948d8c9-83ac-8321-bd1e-9773fcc95659) |
| C44 | 14/01/2026 | chatgpt | [DRUMS Data Access Reply](https://chatgpt.com/c/696755c4-cad0-8324-aae9-a2c52133e262) |
| C45 | 14/01/2026 | chatgpt | [ClassNK Approval Clarification](https://chatgpt.com/c/69674aa3-1ca8-8324-be30-cd1f4fe2978a) |
| C46 | 15/01/2026 | chatgpt | [DRUMS Deployment and Upgrades](https://chatgpt.com/c/696848ce-2ae8-8323-8f0d-c2822b1d0c6e) |
| C47 | 23/01/2026 | chatgpt | [CSV Merge Script](https://chatgpt.com/c/6973225f-6028-8324-8961-f60a4a319f65) |
| C48 | 23/01/2026 | chatgpt | [CSV Data Merge Script](https://chatgpt.com/c/697307df-4784-8320-b7a7-f0c804c3c60e) |
| C49 | 27/01/2026 | chatgpt | [MySQL HeatWave Giới Thiệu](https://chatgpt.com/c/69781ccf-1014-8322-884c-959436664ed4) |
| C50 | 02/03/2026 | chatgpt | [DRUMS System Status Email](https://chatgpt.com/c/69a4f49f-c574-8324-ac7f-ea5fae585911) |
| C51 | 26/03/2026 | chatgpt | [Improving DRUMS CPU Sentence](https://chatgpt.com/c/69c4d33e-a454-8320-ad92-7083bb03c280) |
| C52 | 31/03/2026 | chatgpt | [Internet Setup for DRUMS](https://chatgpt.com/c/69cb5ab9-3124-8324-a162-b016010b8800) |
| C53 | 03/04/2026 | chatgpt | [Giải pháp DRUMS Raspberry Pi](https://chatgpt.com/c/69ce126b-35bc-8321-aba1-e22497aeb912) |
| C54 | 07/04/2026 | chatgpt | [Encrypt01.py](https://chatgpt.com/c/68341442-a1fc-8000-bf14-a51ba8cf8793) |
| C55 | 07/04/2026 | chatgpt | [send_asc_scp](https://chatgpt.com/c/6834186f-a97c-8000-a78b-0b2ac5d3b2dd) |
| C56 | 20/04/2026 | chatgpt | [Drums Maintenance Request](https://chatgpt.com/c/69e5849e-c48c-8321-81b1-352943c8095b) |
| C57 | 23/04/2026 | chatgpt | [DRUMS Control Panel Layout](https://chatgpt.com/c/69e98a43-0a58-8323-ba11-617f3c67db0e) |
| C58 | 29/04/2026 | chatgpt | [DRUMS Installation Guidance](https://chatgpt.com/c/69f16185-ee2c-8324-997e-00d5def9cb11) |
| C59 | 28/05/2026 | chatgpt | [DRUMS Connection Issue](https://chatgpt.com/c/6a17de9a-81b8-8324-b812-6371415538a6) |
| C60 | 19/06/2026 | chatgpt | [DRUMS Burn Test Report](https://chatgpt.com/c/6a33b63d-c5dc-83a1-befb-43be9e17a790) |
| C61 | 19/06/2026 | chatgpt | [Cấu trúc folder DRUMS](https://chatgpt.com/c/6a34f039-cab0-8320-a820-023be9b1a171) |
| C62 | 23/06/2026 | chatgpt | [DRUMS Introduction](https://chatgpt.com/c/6a3a90ea-d94c-8322-8085-235da564524f) |
| C63 | 24/06/2026 | chatgpt | [DRUMS EAD EDA Naming](https://chatgpt.com/c/6a3b35ae-1188-8320-afeb-f47f4b823098) |
| C64 | 06/07/2026 | chatgpt | [DRUMS Presentation Update](https://chatgpt.com/c/6a4b0925-bd28-83ec-b1e7-fae5e7280d43) |
| C65 | 01/08/2026 | codex | Locate ASC file save path — `019fb917-ca98-7092-aa12-fd16763a2571` |
| C66 | 02/08/2026 | codex | Làm sạch template P&ID — `019fc119-d00a-7f03-a362-7d1663b2a3f6` |
| C67 | 02/08/2026 | codex | Explain border background gap — `019fc30d-3931-7842-96e8-f407c68e9566` |
| C68 | 04/08/2026 | codex | Kiểm tra luồng tải dữ liệu Engine — `019fc824-bf0b-7382-973a-82bc71170cca` |
| C69 | 18/09/2026 | chatgpt | [DRUMS Inspection Report](https://chatgpt.com/c/6aacac8f-e4c8-83ec-85bf-72e52836958a) |
| C70 | 07/10/2026 | chatgpt | [Confirm DRUMS Datapoints](https://chatgpt.com/c/6ac5b07f-de64-83ec-9ece-c09cf48ced35) |
| C71 | 10/10/2026 | chatgpt | [Write response on data intervals](https://chatgpt.com/c/6ac99f74-cab8-83ec-9902-f07fe8c35e64) |
| C72 | 12/10/2026 | chatgpt | [Create Vessel Tracking Map](https://chatgpt.com/c/6acc5579-52a0-83ec-8709-b861f04514e5) |
| C73 | 14/10/2026 | codex | Reorganize files into frontend — `01a135a7-6a80-7362-98cc-e161548978ec` |
| C74 | 15/10/2026 | codex | Update README — `01a13b4c-b820-7963-bbae-027314c6cca8` |
| C75 | 16/10/2026 | codex | Add DB66-02 engine mappings — `01a144d1-6415-77f3-8afb-66c951ca621a` |
| C76 | 17/10/2026 | codex | Mark load data older than 30 minutes — `01a14a06-1726-7431-a199-b8cbaae3a0f7` |
| C77 | 18/10/2026 | codex | Create DRUMS About page — `01a1494e-b48d-7332-9366-a60b5a8f662f` |
| C78 | 19/10/2026 | codex | Implement DRUMS about page brief — `01a154c5-9f95-7172-9b64-b950639ac1ea` |
| C79 | 20/10/2026 | chatgpt | [Xây dựng database DRUMS cục bộ](https://chatgpt.com/c/6ad63f65-3b7c-83ec-b0c5-fbcdeb88bb9c) |
| C80 | 21/10/2026 | chatgpt | [Cải thiện slide DRUMS](https://chatgpt.com/c/6ad63159-314c-83ec-b8e8-e90629393e3f) |
| C81 | 22/10/2026 | codex | Cập nhật phần 4 trang About — `01a15e8b-f72e-76b2-9c0d-40d130880765` |
| C82 | 24/10/2026 | codex | Thêm chart chọn thời gian cho engine — `01a1691b-9071-79b0-9b00-979f126a4799` |
| C83 | 24/10/2026 | codex | Tạo trang Tracking Vessel — `01a16ced-7a7a-7663-aaea-c71d854fd5ea` |
| C84 | 24/10/2026 | codex | Chạy frontend qua Cloudflare Tunnel — `01a16e7e-6315-74c0-a191-979998396c0e` |
| C85 | 29/10/2026 | codex | Map 42 digital values to engine page — `01a187b0-cbb9-7d63-b466-dc425d99c739` |
| C86 | 31/10/2026 | codex | Improve vessel map tooltip — `01a190ea-1737-7871-a4f4-b6cf0a34d42a` |
| C87 | 01/11/2026 | codex | Add ASC file sync service — `019fb90c-fe4f-7f70-a457-4a4b390c90e6` |
| C88 | 06/11/2026 | chatgpt | [Clarify DRUMS Installation Answers](https://chatgpt.com/c/6aed2ec9-5bf4-83ec-8eda-cf47e33f0fc4) |

## Phụ lục D. Các điểm đã hiệu chỉnh khi tổng hợp

- Tên viết tắt đúng là **Daikai Remote Ubiquitous Monitoring System**. Một câu trả lời AI cũ nêu “Data Recording, Unification and Monitoring System” không phù hợp với xác nhận của bạn và đã được loại.
- Không đưa mục tiêu DNV tháng 9/2025 hoặc NK năm 2026 thành kết luận đã có chứng chỉ.
- Không dùng số 13 units hoặc 15 vessels để khẳng định quy mô đang vận hành tại ngày tổng hợp.
- Không dùng thông số 112 điểm/2 giây như cấu hình chung cho mọi tàu.
- Phân biệt read/poll interval, log interval, upload interval, browser refresh và AIS observation time.
- Tách phương án PostgreSQL/FastAPI/Qdrant khỏi stack Flask/MySQL và hướng SQLite mà bạn đã nêu.
- Tách latest-value pipeline khỏi kho lịch sử; tránh hiểu rằng script clean database vẫn lưu đủ dữ liệu thô.
- Ưu tiên App.jsx và config_api.py hiện tại khi README cũ khác về route Engine hoặc restart sau lưu.
- Không coi ảnh được AI nhận diện hoặc thông số AI từng suy diễn là BOM/datasheet xác nhận.
- Không công bố mật khẩu, token, private key hay thông tin truy cập máy chủ từ lịch sử và cấu hình.

**Kết thúc bản tổng hợp.** Có thể dùng file này làm điểm bắt đầu cho hồ sơ tri thức DRUMS, sau đó bổ sung hồ sơ gốc và xác nhận hiện trạng cho từng installation.
