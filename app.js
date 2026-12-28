// Lộ trình 9 chặng, 72 bài: nhận biết chữ → âm/vần → ghép tiếng → câu → truyện.
const units=[
 {title:'Làm quen với chữ và âm',icon:'🔤',goal:'Biết nhìn chữ từ trái sang phải, nghe âm đầu và nhận ra các nguyên âm.',lessons:[
  ['Mắt nhìn theo dòng','Nhận biết chữ, tiếng và khoảng cách','chữ · tiếng · dòng','Con nhìn chữ rồi đọc cùng cô.','👀','Đọc từ trái sang phải. Dùng ngón tay chỉ từng tiếng.'],
  ['Nguyên âm a, ă, â','Nhìn miệng và nghe ba âm gần nhau','a · ă · â','Bà bế bé.','🗣️','Đọc chậm a – ă – â; để ý miệng mở khác nhau.'],
  ['Nguyên âm o, ô, ơ','Phân biệt âm tròn môi','o · ô · ơ','Cô có ô đỏ.','👄','Nghe cô đọc, nhìn môi tròn rồi đọc lại.'],
  ['Nguyên âm e, ê','Nghe và nhận ra e với ê','e · ê','Bé vẽ con dê.','🎨','Kéo dài âm vừa đủ, không thêm âm “y” ở cuối.'],
  ['Nguyên âm i, y','Nhận ra hai cách viết âm i','i · y','Ly có bi.','🧸','I và y có thể cùng ghi âm i; cùng đọc trong từ.'],
  ['Nguyên âm u, ư','Phân biệt u với ư','u · ư','Thư ru em bé.','🎵','Đọc u rồi chuyển sang ư; cảm nhận lưỡi và môi.']
 ]},
 {title:'Sáu thanh điệu kỳ diệu',icon:'🎶',goal:'Nghe, nhìn dấu thanh và đọc tiếng có thanh ngang, sắc, huyền, hỏi, ngã, nặng.',lessons:[
  ['Thanh ngang và thanh sắc','Nghe tiếng bằng và tiếng đi lên','ba · bá · bé · cá','Bé bế ba.','🎼','Giọng ngang nhẹ; dấu sắc đưa giọng lên.'],
  ['Dấu huyền','Đọc tiếng có giọng đi xuống','bà · bò · cò · dì','Bà có bò.','↘️','Dấu huyền làm giọng trầm xuống. Đọc mềm, không kéo quá dài.'],
  ['Dấu hỏi','Nghe giọng hỏi và đọc dấu hỏi','bỏ · cỏ · thỏ · rổ','Thỏ ở trong cỏ.','🐇','Dấu hỏi có độ lượn. Ba mẹ đọc mẫu để con bắt chước.'],
  ['Dấu ngã','Phân biệt dấu ngã với dấu hỏi','võ · ngã · bã · mã','Bé tập võ.','🥋','Dấu ngã có độ gãy nhẹ. Nghe rồi nhắc lại từng tiếng.'],
  ['Dấu nặng','Đọc tiếng ngắn, dứt khoát','bạn · cọ · mạ · nặng','Mẹ mua mạ.','🌾','Dấu nặng đọc gọn ở thấp, không nuốt phụ âm cuối.'],
  ['Một vần, sáu thanh','Đổi dấu để nghe nghĩa đổi','ma · má · mà · mả · mã · mạ','Má cho bé bó mạ.','🔁','Đọc từng tiếng rồi chỉ dấu. Cùng một vần nhưng thanh khác nhau.']
 ]},
 {title:'Phụ âm đầu và cách ghép tiếng',icon:'🧩',goal:'Ghép phụ âm đầu với vần quen thuộc, đọc tiếng có nghĩa và phân biệt chữ gần âm.',lessons:[
  ['Âm m, n','Ghép m/n với a, o, i','ma · na · mi · no','Mẹ mua na.','🍐','Đọc âm đầu ngắn rồi nối liền với vần: mờ-a-ma.'],
  ['Âm b, v','Phân biệt b và v','ba · bò · va · ve','Ba vẽ bò.','🐄','Chạm môi với b; răng chạm môi với v. Đọc thong thả.'],
  ['Âm t, th','Nghe tiếng bật hơi của th','ta · to · tha · thơ','Thỏ tha củ cà rốt.','🥕','Đặt tay trước miệng để cảm nhận th bật hơi mạnh hơn t.'],
  ['Âm l, h','Ghép l và h với nguyên âm','la · li · ha · ho','Hà hái lá.','🍃','Đọc rõ âm đầu, không thêm nguyên âm trước phụ âm.'],
  ['Âm c, k, q','Nhận ra cách viết c/k/qu','ca · ke · ki · qua','Cô kể chuyện.','📖','c đi với a, o, ô, ơ, u; k đi với e, ê, i; qu thường đi cùng âm u.'],
  ['Âm g, gh','Chọn g hay gh khi viết','ga · gỗ · ghe · ghế','Gà gáy bên ghế.','🐓','g thường đi với a, o, ô, ơ, u; gh đi với e, ê, i.'],
  ['Âm ng, ngh','Phân biệt cách viết ng/ngh','ngà · ngô · nghe · nghỉ','Nghé nghe mẹ gọi.','🐃','ng đi với a, o, ô, ơ, u; ngh đi với e, ê, i.'],
  ['Âm ch, tr','Nghe và phân biệt ch/tr','cha · cho · tre · trâu','Trâu ăn cỏ.','🐃','Ba mẹ đọc mẫu theo giọng gia đình; con nghe rồi nhìn mặt chữ.'],
  ['Âm s, x','Phân biệt s và x qua từ quen','sáo · suối · xe · xôi','Bé ăn xôi.','🍚','Đọc rõ âm đầu; tập nghe cặp từ, không cần ép giọng vùng miền.'],
  ['Âm d, gi, r','Nhận ra ba cách viết theo từ','da · dì · rổ · gió','Dì có rổ rau.','🥬','Ở nhiều vùng, các âm này gần nhau; ghi nhớ chữ qua từ mẫu.'],
  ['Âm ph, kh','Ghép hai phụ âm đầu','phở · phao · kho · khe','Bé đi khe suối.','🏞️','Đọc liền âm đầu và vần trong từng tiếng.'],
  ['Âm nh, đ','Ghép tiếng và đọc cụm từ','nho · nhà · đi · đỏ','Nhà có đèn đỏ.','🏠','Âm nh mềm; âm đ có tiếng bật đầu rõ.']
 ]},
 {title:'Vần có âm cuối',icon:'🪁',goal:'Nhận diện phần vần, đọc âm cuối trọn vẹn và không bỏ mất tiếng cuối.',lessons:[
  ['Vần am, an','Nghe m cuối khác n cuối','cam · nam · bàn · lan','Lan ăn cam.','🍊','Đọc a rồi khép môi với m; đầu lưỡi chạm lợi với n.'],
  ['Vần ang, anh','Phân biệt ng với nh cuối','nắng · làng · nhanh · cành','Nắng lên trên cành.','🌤️','Giữ âm cuối: đừng đọc “nắ” thay cho “nắng”.'],
  ['Vần at, ap','Nghe t và p cuối','bát · hát · đạp · đáp','Bé hát một bài.','🎤','Âm cuối t dứt ở đầu lưỡi; p khép hai môi.'],
  ['Vần ac, ach','Nhìn chữ c và ch cuối','bạc · khác · sách · sạch','Bé đọc sách sạch.','📚','Đọc tiếng rồi kiểm tra mình có phát âm phần cuối không.'],
  ['Vần ai, ay','Đọc hai vần gần nhau','mai · tai · bay · hay','Mai bay diều.','🪁','Đọc liền âm đôi, không tách thành hai tiếng.'],
  ['Vần ao, au','Phân biệt ao và au','sao · chào · rau · màu','Chào mào ăn rau.','🐦','Nhìn chữ cuối vần để chọn cách đọc đúng.'],
  ['Vần em, en','Ghép e với m và n cuối','kem · nem · đen · sen','Sen nở bên thềm.','🪷','Đọc rõ âm cuối để phân biệt em với en.'],
  ['Vần iên, iêng','Đọc vần có âm cuối ng','tiền · hiền · chiêng · nghiêng','Tiếng chiêng vang xa.','🔔','Đọc đủ iê và âm cuối n hoặc ng.'],
  ['Vần om, on','Nghe âm cuối m và n','xóm · non · con · ngon','Con ăn ngon.','🐣','Đọc chậm từng vần, sau đó đọc cả cụm từ.'],
  ['Vần ông, ôn','Phân biệt ng và n cuối','bông · công · môn · khôn','Bông hoa màu hồng.','🌸','Không bỏ âm cuối; dấu thanh cũng làm tiếng đổi nghĩa.'],
  ['Vần um, un','Đọc vần u với âm cuối','sum · chum · run · vun','Bé vun đất.','🪴','Đọc u trước rồi khép đúng âm cuối m hoặc n.'],
  ['Vần ươm, ươn','Đọc vần dài có âm cuối','bướm · vườn · mượn · lượn','Bướm bay trong vườn.','🦋','Nhìn cả cụm ươ và âm cuối; đọc tiếng trọn một nhịp.']
 ]},
 {title:'Luyện thêm các vần thường gặp',icon:'🧶',goal:'Mở rộng vần với đủ nguyên âm ngắn, nguyên âm có dấu mũ và nhiều âm cuối.',lessons:[
  ['Vần ăm, âm','Phân biệt ă và â trong vần','mắm · tắm · mầm · ấm','Bé tắm rồi ăn cơm.','🛁','Đọc phần vần trước, rồi ghép âm đầu và dấu thanh.'],
  ['Vần ăp, âp','Nghe p cuối và dấu thanh','bắp · bắp cải · hấp · thấp','Bà hấp bắp.','🌽','Khép hai môi ở âm cuối p; đọc đủ phần cuối tiếng.'],
  ['Vần ăn, ân','Đọc n cuối rõ ràng','ăn · khăn · sân · cần','Bé ăn cơm trên sân.','🍚','Không bỏ n cuối; đọc tiếng trong câu có nghĩa.'],
  ['Vần ăt, ât','Phân biệt t cuối trong các vần','mặt · bật · mật · đất','Mặt trời lên.','🌞','Dứt gọn âm t cuối, rồi đọc lại cả câu.'],
  ['Vần ăng, âng','Nghe ng cuối và phân biệt nguyên âm','trăng · răng · tầng · nâng','Trăng sáng trên sân.','🌕','Nghe phần giữa khác nhau: ăng và âng; giữ âm ng cuối.'],
  ['Vần ăc, âc','Đọc c cuối trong từ quen','bắc · mắc · bậc · giấc','Bé mắc áo lên móc.','👕','c cuối phát âm gọn; nhớ nhìn dấu để phân biệt từ.'],
  ['Vần êm, ên','Đọc ê trước m và n','đêm · nệm · tên · thềm','Đêm, bé nằm trên nệm.','🛏️','So sánh m cuối trong êm với n cuối trong ên.'],
  ['Vần im, in, it, ich','Đọc i cùng nhiều âm cuối','chim · pin · mít · lịch','Chim đậu trên cành.','🐦','Nhìn chữ cuối và giữ âm khi đọc: m, n, t, ch.'],
  ['Vần om, op, oc, ong','Phân biệt âm cuối khép và âm mũi','xóm · họp · tóc · bóng','Bóng lăn trên cỏ.','⚽','Nghe m, p, c, ng cuối khác nhau; đọc từng tiếng rồi đọc câu.'],
  ['Vần ơm, ơn, ơt','Đọc vần có nguyên âm ơ','cơm · sơn · ớt · hơn','Mẹ nấu cơm.','🍲','Giữ âm ơ rõ và đọc đủ âm cuối ở từng tiếng.'],
  ['Vần um, un, ung, uc','Nhận diện âm cuối trong vần u','chum · run · sung · lúc','Sóc ngồi dưới gốc sung.','🐿️','Đọc chậm để phân biệt m, n, ng và c cuối.'],
  ['Ôn vần và âm cuối','Chọn đúng tiếng theo mặt chữ','bàn · bận · băng · bậc','Bạn mang khăn ra sân.','🧣','Con tự chỉ vần và âm cuối; ba mẹ nghe, khen chỗ con đọc rõ.']
 ]},
 {title:'Vần ghép và tiếng nhiều dạng',icon:'🧱',goal:'Đọc các vần ghép thường gặp, nhận ra âm chính và âm cuối trong tiếng.',lessons:[
  ['Vần ia, iê','Phân biệt ia và iê có âm cuối','bia · mía · biển · kiến','Kiến bò bên đĩa.','🐜','ia thường không có âm cuối; iê đi cùng âm cuối trong các tiếng quen.'],
  ['Vần ua, uô','Phân biệt ua và uô','cua · múa · cuốn · muốn','Cua bò bên cuốn sách.','🦀','Nhìn xem tiếng có âm cuối không để nhận ra cách viết vần.'],
  ['Vần ưa, ươ','Đọc ưa và ươ trong từ','mưa · dừa · lươn · vườn','Mưa rơi ngoài vườn.','🌧️','Nối âm tự nhiên, sau đó đọc lại tiếng theo dấu thanh.'],
  ['Vần ươu, iêu','Đọc một số vần có âm cuối u','hươu · khướu · diều · nhiều','Hươu nhìn cánh diều.','🦌','Tập theo cụm từ có nghĩa; ba mẹ giải thích từ lạ cho con.'],
  ['Vần oa, oe','Nhận biết vần có oa/oe','hoa · loa · xòe · khỏe','Hoa xòe cánh.','🌼','Đọc từ trái sang phải, nối o với a hoặc e.'],
  ['Vần uy, uya','Đọc vần uy và uya trong từ','huy · tuy · khuya · đêm khuya','Khuya rồi, bé ngủ.','🌙','Đọc tiếng trong câu để đoán nghĩa; cùng xem chữ ghi vần nào.']
 ]},
 {title:'Ghép tiếng thành từ',icon:'🧺',goal:'Tách tiếng thành âm đầu–vần–thanh rồi ghép lại thành từ có nghĩa.',lessons:[
  ['Ghép âm đầu với vần','Nối phụ âm đầu và vần thành tiếng','b + an + huyền = bàn · m + ai = mai','Mai mang cam.','🧩','Chỉ âm đầu, chỉ vần, rồi trượt ngón tay để đọc liền tiếng.'],
  ['Đọc tiếng có dấu thanh','Giữ đúng dấu khi ghép tiếng','bàn · bán · bạn · bận','Bạn Lan bận.','🪄','Nhìn dấu trước khi đọc; không đoán theo tranh một mình.'],
  ['Từ có một tiếng','Đọc từ đơn và nối với hình ảnh','mèo · cá · nắng · sách','Mèo nằm bên sách.','🐈','Đọc từ, nói nghĩa và tìm vật hoặc hình tương ứng.'],
  ['Từ có hai tiếng','Đọc từng tiếng rồi nối thành từ','bông hoa · mẹ con · cá vàng','Cá vàng bơi.','🐠','Đọc từng tiếng rõ, sau đó đọc liền cụm từ tự nhiên.'],
  ['Từ chỉ người, vật, việc','Nhận biết nhóm từ qua câu','bà · cây · chạy · hát','Bà hát cho bé.','🎵','Ai? Cái gì? Làm gì? Cùng tìm câu trả lời trong từ.'],
  ['Ôn tập ghép từ','Đọc từ mới bằng cách nhìn âm và vần','chú thỏ · quả cam · xe đạp','Chú thỏ ăn cà rốt.','🥕','Gặp từ mới: nhìn chữ, tách tiếng, ghép lại và đọc cả từ.']
 ]},
 {title:'Đọc câu, hiểu điều mình đọc',icon:'💬',goal:'Đọc câu ngắn theo dấu câu, hiểu ai làm gì và kể lại bằng lời của con.',lessons:[
  ['Đọc câu ngắn','Đọc liền từng cụm có nghĩa','Mẹ bế bé. · Gà gáy.','Mẹ bế bé.','👩‍👧','Dừng nhẹ ở dấu chấm; đọc hết câu rồi nói câu kể gì.'],
  ['Khoảng trắng và dấu chấm','Biết chỗ nghỉ giữa các câu','Bé có mèo. Mèo nằm ngủ.','Mèo nằm ngủ.','🐱','Khoảng trắng ngăn tiếng; dấu chấm báo câu đã kết thúc.'],
  ['Câu hỏi và dấu hỏi','Đọc câu hỏi với ngữ điệu phù hợp','Ai đi? · Mẹ đâu?','Ai đang chơi?','❓','Dấu hỏi ở cuối câu. Đọc xong, thử trả lời câu hỏi.'],
  ['Câu có nhiều từ','Giữ nhịp khi câu dài hơn','Bà tưới cây trong vườn.','Bà tưới cây trong vườn.','🌱','Chia cụm: “Bà tưới cây” / “trong vườn”, rồi đọc cả câu.'],
  ['Đọc và tìm thông tin','Tìm nhân vật, việc làm, nơi chốn','Bé Na thả cá ở ao.','Bé Na thả cá ở ao.','🐟','Ai? Làm gì? Ở đâu? Dùng câu trả lời để kiểm tra hiểu bài.'],
  ['Kể lại bằng lời mình','Nhớ ý chính sau khi đọc','Mèo con tìm mẹ.','Mèo con tìm mẹ.','🧠','Đọc xong, kể lại điều xảy ra trước và sau bằng lời của con.']
 ]},
 {title:'Đọc truyện và luyện trôi chảy',icon:'📚',goal:'Đọc đoạn ngắn có nội dung, luyện độ chính xác, nhịp đọc và niềm vui đọc sách.',lessons:[
  ['Truyện: Mèo con tìm mẹ','Đọc câu ngắn và theo dõi nhân vật','mèo · mẹ · nhà · tìm','Mèo con đi tìm mẹ.','🐈','Mèo con ở nhà. Mèo nghe tiếng mẹ. Mèo chạy ra cửa. Mẹ về rồi!','Đọc từng câu. Hỏi con: Vì sao mèo chạy ra cửa?'],
  ['Truyện: Hạt đậu nhỏ','Nối các sự việc theo thứ tự','hạt · đất · mưa · mầm','Hạt đậu nảy mầm.','🌱','Hạt đậu nằm trong đất. Mưa rơi xuống. Mầm xanh nhú lên. Bé vui chăm cây.','Đọc lại và dùng tranh tưởng tượng để kể hạt đậu lớn lên thế nào.'],
  ['Truyện: Chiếc ô đỏ','Luyện đọc câu kể và câu hỏi','ô · mưa · bạn · đi','Na cho bạn đi chung ô.','☔','Trời mưa. Na có ô đỏ. Bạn Bin chưa có ô. Na gọi: “Bin ơi, đi chung nhé!”','Dừng ở dấu chấm; đổi giọng khi đọc lời Na.'],
  ['Truyện: Gà con qua đường','Đọc đoạn và tìm chi tiết','gà · đường · xe · mẹ','Gà con đi bên mẹ.','🐥','Gà con theo mẹ ra vườn. Một chiếc xe đi qua. Mẹ gà gọi đàn con nép vào lề.','Hỏi con: Gà con làm gì khi xe đi qua?'],
  ['Truyện: Bữa sáng của Sóc','Luyện câu dài và kể lại','sóc · hạt · bạn · chia','Sóc chia hạt cho bạn.','🐿️','Sóc nhặt được một túi hạt. Sóc gặp Nhím và Thỏ. Cả ba ngồi ăn sáng. Sóc vui vì có bạn.','Tìm câu cho biết Sóc vui. Con có thể kể lại câu chuyện.'],
  ['Con tự đọc một cuốn sách','Mang cách đọc sang sách mới','tên sách · nhân vật · điều con thích','Con chọn sách và đọc cùng ba mẹ.','🏆','Con chọn một cuốn sách ngắn. Con nhìn bìa, đọc tên sách, rồi đọc từng dòng. Con kể điều mình thích nhất.','Chọn sách tranh có câu ngắn, chữ rõ; đọc lặp lại cuốn con yêu thích.']
 ]}
];
const flatLessons=units.flatMap((unit,unitIndex)=>unit.lessons.map((row,lessonIndex)=>({id:`u${unitIndex+1}-l${lessonIndex+1}`,unitIndex,lessonIndex,title:row[0],focus:row[1],words:row[2].split(' · '),sentence:row[3],emoji:row[4],story:row.length>6?row[5]:null,tip:row[row.length-1],number:0})));
// Normalize short lesson rows and story rows into display data.
flatLessons.forEach((lesson,index)=>{lesson.number=index+1});

const $=id=>document.getElementById(id);let activeLesson=0,muted=localStorage.getItem('vuon-chu-muted')==='true';
const total=flatLessons.length;const saved=JSON.parse(localStorage.getItem('vuon-chu-progress')||'{}');const done=new Set(saved.done||[]);const savedLang=localStorage.getItem('vuon-chu-language')||'vi';$('languageSelect').value=savedLang;const savedName=localStorage.getItem('vuon-chu-name');if(savedName)$('childName').value=savedName;
const locale={
 vi:{name:'Tiếng Việt',greet:'Chào',arrival:'đến',with:'với',welcomeEyebrow:n=>`MỖI NGÀY MỘT CHÚT, ${n.toLocaleUpperCase('vi-VN')} ƠI!`,welcomeIntro:'Từ âm và chữ, mình sẽ ghép vần, đọc câu rồi cùng khám phá những câu chuyện nhé.',nameLabel:'Tên bé',languageLabel:'Ngôn ngữ',voiceLabel:'Giọng đọc',courseEyebrow:'KHÓA HỌC CỦA CON',courseTitle:'Con đường đọc sách 📚',courseSubtitle:'Mỗi bài đúng 10 phút: nghe, ghép, đọc và kể lại. Học theo thứ tự, ôn lại khi cần.',artCaption:'Từng bước đọc thật vui!',progress:(a,b)=>`${a} / ${b} bài`,unitPrefix:'Chặng',lessonPrefix:'Bài',unitNames:['Làm quen với chữ và âm','Sáu thanh điệu kỳ diệu','Phụ âm đầu và cách ghép tiếng','Vần có âm cuối','Luyện thêm các vần thường gặp','Vần ghép và tiếng nhiều dạng','Ghép tiếng thành từ','Đọc câu, hiểu điều mình đọc','Đọc truyện và luyện trôi chảy'],unitGoals:['Biết nhìn chữ từ trái sang phải, nghe âm đầu và nhận ra các nguyên âm.','Nghe, nhìn dấu thanh và đọc tiếng có thanh ngang, sắc, huyền, hỏi, ngã, nặng.','Ghép phụ âm đầu với vần quen thuộc và phân biệt chữ gần âm.','Đọc phần vần và giữ âm cuối trọn vẹn.','Mở rộng vần với nguyên âm ngắn, nguyên âm có dấu mũ và âm cuối.','Đọc vần ghép, nhận ra âm chính và âm cuối.','Ghép âm đầu, vần và thanh thành từ có nghĩa.','Đọc câu, hiểu ai làm gì và kể lại ý chính.','Đọc truyện ngắn chính xác, có nhịp và hiểu nội dung.'],guide:['Nghe các âm này: {words}. Đọc chậm và nhìn khẩu hình.','Nghe thanh điệu trong các tiếng: {words}. Chú ý dấu thanh.','Nghe phụ âm đầu trong các ví dụ: {words}. Đọc rõ âm đầu rồi ghép vần.','Nghe nguyên âm và âm cuối trong các tiếng: {words}. Đọc đủ âm cuối.','So sánh cách viết và cách đọc các vần: {words}.','Ghép âm đầu, vần và thanh để đọc: {words}.','Đọc các từ: {words}. Sau đó đọc câu và nói xem câu có nghĩa gì.','Đọc câu tiếng Việt rồi kể lại câu nói gì.','Nghe truyện tiếng Việt, đọc từng câu rồi kể lại câu chuyện.'],tips:['Nghe, chỉ vào chữ và đọc lại từ từ.','Nghe mẫu trước, rồi đọc lại tiếng có dấu thanh.','Đọc âm đầu, ghép liền với vần, không ngắt giữa tiếng.','Giữ âm cuối rõ; đọc lại tiếng và câu.','Nhìn từng chữ trong vần rồi đọc liền.','Ghép các phần liền nhau để thành tiếng.','Đọc từ rồi nối từ với nghĩa.','Dừng ở dấu câu và kể lại ý chính.','Đọc từng dòng rồi kể lại điều đã xảy ra.'],stepCount:'NGHE · GHÉP · ĐỌC',storyCount:'ĐỌC TRUYỆN CÙNG CÔ',plan:['nghe','ghép','đọc','kể, ôn'],listen:'Nghe hướng dẫn và bài học',sentenceLabel:'CÙNG ĐỌC CÂU',close:'← Về lộ trình',previous:'← Bài trước',next:'Bài tiếp theo →',done:'Con đã luyện xong ✓',doneMark:'Đã luyện xong ✓',unitFoot:'Hoàn thành khi con đã nghe, đọc thành tiếng và cùng ba mẹ kiểm tra câu hỏi nhỏ.',parentHeading:'Ba mẹ đồng hành:',parentText:'Hãy để con đọc thành tiếng, chỉ từng chữ và nghỉ khi con mỏi. Nút hoàn thành ghi nhận con đã luyện bài cùng người lớn.',footer:'Được làm bằng thật nhiều yêu thương',voiceAvailability:(n)=>`${n}/10 giọng đọc có sẵn`,voiceUnavailable:'Giọng này chưa có trên máy',female:'Giọng nữ',male:'Giọng nam',childHeading:n=>`Mình cùng học nhé, ${n}!`,welcomeSpoken:n=>`Mình cùng học nhé, ${n}.`,voiceStatus:'Đang dùng giọng'},
 en:{name:'English',greet:'Hello',arrival:'welcome',with:'to',welcomeEyebrow:n=>`A LITTLE READING EVERY DAY, ${n.toLocaleUpperCase()}!`,welcomeIntro:'We will listen to sounds, blend syllables, read sentences, and enjoy little stories together.',nameLabel:"Child's name",languageLabel:'Language',voiceLabel:'Reading voice',courseEyebrow:'YOUR READING COURSE',courseTitle:'The Reading Path 📚',courseSubtitle:'Each lesson takes 10 minutes: listen, blend, read, and retell. Follow the stages and review whenever needed.',artCaption:'Little steps, happy reading!',progress:(a,b)=>`${a} / ${b} lessons`,unitPrefix:'Stage',lessonPrefix:'Lesson',unitNames:['Letters and sounds','Vietnamese tones','Beginning consonants','Final sounds','More common rimes','Vowel combinations','Blending words','Reading and understanding sentences','Stories and fluency'],unitGoals:['Follow print from left to right, listen for beginning sounds, and recognize vowels.','Hear, see, and read the six Vietnamese tones.','Blend beginning consonants with familiar rimes and notice different spellings.','Read vowel patterns and pronounce final sounds clearly.','Practice more common vowel and final-sound patterns.','Read vowel combinations and notice the main vowel and final sound.','Blend a beginning sound, rime, and tone into meaningful words.','Read sentences, understand who did what, and retell the main idea.','Read short stories accurately, with a steady pace and understanding.'],guide:['Look at these Vietnamese sounds: {words}. Listen and say each one slowly.','Listen to the tones in these Vietnamese syllables: {words}. Notice the tone marks.','Listen for the beginning consonant in each example: {words}. Then blend it with the vowel.','Listen for the vowel and final sound in these examples: {words}. Keep the final sound clear.','Compare these Vietnamese vowel patterns: {words}. Read them slowly.','Blend the beginning sound, vowel pattern, and tone to read: {words}.','Read these Vietnamese words: {words}. Then read the sentence and tell what it means.','Read the Vietnamese sentence, then tell a grown-up what it says.','Listen to the Vietnamese story, read one line at a time, and retell it.'],tips:['Listen, point to each letter, and say the sound.','Listen first, then repeat the tone.','Say the first consonant, then blend it with the vowel.','Keep the final sound clear.','Look at each letter in the vowel pattern and read it smoothly.','Blend the parts without pausing between sounds.','Read the word, then connect it to its meaning.','Pause at punctuation and tell what the sentence means.','Read each line, then tell what happened.'],stepCount:'LISTEN · BLEND · READ',storyCount:'READ THE STORY',plan:['listen','blend','read','retell, review'],listen:'Hear the directions and lesson',sentenceLabel:'READ TOGETHER',close:'← Course path',previous:'← Previous lesson',next:'Next lesson →',done:'We finished this lesson ✓',doneMark:'Finished ✓',unitFoot:'Mark complete after listening, reading aloud, and checking understanding together.',parentHeading:'Grown-ups, read together:',parentText:'Invite your child to read aloud, point to each word, and take a break when needed. Mark the lesson complete after practicing together.',footer:'Made with lots of love',voiceAvailability:n=>`${n}/10 voices available`,voiceUnavailable:'This voice is not installed',female:'Female voice',male:'Male voice',childHeading:n=>`Let’s learn together, ${n}!`,welcomeSpoken:n=>`Let’s learn together, ${n}.`,voiceStatus:'Using voice'},
 fr:{name:'Français',greet:'Bonjour',arrival:'bienvenue',with:'dans',welcomeEyebrow:n=>`UN PEU DE LECTURE CHAQUE JOUR, ${n.toLocaleUpperCase()} !`,welcomeIntro:'Écoutons les sons, assemblons les syllabes, lisons des phrases et découvrons des histoires ensemble.',nameLabel:'Prénom de l’enfant',languageLabel:'Langue',voiceLabel:'Voix de lecture',courseEyebrow:'LE PARCOURS DE LECTURE',courseTitle:'Le chemin des livres 📚',courseSubtitle:'Chaque leçon dure 10 minutes : écouter, assembler, lire et raconter. Suivez les étapes et révisez si besoin.',artCaption:'Petits pas, belles lectures !',progress:(a,b)=>`${a} / ${b} leçons`,unitPrefix:'Étape',lessonPrefix:'Leçon',unitNames:['Lettres et sons','Les six tons vietnamiens','Consonnes initiales','Sons finaux','Autres rimes fréquentes','Voyelles combinées','Assembler les mots','Lire et comprendre des phrases','Histoires et lecture fluide'],unitGoals:['Suivre les lettres de gauche à droite, écouter les sons initiaux et reconnaître les voyelles.','Entendre et reconnaître les six tons du vietnamien.','Assembler une consonne initiale avec une rime et distinguer les graphies.','Lire les rimes et prononcer clairement les sons finaux.','S’exercer avec d’autres voyelles et sons finaux fréquents.','Lire les voyelles combinées et repérer le son principal et la finale.','Assembler consonne, rime et ton pour former des mots.','Lire des phrases, comprendre qui fait quoi et raconter l’idée principale.','Lire de petites histoires avec précision, rythme et compréhension.'],guide:['Observe ces sons vietnamiens : {words}. Écoute et répète-les lentement.','Écoute les tons de ces syllabes vietnamiennes : {words}. Observe les accents.','Écoute la consonne initiale de chaque exemple : {words}. Assemble-la ensuite avec la voyelle.','Écoute la voyelle et la consonne finale : {words}. Prononce bien le son final.','Compare ces rimes vietnamiennes : {words}. Lis-les lentement.','Assemble la consonne initiale, la rime et le ton pour lire : {words}.','Lis ces mots vietnamiens : {words}. Lis ensuite la phrase et explique son sens.','Lis la phrase vietnamienne, puis raconte ce qu’elle dit à un adulte.','Écoute l’histoire vietnamienne, lis chaque phrase et raconte-la.'],tips:['Écoute, montre la lettre et répète le son.','Écoute d’abord, puis répète le ton.','Dis la consonne initiale, puis assemble-la avec la rime.','Prononce clairement le son final.','Observe les lettres de la rime et lis-les sans couper.','Assemble les sons sans faire de pause.','Lis le mot puis relie-le à son sens.','Fais une pause à la ponctuation et explique la phrase.','Lis chaque ligne puis raconte ce qui se passe.'],stepCount:'ÉCOUTER · ASSEMBLER · LIRE',storyCount:'LISONS L’HISTOIRE',plan:['écouter','assembler','lire','raconter, revoir'],listen:'Écouter les consignes et la leçon',sentenceLabel:'LISONS ENSEMBLE',close:'← Parcours',previous:'← Leçon précédente',next:'Leçon suivante →',done:'Leçon terminée ✓',doneMark:'Terminée ✓',unitFoot:'Validez après avoir écouté, lu à voix haute et vérifié la compréhension ensemble.',parentHeading:'Aux adultes :',parentText:'Invitez l’enfant à lire à voix haute, à suivre les mots du doigt et à faire une pause si besoin. Validez après la pratique ensemble.',footer:'Créé avec beaucoup d’amour',voiceAvailability:n=>`${n}/10 voix disponibles`,voiceUnavailable:'Cette voix n’est pas installée',female:'Voix féminine',male:'Voix masculine',childHeading:n=>`Apprenons ensemble, ${n} !`,welcomeSpoken:n=>`Apprenons ensemble, ${n}.`,voiceStatus:'Voix utilisée'},
 de:{name:'Deutsch',greet:'Hallo',arrival:'willkommen',with:'im',welcomeEyebrow:n=>`JEDEN TAG EIN KLEINER LESESCHRITT, ${n.toLocaleUpperCase()}!`,welcomeIntro:'Wir hören Laute, verbinden Silben, lesen Sätze und entdecken gemeinsam kleine Geschichten.',nameLabel:'Name des Kindes',languageLabel:'Sprache',voiceLabel:'Lesestimme',courseEyebrow:'DER LESEKURS',courseTitle:'Der Weg zu den Büchern 📚',courseSubtitle:'Jede Lektion dauert 10 Minuten: zuhören, verbinden, lesen und nacherzählen. Schritt für Schritt lernen und bei Bedarf wiederholen.',artCaption:'Kleine Schritte, große Lesefreude!',progress:(a,b)=>`${a} / ${b} Lektionen`,unitPrefix:'Stufe',lessonPrefix:'Lektion',unitNames:['Buchstaben und Laute','Die sechs vietnamesischen Töne','Anfangskonsonanten','Endlaute','Weitere häufige Reime','Vokalkombinationen','Wörter zusammensetzen','Sätze lesen und verstehen','Geschichten und flüssiges Lesen'],unitGoals:['Von links nach rechts lesen, Anfangslaute hören und Vokale erkennen.','Die sechs vietnamesischen Töne hören, sehen und lesen.','Anfangskonsonanten mit Reimen verbinden und Schreibweisen unterscheiden.','Vokalmuster lesen und Endlaute deutlich sprechen.','Weitere häufige Vokal- und Endlautmuster üben.','Vokalkombinationen lesen und Hauptvokal und Endlaut erkennen.','Anfangslaut, Reim und Ton zu sinnvollen Wörtern verbinden.','Sätze lesen, verstehen, wer was tut, und die Hauptidee erzählen.','Kurze Geschichten genau, gleichmäßig und mit Verständnis lesen.'],guide:['Schau dir diese vietnamesischen Laute an: {words}. Höre zu und sprich sie langsam nach.','Höre die Töne dieser vietnamesischen Silben: {words}. Achte auf die Tonzeichen.','Höre auf den Anfangskonsonanten in jedem Beispiel: {words}. Verbinde ihn dann mit dem Vokal.','Höre auf Vokal und Endlaut: {words}. Sprich den Endlaut deutlich aus.','Vergleiche diese vietnamesischen Reime: {words}. Lies sie langsam.','Verbinde Anfangskonsonant, Vokalfolge und Ton und lies: {words}.','Lies diese vietnamesischen Wörter: {words}. Lies dann den Satz und erkläre seine Bedeutung.','Lies den vietnamesischen Satz und erzähle einem Erwachsenen, was darin steht.','Höre die vietnamesische Geschichte, lies jede Zeile und erzähle sie nach.'],tips:['Höre zu, zeige auf den Buchstaben und sprich den Laut nach.','Höre zuerst zu und wiederhole dann den Ton.','Sprich den Anfangskonsonanten und verbinde ihn mit dem Reim.','Sprich den Endlaut deutlich aus.','Schau auf die Buchstaben im Reim und lies ohne Unterbrechung.','Verbinde die Laute ohne Pause.','Lies das Wort und verbinde es mit seiner Bedeutung.','Mach bei Satzzeichen eine Pause und erkläre den Satz.','Lies jede Zeile und erzähle, was passiert.'],stepCount:'HÖREN · VERBINDEN · LESEN',storyCount:'GESCHICHTE LESEN',plan:['hören','verbinden','lesen','erzählen, üben'],listen:'Anleitung und Lektion anhören',sentenceLabel:'GEMEINSAM LESEN',close:'← Kursübersicht',previous:'← Vorherige Lektion',next:'Nächste Lektion →',done:'Lektion geübt ✓',doneMark:'Geübt ✓',unitFoot:'Als abgeschlossen markieren, wenn ihr zugehört, laut gelesen und das Verständnis gemeinsam geprüft habt.',parentHeading:'Gemeinsam mit Erwachsenen:',parentText:'Das Kind laut lesen lassen, mit dem Finger mitgehen und bei Müdigkeit eine Pause machen. Nach dem gemeinsamen Üben als erledigt markieren.',footer:'Mit viel Liebe gemacht',voiceAvailability:n=>`${n}/10 Stimmen verfügbar`,voiceUnavailable:'Diese Stimme ist nicht installiert',female:'Weibliche Stimme',male:'Männliche Stimme',childHeading:n=>`Lass uns gemeinsam lernen, ${n}!`,welcomeSpoken:n=>`Lass uns gemeinsam lernen, ${n}.`,voiceStatus:'Verwendete Stimme'}
};
const voicePresets=[...Array.from({length:7},(_,i)=>({id:`f${i+1}`,gender:'female',index:i+1})),...Array.from({length:3},(_,i)=>({id:`m${i+1}`,gender:'male',index:i+1}))];
const voiceNames={vi:{f1:['Linh']},en:{f1:['Samantha'],f2:['Karen'],f3:['Kathy'],f4:['Moira'],f5:['Tessa'],f6:['Grandma'],f7:['Flo'],m1:['Daniel'],m2:['Albert'],m3:['Ralph']},fr:{f1:['Amélie'],f2:['Flo'],f3:['Grandma'],f4:['Sandy'],f5:['Shelley'],m1:['Thomas'],m2:['Jacques'],m3:['Grandpa']},de:{f1:['Anna'],f2:['Flo'],f3:['Grandma'],f4:['Sandy'],f5:['Shelley'],m1:['Grandpa'],m2:['Reed'],m3:['Rocko']}};
const langCodes={vi:'vi',en:'en',fr:'fr',de:'de'};
const readingLabels={vi:'Nghe · nhìn · đọc',en:'Listen · look · read',fr:'Écouter · regarder · lire',de:'Hören · schauen · lesen'};
function childName(){return $('childName').value.trim()||'Bao'}function currentLang(){return $('languageSelect').value||'vi'}function tr(){return locale[currentLang()]}
function allVoices(){return 'speechSynthesis'in window?speechSynthesis.getVoices():[]}
function matchingVoice(profile,language){const names=voiceNames[language][profile.id]||[];const voices=allVoices().filter(v=>v.lang.toLowerCase().startsWith(langCodes[language]));return voices.find(v=>names.some(name=>v.name.toLowerCase().includes(name.toLowerCase())))||(profile.id==='f1'?voices[0]:null)||null}
function selectedVoice(language=currentLang()){const id=language===currentLang()?$('voiceSelect').value:'f1';const preset=voicePresets.find(p=>p.id===id);return (preset&&matchingVoice(preset,language))||matchingVoice(voicePresets[0],language)}
function populateVoices(){const language=currentLang(),m=tr(),select=$('voiceSelect'),savedVoice=localStorage.getItem(`vuon-chu-voice-${language}`)||'f1';select.innerHTML=voicePresets.map(p=>{const voice=matchingVoice(p,language),label=`${m[p.gender]} ${p.index}${voice?` — ${voice.name}`:` — ${m.voiceUnavailable}`}`;return `<option value="${p.id}" ${voice?'':'disabled'}>${label}</option>`}).join('');const preferred=matchingVoice(voicePresets.find(p=>p.id===savedVoice)||voicePresets[0],language)?savedVoice:(voicePresets.find(p=>matchingVoice(p,language))||{}).id||'f1';select.value=preferred;$('voiceAvailability').textContent=m.voiceAvailability(voicePresets.filter(p=>matchingVoice(p,language)).length)}
// One cancellable speech sequence owns all narration, highlights and repeat pauses.
let speechRun=0,speechTimer=null,activeUtterance=null,guidePaused=false;
function stopSpeech(){
  speechRun++;clearTimeout(speechTimer);activeUtterance=null;
  if('speechSynthesis' in window)speechSynthesis.cancel();
  document.querySelectorAll('.is-speaking').forEach(el=>el.classList.remove('is-speaking'));
}
function sayParts(parts,{onDone=()=>{}}={}){
  stopSpeech();
  if(muted||guidePaused||document.hidden)return;
  if(!('speechSynthesis' in window)){showSpeechError();return}
  const run=speechRun;let index=0;
  function next(){
    if(run!==speechRun)return;
    const part=parts[index++];
    if(!part){onDone();return}
    if(!part.text){next();return}
    // Resolve voices at playback time: mobile browsers may load them asynchronously.
    const voice=part.voice||selectedVoice(part.language);
    if(!voice){
      if(!allVoices().length&&index===1){
        let attempts=0;
        const wait=()=>{if(run!==speechRun)return;if(allVoices().length){index--;next()}else if(++attempts<15){speechTimer=setTimeout(wait,100)}else showSpeechError()};
        wait();return;
      }
      showSpeechError();return;
    }
    const utterance=new SpeechSynthesisUtterance(part.text);activeUtterance=utterance;
    utterance.lang=voice.lang;utterance.voice=voice;utterance.rate=.82;utterance.pitch=1.08;utterance.volume=.92;
    const clear=()=>part.target?.classList.remove('is-speaking');
    utterance.onstart=()=>{
      if(run!==speechRun)return;clearTimeout(speechTimer);
      part.target?.classList.add('is-speaking');
      part.target?.scrollIntoView({behavior:reducedMotion()?'auto':'smooth',block:'nearest'});
      if(part.target){$('bigLetter').textContent=part.text;setGuide('👂',guideCopy().listen)}
    };
    utterance.onend=()=>{
      if(run!==speechRun)return;activeUtterance=null;
      if(!part.pause)clear();
      if(part.pause)setGuide('🗣️',guideCopy().repeat);
      speechTimer=setTimeout(()=>{clear();next()},part.pause||180);
    };
    utterance.onerror=()=>{if(run===speechRun){clear();showSpeechError()}};
    $('voiceStatus').textContent=`${tr().voiceStatus}: ${voice.name}`;
    // Some browsers block playback without dispatching an error event.
    speechTimer=setTimeout(()=>{if(run===speechRun)showSpeechError()},6000);
    try{speechSynthesis.speak(utterance)}catch{showSpeechError()}
  }
  next();
}
function sayTarget(text,target){
  guidePaused=false;updatePauseButton();clearGuideTargets();
  sayParts([{text,language:'vi',target}],{onDone:()=>{setGuide('🔁',guideCopy().again);markGuideTarget($('listenBtn'))}});
}
function localizedLessonTitle(lesson){return currentLang()==='vi'?lesson.title:`${tr().lessonPrefix} ${lesson.lessonIndex+1} · ${tr().unitNames[lesson.unitIndex]}`}
function localizedUnitCount(count){return ({vi:`${count} bài`,en:`${count} lessons`,fr:`${count} leçons`,de:`${count} Lektionen`})[currentLang()]}
function lessonDirections(lesson){if(currentLang()==='vi')return `${lesson.focus} ${lesson.tip}`;return tr().guide[lesson.unitIndex].replace(/\s*:\s*\{words\}/g,'')}
function persist(){localStorage.setItem('vuon-chu-progress',JSON.stringify({done:[...done]}))}
function renderCourse(){const m=tr(),completeCount=done.size;$('overallCount').textContent=m.progress(completeCount,total);$('overallFill').style.width=`${completeCount/total*100}%`;$('unitList').setAttribute('aria-label',m.courseTitle);$('unitList').innerHTML=units.map((unit,index)=>{const start=units.slice(0,index).reduce((n,u)=>n+u.lessons.length,0),count=unit.lessons.length,unitDone=flatLessons.slice(start,start+count).filter(l=>done.has(l.id)).length;return `<button class="unit-tab ${index===activeLessonUnit()?'selected':''}" data-unit="${index}"><span class="unit-icon">${unit.icon}</span><span class="unit-tab-copy"><strong>${m.unitPrefix} ${index+1}: ${m.unitNames[index]}</strong><small>${unitDone}/${count} · ${m.unitGoals[index]}</small></span><span class="unit-chevron">›</span></button>`}).join('');const index=activeLessonUnit(),unit=units[index],start=units.slice(0,index).reduce((n,u)=>n+u.lessons.length,0);$('unitDetail').innerHTML=`<div class="unit-detail-head"><div class="unit-emblem">${unit.icon}</div><div><p class="eyebrow">${m.unitPrefix.toLocaleUpperCase()} ${index+1} · ${localizedUnitCount(unit.lessons.length)}</p><h3>${m.unitNames[index]}</h3><p>${m.unitGoals[index]}</p></div></div><div class="lesson-grid">${unit.lessons.map((row,i)=>{const lesson=flatLessons[start+i];return `<button class="lesson-tile ${done.has(lesson.id)?'is-done':''}" data-lesson="${start+i}"><span class="tile-number">${done.has(lesson.id)?'✓':String(i+1).padStart(2,'0')}</span><span class="tile-copy"><strong>${localizedLessonTitle(lesson)}</strong><small>${lessonDirections(lesson)}</small></span><span class="tile-play">${done.has(lesson.id)?'🌟':'→'}</span></button>`}).join('')}</div><p class="unit-footnote">${m.unitFoot}</p>`;$('unitList').querySelectorAll('[data-unit]').forEach(button=>button.addEventListener('click',()=>{stopSpeech();clearGuideTargets();$('learningPanel').hidden=true;activeLesson=flatLessons.findIndex(l=>l.unitIndex===Number(button.dataset.unit));renderCourse();markGuideTarget($('unitDetail').querySelector('[data-lesson]'))}));$('unitDetail').querySelectorAll('[data-lesson]').forEach(button=>button.addEventListener('click',()=>openLesson(Number(button.dataset.lesson))))}
function activeLessonUnit(){return flatLessons[activeLesson]?.unitIndex||0}
function openLesson(index,{narrate=true}={}){stopSpeech();clearGuideTargets();guidePaused=false;updatePauseButton();activeLesson=index;const m=tr(),lesson=flatLessons[index];$('learningPanel').hidden=false;$('lessonUnitLabel').textContent=`${m.unitPrefix} ${lesson.unitIndex+1} · ${m.lessonPrefix} ${lesson.lessonIndex+1}`;$('lessonTitle').textContent=localizedLessonTitle(lesson);$('stepHeading').textContent=m.childHeading(childName());$('stepInstruction').textContent=lessonDirections(lesson);$('stepIcon').textContent=lesson.emoji;$('stepCount').textContent=lesson.story?m.storyCount:m.stepCount;$('planDuration').textContent='⏱️ 10 '+(currentLang()==='en'||currentLang()==='fr'?'MINUTES':currentLang()==='de'?'MINUTEN':'PHÚT');$('sessionPlan').setAttribute('aria-label',`10 ${currentLang()==='vi'?'phút':currentLang()==='de'?'Minuten':'minutes'}`);[...$('sessionPlan').querySelectorAll('i')].forEach((e,i)=>e.textContent=m.plan[i]);$('bigLetter').textContent=lesson.words[0]||'📖';$('exampleEmoji').textContent=lesson.emoji;$('exampleText').textContent=readingLabels[currentLang()];$('listenLabel').textContent=m.listen;const words=lesson.words.map(word=>`<button class="word-tile" data-say="${word}" lang="vi">${word}</button>`).join('');const extra=lesson.story?`<div class="reading-passage">${lesson.story.split(/(?<=[.!?])\s+/).map(sentence=>`<button class="passage-line" data-say="${sentence}" lang="vi">${sentence}</button>`).join('')}</div>`:`<div class="sentence-card"><span>${m.sentenceLabel}</span><button class="passage-line" data-say="${lesson.sentence}" lang="vi">${lesson.sentence}</button></div>`;$('wordTiles').innerHTML=`<div class="word-row">${words}</div>${extra}<p class="coach-tip">💛 ${currentLang()==='vi'?lesson.tip:m.tips[lesson.unitIndex]}</p>`;$('lessonStepLabel').textContent=`${m.lessonPrefix} ${index+1} / ${total}`;$('prevLesson').textContent=m.previous;$('nextLesson').textContent=m.next;$('completeLesson').textContent=done.has(lesson.id)?m.doneMark:m.done;$('closeLesson').textContent=m.close;$('prevLesson').disabled=index===0;$('nextLesson').disabled=index===total-1;$('completeLesson').classList.toggle('is-complete',done.has(lesson.id));$('voiceStatus').textContent='';document.querySelectorAll('[data-say]').forEach(button=>button.addEventListener('click',()=>sayTarget(button.dataset.say,button)));$('learningPanel').scrollIntoView({behavior:reducedMotion()?'auto':'smooth',block:'start'});if(narrate)startLessonGuide();else setGuide('👂',guideCopy().listen)}
function closeLesson(){stopSpeech();clearGuideTargets();$('startLearning').classList.add('guide-target');$('learningPanel').hidden=true;document.querySelector('.course-overview').scrollIntoView({behavior:'smooth',block:'start'});renderCourse()}
function applyLocale(){const m=tr();document.documentElement.lang=currentLang();document.title=`${m.courseTitle.replace(' 📚','')} — Vườn chữ vui`;$('languageLabel').textContent=m.languageLabel;$('voiceLabel').textContent=m.voiceLabel;$('languageSelect').setAttribute('aria-label',m.languageLabel);$('voiceSelect').setAttribute('aria-label',m.voiceLabel);$('soundToggle').setAttribute('aria-label',m.voiceLabel);$('nameLabel').textContent=m.nameLabel;$('welcomeGreeting').textContent=m.greet;$('welcomeArrival').textContent=m.arrival;$('welcomeWith').textContent=m.with;$('welcomeEyebrow').textContent=m.welcomeEyebrow(childName());$('welcomeIntro').textContent=m.welcomeIntro;$('courseEyebrow').textContent=m.courseEyebrow;$('courseTitle').textContent=m.courseTitle;$('courseSubtitle').textContent=m.courseSubtitle;$('artCaption').textContent=m.artCaption;$('parentHeading').textContent=m.parentHeading;$('parentText').textContent=m.parentText;$('footerText').innerHTML=`${m.footer} <span>♥</span>`;updateSoundButton();updateChildLabels();populateVoices();renderCourse();if(!$('learningPanel').hidden)openLesson(activeLesson)}
const childGuides={
  vi:{start:'Học cùng cô',hint:'👆 Chạm vào đây, cô sẽ đọc cùng con!',intro:'Con nhìn chữ rồi đọc cùng cô. Cô đọc trước, con đọc lại nhé.',listen:'Con nghe cô đọc nhé!',repeat:'Đến lượt con! Con đọc lại nhé.',ready:'Giỏi lắm! Con đọc lại một lần nữa nhé. Khi luyện xong, con chạm nút dấu tích đang sáng.',again:'Chạm nút loa để nghe cô đọc lại nhé.',finished:'Con đã luyện xong rồi! Giỏi lắm! Chạm nút mũi tên để sang bài mới.',last:'Con đã luyện hết các bài! Chạm nút mũi tên về vườn chữ để chọn bài con thích nhé.',pause:'Tạm dừng',resume:'Đọc tiếp',paused:'Mình nghỉ một chút nhé. Chạm nút phát để nghe lại.',silent:'Chạm nút loa phía trên để bật tiếng. Con cũng có thể chạm từng chữ để luyện lại.',error:'Chưa phát được giọng đọc. Chạm nút loa để thử lại. Ba mẹ kiểm tra giọng tiếng Việt trong cài đặt thiết bị nhé.'},
  en:{start:'Learn with me',hint:'👆 Tap here. I will read with you!',intro:'Look at the words and read with me. Listen first, then say each one after me.',listen:'Listen to me read!',repeat:'Your turn! Say it again.',ready:'Well done! Read it once more. Tap the glowing check mark when you finish practicing.',again:'Tap the speaker to hear the lesson again.',finished:'Well done! Tap the arrow to start the next lesson.',last:'You practiced every lesson! Tap the back arrow to choose a favorite.',pause:'Pause',resume:'Read again',paused:'Take a little break. Tap play to listen again.',silent:'Tap the speaker at the top to turn on sound.',error:'Audio could not play. Tap the speaker to retry. Ask a grown-up to check the device’s Vietnamese voice settings.'},
  fr:{start:'Apprends avec moi',hint:'👆 Touche ici. Je vais lire avec toi !',intro:'Regarde les mots et lis avec moi. Écoute, puis répète après moi.',listen:'Écoute bien !',repeat:'À toi ! Répète maintenant.',ready:'Bravo ! Relis encore une fois. Quand tu as fini, touche la coche qui brille.',again:'Touche le haut-parleur pour réécouter.',finished:'Bravo ! Touche la flèche pour la leçon suivante.',last:'Bravo ! Touche la flèche de retour pour choisir une leçon.',pause:'Pause',resume:'Relire',paused:'Faisons une pause. Touche lecture pour réécouter.',silent:'Touche le haut-parleur en haut pour activer le son.',error:'La voix ne démarre pas. Touche le haut-parleur pour réessayer. Un adulte peut vérifier la voix vietnamienne de cet appareil.'},
  de:{start:'Lerne mit mir',hint:'👆 Tippe hier. Ich lese mit dir!',intro:'Schau auf die Wörter und lies mit mir. Höre zuerst zu und sprich dann nach.',listen:'Hör gut zu!',repeat:'Du bist dran! Sprich nach.',ready:'Prima! Lies noch einmal. Tippe auf den leuchtenden Haken, wenn du fertig geübt hast.',again:'Tippe auf den Lautsprecher, um noch einmal zuzuhören.',finished:'Prima! Tippe auf den Pfeil für die nächste Lektion.',last:'Prima! Tippe auf den Zurück-Pfeil und wähle eine Lektion.',pause:'Pause',resume:'Erneut lesen',paused:'Machen wir eine Pause. Tippe auf Start, um erneut zuzuhören.',silent:'Tippe oben auf den Lautsprecher, um den Ton einzuschalten.',error:'Die Stimme konnte nicht starten. Tippe auf den Lautsprecher. Ein Erwachsener kann die vietnamesische Stimme des Geräts prüfen.'}
};
function guideCopy(){return childGuides[currentLang()]}
function reducedMotion(){return window.matchMedia('(prefers-reduced-motion: reduce)').matches}
function setGuide(icon,text){$('guideIcon').textContent=icon;$('guideText').textContent=text}
function clearGuideTargets(){document.querySelectorAll('.guide-target').forEach(el=>el.classList.remove('guide-target'))}
function markGuideTarget(el){el.classList.add('guide-target');el.scrollIntoView({behavior:reducedMotion()?'auto':'smooth',block:'nearest'})}
function updatePauseButton(){
  $('pauseGuide').textContent=`${guidePaused?'▶️':'⏸'} ${guidePaused?guideCopy().resume:guideCopy().pause}`;
  $('pauseGuide').setAttribute('aria-pressed',String(guidePaused));
}
function updateSoundButton(){
  $('soundToggle').innerHTML=`${muted?'🔇':'🔊'} <span id="soundLabel"></span>`;
  $('soundLabel').textContent=tr().voiceLabel;$('soundToggle').setAttribute('aria-pressed',String(muted));
}
function updateChildLabels(){
  $('startLabel').textContent=guideCopy().start;$('startHint').textContent=guideCopy().hint;
  updatePauseButton();
}
function showSilentGuide(){setGuide('🔇',guideCopy().silent);clearGuideTargets();markGuideTarget($('soundToggle'))}
function showSpeechError(){
  stopSpeech();$('voiceStatus').textContent=guideCopy().error;setGuide('🔈',guideCopy().error);
  clearGuideTargets();markGuideTarget($('listenBtn'));
}
function startLessonGuide(){
  guidePaused=false;updatePauseButton();clearGuideTargets();
  if(muted){showSilentGuide();return}
  setGuide('👂',guideCopy().listen);
  const parts=[{text:`${tr().welcomeSpoken(childName())} ${guideCopy().intro}`,language:currentLang()}];
  // Each visible word and sentence is read automatically; pauses let the child echo it.
  $('wordTiles').querySelectorAll('[data-say]').forEach(target=>{
    const text=target.dataset.say;
    parts.push({text,language:'vi',target,pause:Math.min(7000,Math.max(2000,text.split(/\s+/).length*650))});
  });
  parts.push({text:guideCopy().ready,language:currentLang()});
  sayParts(parts,{onDone:()=>{setGuide('✅',guideCopy().ready);markGuideTarget($('completeLesson'))}});
}
$('childName').addEventListener('input',()=>{localStorage.setItem('vuon-chu-name',childName());$('welcomeName').textContent=childName();$('welcomeEyebrow').textContent=tr().welcomeEyebrow(childName());if(!$('learningPanel').hidden)$('stepHeading').textContent=tr().childHeading(childName())});
$('childName').setAttribute('aria-label',tr().nameLabel);$('languageSelect').addEventListener('change',()=>{localStorage.setItem('vuon-chu-language',currentLang());applyLocale();$('childName').setAttribute('aria-label',tr().nameLabel)});$('voiceSelect').addEventListener('change',()=>{localStorage.setItem(`vuon-chu-voice-${currentLang()}`,$('voiceSelect').value);const samples={vi:'Xin chào! Cô sẽ cùng con đọc nhé.',en:'Hello! I will read with you.',fr:'Bonjour ! Je vais lire avec toi.',de:'Hallo! Ich lese mit dir.'};sayParts([{text:samples[currentLang()],language:currentLang(),voice:selectedVoice(currentLang())}])});
$('soundToggle').addEventListener('click',()=>{
  muted=!muted;localStorage.setItem('vuon-chu-muted',String(muted));updateSoundButton();
  if(muted){stopSpeech();if(!$('learningPanel').hidden)showSilentGuide()}
  else if(!$('learningPanel').hidden)startLessonGuide();
});
$('listenBtn').addEventListener('click',startLessonGuide);
$('pauseGuide').addEventListener('click',()=>{
  guidePaused=!guidePaused;stopSpeech();updatePauseButton();
  if(guidePaused){setGuide('⏸',guideCopy().paused);clearGuideTargets();markGuideTarget($('pauseGuide'))}
  else startLessonGuide();
});
$('startLearning').addEventListener('click',()=>{
  const next=flatLessons.findIndex(lesson=>!done.has(lesson.id));
  openLesson(next<0?0:next);
});
$('closeLesson').addEventListener('click',closeLesson);
$('prevLesson').addEventListener('click',()=>openLesson(Math.max(0,activeLesson-1)));
$('nextLesson').addEventListener('click',()=>openLesson(Math.min(total-1,activeLesson+1)));
$('completeLesson').addEventListener('click',()=>{
  stopSpeech();guidePaused=false;updatePauseButton();clearGuideTargets();done.add(flatLessons[activeLesson].id);persist();renderCourse();
  $('completeLesson').textContent=tr().doneMark;$('completeLesson').classList.add('is-complete');
  const message=activeLesson===total-1?guideCopy().last:guideCopy().finished;setGuide('🌟',message);
  const target=activeLesson===total-1?$('closeLesson'):$('nextLesson');markGuideTarget(target);
  sayParts([{text:message,language:currentLang()}]);
});
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){stopSpeech();if(!$('learningPanel').hidden){guidePaused=true;updatePauseButton();clearGuideTargets();setGuide('⏸',guideCopy().paused);markGuideTarget($('pauseGuide'))}}
});
applyLocale();
if('speechSynthesis'in window)speechSynthesis.addEventListener('voiceschanged',populateVoices);
function localizeMinuteLabels(){const unit={vi:'phút',en:'min',fr:'min',de:'Min.'}[currentLang()];[...$('sessionPlan').querySelectorAll('b')].forEach((el,index)=>{const value=`${[2,3,3,2][index]} ${unit}`;if(el.textContent!==value)el.textContent=value})}localizeMinuteLabels();new MutationObserver(localizeMinuteLabels).observe($('sessionPlan'),{childList:true,subtree:true});
