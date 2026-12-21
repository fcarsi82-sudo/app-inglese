/* Simulazione B1 sul modello Cambridge B1 Preliminary. Testi originali (scritti da Claude, non sono prove Cambridge).
   Nelle domande a scelta la PRIMA opzione è quella giusta: l'app le mescola. */
window.B1DATA={
 reading:{min:45,
  p1:[
   {txt:'SWIMMING POOL\nThe small pool is closed this week for repairs. Lessons for children will take place in the large pool at the usual times.',q:'What does this notice say?',o:['Children’s lessons will move to a different pool.','Children’s lessons will start at a different time.','Children’s lessons are cancelled this week.']},
   {txt:'Text message — From: Sam\nThe train’s late so I won’t get to the cinema before 7.30. Buy my ticket and go in — I’ll find you inside and pay you back.',q:'Sam wants his friend to',o:['get a ticket for him and not wait outside.','wait for him at the station.','choose a later film.']},
   {txt:'LIBRARY\nBooks can be returned at any time using the box by the main door. Do not put DVDs in the box — please hand them in at the desk.',q:'What should people do?',o:['give DVDs to a member of staff','return books only when the library is open','put books and DVDs in the box by the door']},
   {txt:'Email — To all staff\nFriday’s meeting will now begin at 9.00, not 9.30, because the manager has to leave early. Please bring your holiday dates.',q:'Why has the time changed?',o:['One person cannot stay until the end.','Staff asked to start earlier.','There is a holiday on Friday.']},
   {txt:'BIKE HIRE\nPrices include a helmet and a lock. Return your bike before 6 p.m. or you will pay for an extra day.',q:'What does this sign say?',o:['People who bring a bike back late will be charged more.','A helmet costs extra.','Bikes can be kept overnight for free.']}
  ],
  p2:{intro:'The people below want to do a weekend course. Read the descriptions of eight courses and choose the most suitable one for each person.',
   people:[
    'Marta wants to learn to cook vegetarian food. She can only come on Sundays and would like to take home what she makes.',
    'Daniel wants to improve his photographs of animals. He has a good camera already and would like to practise outdoors.',
    'Priya wants to get fit and meet new people. She has never done sport before and cannot spend more than £20.',
    'Tom and his nine-year-old daughter want to make something useful together. They are free on Saturday mornings.',
    'Elena wants to speak Spanish on holiday next month. She already knows a few words and prefers very small groups.'],
   texts:[
    ['A · Green Kitchen','Our Saturday class shows you how to prepare meals without meat. You will eat together at the end, so come hungry. Nothing to take away.'],
    ['B · Sunday Veg','Learn three meat-free dishes in a friendly kitchen every Sunday afternoon. Bring some boxes: everything you cook goes home with you.'],
    ['C · Wild Lens','Already own a camera? Spend Saturday in the nature park learning how to take pictures of birds and deer with a professional.'],
    ['D · Studio Light','An indoor course about taking photographs of people and objects. Cameras can be borrowed. No experience needed.'],
    ['E · Walk and Talk Fitness','Easy group walks and simple exercises for complete beginners. £5 a session, with coffee and a chat afterwards.'],
    ['F · City Runners','Training for people who can already run five kilometres and want to prepare for a race. Membership £35 a month.'],
    ['G · Little Builders','Adults and children aged 8 to 12 work in pairs to build a bird house or a small shelf. Saturdays, 10 to 12.'],
    ['H · Holiday Spanish','For people who know some basic words. No more than four students, with lots of speaking practice about travel.']],
   sol:[1,2,4,6,7]},
  p3:{intro:'Read the text and answer the questions.',title:'A year without a car',
   txt:'When my old car broke down last spring, I decided not to replace it for twelve months. My friends thought I would give up within a few weeks. I live in a village with only one bus an hour, and my job is eight miles away.\n\nThe first month was hard. I missed the bus twice and arrived late, and I had to plan my shopping carefully because I could not carry much. Then a colleague, Ruth, who lives nearby, offered me a lift on the days when she works. I pay for part of her petrol, and we have become good friends.\n\nOn other days I cycle. I was not fit at all, and at first I had to walk up the big hill outside the village. By the summer I could ride all the way to the top. I sleep better now, and I notice things I never saw from the car: birds, small paths, a farm that sells eggs.\n\nI will not pretend that everything is easy. In winter the road is dark and wet, and visiting my parents takes three hours instead of one. Some people can manage without a car more easily than others, and I would not tell anyone else what to do. But when the year ended last week, I looked at car advertisements for about ten minutes and then closed the computer.',
   q:[
    {q:'What did the writer’s friends expect?',o:['that she would soon stop the experiment','that she would move closer to work','that she would buy a cheaper car','that she would change her job']},
    {q:'What happened after the first month?',o:['Someone she works with started helping her.','She began to arrive late more often.','The bus company added more buses.','She stopped going shopping.']},
    {q:'What does the writer say about cycling?',o:['It has had a good effect on her health.','It was easy from the beginning.','It is faster than travelling by car.','She only does it for shopping.']},
    {q:'What is her opinion about living without a car?',o:['It depends on each person’s situation.','Everybody should try it.','It is only possible in summer.','It is impossible in a village.']},
    {q:'What can we understand from the last sentence?',o:['She is not very interested in buying a car now.','She has already chosen a new car.','Her computer stopped working.','She cannot afford any of the cars.']}]},
  p4:{intro:'Five sentences have been removed from the text. Choose the correct sentence for each gap. There are three extra sentences.',title:'The Friday market',
   txt:'Three years ago, the square in the centre of our town was almost empty on Friday evenings. The shops closed at five and people went straight home. (1) ___\n\nThe idea came from Nadia Khan, who sells bread. (2) ___ At first only five people agreed to join her, and they borrowed tables from the school.\n\nThe first evening did not go well. It rained, and very few visitors came. (3) ___ The following week they put up simple tents, and a student played the guitar.\n\nToday there are more than thirty stalls, selling everything from cheese to plants. (4) ___ Local cafés, which were worried at first, now stay open late and are busier than before.\n\nNot everyone is happy. Some neighbours complain about the noise and the lack of parking. (5) ___ For example, the music now stops at nine o’clock.',
   sent:[
    'Now the market is the place where many people meet at the end of the week.',
    'Then a small group of neighbours decided to change this.',
    'She thought other people who made food at home might like to sell it.',
    'However, the sellers did not give up.',
    'The organisers have tried to solve these problems.',
    'As a result, the market closed for ever.',
    'He had worked in a bank for many years.',
    'The tickets can be bought online.'],
   sol:[1,2,3,0,4]},
  p5:{intro:'Choose the best word for each gap.',title:'Learning to draw',
   txt:'Many people say they cannot draw, but drawing is a skill that can be (1) ___ like any other. You do not need to (2) ___ a lot of money: a pencil and some paper are enough. The most important thing is to practise (3) ___, even if it is only for ten minutes. Try to look (4) ___ at the object in front of you and draw what you really see. Do not worry about (5) ___ mistakes. After a few weeks you will probably (6) ___ that your pictures are much better.',
   q:[['learned','known','studied','taken'],['spend','pay','cost','waste'],['regularly','exactly','nearly','lately'],['carefully','hardly','softly','fairly'],['making','doing','taking','giving'],['notice','watch','advise','remark']]},
  p6:{intro:'Write ONE word in each gap.',title:'A message to a new flatmate',
   txt:'Hi Alex, welcome! I’m sorry I’m not at home to meet you, (1) ___ I have to work until eight. Your room is the one (2) ___ the end of the corridor. I have left a key (3) ___ you on the kitchen table. There isn’t (4) ___ milk in the fridge, so you might want to buy some. The shop opposite our building is open (5) ___ ten o’clock at night. If you have (6) ___ questions, just send me a message. See you later! Jo',
   sol:[['but','because','as','since'],['at'],['for'],['any','much'],['until','till'],['any']]}
 },
 writing:{min:45,
  p1:{task:'Read this email from your English-speaking friend Chris and the notes you have made. Write your email to Chris using ALL the notes. Write about 100 words.',
   mail:'Hi!\nI’m so happy that I’m coming to visit your town next month! I can stay for three days. Which month is the weather better, this one or next one? And what would you like to do together: visit a museum or go walking in the countryside? Also, is there anything I should bring?\nChris',
   notes:['Great!  (say you are pleased)','Tell Chris about the weather','Choose museum or walking, and say why','Suggest what to bring']},
  p2:[
   {k:'article',task:'You see this notice on an English-language website: “Articles wanted! What helps you relax after a busy day? Why does it work for you?” Write your article in about 100 words.'},
   {k:'story',task:'Your English teacher has asked you to write a story. Your story must begin with this sentence: “When I opened the door, I could not believe what I saw.” Write your story in about 100 words.'}]
 },
 listening:{min:30,
  p1:[
   {q:'What time does the film start now?',o:['🕢 7.45','🕖 7.15','🕣 8.30'],seg:[['m','Hi Laura, it’s Ben. About tonight: I checked the cinema website. The film doesn’t start at quarter past seven, it starts at quarter to eight. So we can have a coffee first. Don’t come at half past eight, that’s when the last one begins.']]},
   {q:'What has the woman forgotten?',o:['☂️ her umbrella','🔑 her keys','👓 her glasses'],seg:[['f','Oh no. I’ve got my keys, and my glasses are here on my head. But look at that sky! I left my umbrella by the front door.'],['m','Never mind, we can share mine.']]},
   {q:'How will the man get to work tomorrow?',o:['🚲 by bike','🚌 by bus','🚗 by car'],seg:[['f','Is your car still at the garage?'],['m','Yes, until Friday. I took the bus today, but it was so slow. Tomorrow I’m going to cycle, if it doesn’t rain.'],['f','The forecast says it will be sunny.'],['m','Great, the bike it is.']]},
   {q:'What does the boy want for his birthday?',o:['🎸 a guitar','⚽ a football','🎮 a video game'],seg:[['f','So, have you thought about your birthday? A new video game?'],['b','No, I’ve got enough of those. And my football is fine. I’d really like a guitar. My friend is teaching me.']]},
   {q:'Where is the pharmacy?',o:['🏦 next to the bank','🏫 opposite the school','🌳 behind the park'],seg:[['m','Excuse me, is there a chemist’s near here?'],['f','There was one opposite the school, but it closed. Go past the park and you’ll see a bank. The pharmacy is right next to it.']]},
   {q:'What did the woman buy?',o:['🧥 a jacket','👟 some shoes','👗 a dress'],seg:[['f','I went shopping for a dress for the wedding, but they were all too expensive. The shoes I liked weren’t in my size. In the end I came home with a jacket, which I didn’t need at all!']]},
   {q:'What is the weather going to be like on Saturday?',o:['🌧️ rainy','☀️ sunny','❄️ snowy'],seg:[['m','And now the weekend. Friday will stay dry and sunny. On Saturday, take a coat, because heavy rain will arrive in the morning and continue all day. It will be very cold on Sunday, but we don’t expect snow.']]}
  ],
  p2:[
   {ctx:'You will hear two friends talking about a new restaurant.',q:'What did the woman think of it?',o:['The food was better than the service.','It was too expensive for what you get.','It was too far from home.'],seg:[['m','Did you try that new Italian place?'],['f','Yes, on Saturday. The pasta was really delicious, and the prices are fine. But we waited fifty minutes, and the waiter forgot our drinks twice.']]},
   {ctx:'You will hear a man telling a friend about his new job.',q:'What does he like most about it?',o:['the people he works with','the salary','the short journey'],seg:[['f','How’s the new job going?'],['m','Well, the money is about the same, and the journey is longer, I have to say. But the team is so friendly. Everyone helps me, and we laugh a lot.']]},
   {ctx:'You will hear two students talking about an exam.',q:'How does the girl feel?',o:['worried because she has not studied enough','confident that she will pass','angry with her teacher'],seg:[['b','Ready for Monday?'],['f','Not really. I meant to revise last week, but my sister was staying with us and I only read two chapters. There are seven!'],['b','We can study together tomorrow, if you like.']]},
   {ctx:'You will hear a woman talking to her neighbour.',q:'Why is she talking to him?',o:['to ask for some help','to complain about noise','to invite him to a party'],seg:[['f','Hi Peter, sorry to bother you. We’re going away for a week on Friday, and I wondered if you could feed our cat in the evenings.'],['m','Of course. Just leave me the key.']]},
   {ctx:'You will hear two friends talking about a film.',q:'What do they agree about?',o:['The film was too long.','The actors were bad.','The ending was surprising.'],seg:[['m','I thought the acting was fantastic.'],['f','Me too, especially the old man. But three hours! They could easily cut one.'],['m','Absolutely. I nearly fell asleep in the middle.'],['f','And the ending? I guessed it at the start.']]},
   {ctx:'You will hear a man phoning a hotel.',q:'What does he want to do?',o:['change the date of his booking','cancel his holiday','book a second room'],seg:[['m','Hello, I have a room booked for the third of June, under the name Morris. I’m afraid I can’t come then. Is it possible to move it to the tenth?'],['f','Let me check. Yes, we have a double room free on the tenth.']]}
  ],
  p3:{intro:'You will hear a woman giving information about a summer volunteer project. Write one or two words or a number in each gap.',
   notes:['The project takes place in a (1) ___ near the coast.','Volunteers start work at (2) ___ in the morning.','The main job is to repair the (3) ___.','Volunteers sleep in (4) ___.','Everyone must bring strong (5) ___.','The cost for one week is £(6) ___.'],
   sol:[['forest','wood'],['8','eight','8.00','8 o clock','eight o clock','8 oclock','eight oclock'],['paths','path','footpaths','footpath'],['tents','tent'],['boots','shoes','walking boots','walking shoes'],['90','ninety']],
   seg:[['f','Good evening everyone, and thank you for coming. I’m going to tell you about our summer project. This year we are working in a forest just two miles from the sea, not on the beach as we did last summer. The days begin early. Breakfast is at seven, and work starts at eight, so that we can finish before the hottest part of the day. Some people think we plant trees, but the main job this year is repairing the paths, which were badly damaged in the winter storms. We can’t offer hotel rooms, I’m afraid. Volunteers sleep in tents, and there is a building nearby with showers and a kitchen. We give you gloves and tools. You need to bring your own strong boots, and please don’t come in trainers. A week costs ninety pounds, which includes all your food. It was seventy-five last year, but prices have gone up. You can sign up on our website from Monday.']]},
  p4:{intro:'You will hear an interview with a young baker called Sara. Choose the correct answer.',
   q:[
    {q:'Why did Sara become a baker?',o:['She enjoyed making bread as a hobby.','Her parents had a bakery.','She studied cooking at university.']},
    {q:'What did she find most difficult at the beginning?',o:['getting up very early','learning the recipes','talking to customers']},
    {q:'What does she say about her first shop?',o:['It was smaller than she wanted.','It was too expensive to rent.','It was far from the centre.']},
    {q:'What sells best?',o:['simple brown bread','chocolate cakes','sandwiches']},
    {q:'How does she feel about her work now?',o:['She is tired sometimes but very happy.','She would like to go back to the office.','She finds it boring.']},
    {q:'What is her advice to other people?',o:['Start small and learn as you go.','Borrow a lot of money at the start.','Wait until you are older.']}],
   seg:[['m','Today I’m talking to Sara, who opened her own bakery two years ago. Sara, how did it all start? Was your family in the business?'],['f','Not at all. My parents are teachers, and I studied economics. I worked in an office for five years. But at weekends I made bread for friends, just for fun, and one day somebody asked if they could pay for it.'],['m','And the beginning was hard?'],['f','Very. People expect the recipes to be the problem, but I’d practised those for years. And I like chatting with customers. It was the alarm clock! Getting up at three in the morning nearly made me stop.'],['m','Tell me about your first shop.'],['f','It was in a nice street, right in the centre, and the rent was fair. The only thing was the size. I wanted a few tables, but there was hardly room for the oven and a counter.'],['m','What do people buy most? Those famous chocolate cakes?'],['f','They’re popular on Saturdays, and we sell some sandwiches at lunchtime. But day after day, it’s the plain brown bread that goes first.'],['m','Do you ever miss the office?'],['f','Never. Some evenings I can hardly stand up, I admit. But I’ve never enjoyed a job so much.'],['m','What would you say to someone with a similar dream?'],['f','Don’t wait until everything is perfect, and don’t borrow a huge amount. Begin with something little, a market stall perhaps, and learn on the way.']]}
 },
 speaking:{min:14,
  p1:{t:'Intervista',q:['Good morning. What’s your name, and where do you live?','What do you usually do at the weekend?','Tell me about a food you really like.','What did you do last holiday?']},
  p2:{t:'Descrivi l’immagine',q:['Now I’d like you to talk on your own for about one minute. Look at the picture and tell me what you can see in it.'],long:1},
  p3:{t:'Decidiamo insieme',q:['Now let’s talk about this. A friend of ours is moving to a new flat, and we want to buy a present. Here are some ideas: a plant, a coffee machine, a picture, some plates, a lamp. What do you think of these ideas, and which one would be best?'],opz:['🪴 a plant','☕ a coffee machine','🖼️ a picture','🍽️ some plates','💡 a lamp'],turni:4},
  p4:{t:'Conversazione',q:['Do you prefer giving presents or receiving them? Why?','What is the best present you have ever had?','Do you think it is better to give money or a present? Why?']}
 }
};
