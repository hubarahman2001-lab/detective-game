/* © 2026 Huba Rahman. All rights reserved. Do not copy, reuse or sell. */
/* All people, places and events in these cases are made up. */
window.CASES = [
{
 id:'lantern', title:'The Missing Lantern', level:'Easy', place:'Harbour Museum', when:'Friday, 9:25 pm',
 brief:'The Crown Lantern, a brass ship\'s lamp worth a fortune, vanished from Gallery 2 during the evening. The alarm rang at 9:19 and nobody was seen leaving. The door log, the control room console and the guard rounds are all in the records. One person had the means and the time.',
 suspects:[
  {n:'Felix Brandt',r:'Night guard',s:'"I did my rounds like always. The cameras were fine. I never went near Gallery 2."'},
  {n:'Odette Marsh',r:'Curator',s:'"I locked my office and caught the nine o\'clock ferry home. Ask the captain."'},
  {n:'Ines Calloway',r:'Donor',s:'"I was at the reception all evening. Everyone saw me with a glass in my hand."'},
  {n:'Tobias Wren',r:'Ferry captain',s:'"I was at the helm from nine until twenty to ten. I only came ashore once, to collect the tickets."'},
  {n:'Mina Okafor',r:'Cleaner',s:'"I mopped Gallery 2 early because of the spill. I left, and then I had a coffee."'}
 ],
 tables:[
  {id:'door',t:'Door log',c:['Time','Who','Door','Action'],r:[
   ['20:55','Odette Marsh','Front door','OUT'],['21:06','Mina Okafor','Gallery 2','IN'],['21:11','Mina Okafor','Gallery 2','OUT'],
   ['21:12','Felix Brandt','Service corridor','IN'],['21:19','Felix Brandt','Service corridor','OUT'],['21:30','Tobias Wren','Front door','IN']]},
  {id:'con',t:'Console and alarm',c:['Time','User','Event'],r:[
   ['21:00','brandt','Control PC login'],['21:11','brandt','Camera 3 set to maintenance (no recording)'],['21:15','system','Case 2 weight check: lantern present'],
   ['21:19','system','Case 2 weight check: lantern GONE, alarm sounded'],['21:20','brandt','Alarm muted from control PC']]},
  {id:'rounds',t:'Guard rounds',c:['Time','Checkpoint','Tapped by'],r:[
   ['21:00','Checkpoint A, Entrance','Felix Brandt'],['21:15','Checkpoint B, Gallery 2','(nobody)'],['21:30','Checkpoint C, Roof door','Felix Brandt']]},
  {id:'misc',t:'Ferry, café, photos',c:['Time','Who','Record'],r:[
   ['21:00','Odette Marsh','Boarded the ferry (ticket scan)'],['21:00','Tobias Wren','Ferry left the pier, he was at the helm'],
   ['21:06','Ines Calloway','Reception photo, holding a glass'],['21:12','Ines Calloway','Reception photo, talking to guests'],
   ['21:16','Ines Calloway','Reception photo, cutting the cake'],['21:21','Ines Calloway','Reception photo, laughing'],
   ['21:17','Mina Okafor','Café receipt, one coffee']]},
  {id:'phone',t:'Phone calls',c:['Time','Caller','To','Length'],r:[
   ['21:02','Felix Brandt','H. Lowe (antique dealer)','2 min'],['21:24','Felix Brandt','H. Lowe (antique dealer)','1 min'],
   ['20:40','Odette Marsh','Home','5 min'],['21:35','Ines Calloway','Taxi firm','1 min']]}
 ],
 hints:['Start with the time the alarm rang, 9:19. Who could not have been in the building?','Mina left Gallery 2 at 9:11 and the lantern was still there at 9:15. Look at the console and ask who had the camera switched off.','One person made two calls to the same dealer, one before and one after.'],
 culprit:'Felix Brandt',
 methods:['Hid in Gallery 2 and slipped out with the cleaners','Switched Camera 3 off from the control room and took it himself','Took the lantern off the ferry on its way out','Used a copied key to enter after closing'],
 correct:1,
 solve:'Felix put Camera 3 into maintenance mode at 9:11, right after Mina left. He skipped the 9:15 checkpoint, was in the service corridor from 9:12 to 9:19, and muted the alarm himself. Calls to the dealer before and after sealed it. Odette was on the ferry, Ines is in four photos, Tobias was at the helm and Mina left at 9:11, with the lantern still there at 9:15.'
},
{
 id:'ledger', title:'The Gala Ledger', level:'Medium', place:'Harbour Hall, charity gala', when:'Saturday, 10:10 pm',
 brief:'During the charity gala a donation total of $18,400 on the cash-box line was changed to $0. The edit was made under the treasurer\'s login. The treasurer says it was not her. Work out whose hands were really on that tablet.',
 suspects:[
  {n:'Rhea Castellan',r:'Treasurer',s:'"I was on stage presenting the cheque from a quarter to ten. I never touched a tablet."'},
  {n:'Dilan Reyes',r:'Treasurer\'s assistant',s:'"I was helping backstage and keeping the speaker notes in order. I didn\'t go near the ledger."'},
  {n:'Hollis Pike',r:'Caterer',s:'"The kitchen was my whole world. I never left it during the speeches."'},
  {n:'Corin Vale',r:'Volunteer',s:'"I was on the registration desk all night, checking people in."'},
  {n:'Sunny Okoro',r:'Master of ceremonies',s:'"I popped into the green room for my notes before the speeches, then I was out front."'}
 ],
 tables:[
  {id:'edits',t:'Ledger edits',c:['Time','User','Device','Change'],r:[
   ['08:30','corin','Tablet A (Registration)','Ticket sales added: $2,150'],['09:10','accounts','Office PC','Caterer invoice paid: $3,200'],
   ['09:48','treasurer','Tablet B (Green room)','Login'],['09:52','treasurer','Tablet B (Green room)','Cash box: $18,400 changed to $0'],['09:53','treasurer','Tablet B (Green room)','Logout']]},
  {id:'door',t:'Door log',c:['Time','Who','Door','Action'],r:[
   ['08:55','Dilan Reyes','Green room','IN'],['09:20','Sunny Okoro','Green room','IN'],['09:30','Sunny Okoro','Green room','OUT'],
   ['09:40','Hollis Pike','Kitchen','IN'],['09:57','Dilan Reyes','Green room','OUT'],['09:44','Rhea Castellan','Stage door','IN']]},
  {id:'photos',t:'Event photos',c:['Time','Where','Who is in it'],r:[
   ['09:46','Stage','Rhea Castellan with the big cheque'],['09:50','Stage','Rhea Castellan shaking hands'],['09:54','Stage','Rhea Castellan, cheque held up'],
   ['10:01','Stage','Rhea Castellan, speech'],['09:49','Registration desk','Corin Vale checking in guests'],['09:58','Registration desk','Corin Vale checking in guests']]},
  {id:'kitchen',t:'Kitchen scans',c:['Time','Who','Scan'],r:[
   ['09:40','Hollis Pike','Clocked into the kitchen'],['09:52','Hollis Pike','Oven timer reset'],['10:00','Hollis Pike','Dessert tray released']]},
  {id:'phone',t:'Phone records',c:['Time','Who','To','Type'],r:[
   ['09:44','Dilan Reyes','Unsaved number','Text'],['09:58','Dilan Reyes','Unsaved number','Text'],['09:15','Sunny Okoro','Producer','Call, 1 min']]}
 ],
 hints:['The edit says "treasurer", but a login is not a person. Check where Tablet B is.','Tablet B sits in the Green room. Who was inside the Green room at 9:52?','Sunny left at 9:30. That leaves one name who was inside the whole time and texted an unsaved number twice.'],
 culprit:'Dilan Reyes',
 methods:['Edited the ledger from the Registration desk tablet','Logged in as the treasurer on the Green room tablet and zeroed the cash box','Bribed the caterer to change the invoice','Changed the total from the office PC after the gala'],
 correct:1,
 solve:'The change happened on Tablet B, which is in the Green room, at 9:52. Rhea was on stage in photos from 9:46 to 10:01, Corin was at registration in photos, Hollis was clocked into the kitchen and Sunny left the Green room at 9:30. Dilan was inside from 8:55 to 9:57 and texted an unsaved number at 9:44 and 9:58, just before and after the edit.'
},
{
 id:'harbour', title:'The Swapped Harbour', level:'Hard', place:'Harbour Museum, restoration vault', when:'Tuesday, 6:30 pm',
 brief:'The painting "Harbour at Dusk" was packed for shipping and a copy was found in the crate. Someone opened the vault with the supervisor\'s own code while the supervisor was far away. Nothing here is a coincidence, but several things look like one. Be careful who you clear.',
 suspects:[
  {n:'Greta Lund',r:'Vault supervisor',s:'"It was my code, but I left at twenty to six. Check the barrier."'},
  {n:'Lena Hart',r:'Restorer',s:'"I went home at half past five after finishing the varnish. I never went back in."'},
  {n:'Ivo Strand',r:'Porter',s:'"I carried the crate to the loading bay at ten to six. That is all I did."'},
  {n:'Pavel Nowak',r:'Head of security',s:'"I was in the registrar\'s meeting with Clara until six. We were in the same room."'},
  {n:'Clara Eide',r:'Registrar',s:'"The meeting ran from half past five. Pavel was beside me the whole time."'}
 ],
 tables:[
  {id:'vault',t:'Vault log',c:['Time','Event','Code used'],r:[
   ['17:42','Vault opened','G-LUND'],['17:49','Vault closed','G-LUND'],['17:50','Crate collected, bay 2','Porter badge']]},
  {id:'barrier',t:'Car park barrier',c:['Time','Who','Direction'],r:[
   ['17:38','Greta Lund','OUT'],['18:20','Greta Lund','IN'],['17:41','Pavel Nowak','(no entry, meeting room)']]},
  {id:'doors',t:'Staff door',c:['Time','Who','Door','Action'],r:[
   ['17:30','Lena Hart','Side door','OUT'],['17:39','Lena Hart','Side door','IN'],['18:05','Lena Hart','Side door','OUT']]},
  {id:'print',t:'Print log',c:['Time','User','Document'],r:[
   ['17:20','lhart','Vault access sheet (G. Lund), 1 page'],['17:25','istrand','Loading bay rota'],['16:50','ceide','Meeting agenda']]},
  {id:'receipts',t:'Receipts and calls',c:['When','Who','Record'],r:[
   ['11 Nov','Lena Hart','Art shop: canvas 60x80 and varnish'],['17:40','Ivo Strand','Canteen receipt, tea and a bun'],
   ['17:30 to 17:55','Greta Lund','Phone call with Clara, phone on a tower outside the museum'],['17:30 to 18:00','Clara Eide','Meeting room booking, with Pavel']]},
  {id:'crate',t:'Crate weights',c:['When','Weight','Checked by'],r:[
   ['Intake, last week','11.2 kg','Clara Eide'],['Handover 17:50','14.8 kg','Ivo Strand']]}
 ],
 hints:['The code is Greta\'s, but the barrier and phone say she was not inside. Who could have got the code?','Something was printed at 17:20 that nobody else needed. Who left at 17:30 and came back at 17:39, one minute after Greta drove out?','Ivo moved the crate, but he has a receipt at 17:40. The weight change says the contents were swapped before he lifted it.'],
 culprit:'Lena Hart',
 methods:['Greta lent her code to Ivo and he swapped it','Lena used Greta\'s code from a printed sheet to open the vault and swap the painting','Pavel disabled the vault camera from the meeting room','Clara swapped the painting at intake last week'],
 correct:1,
 solve:'Lena printed Greta\'s vault access sheet at 17:20, badged out at 17:30 (so she could say she went home), and slipped back in through the side door at 17:39, a minute after Greta drove off. The vault was opened at 17:42 with the printed code. She had bought a matching canvas and varnish weeks earlier. The crate is 3.6 kg heavier at handover, so the swap happened before Ivo lifted it. Greta was off site, Ivo has a receipt at 17:40, and Pavel and Clara were in one room.'
}
];
