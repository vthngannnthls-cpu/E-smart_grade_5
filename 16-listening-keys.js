/* V32. Original audio answer repairs. Apply before NativeMap creation. */
(()=>{const patches={"eg28-1-6-9-76":{"0":{"eg27Key":{"picture":"B","words":["art room / second","art room second"]},"answer":["B | art room / second","B | art room second"]},"1":{"eg27Key":{"picture":"A","words":["computer / third floor","computer third floor"]},"answer":["A | computer / third floor","A | computer third floor"]},"2":{"eg27Key":{"picture":"B","words":["the library / upstairs","the library upstairs"]},"answer":["B | the library / upstairs","B | the library upstairs"]},"3":{"eg27Key":{"picture":"C","words":["your classroom / downstairs","your classroom downstairs"]},"answer":["C | your classroom / downstairs","C | your classroom downstairs"]},"4":{"eg27Key":{"picture":"C","words":["gym / the ground floor","gym the ground floor"]},"answer":["C | gym / the ground floor","C | gym the ground floor"],"text":"Where’s the ______? It’s on ______ ______ ______."}},"eg28-1-9-10-120":{"4":{"eg27Key":{"picture":"B","words":["campsite / No / we weren't","campsite no we weren't","campsite / No / we were not","campsite no we were not"]},"answer":["B | campsite / No / we weren't","B | campsite no we weren't","B | campsite / No / we were not","B | campsite no we were not"],"text":"Were you and Mary at the ______ yesterday? ______, ______ ______."}}};
 for(const g of DATA.nativeExercises){
  if(patches[g.id]){
   for(const [i,q] of Object.entries(patches[g.id]))Object.assign(g.items[Number(i)],q);
   g.eg32KeyRevision=true;
   g.eg28AudioGuide='Nghe bản thu gốc, chọn tranh và điền đúng các từ hoặc cụm từ còn thiếu theo thứ tự. Kiểm tra cả hai phần.';
  }
  if(g.eg26Audio){g.autoCount=g.items.filter(q=>q.answer!==undefined&&q.answer!==null&&q.answer!=='').length;g.itemCount=g.items.length;}
 }
})();
