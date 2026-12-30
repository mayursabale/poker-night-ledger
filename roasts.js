// Append new lines to a pool to keep existing roast IDs stable.
// Each line has an emoji, a title, and a punchline.
(() => {
  'use strict';
  const bank = [];
  function pool(category, language, lines) {
    lines.trim().split('\n').forEach((line, index) => {
      const parts = line.split('|');
      const film = language === 'bollywood' ? parts.shift() : null;
      const [title, joke] = parts;
      bank.push({id: category + '-' + language + '-' + index, category, language, film, title, joke});
    });
  }

  pool('borrowLoss', 'en', `
✈️ Vijay Mallya of Poker|Borrowed locally. Disappeared internationally.
🛄 Excess Baggage|Came with a wallet. Left with a list of creditors.
🛫 Terminal 3 Regular|The only thing taking off tonight was the debt.
🕵️ Missing Person Report|Last seen online just before the payment requests.
🧳 One-Way Business Class|Even the seat was funded by friends.
📵 Airplane Mode Ambassador|Excellent reception until somebody mentioned UPI.
🪄 The Great Vanishing Act|First the borrowed chips. Then the blue ticks.
🧾 Debt Collector’s Plus-One|Finally leaving the party with somebody.
🏦 Bank Holiday|The lender would like to know when it ends.
📉 Venture Capital Casualty|The friends and family round went straight to liquidation.
`);
  pool('borrowLoss', 'hi', `
🛫 London Calling|Loan liya, poker khela, London nikal gaya.
📱 Network Nahi Aa Raha|Loan request 5G pe thi. Repayment 2G pe hai.
🧳 Passport Ready Hai|Paisa maangne se pehle boarding pass aa gaya.
🔕 Kal Pakka|Kal kaunsi date hai, woh abhi decide nahi hua.
🛺 Bhai Ghar Bhi Chhod De|Chips tere the. Ab petrol bhi tera.
💳 Udhaar Ka Udaipur|Ghoomne toh nahi gaye, kharcha utna ho gaya.
🎬 Paisa Vasool Pending|Picture khatam. Recovery ka interval bhi nahi aaya.
🏃 Bhaag Milkha Bhaag|QR code dekhte hi personal best.
📞 Wrong Number Yaar|Chips lete waqt toh naam bhi yaad tha.
🥲 Tera Paisa Safe Hai|Bas ab kisi aur ke paas hai.
`);

  pool('repeat', 'en', `
🎬 The Last Loan Cinematic Universe|Every sequel opens with the same promise.
🔁 Auto-Renewal Enabled|Nobody remembers agreeing to the free trial.
🪑 Shark Tank Permanent Contestant|Same pitch. Same chair. Lower valuation.
💳 Contactless Borrowing|A small nod now moves a thousand chips.
📚 The Never-Ending Loan Story|The lender has started bookmarking chapters.
🔋 Low Battery Warning|Plugged into somebody else’s stack again.
🛎️ Room Service|Another thousand to the gentleman by the snacks.
📦 Subscribe and Save|The deliveries are regular. The savings are theoretical.
🎟️ Frequent Borrower Miles|One more request and the airport lounge is free.
☎️ Redial Champion|Could ask for chips with the phone still locked.
`);
  pool('repeat', 'hi', `
🎬 Bhai Last Baar — Part 7|Har sequel mein budget badh raha hai.
🎙️ Udhaar Pe Udhaar|Bas tareekh pe tareekh dena baaki hai.
📺 Kaun Banega Udhaarpati|Lifeline phir se Phone a Friend.
🛕 Katora Lekar Aaya Tha|Ab toh table pe permanent jagah mil gayi.
🥺 Bhai Last Time, Pakka|Pakka bolne ka bhi recharge karwa lo.
🌐 Loan Hi Loan|Aaj ka sabse popular phrase tha “aur de na”.
📋 Khata Chal Raha Hai|Kirana uncle bhi itna bharosa nahi karte.
🛵 Ek Aur Parcel|Address wahi hai. Lender badal sakta hai.
🎶 Once More Ki Public Demand|Public ne toh kuch bola hi nahi.
🔔 Ghanti Bajao, Chips Pao|Ab toh dost darwaza kholna bhi bandh kar denge.
`);

  pool('lendLoss', 'en', `
💀 Sponsored His Own Funeral|Even paid for the flowers in chips.
🪓 The Self-Funded Downfall|Approved the budget for a personal disaster.
🏦 Punjab National Bank of Poker|The loan department is no longer taking questions.
🪃 The Boomerang That Didn’t|Still standing there with one hand out.
🎁 Secret Santa in July|Somebody got chips. Santa got a bill.
🚢 Titanic Finance Department|Handed out lifeboats and kept the violin.
🥊 Paid Sparring Partner|Bought gloves for the entire opposition.
🏗️ Built the Competition|Financed the table and forgot to save a seat at the top.
🧯 Fire Sale Philanthropist|Lending out buckets while the wallet was on fire.
🪚 Branch Manager|Sawed off the branch with the bank still on it.
`);
  pool('lendLoss', 'hi', `
🪓 Khud Ke Pair Pe Kulhadi|Aur kulhadi bhi apne paison se khareedi.
🐍 Doodh Pilaya, Saanp Ne Kaat Liya|Agli baar toned milk dena.
🎺 Apne Paise Se Khud Ki Band Bajayi|Baraat bhi doosre ki nikli.
🏦 Bank Khola, Dukaan Band|Loan counter chala. Poker nahi.
🪔 Ghar Ka Chiraag|Doosron ka ghar roshan, apne yahan power cut.
🛞 Meri Gaadi, Mera Petrol|Aur mujhe hi paidal jaana pada.
🤝 Dosti Mehengi Pad Gayi|Ab chips maango toh friendship certificate bhi laana.
🎁 Daanveer Karna|Kavach ke saath wallet bhi de diya.
🛶 Apni Naav Mein Chhed|Drill machine bhi dost ko udhaar di thi.
🥲 Bhai Tera Hi Toh Hai|Doston ne dil pe le liya.
`);

  pool('borrowWin', 'en', `
🦈 Startup Funded by Friends|The investors would like to renegotiate their share.
🚀 Other People’s Money|Outstanding returns on somebody else’s capital.
🪄 Debt Into Dividends|The one magic trick the bank actually likes.
🏎️ Borrowed Engine, Podium Finish|Please return the keys on your way out.
💼 Hostile Takeover|Asked for a small loan and came back for the company.
💰 Wallet on Airplane Mode|The neighbours provided the hotspot.
🛟 Comeback King|The rescue boat crossed the finish line in profit.
🧑‍🍳 Borrowed Ingredients|Somehow sold dinner back to the chef.
📈 Leveraged Legend|The loan application now doubles as a success story.
💸 Buy Now, Brag Later|Already paid back in full and still talking.
`);
  pool('borrowWin', 'hi', `
📈 Harshad Mehta of Poker|Funding doston ki, balcony se wave apna.
🦈 Shark Tank Ka Sher|Equity zero di, funding poori le li.
🥳 Tere Paise Se Meri Party|Invitation tujhe bhi milega, tension mat le.
🚕 Udhaar Ki Ferrari|Petrol kisi aur ka, victory lap apna.
🧠 Bina Poonji Ka Business|MBA wale case study maang rahe hain.
💼 Jugaad Capital|Doston ne paisa lagaya, bhai ne DP badli.
🛵 Dhakka Start|Ab toh gaadi overtake bhi kar rahi hai.
🏡 Kiraye Ki Kismat|Deposit wapas, munafa alag.
🤑 Loan Leke Lakhpati|Lender ab interest ki spelling Google kar raha hai.
🥛 Maanga Tha Dahi|Lassi bana ke sabko bech di.
`);

  pool('multi', 'en', `
🌍 Diversified Debt Portfolio|Every corner of the table has skin in this business.
💎 Nirav Modi of Poker|The loan paperwork now needs a jewellery box.
🤝 Coalition Government|Survived on outside support from multiple parties.
🗺️ World Bank Tour|Collected more signatures than a group birthday card.
🥣 Crowdfunded Curry|Everybody put something in the pot.
🕸️ The Borrower Network|A diagram of these loans looks like the Delhi Metro.
📊 Joint Venture|The board of directors is sitting right here.
🏘️ Neighbourhood Collection Drive|Went door to door without leaving the chair.
🧩 100% Community Powered|Check the tiny print for a full list of sponsors.
🎓 Scholarship Student|An entire alumni association chipped in.
`);
  pool('multi', 'hi', `
🪣 Har Ghar Se Udhaar|Ek ek karke poori society cover kar li.
🏛️ Gathbandhan Sarkar|Bahumat nahi tha, bahar se support le liya.
🤲 Chanda Mama|Sabse thoda thoda, khud se waada waada.
🗳️ Sabka Saath, Mera Vikas|Funding mein poori janta ka yogdaan hai.
📒 Bahi Khata Unlimited|Ek page pe ab naam fit nahi ho rahe.
🔌 Extension Board|Har taraf se supply aa rahi hai.
🧵 Jod Tod Ke Khiladi|Ek dost ka credit limit khatam, doosre ka shuru.
🌏 Vasudhaiva Kutumbakam|Poora table apna parivaar, sabka wallet apna.
🍲 Khichdi Fund|Chawal ek ka, daal doosre ki, plate apni.
🎪 Udhaar Mela|Har stall pe account khol liya.
`);

  pool('lender', 'en', `
🏦 State Bank of Friends|Loans approved without checking CIBIL.
🦈 Loan Shark of the Year|Smiled through the paperwork. Remembered every chip.
🕛 HDFC Bank — Night Branch|Open long after sound financial judgement closed.
📝 The Human Overdraft|No paperwork. Just prolonged eye contact.
💼 Minister of Finance|Presented the budget in little plastic circles.
🛟 Table Lifeguard|Another stack pulled out of the deep end.
🏧 Walk-In ATM|No PIN required. Just say bro.
💳 Pre-Approved Friendship|The credit check was a shared college photo.
🤵 Private Banker|Wealth management with a side of salted peanuts.
🚑 Emergency Chip Service|Arrived before the ambulance and charged less.
`);
  pool('lender', 'hi', `
🏦 Udhaar Ki Dukaan|Aaj cash, kal dosti yaad dilayenge.
🖊️ Bina KYC Ka Bank|Aadhaar nahi, bas “bhai” bolna zaroori hai.
💰 Seth Ji|Sab bol rahe hain “aap”, kal tak “tu” tha.
🧾 Chitragupt of Poker|Ek ek chip ka hisaab likha hai.
🪙 Chhutta Hai Kya|Bhai ke paas toh poora cash counter hai.
🤲 Doston Ka Sahara|Apna game baad mein, pehle sabka jugaad.
🚪 Khul Ja Sim Sim|Do shabd bolo aur tijori khul jaati hai.
🏦 Bank of Baroda After Dark|Lunch break ka chance hi nahi mila.
💸 Bhai Ka Dil Bada Hai|Aur recovery ki diary usse bhi badi.
🧑‍⚖️ Loan Manzoor Hai|Ab agle applicant ko andar bhejo.
`);

  pool('board', 'en', `
🖨️ RBI Printing Department|Every trip to the board increased the money supply.
🛒 Board’s Most Valuable Customer|The cashier knows the order by heart.
🎟️ Season Pass Holder|The board might as well give you a key.
🛍️ Add to Cart Again|The checkout button has lost its lettering.
🍽️ Unlimited Thali|The waiter stopped asking and just brought more chips.
🔄 The Refill Specialist|Found the bottomless option on a very expensive menu.
🧃 Loyalty Card Legend|Another stamp and the board owes you a sandwich.
📦 Same-Day Delivery|The box barely made it back under the table.
🎮 Insert Coin to Continue|Somebody found the arcade settings.
🏭 Supply Chain Manager|Kept the board busier than the dealer.
`);
  pool('board', 'hi', `
🖨️ Reserve Bank of India|Naye note chhapo, bhai phir aa gaya.
🛒 Board Ka Brand Ambassador|Inke bina sales target kaise poora hoga?
🍛 Thoda Aur Daal Do|Yeh chips hain, shaadi ka buffet nahi.
🔋 Recharge Wale Bhaiya|Wahi plan phir se laga do.
🪙 Ghar Ki Tijori|Board ka dhakkan ab khula hi rehne do.
🛍️ Ek Ke Saath Ek Aur|Free wala part kisi ne padha hi nahi.
🚚 Factory Se Direct|Beech ka distributor hata diya.
🪑 Board Ke Paas Wali Seat|Aane jaane ka time toh bachega.
🧾 Bill Ek Saath Banana|Abhi shopping baaki hai.
📲 Repeat Order|Board wale ne poochha, “Roz ka laga doon?”
`);

  pool('winner', 'en', `
👑 CEO of Other People’s Money|The board voted against this. The cards overruled them.
🕴️ Founder of a Successful Scam|The victims are already asking about next Friday.
💼 Chairman of the Board|Just bought a controlling stake in the group chat.
🎩 The Magician|Made a roomful of wallets considerably lighter.
🧾 Tax Collector|Everyone paid. Nobody got a receipt.
🏰 Landlord of the Table|The rest of us were apparently paying rent.
🏆 Employee of the Month|Paid entirely by colleagues.
🎤 The Humble Speech|“Just got lucky,” said the person counting our money twice.
🤑 Private Equity|The profit is private. The pain is shared.
📸 Screenshot of the Year|Already pinned it in three family groups.
`);
  pool('winner', 'hi', `
👑 Ambani of the Table|Paanch dollar se shuru kiya, ab building ka rate pooch rahe hain.
🤑 Aaj Tera Bhai Ambani Hai|Kal ka lunch phir bhi office ka free wala.
💸 Paisa Hi Paisa Hoga|Hua bhi. Bas ek hi aadmi ke paas.
🏦 Saara Paisa Idhar|Baaki sab log bas attendance lagane aaye the.
😇 Mujhe Toh Khelna Bhi Nahi Aata|Iss dialogue pe ab GST lagna chahiye.
🏆 Trophy Ghar Le Gaya|Aur ghar jaane ka petrol bhi humse le gaya.
📢 Party Toh Banti Hai|Group ka pehla unanimous decision.
🛕 Aaj Bhagwan Online The|Aur baaki sabka number block tha.
💰 Doston Ka Dhan, Apna Mann|Sabke wallet se thoda thoda pyaar mila.
📸 Nazar Na Lage|Screenshot mummy ko bhej diya. Buy-in crop karke.
`);

  pool('last', 'en', `
🏧 Official Sponsor of Tonight|Please stand for a moment of silence for this wallet.
🛩️ Kingfisher Airlines|Great atmosphere. Terrible financial performance.
🫡 Thank You for Your Service|Your contribution will appear in several bank accounts.
🌊 Official Liquidity Provider|Single-handedly kept the local economy afloat.
🎁 Charity Department|Everybody remembers their biggest donor.
💳 Table Sugar Daddy|Nobody ordered dessert. Everybody got paid.
📉 The Reason We Still Play|Attendance is mandatory next week.
🪧 Naming Rights Sponsor|Next month’s table will be named in your honour.
🩹 Financially Injured, Emotionally Stable|The second part is still under review.
🧯 The Group Insurance Policy|Everybody else feels safer when you show up.
`);
  pool('last', 'hi', `
🫡 Aaj Sabka Kharcha Meri Taraf Se|Bolne ki zaroorat nahi padi. Ledger ne bol diya.
💀 Aaya Khud Tha, Le Gaye Sab|Chappal check kar lena, woh toh apni hai na?
🏠 Ghar Pe Mat Batana|Family group mein sirf snacks ki photo jayegi.
📉 Paisa Temporary Hai, Dosti Permanent|Aaj dosti ki annual fees bhar di.
🤲 Desh Ke Liye Nahi, Doston Ke Liye|Itna bada balidaan yaad rakha jayega.
🍽️ Aaj Ka Annadata|Poore table ka ration nikal diya.
📞 Papa, Woh Fees Ke Paise…|Course ka naam hai Advanced Risk Management.
🧾 Doston Ka Ghar Chalta Rahe|Isliye khud ka budget hila diya.
🚑 Wallet ICU Mein Hai|Doctor ne agle Friday tak aaram bola hai.
💸 Dil Se Ameer|Bas bank statement ko samjhana hai.
`);

  pool('second', 'en', `
🥈 Assistant to the Regional Winner|Did most of the work. The boss got the crown.
🤫 Silent Partner in the Scam|Kept a low profile and a very decent cut.
🪜 One Rung Short|Reached the top shelf. Couldn’t reach the crown.
🎬 Best Supporting Wallet|A strong performance in somebody else’s victory reel.
🥈 Almost a Legend|The statue has been postponed.
👔 Vice President of Profit|All the responsibility, half the bragging rights.
🛫 Business Class Runner-Up|First class was occupied.
📷 Just Outside the Frame|Please move closer to the winner for the photo.
👀 Crown Watch|Conveniently available if first place fails verification.
🏅 Silver Lining|Still accepting congratulations at full price.
`);
  pool('second', 'hi', `
🥈 Thoda Aur Hota Toh…|Ab yeh kahani ghar tak chalegi.
🤏 Ek Haath Ki Doori|Bas uss ek haath ko chhod ke sab yaad hai.
🏆 Trophy Ka Padosi|Photo mein trophy pakadne ka chance toh mila.
🎥 Hero Ka Dost|Climax tak saath tha. Poster pe jagah nahi mili.
🪑 Kursi Ke Paas|Baithne ka mauka agli sarkar mein.
🥈 Chhota Ambani|Profit bhi hai, comparison bhi hai.
🎤 Main Bhi Jeeta Hoon|Koi mic toh do yaar.
🕺 Baraat Ka Best Dancer|Dulha phir bhi koi aur hai.
📱 DP Ready Thi|Ab caption mein “almost” add karna padega.
🚦 Signal Pe Ruk Gaya|Aage wali gaadi trophy le gayi.
`);

  pool('third', 'en', `
🥉 Budget Billionaire|A podium finish on the economy plan.
📱 Bronze Membership|The crown emoji is a paid upgrade.
🎫 Last Seat on the Podium|The doors closed right behind you.
🧍 Group Photo Essential|Without you it’s just two people shaking hands.
🏅 Medal by the Skin of Your Teeth|Already cropped out the other two.
🛋️ Bronze Age Investor|Found a little treasure under the cushions.
🎙️ Third Mic|The speeches got shorter. The smile didn’t.
🚪 Podium Bouncer|Everyone below this line needs a reservation.
🥉 Three Is a Crowd|Still insisted on standing in the photograph.
📜 Honourable Mention Plus|Comes with actual cash this time.
`);
  pool('third', 'hi', `
🥉 Chalo Petrol Ka Paisa Nikla|AC band rakhenge toh bachat bhi hogi.
🎉 Teesra Bhi Podium Hai|Taali bajao, technicality mat samjhao.
📷 Side Mein Adjust Kar Lo|Medal poora dikhna chahiye.
🎟️ RAC Se Confirm|Podium pe aakhri seat mil gayi.
🏏 Teesra Umpire|Decision apne favour mein de diya.
🥉 Bronze Ka Bhi Rate Hai|Kabadi wale ka number bhejna.
🍫 Celebration Ka Chhota Pack|Khushi poori hai, budget limited hai.
🎤 Do Logon Ke Baad|Ab meri bhi tareef kar lo.
🪜 Teesri Manzil|Lift yahin tak aayi thi.
🎯 Top Three Ka Screenshot|Upar ke do naam ungli se chhupa do.
`);

  pool('even', 'en', `
⏳ Successfully Wasted Five Hours|A very long route back to the starting line.
🥔 Four Hours for Nothing|Could have achieved this balance with a nap.
🧘 Zero Return Yoga|The wallet is perfectly centred.
⚖️ Switzerland of Poker|Chose neutrality in a room full of conflict.
🔄 Round Trip Ticket|Visited several emotional extremes. Arrived home unchanged.
📠 Photocopy Machine|Please find attached the exact same starting balance.
🏃 Treadmill Champion|All that effort and precisely zero distance.
🛡️ Capital Preservation Expert|Inflation would like a word.
📉 The Flatline|Even the graph went to sleep.
🕰️ Time Deposit|The time is gone. The deposit is back.
🧮 Human Reset Button|One entire poker night undone in a single calculation.
🚕 Meter Running in Park|The engine was on the whole evening.
✉️ Return to Sender|Every cent found its original address.
🪃 Full Circle|The money had a nice evening out.
🏛️ Museum of Untouched Wealth|Please leave the exhibits exactly as you found them.
`);
  pool('even', 'hi', `
🧘 Baba Ramdev — Zero Return Yoga|Saans andar, saans bahar, balance wahi.
🪙 Jaisa Aaya Tha Waisa Gaya|Bas phone ki battery kam ho gayi.
🥔 Khoda Pahaad, Nikla Zero|Aur pahaad kal phir khodenge.
🚆 Platform Ticket|Station pe poori raat, safar zero.
🛺 Round Maar Ke Aa Gaye|Meter dekh ke driver bhi confuse hai.
📺 Main Toh Bas Timepass Karne Aaya Tha|Aur mission poora hua.
🧘 Maya Moh Se Door|Na paisa aaya, na paisa gaya.
🧮 Hisab Barabar|Ab waqt ka refund kaun dega?
🎢 Jhoola Khatam|Utre toh wahi chappal saamne thi.
🍵 Free Ki Chai|Raat ka asli profit cup mein tha.
🛏️ So Jaata Toh Bhi Itna Hi Hota|Upar se neend poori hoti.
🎬 Picture Wapas Shuru|Ending bilkul opening scene jaisi thi.
🛒 Window Shopping Champion|Chips dekhe, haath lagaya, wapas rakh diye.
🧊 Fixed Deposit Without Interest|Bank wale bhi sharma gaye.
🗓️ Agli Baar Cash Kamaenge|Aaj sirf experience certificate mila.
`);

  pool('win', 'en', `
💸 Generational Wealth Begins Somewhere|The grandchildren have been advised to keep working.
☕ Coffee Money Mogul|Go ahead. Order the large.
🧾 Recovered the Uber Fare|Surge pricing could still ruin this.
📈 Technically a Professional|Made money doing it. That’s the definition we’re using.
🏧 The Cashback Kid|Paid in stress. Redeemed in cash.
🕶️ Quietly Profitable|Left before anyone suggested splitting dessert.
💼 Side Hustle CEO|The hourly rate stays confidential.
🏦 Green Is Green|The accountant has been asked to hide the decimal point.
🎉 Early Retirement Fund|At this rate, see you at the table next Friday.
📊 The Bull Market|Zoom in far enough and it looks spectacular.
💰 Pocket Change Tycoon|Please direct all investment enquiries to the other pocket.
🧁 Dessert Capital|Already reinvested in something chocolate.
📰 Local Success Story|Family newsletter material for at least a week.
🔔 Incoming Payment Enthusiast|Turned the phone volume all the way up.
🏖️ Vacation Fund|First purchase planned for the trip is a toothbrush.
`);
  pool('win', 'hi', `
🫖 Chai Paani Recovered|Ab samose ka target agli baar.
😎 Profit Hai Boss|Amount pooch ke mood mat kharab karo.
📈 Dhandha Chamak Gaya|Bas ghar pe hourly rate mat batana.
💰 Lakshmi Ji Ka Missed Call|Thodi der ke liye hi sahi, aayi toh thi.
🛵 Aaj Auto Se Jayenge|Meter se hi chalna bhaiya.
🎉 Aaj Kuch Meetha Ho Jaye|Ek gulab jamun, saat chammach.
📱 UPI Ki Meethi Awaaz|Volume full rakho, sabko sunna chahiye.
🏦 Paisa Double Ka Sapna|Start positive hua hai, baaki dekhenge.
🪙 Munafa Mubarak|Screenshot le lo, kal kharch ho jayega.
🥳 Ghar Pe Bolna Jeet Gaya|Kitna jeeta woh personal sawaal hai.
🎁 Return Gift Mil Gaya|Birthday bhi apna nahi tha.
🛍️ Aaj Extra Chutney|Ab do rupaye ki tension nahi.
🎓 Papa Dekho Career Hai|Bas abhi resignation mat bhejna.
💼 Naukri Chhod Doon Kya|HR ne bola ek baar phir se gino.
🌶️ Mirchi Lagi Kya|Hisaab dekh ke smile control nahi ho rahi.
`);

  pool('loss', 'en', `
🎟️ Paid the Entertainment Tax|Apparently the chair came with a cover charge.
📉 Mutual Funds Were Safer|At least they give you a warning at the end.
🤝 Paid Subscription to Friendship|The group chat is now a premium service.
🏠 Should Have Stayed Home|The couch was offering better odds.
💳 Buy Now, Cry Later|The instalments are entirely emotional.
📚 Tuition Fee Paid|Same lesson scheduled again next month.
🧾 Unplanned Group Gift|The recipients have all said thank you.
🫠 Emotionally Profitable|The bank declined to recognise this asset.
🔬 Financial Experiment|The control group stayed home and did better.
🎁 Accidental Philanthropist|The donation was anonymous until this report.
🎭 Professional Amateur|That level of confidence usually costs extra.
📊 Negative Growth Specialist|A strong quarter for the competition.
🧳 The Baggage Fee|Went home lighter and somehow still paid for it.
🎬 Expensive Cameo|Memorable performance. Questionable contract.
🧊 Cold Storage|The wallet has gone into recovery mode.
`);
  pool('loss', 'hi', `
📉 Agli Baar Dekh Lena|Yeh line ab group description mein daal do.
🥺 Mummy Ne Mana Kiya Tha|Mummy ka accuracy rate phir se 100 percent.
🍻 Daaru Ko Blame Karunga|Soda wale dost ka excuse kya hai?
🙏 Mandir Jaunga Kal Se|Aaj ka prasad table pe baant diya.
🤡 Confidence 100%, Skills Pending|Update download ho raha hai.
💸 Salary Aayi Thi, Chali Gayi|Kam se kam milne toh aayi thi.
📉 Portfolio Laal, Aankhein Bhi Laal|Dono ko thoda rest chahiye.
🔮 Kal Se Sirf Teen Patti|Ek patta kam, umeed zyada.
😅 Mazaa Toh Aaya Na|Yeh sawaal hamesha paise dene wala poochta hai.
📲 UPI PIN Yaad Ho Gaya|Practice ka kuch toh fayda hua.
🧾 Mehengi Baithak|Itne mein toh recliner aa jaata.
🚕 Bhai Lift Mil Jayegi|Cab ka budget table pe reh gaya.
📺 Kaash Match Dekh Leta|Haarte tab bhi, paise toh bachte.
🎯 Galti Se Mistake|Aur mistake se direct bank transfer.
🪙 Paisa Haath Ka Mail Hai|Aaj toh achchhe se haath dho liye.
`);

  pool('bust', 'en', `
🫥 Asset-Free Individual|Travelling light has never been this easy.
🫙 Air Collector|An impressive stack of absolutely fresh oxygen.
🧹 Clean Desk Champion|The space in front of you is immaculate.
🔍 Lost and Found|Last known location was somewhere near the middle.
🏝️ Empty Nest Syndrome|All the little chips have moved out.
🍽️ Clean Plate Club|The dealer can clear this setting now.
🎒 Carry-On Only|No need to check a bag for the journey home.
📸 Invisible Stack|Please photograph against a contrasting background.
📦 Out of Stock|The website suggests checking another player.
🧘 Minimalist of the Year|Let go of every last material possession.
`);
  pool('bust', 'hi', `
🫙 Dabba Khaali|Ab ismein kal ka tiffin le jaana.
🌬️ Hawa Mahal|Stack ki jagah ventilation zabardast hai.
🧹 Swachh Table Abhiyan|Apni taraf ek bhi chip nahi chhodi.
🪄 Sab Gayab|Jaadu dekhne aaye the, khud hi kar diya.
🥲 Bas Yaadein Bachi Hain|Chips ki photo hai toh bhejna.
🕵️ CID Ko Bulao|Aakhir saari chips gayi toh gayi kahaan?
🚶 Haath Khaali Hai|Dono haathon se taali baja sakte ho.
📦 Stock Khatam|Agli delivery agle mahine.
🍪 Ek Biscuit Bhi Nahi|Chai mein ab kya duboyenge?
🛫 Zero Baggage|Security check mein sabse pehle niklenge.
`);

  pool('table', 'en', `
🍿 Just Here for the Snacks|Still waiting for the nutritional breakdown.
🎙️ Unpaid Commentator|Available for a detailed explanation of everybody else’s mistakes.
🧠 Part-Time Probability Expert|All calculations subject to vibes.
📱 Group Chat Historian|Will remember one hand in suspiciously precise detail.
🧊 Ice in the Veins|Somebody please check the thermostat.
🎬 Director’s Cut|The version told tomorrow will be considerably longer.
⌚ One More Hand|A unit of time ranging from two minutes to sunrise.
🧢 Poker Face Department|Currently accepting applications for a better poker face.
🪑 Chair Shareholder|The cushion has your signature now.
🎓 Graduate of YouTube University|The algorithm has another 47 tutorials ready.
🔮 Certified Hindsight Expert|Knew exactly what to do immediately afterwards.
🌙 Night Shift Supervisor|Tomorrow morning’s alarm has filed a complaint.
📖 Terms and Conditions|Would like everyone to read the group rules again.
🎤 Post-Match Analyst|The press conference will run until somebody orders a cab.
🍕 Equity Research|Has a strong opinion about the last slice.
`);
  pool('table', 'hi', `
🌙 Bas Ek Aur Haath|Subah ke doodh wale ne bhi sun liya.
📞 Paanch Minute Mein Aa Raha Hoon|Ghar pe ab koi ghadi nahi dekhta.
🧠 Dil Se Calculator|Maths alag keh raha tha, feeling alag.
🎥 Kahani Mein Twist|Kal sunoge toh poori script badal jayegi.
🪑 Kursi Meri Hai|Agli baar naam ki plate laga denge.
🍿 Namkeen Ka Hisaab Kahan Hai|Ledger mein sabse important entry missing hai.
🎙️ Mujhe Pata Tha|Result ke baad sabko pata tha.
📺 Crime Patrol Analyst|Har haath ke baad poori ghatna ka punarnirman.
🫖 Chai Pe Charcha|Discussion ka time game se zyada hai.
🧘 Kismat Ka Wi-Fi|Signal kabhi full, kabhi gayab.
🎓 WhatsApp University Topper|Strategy ek forwarded message se mili thi.
🕶️ Chashma Pehen Ke Aana Tha|Poker face ka tender abhi khula hai.
⏰ Kal Office Hai Bhai|Sabko yaad dilaya. Khud nahi utha.
🪄 Andar Ki Baat|Cards se zyada toh expression bol raha tha.
🥜 Moongfali Futures|Agli baar snacks mein bhi investment karenge.
`);

  // Filmi parodies: source film, setup, poker punchline.
  pool('borrowLoss', 'bollywood', `
Deewaar|Mere paas maa hai.|Chips aur paise toh dono khatam ho gaye. Maa ko mat batana.
Hera Pheri|Utha le re baba, utha le!|Mere ko nahi, mera loan utha le.
Don|Don ko pakadna mushkil hai.|Udhaar dete waqt toh bilkul bagal mein baitha tha.
Ghajini|Pandrah minute baad…|Apna naam yaad hai. Lender ka naam tattoo karwana padega.
Lagaan|Dugna lagaan dena padega!|Ek payment board ko, ek usko jo bola tha “le bhai, tension mat le.”
Darr|K-k-k-kal de dunga.|Ab ringtone bhi UPI ki hai. Darr toh lagega.
Bhaag Milkha Bhaag|Bhaag, payment request aayi!|Chair se lift tak ka naya national record.
Special 26|Sir, ek chhoti si enquiry thi.|Chips issue kisne kiye aur aakhri baar zinda kab dekhe gaye?
Drishyam|Do October ko kya hua tha?|Satsang yaad hai. Paise liye the, woh yaad nahi.
Kal Ho Naa Ho|Aaj cash ho naa ho…|Kal subah lender ka good morning zaroor hoga.
Gully Boy|Apna time aayega!|Lender pooch raha hai, exact date aur time bata sakta hai?
Bajrangi Bhaijaan|Isko ghar pahunchana hai.|Chips waapas bhejna tha. Bhai ne khud ko cab mein bitha liya.
Welcome|Control, Uday, control.|Uday ne toh control kiya tha. Udhaar ne nahi.
Dil Chahta Hai|Goa ka plan abhi bhi on hai?|Haan, bas mere hisse ke paise ab tumhare paas hain.
A Wednesday!|Main ek aam aadmi hoon.|Kal tak tha. Ab main aapka outstanding amount hoon.
`);

  pool('repeat', 'bollywood', `
Damini|Tareekh pe tareekh!|Yahan udhaar pe udhaar mil raha hai. Repayment ki hearing kab hai?
Sholay|Kitne aadmi the?|Sawaal yeh hai, kitne bache hain jinse tune udhaar nahi liya?
Hera Pheri|Hello, Devi Prasad ghar pe hain?|Nahi, aur unhone bhi bol diya hai ki chips nahi hain.
Phir Hera Pheri|Ek scheme hai mere paas.|Tum mujhe hazaar do. Phir main tumhe ek aur scheme bataunga.
Karan Arjun|Mere chips aayenge.|Rakhi ji ka vishwas dekh ke kisi ne phir hazaar de diye.
Wanted|Ek baar jo maine commitment kar di…|Uske baad “last baar” kitni baar bolun, woh meri marzi.
Dhoom 3|Is baar do-do kaise?|Ek loan purana tha. Doosra abhi tumhare saamne liya.
Koi... Mil Gaya|Dhoop chahiye, dhoop!|Bhai ko har dus minute mein ek naya stack chahiye.
Singham|Aata majhi satakli!|Lender ne pehli baar yeh tab bola jab tumne teesri baar “pehli baar” bola.
Munna Bhai M.B.B.S.|Circuit, ek aur arrange kar.|Bhai, yeh poker table hai. Yahan bhi waiting list chal rahi hai.
Kabhi Khushi Kabhie Gham|Bas, keh diya na?|“Last loan” ke baad interval kyun aa raha hai phir?
Andaz Apna Apna|Do dost ek cup mein chai piyenge.|Aur dono ke chips ek hi banda khelega.
Hera Pheri|Baburao ne phir kyun diya?|Iss sawaal ka jawaab agle part mein bhi nahi milega.
Chup Chup Ke|Ab kuch bolna bhi nahi padta.|Khaali jagah pe ungli rakhi aur saamne wale ne stack saraka diya.
Om Shanti Om|Ek chutki chips ki keemat…|Tum kya jaano? Tum toh har baar nayi chutki maang lete ho.
`);

  pool('lendLoss', 'bollywood', `
Sholay|Bahut na-insaafi hai!|Chips bhi meri, haar bhi meri, profit tera?
Maine Pyar Kiya|Dosti ka ek usool hai.|No sorry, no thank you… lekin paise wapas kar.
Deewaar|Aaj mere paas kya hai?|Ek IOU, do regrets aur saamne wale ki sincere smile.
Baazigar|Kabhi kabhi jeetne ke liye…|Doosron ko paise dene padte hain. Aaj doosre jeet bhi gaye.
Sholay|Yeh chips mujhe de de, bhai.|Awaaz dost ki thi. Business model Don ka nikla.
Kuch Kuch Hota Hai|Pyaar dosti hai.|Aur dosti ek unsecured loan hai. Aaj dono samajh aaye.
Ghatak|Pinjre mein aake sher bhi…|Bhai ne toh pinjra bhi khud khareeda, chaabi bhi baant di.
Hera Pheri|Yeh Baburao ka style hai.|Pehle loan approve karo, phir khud balance check karke ro.
Chak De! India|Sattar minute hain tumhare paas.|Opposition ko finance karne ka time kisne nikaal diya?
Dilwale Dulhania Le Jayenge|Ja chips, jee le apni zindagi.|Itni azaadi bhi nahi deni thi, Bauji.
Dangal|Galti toh maari se.|Opponent ka diet plan bhi humne hi sponsor kar diya.
Karz|Iss table ko maine pehle bhi dekha hai.|Ab table pe har chip ko dekh ke pichhla janam yaad aa raha hai.
Agneepath|Naam Vijay. Kaam charity.|Baap ka naam poochhne se pehle debtor ka naam likh lo.
Mughal-e-Azam|Anarkali ko bacha lo!|Khazane ki chaabi pehle hi Salim ko de di thi.
Bhool Bhulaiyaa|Yeh awaaz kahan se aa rahi hai?|Apne hi diye hue chips doosri side khanak rahe hain.
`);

  pool('borrowWin', 'bollywood', `
Baazigar|Haar ke jeetne wale ko Baazigar kehte hain.|Aur doston ke paise se jeetne wale ko kamina.
Guru|Bada socho, chhota udhaar lo.|Itna profit dekh ke lender ko co-founder banna hai.
Lagaan|Hum jeet gaye, Bhuvan!|Bat padosi ka, ball padosi ki, prize money apni.
Band Baaja Baaraat|Business mein dosti nahi.|Lekin opening capital ke liye thodi si chalegi.
3 Idiots|Kaabil bano, paisa khud aayega.|Paisa khud chal ke nahi aaya. Bagal wale ne slide kiya tha.
Gully Boy|Mera time aa gaya.|Ghadi bhi dost ki thi, waise.
Rocket Singh|Salesman of the Year!|Ek “bhai please” mein itna sasta capital kisi ko nahi mila.
Krrish|Yeh taaqat mujhe kahan se mili?|Jis dost se mili thi woh ab interest ka calculator khol raha hai.
Jab We Met|Main apni favourite investment hoon.|Investment kisi aur ki hai, favourite apna hai.
Swades|Loan ki ghar waapsi!|Ab tera principal tera. Baaki sab mera.
Sultan|Asli pehelwan woh hai…|Jo doosre ke akhaade ki mitti bhi profit mein bech de.
Dil Dhadakne Do|Kya hum business ki baat karein?|Ab profit ho gaya toh tumhe family yaad aa rahi hai?
Dhoom 2|Perfect chori kaise hoti hai?|Pehle permission lo. Phir principal bhi time pe lauta do.
Bhagam Bhag|Paise idhar se aaye, udhar gaye.|Beech mein commission kaafi achha reh gaya.
Wake Up Sid|Sid, ab apne pairon pe khade ho jao.|Haan, pehle jiske joote hain usko wapas kar doon.
`);

  pool('multi', 'bollywood', `
Sholay|Gabbar Singh — Chief Recovery Officer|“Kitne aadmi the?” “{players}, Sardar.” “Udhaar kitnon se liya?” “{lenders} se.” “Aur agla?” “Ab bas aapka bharosa hai, Sardar.”
Hum Saath-Saath Hain|Yeh toh poora parivaar hai!|Har rishtedaar ki ek hi line hai. Mere waale kab dega?
Kabhi Khushi Kabhie Gham|It’s all about loving your lenders.|Iss family photo mein sabka paisa laga hai.
Special 26|Team poori ho gayi?|Raid karne aaya ek banda. Funding ke liye poori team chahiye thi.
Amar Akbar Anthony|Khoon alag, bottle ek.|Alag alag stacks se supply ek hi patient ko jaa rahi hai.
Main Hoon Na|Tu tension kyun leta hai?|Ek ne mana kiya toh doosre ne interval ke baad entry maari.
Dil Chahta Hai|Hum dost the, hain, rahenge.|Payment tak toh group chhodne bhi nahi denge.
Hum Aapke Hain Koun..!|Hum aapke hain koun?|Ek second. Naam ke aage kitna likha hai, usse bataata hoon.
Aankhen|Plan mein kitne log hain?|Jitne logon ne chips diye, sabko laga plan sirf unko pata hai.
Khosla Ka Ghosla!|Plot kis ke naam pe hai?|Registry kholi toh aadhe table ka joint ownership nikla.
Lakshya|Lakshya kya hai tumhara?|Aaj har colour ki chip udhaar lekar collection complete karna hai.
Zindagi Na Milegi Dobara|Har dost ek adventure choose karega.|Sabne ek hi choose kiya. Isko loan dena.
Raajneeti|Sarkar bana loge?|Haan, bahar se kaafi support mila hai. Andar apna kuch nahi hai.
Om Shanti Om|Poori kainaat lag gayi.|Kisi ne paisa diya, kisi ne chips. Kisi ne bola mera naam mat lena.
Golmaal|Ismein mera kitna hai?|Yahi sawaal ek saath itne logon ne poochha ki subtitles chahiye.
`);
  pool('lender', 'bollywood', `
Main Hoon Na|Chips khatam? Main hoon na.|Bas itna kehna tha. Ab poori class line mein khadi hai.
Don|Don ka intezaar toh…|Yahan sabko sirf Don ke haath kholne ka intezaar tha.
Sholay|Yeh haath mujhe de de, Thakur!|Haath kyun? Isse hi toh loan pass ho rahe hain.
Sarkar|Nazdeek aao, baat karte hain.|Ek nod. Do chips. Paanch logon ko darr.
Munna Bhai M.B.B.S.|Jaadu ki jhappi chahiye?|Nahi bhai, woh green waali gaddi chalegi.
Lagaan|Lagaan maaf kar do, sahib.|Abhi chips haath se chhoote bhi nahi aur restructuring shuru.
Singham|Meri ek hi policy hai.|Chips le ja, lekin phone silent pe mat daalna.
Gangaajal|Aankh dikhaata hai?|Interest-free loan lene ke baad eye contact toh kar le.
Swades|Gaon mein bijli aa gayi!|Bhai ne ek stack khola aur teen logon mein jaan aa gayi.
Satte Pe Satta|Bade bhai ne bulaya hai.|Plate leke mat jaana. Hisaab ki diary leke jaana.
Bajrangi Bhaijaan|Hum madad zaroor karenge.|Pehle bol camera kidhar hai, proof chahiye baad mein.
Karan Arjun|Mere karzdaar aayenge.|Cash leke aayenge ya phir khali haath, woh suspense hai.
Nayak|Ek din ka finance minister.|Ek hi raat mein itni schemes launch kar di.
Dabangg|Thappad se darr nahi lagta.|Iske Sunday morning waale Excel se lagta hai.
Piku|Motion clear hua?|Haan, ek taraf se chips nikal rahe hain. Wapas aana baaki hai.
`);

  pool('board', 'bollywood', `
Hera Pheri|Yeh board mujhe de do.|Har dus minute uthne se toh achha hai godown hi shift kar lo.
Dhoom|Chor wapas zaroor aayega.|Board ke paas camera lagane ki bhi zaroorat nahi padi.
Koi... Mil Gaya|Jadoo aa gaya!|Box khula, naya stack nikla. Bill bhi magic se hi bharoge?
Dangal|Ek aur round, Papa?|Beta, is baar training ka kharcha khud de.
Sholay|Arre o Samba, kitna inaam hai?|Inaam baad mein. Pehle board se aur hazaar nikaal.
Chennai Express|Gaadi phir station pe aa gayi.|Board Junction. Yahan bhai ka permanent halt hai.
Golmaal Returns|Phir se aap?|Board kholne waale ne ab naam poochhna chhod diya.
Phir Hera Pheri|Pachees din mein paisa double.|Idhar toh board ka bill pachees minute mein double ho gaya.
Housefull|Ek aur ke liye jagah hai?|Seat pe nahi. Buy-in column mein.
Coolie No. 1|Samaan kidhar rakhun, sahib?|Seedha board ke paas rakh. Waise bhi aana jaana laga hai.
Agneepath|Poora naam bol.|Naam chhod. Board pe mera running account dekh.
Krrish 3|Ab kaunsi power chahiye?|Ek aur stack. Aur pichhli entry delete karne ki power.
Bhool Bhulaiyaa 2|Phir se darwaaza khola kisne?|Manjulika bhi boli, box ka hinge toh oil karwa do.
Jolly LLB|Milord, ek aur mauka.|Court ne fees leke hazaar chips aur de diye.
Jab We Met|Main wapas aa gayi!|Board bola, ab toh toothbrush bhi yahin rakh lo.
`);

  pool('winner', 'bollywood', `
Mr. India|Mogambo khush hua!|Baaki sab financially dukhi hue.
Don|Don ko harana mushkil hi nahi…|Mehenga bhi hai. Aaj sabko alag alag invoice mila.
Deewaar|Aaj mere paas bangla hai, gaadi hai…|Haan bhai, lekin usmein se kuch mere buy-in se aaya hai.
Raees|Koi dhandha chhota nahi hota.|Khaaskar jab har Friday customers khud paise leke ghar aayein.
Om Shanti Om|Itni shiddat se maine chips ko paane ki koshish ki…|Ki poori table ne ek ek karke khud de diye.
Singham|Payment ki awaaz sunni hai?|Ab bhai phone ko speaker se jod ke baitha hai.
Don 2|Dikh kyun nahi raha hoon?|Itna bada stack hai, ab video call pe baat karni padegi.
Kaho Naa... Pyaar Hai|Kaho naa, kaun jeeta?|Humne sun liya bhai. Ab lift wale ko bhi batayega?
Dangal|Gold toh gold hota hai.|Plastic ki chips ka tha. Speech Olympics waali de raha hai.
Chak De! India|Mujhe sirf ek naam sunai de raha hai.|Sab payment karte waqt iska UPI naam verify kar rahe hain.
Bajirao Mastani|Bajirao ne mohabbat ki hai.|Paison se. Aur aaj toh dono taraf se thi.
Gadar|Hindustan zindabad tha…|Ek hand pump kya, bhai poora ATM ukhaad ke le gaya.
Sultan|Koi tumhe tab tak nahi hara sakta…|Jab tak tum cash out karke ghar nikal jao.
Kaalia|Hum jahaan khade hote hain…|Wahin se payment ki line shuru hoti hai.
3 Idiots|Success jhak maarke peeche aayegi.|Aayi. Saath mein chhe log transaction ID leke bhi aaye.
`);

  pool('last', 'bollywood', `
Phir Hera Pheri|Paisa hi paisa hoga!|Hua bhi… baaki sabke paas.
Devdas|Kaun kambakht bardaasht karne ko peeta hai?|Hum toh apna bank balance bhoolne ke liye peete hain.
Sholay|Yeh sannata kyun hai, bhai?|Sponsor ko abhi abhi pata chala ki sponsor woh hai.
Anand|Zindagi badi honi chahiye.|Loss ko yeh dialogue kisne suna diya?
Mughal-e-Azam|Salim, tumhe marne nahi denge.|Agli game ka sponsor itni mushkil se mila hai.
Dil To Pagal Hai|Naam toh suna hoga.|Haan, sabke bank statement mein credit ke neeche.
Hera Pheri|Mera toh itna life kharaab ho gaya…|Ki ab khud ki payment pe scratch card bhi tasalli deta hai.
Border|Mission khatam, ab ghar chalein?|Ghar wapas jaane ka kiraya group ne alag se collect kiya.
Dilwale Dulhania Le Jayenge|Bade bade shehron mein…|Itna bada loss chhoti si baat nahi hoti, Senorita.
Gangs of Wasseypur|Sabka badla lega re tera…|Filhaal sabka bill bhar diya. Badla pending hai.
Bhagam Bhag|Yeh sab hua kaise?|Replay dekhne ke liye bhi subscription bhar diya hai.
Om Shanti Om|Aaj ki shaam kiske naam?|Naam aapka hai. Rakam sabmein baant di hai.
Veer-Zaara|Itne saal intezaar kiya…|Aur apne hi chips se milne ke liye ab agla mahina wait karo.
Ghayal|Ab aur kya dekhna baaki hai?|Bank statement kholo. Background music apne aap aa jayega.
Bade Miyan Chote Miyan|Bade miyan toh bade miyan…|Baaki losses dekhe, phir aapka dekha. Zoom out karna pada.
`);

  pool('second', 'bollywood', `
Jo Jeeta Wohi Sikandar|Aur jo doosra aaya?|Woh abhi tak calculator pe check kar raha hai ki food hataaya tha na?
3 Idiots|Dost first aa jaaye toh…|Profit dekh ke hansi aayi. Uska profit dekh ke chali gayi.
Chak De! India|Mujhe silver nahi chahiye.|Theek hai. Paise toh le lega na?
Dangal|Silver jeetne ki bhi khushi hoti hai.|Papa aaye hain. Jaldi se result minimize kar.
Kuch Kuch Hota Hai|Rahul, tum nahi samjhoge.|Profit mein hoon phir bhi uski crown kyun chubh rahi hai?
Sholay|Do aadmi the, Sardar.|Ek ke sir pe crown tha. Doosra keh raha tha bas ek hand aur.
Dilwale Dulhania Le Jayenge|Palat… palat…|Leaderboard refresh kiya. Dono naam wahi ke wahi rahe.
Kabhi Haan Kabhi Naa|Main hero hoon na?|Haan, bas film ka naam winner ke naam pe hai.
Student of the Year|Trophy kiski hai?|Bhai ne runner-up certificate ko frame mein thoda upar laga diya.
Race|Race abhi khatam nahi hui!|Ho gayi hai. Dealer ne chadar bhi fold kar di.
Baazigar|Thoda sa gap tha.|Itna hi tha toh ghar jaate waqt bhi baar baar kyun gina?
Chhichhore|Result kuch bhi ho…|Family group mein photo aisi daali hai jaise trophy share hui ho.
Dil To Pagal Hai|Mera number kab aayega?|Haan, ek banda aaj bhi isse aage nikal gaya.
Zindagi Na Milegi Dobara|Dobara milegi kya?|Zindagi nahi. Sirf woh second-last hand maang raha hai.
Dil Chahta Hai|Hum dono best friends hain.|Payment receive hote hi winner ko mute se hata dega.
`);

  pool('third', 'bollywood', `
3 Idiots|Teesra kaun hai?|Jo medal ke saath bill ki photo bhi family group pe bhej raha hai.
Amar Akbar Anthony|Teen log frame mein chahiye.|Door mat khade ho, warna winner tujhe crop kar dega.
Sholay|Teen aur itna sa medal?|Sardar, pehle do gold aur silver le gaye.
Dhamaal|Dus crore kahaan hain?|Pehle do ne liye. Tere liye parking validate karwa di.
Lagaan|Ek run se bach gaye!|Podium ki boundary pe pair check kar lo.
Munna Bhai M.B.B.S.|Circuit, apna bhi naam aaya kya?|Haan bhai. Scroll mat kar, yahin podium khatam hota hai.
Kabhi Khushi Kabhie Gham|Welcome to the top three.|Ab bas seedhiyan ek aur chadhni thi. Lift bandh thi.
Chup Chup Ke|Itni chup kyun hai?|Bhai bronze ko gold filter laga raha hai.
Gully Boy|Asli hip hop yahan hai.|Do logon ko side deke hi entry mil paayi.
Satte Pe Satta|Kitne bhai aage hain?|Bas do. Baaki sabko “chhotu” bolna shuru kar diya.
Queen|Main akeli hi kaafi hoon.|Podium ki selfie mein dono ko hata diya.
Deewaar|Pehle uska sign leke aao.|First aur second ke autograph le liye, ab medal uthao.
Taare Zameen Par|Har bachcha special hai.|Lekin badge top teen ko hi mila, principal sir.
Jab We Met|Train chhootne waali thi!|Podium ke last dabbe mein ek jagah mil gayi.
Andaz Apna Apna|Teja main hoon.|Mark idhar hai. Bronze ka hai, dhyaan se dekh.
`);
  pool('even', 'bollywood', `
3 Idiots|All is well.|Bas chaar ghante ki zindagi wapas chahiye.
Hera Pheri|Ismein mera kya fayda?|Calculator ne pehli baar seedha jawaab diya. Zero.
Golmaal|Yeh kya golmaal hai?|Paisa itna ghooma ki chakkar kha ke ghar hi aa gaya.
Drishyam|Koi saboot hai ki main khela tha?|Statement dikha do. Court khud bari kar dega.
Zindagi Na Milegi Dobara|Yeh raat dobara nahi milegi.|Paise toh saare mil gaye. Raat ka refund kidhar hai?
Munna Bhai M.B.B.S.|Patient ab stable hai.|Itni der se graph seedha hai, doctor pulse bhi check kar lo.
PK|Ee gola pe paisa nahi chalta kya?|Chala tha. Gol chakkar maarke wapas aa gaya.
Andaz Apna Apna|Aap purush hi nahi…|Aap toh balance sheet ke equal sign hain.
Deewaar|Main aaj bhi phenke hue paise…|Gine toh pata chala apne hi the. Utha liye.
Jab We Met|Hum kahaan aa gaye?|Jahaan se nikle the. TC ko bas time ka fine dena hai.
Don 2|Don laut aaya.|Ek ek paisa bhi saath laaya. Doosron ka ek bhi nahi.
Kahaani|Itna bada twist?|End mein pata chala poori raat ka bank statement blank tha.
Swades|Ghar wapas aa gaye.|Chips ko thoda foreign exposure mil gaya.
Welcome|Miracle, miracle!|Itne decisions ke baad bhi paisa bach gaya. Science haar gayi.
Dil Chahta Hai|Har saal yahin milenge.|Iss return pe toh savings account bhi Goa pahunch jayega.
`);

  pool('win', 'bollywood', `
Om Shanti Om|Picture abhi baaki hai mere dost.|Abhi toh sirf parking ka paisa nikla hai.
Hera Pheri|Raju, kitna paisa hai?|Itna ki calculator landscape mode mein daalne ki zaroorat nahi.
Dilwale Dulhania Le Jayenge|Bade shehar, chhota profit.|Senorita, service charge laga toh wapas minus mein hain.
Khosla Ka Ghosla!|Zameen apni ho gayi?|Haan, itne mein flowerpot bhar ki mil jayegi.
Guru|Aaj se apna business hai.|Visiting card chhapwaaya toh profit khatam ho jayega.
Jab We Met|Aaj main khush hoon.|Decimal ke baad ke do digits ne izzat rakh li.
Rockstar|Ab toh autograph de de.|Pen tu laana. Profit se sirf refill aayegi.
Chennai Express|Don’t underestimate the power…|Chhota profit bhi family group pe bada font lagake bhej sakte hain.
Bunty Aur Babli|Ek chhota sa kaam tha.|Paise nikaalne gaye the, bank ne bola minimum withdrawal se kam hai.
Dabangg|Swagat nahi karoge hamara?|Ek rupaye ka bhi credit aaye toh entry slow motion mein hoti hai.
Hungama|Itni khushi kis baat ki hai?|Bhai ke phone ne pehli baar “received” bola hai.
Queen|Thank you, meri life badal gayi.|Ab pani puri mein extra sukhi puri ka risk le sakte hain.
Taxi No. 9211|Bhaiya, kitna hua?|Meter dekh ke profit ne bola “main yahin utar jaaunga.”
Special 26|Raid mein kya mila?|Do sikke aur ek unnecessarily confident press conference.
Chupke Chupke|Kisi ko pata bhi nahi chala.|Profit itna shaant tha ki notification ne bhi vibrate nahi kiya.
`);

  pool('loss', 'bollywood', `
Dilwale Dulhania Le Jayenge|Ja Simran, jee le apni zindagi.|Mere chips ko bhi saath le jaane ki kya zaroorat thi?
Sholay|Jo darr gaya, samjho…|Bach gaya. Jo call kar gaya, woh ab payment kar raha hai.
Dabangg|Thappad se darr nahi lagta, sahib.|Ab toh sirf phone ke “ding” se lagta hai.
Devdas|Paro, darwaaza khol do.|Wallet khola tha. Uske baad se himmat nahi hui.
Baazigar|Bank ka dark mode on kiya?|Theme dark hai, par amount phir bhi laal dikh raha hai.
Gangs of Wasseypur|Tumse na ho payega.|Bank ne transaction approve karke dialogue galat saabit kar diya.
Veer-Zaara|Sarhad ke uss paar kya hai?|Mera paisa. Dono ko milaane ke liye vakil chahiye.
Kabhi Khushi Kabhie Gham|Kabhi credit, kabhi debit.|Aaj credit waala scene censor board ne kaat diya.
Lage Raho Munna Bhai|Gandhigiri karni hai?|Ek stack le gaye toh bhai ne doosra bhi aage kar diya.
Bhool Bhulaiyaa|Kaun hai jo raat ko rota hai?|Manjulika nahi, bhai ka budgeting app hai.
Bheja Fry|Dinner ke baad kya plan hai?|Seedha ghar jaake kharcha “groceries” mein daalna hai.
Tamasha|Yeh meri kahaani nahi hai.|UPI ID tumhari hai. Ab director se baat kar lo.
Chak De! India|Yeh sattar minute…|Overtime ka paisa milna tha, dena pad gaya.
Jolly LLB|Objection, milord!|Court ne bola pehle amount transfer karo, emotional appeal baad mein.
Bhagam Bhag|Kisne bola tha khelne ko?|“Bas baith, maza aayega” waale dost ko group mein tag karo.
`);

  pool('bust', 'bollywood', `
Sholay|Ab tera kya hoga, Kaalia?|Bhai, pehle hazaar chips udhaar toh de.
Mr. India|Laal chashma laao.|Chips invisible nahi hui hain. Sach mein chali gayi hain.
Hera Pheri|Khali dabba kisne diya?|Bhai, bhar ke diya tha. CCTV dekh le.
Deewaar|Mere paas kursi hai.|Woh bhi host ki hai. Jaate waqt yahin rakhna.
Koi... Mil Gaya|Jadoo, kahaan ho tum?|Table pe itni jagah hai ki spaceship aaraam se land kar sakta hai.
Dhoom 2|Kya safai se kaam kiya hai!|Ek chip tak nahi chhodi. Housekeeping impressed hai.
Ghajini|Photo kyun kheench raha hai?|Kal yaad rahe ki yahaan kabhi stack hua karta tha.
Drishyam 2|Yahaan khudai karni padegi.|Tablecloth ke neeche bhi dekh liya. Zero hi hai.
Welcome|Bhai, yeh painting hai?|Haan. Title hai “Safed mez par yaadon ka stack”.
Golmaal 3|Aage kya hai?|Khaali jagah. Peechhe kya hai? Payment ki line.
PK|Remote mil gaya, chips kahaan hain?|Doosre gole pe check kar liya. Wahaan bhi zero.
Talaash|Case band kar dein, sir?|Haan. Sofa ke neeche waali chip bhi kisi aur ki thi.
Dil Chahta Hai|Aaj kuch alag karte hain.|Pehli baar cash-out ke liye ungli tak nahi hilaani padi.
Bhootnath|Ab sirf rooh bachi hai.|Stack ki aatma abhi bhi uss khaali coaster ke paas bhatakti hai.
Tumbbad|Khazana kidhar hai?|Hastar ko bhi yahan se khaali haath lautna pada.
`);

  pool('table', 'bollywood', `
Sholay|Basanti, zara dhyaan se!|Har hand ka podcast cash out ke baad record karenge.
Andaz Apna Apna|Crime Master Gogo naam hai mera.|Aankhen nahi, chips gino. Ghar bhi jaana hai.
Jab We Met|Main apni favourite hoon.|Table se second opinion maang ke mood mat kharaab karna.
3 Idiots|Jahaanpanah, tussi great ho.|Strategy samjhaate waqt cards seedhe pakad lo pehle.
Hera Pheri|Yeh kya ho raha hai, Baburao?|Wahi jo har Friday hota hai. Maths ke naam pe emotions.
Dil Chahta Hai|Hum ek hand aur khelenge.|Iss dialogue ke teen sequels breakfast se pehle aa chuke hain.
Don|Naam toh yaad rahega?|Haan. Har baar “Who’s playing?” pe pehla thumbs-up isi ka hai.
Dangal|Coach saab, bas karo.|Theory ki class kal rakh lo. Aaj dealer ko ghar jaana hai.
Bhool Bhulaiyaa|Darwaaza mat kholna!|Bahar subah ho gayi hai. Andar sabko lag raha hai abhi baarah baje hain.
Munna Bhai M.B.B.S.|Bhai, tension nahi lene ka.|Yeh bolte waqt pair table ke neeche drum solo kar rahe the.
Om Shanti Om|Rehearsal toh kar lete.|“Mujhe farak nahi padta” bolke chauthi baar result check kiya.
Welcome|Majnu bhai, kya banaya hai?|Table ka seating plan tha. Tumne uspe bhi odds likh diye.
Zindagi Na Milegi Dobara|Darr ke aage kya hai?|Ek notification. “Next Friday kaun aa raha hai?”
Kahaani|Interval ke baad milte hain.|Bhai, tu snacks lene gaya tha. Poora plot badal gaya.
Chak De! India|Team mein ek hi gunda ho sakta hai.|Aur woh hai jisne subah ke chhe baje ka alarm lagaya hai.
`);

  function personalize(roast, players, lenders) {
    if (roast.id !== 'multi-bollywood-0') return roast;
    return {...roast, joke: roast.joke.replace('{players}', players).replace('{lenders}', lenders)};
  }

  function categories(game, player, scores) {
    const net = player.pokerPlusLoanAdjustedCents;
    const loans = game.loans.filter(l => l.toId === player.id);
    const lenders = new Set(loans.map(l => l.fromId));
    const rank = 1 + scores.filter(s => s > net).length;
    const choices = [];
    if (loans.length && net < 0) choices.push('borrowLoss');
    if (lenders.size > 1) choices.push('multi');
    if (loans.length > 1) choices.push('repeat');
    if (player.loanLentChips && net < 0) choices.push('lendLoss');
    if (loans.length && net > 0) choices.push('borrowWin');
    if (net > 0 && rank === 1) choices.push('winner');
    if (net < 0 && net === Math.min(...scores)) choices.push('last');
    if (player.loanLentChips) choices.push('lender');
    if (game.buyins.filter(b => b.playerId === player.id).length > 1) choices.push('board');
    if (!player.endChips && (player.buyinChips || loans.length)) choices.push('bust');
    if (net > 0 && rank === 2) choices.push('second');
    if (net > 0 && rank === 3) choices.push('third');
    choices.push(net > 0 ? 'win' : net < 0 ? 'loss' : 'even', 'table');
    return choices;
  }

  // No randomness during rendering. The game ID fixes the draw for everyone,
  // including viewers. Only a shuffle or a new game advances the deck.
  function pick(game, ledger) {
    const trail = Array.isArray(game.roastTrail) ? game.roastTrail : [];
    const recent = new Map(trail.map((id, i) => [id, i]));
    const used = new Set();
    const scores = ledger.list.map(p => p.pokerPlusLoanAdjustedCents);
    // Keep Mixed as the original bilingual deck so saved reports do not change.
    const mode = game.roastLanguage || 'mixed';
    const eligible = bank.filter(r => mode === 'mixed' ? !r.film : r.language === mode);
    const films = new Set();
    const sorted = ledger.list.slice().sort((a, b) => b.pokerPlusLoanAdjustedCents - a.pokerPlusLoanAdjustedCents);
    return sorted.map(p => {
      const groups = categories(game, p, scores);
      const seed = game.id + '/' + p.id + '/' + (game.roastRound || 0);
      let hash = 0;
      for (const ch of seed) hash = (Math.imul(hash, 31) + ch.charCodeAt(0)) >>> 0;
      const options = eligible.filter(r => groups.includes(r.category) && !used.has(r.id));
      // Prefer an unused situation-specific joke. If a category runs low,
      // rotate through the oldest lines before repeating a recent one.
      const score = r => {
        const age = recent.get(r.id);
        const priority = groups.indexOf(r.category);
        const favourite = ['borrowLoss-en-0', 'lendLoss-en-0', 'repeat-hi-0'].includes(r.id);
        let draw = hash;
        for (const ch of r.id) draw = Math.imul(draw ^ ch.charCodeAt(0), 16777619);
        const jitter = (Math.imul(draw ^ (draw >>> 16), 2246822519) >>> 0) / 4294967296;
        const cooldown = age === undefined ? 0 : age < (game.lastRoastCount || 0) ? 100 : 2 + 5 / (age + 1);
        const variety = films.has(r.film) ? 0.65 : 0;
        const highlight = r.id === 'multi-bollywood-0' && age === undefined ? -2 : 0;
        return cooldown + priority * 0.6 + variety + highlight + (favourite && age === undefined ? -1 : jitter);
      };
      let choice, best = Infinity;
      for (const r of options) {
        const weight = score(r);
        if (weight < best) { choice = r; best = weight; }
      }
      if (!choice) return null;
      used.add(choice.id);
      if (choice.film) films.add(choice.film);
      const lenders = new Set(game.loans.filter(l => l.toId === p.id).map(l => l.fromId));
      return { player: p, roast: personalize(choice, scores.length, lenders.size) };
    }).filter(Boolean);
  }

  function advance(game, report) {
    const latest = report.map(row => row.roast.id);
    const past = Array.isArray(game.roastTrail) ? game.roastTrail : [];
    return {
      roastTrail: [...new Set([...latest, ...past])].slice(0, bank.length),
      lastRoastCount: latest.length || game.lastRoastCount || 0,
      roastRound: (Number(game.roastRound) || 0) + 1,
      roastLanguage: game.roastLanguage || 'mixed'
    };
  }

  globalThis.PokerRoasts = { bank, pick, advance, personalize };
})();
