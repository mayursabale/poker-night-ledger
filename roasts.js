// Append new lines to a pool to keep existing roast IDs stable.
// Each line has an emoji, a title, and a punchline.
(() => {
  'use strict';
  const bank = [];
  function pool(category, language, lines) {
    lines.trim().split('\n').forEach((line, index) => {
      const [title, joke] = line.split('|');
      bank.push({id: category + '-' + language + '-' + index, category, language, title, joke});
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
    const eligible = bank.filter(r => !['en', 'hi'].includes(game.roastLanguage) || r.language === game.roastLanguage);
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
        return cooldown + priority * 0.6 + (favourite && age === undefined ? -1 : jitter);
      };
      let choice, best = Infinity;
      for (const r of options) {
        const weight = score(r);
        if (weight < best) { choice = r; best = weight; }
      }
      if (!choice) return null;
      used.add(choice.id);
      return { player: p, roast: choice };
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

  globalThis.PokerRoasts = { bank, pick, advance };
})();
