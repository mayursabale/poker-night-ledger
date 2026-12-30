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

  // One short, recognisable setup and several original poker replies.
  // Keep each key stable. A table reply works for any seat, even a ten-way tie.
  function dialogues(language, text) {
    for (const block of text.trim().split('\n\n')) {
      const [header, ...replies] = block.split('\n');
      const [key, film, title] = header.split('|');
      for (const line of replies) {
        const [category, joke] = line.split('|');
        bank.push({id: 'dialogue-' + key + '-' + category, category, language, film, title, joke});
      }
    }
  }

  dialogues('ott', `
binod|Panchayat|Dekh raha hai Binod?
repeat|“Last baar” bolke phir haath aage kar diya. Ab toh lender bhi aankh bandh karke dene laga hai.
lender|Chips maangne wale sab “bhaiya” bolte hain. Wapas maango toh “kaun bhaiya?”
second|Paisa dono ko mila, par DP sirf ek ki badal rahi hai.
table|Khud ki baari aate hi network gaya. Doosron ka hisaab 5G pe chal raha hai.

beizzati|Panchayat|Gajab beizzati hai yaar!
last|Sabne thank you bola. Pehli baar samajh aaya ki party meri thi.
lendLoss|Pehle chips diye. Ab usi bande ko UPI PIN daal ke paisa bhi dena hai.
bust|Cash out pe mera naam aaya. Kisi ne ginna bhi zaroori nahi samjha.
table|Strategy samjha raha tha. Kisi ne beech mein pichhle mahine ka screenshot bhej diya.

sachiv|TVF Pitchers|Tu beer hai.
multi|Har dost se thoda thoda liya. Ab sabko apna pint wapas chahiye.
board|Har baar board khulta hai aur bhai bolta hai, ek aur thandi waali.
even|Jhaag bahut tha. Glass mein paisa utna hi raha.
table|Toh baar baar chips ke saath kyun aa raha hai, ab samajh aaya.

maza|Mirzapur|Shuru majboori mein kiye the, ab maza aa raha hai.
borrowWin|Pehli baar loan liya tha bachne ke liye. Ab toh business model mil gaya.
repeat|Pehle poochhta tha “de sakta hai?” Ab poochhta hai “kitne bache hain tere paas?”
win|Profit ki pehli notification kya aayi, bhai ne office ka laptop band kar diya.
table|Pehle “rules samjha do” bol raha tha. Ab dealer ki galtiyaan nikaal raha hai.

gaddi|Mirzapur|Gaddi pe chahe hum rahein ya Munna, niyam same hoga.
winner|Kursi plastic ki thi. Uthte waqt chaar logon se payment lekar utha.
second|Gaddi ki baat sunke khada ho gaya. Bhai, tumhare liye bagal mein stool hai.
lender|Kursi jiske paas bhi ho, uske neeche ka loan isi ne pass kiya hai.
table|Pehle uth ke dikhao. Neeche kisi ki paanch sau ki chip dabi hai.

chacha|Mirzapur|Chacha, rest kariye, warna rest in peace ho jayenge.
loss|Calculator bhi bol raha hai, dobara ginne se sign nahi badlega.
board|Box kholne wale chacha ne bola, pehle tum rest karo.
third|Teesre number pe ho. Ab aur kheloge toh medal bhi EMI pe jayega.
table|Subah ke teen baje nayi strategy soojhi hai. Isko paani do, cards nahi.

bawaal|Mirzapur|Padhai likhai karo, IAS-YAS bano…
winner|Collector toh ban hi gaya. Aaj sabse paise collect kar raha hai.
borrowLoss|Pehle economics ki supplementary clear karo. Wahi loan se fees bhi bharni hai.
win|Pehli salary samajh ke mummy ko screenshot bhej diya.
table|Syllabus mein probability thi. Bhai ne bas poker waala practical kiya.

amar|Mirzapur|Hum amar hain.
repeat|Stack kitni baar bhi khatam ho, “bhai thoda aur” bolke respawn ho jaate hain.
borrowWin|Jis bande ko sabne out samjha tha, ab wahi payment request bhej raha hai.
bust|Munna bhaiya, aap honge. Aapka stack toh do minute pehle chal basa.
table|Kal subah office waale attendance lenge toh pata chalega.

na-hoga|Gangs of Wasseypur|Tumse na ho payega.
loss|Bank bola, “Transfer ho gaya.” Bas wahi ek kaam tha jo ho paaya.
last|Taana samajh ke ignore kar diya. Woh toh free financial advice thi.
lendLoss|Poker mein nahi hua. Doston ko working capital dene mein distinction aaya.
table|Dealer ne sirf shuffle karne ko bola tha. Itna personal kyun ho gaye?

badla|Gangs of Wasseypur|Sabka badla lega re tera Faizal.
last|Badla agli baar lega. Filhaal sabka bill bhar diya hai.
winner|Pichhli baar ka hisaab yaad tha. Aaj interest bhi le gaya.
borrowWin|Faizal ka comeback tha. Producer woh dost tha jisne chips diye.
table|Pehle naam ke aage “paid” laga de, phir revenge plan karenge.

permission|Gangs of Wasseypur|Permission leni chahiye thi na?
repeat|Pehli baar poochha tha. Ab toh seedha stack ki taraf haath badh raha hai.
lender|Principal diya tha. Uske saath meri neend kaun le gaya?
board|Board se phir chips lene se pehle ghar ka budget toh poochh leta.
table|Group mein meri photo daal, lekin balance waala column crop kar.

cinema|Gangs of Wasseypur|Jab tak iss desh mein cinema hai…
bust|Hero waali entry, interval se pehle exit, end credits mein zero.
third|Poster pe teen log hain. Fees dekh ke pata chalta hai lead kaun tha.
loss|Slow motion mein chips daalne se scene achha bana. Result wahi raha.
table|Har baar cards kholne se pehle itna pause kyun lete ho, Bachchan saab?

risk|Scam 1992|Risk hai toh ishq hai.
borrowLoss|Ishq tumhara tha. Risk uss dost ka tha jisne chips diye.
winner|Ab sabko lecture milega. Kal tak yahi banda probabilities Google karta tha.
even|Risk poora liya. Ishq ne “let’s just be friends” bol diya.
table|Raat ko ishq. Subah bank statement dekh ke arranged marriage.

shani|Scam 1992|Jeb mein money ho na, toh kundli mein Shani…
win|Profit aate hi pandit ji ki appointment cancel kar di.
lendLoss|Money doosre ki jeb mein hai. Shani apne paas reh gaya.
bust|Ab sirf kundli bachi hai. Usmein bhi agla Friday kharaab hai.
table|Cards baantne hain ya pehle sabki janam patri mila lein?

market|Mirzapur|Yeh bhi theek hai.
board|Board ko is investor ki philosophy bahut pasand aayi hai.
second|Return zabardast hai. Bas ek doosra fund thoda zyada chal gaya.
multi|Portfolio mein itne lender hain ki ab annual general meeting karni padegi.
table|Chips khud ki ho toh yehi banda fixed deposit recommend karta hai.

bhagwan|Sacred Games|Kabhi kabhi lagta hai apun hi bhagwan hai.
winner|Aaj poore table ne chadhawa bhi chadha diya.
loss|Phir river aaya aur mandir ke bahar chappal bhi nahi mili.
borrowWin|Bhagwan ko bhi aaj ek bhakt se working capital chahiye tha.
table|Cards dekhne ke baad bhi odds bagal wale se poochh raha hai.

pachis|Sacred Games|Pachchees din hain tumhare paas.
borrowLoss|Bhai ne payment request ko web series samajh liya. Season khatam hone pe dega.
lender|Itna time kisne diya? Maine toh bola tha ghar pahunch ke kar dena.
repeat|Pachchees din ka credit tha. Pachchees minute mein limit khatam.
table|Itne din nahi hain bhai. Call karna hai ya fold?

balidaan|Sacred Games|Balidaan dena hoga.
last|Ek bande ne itna seriously le liya ki baaki sab bach gaye.
lendLoss|Loan bhi diya aur khud loss bhi liya. Guruji ne sirf ek cheez maangi thi.
third|Podium pe aane ke liye neend gayi. Medal sirf emoji ka mila.
table|Kal ki subah toh de hi di. Ab kya phone ka charger bhi chahiye?

minimum|The Family Man|Don’t be a minimum guy.
win|Profit dekh ke manager ne phir wohi training video bhej diya.
even|Performance review mein likha hai “exactly met starting balance”.
board|Minimum buy-in se shuru kiya tha. Ab board se package revise karwa raha hai.
table|Chips ginne ko diya toh bola, “Iske liye alag se hiring karo.”

jeetu|Kota Factory|Tu phodega!
bust|Jeetu bhaiya, stack phod diya. Ab ghar pe kya bolun?
second|Itne achhe marks pe bhi ghar se phone aaya, “First kaun aaya?”
even|Mock test samajh ke khela tha. Marks aur fees dono wapas mil gaye.
table|Syllabus mein sirf teen cheezein thi. Call, raise, fold. Phir bhi doubt session chalu hai.
`);
  dialogues('bollywood', `
kitne|Sholay|Kitne aadmi the?
multi|“{players}, Sardar.” “Udhaar kitnon se liya?” “{lenders} se.” “Aur agla?” “Ab bas aapka bharosa hai, Sardar.”
repeat|“Ginne ka time nahi mila, Sardar. Har baar wohi banda phir se aa gaya.”
last|“{players}, Sardar.” “Aur sponsor?” “Ek hi kaafi tha.”
table|“{players}, Sardar.” “Toh pizza ke {players} alag hisaab kyun bheje hain?”

kaalia|Sholay|Ab tera kya hoga, Kaalia?
bust|Bhai, pehle hazaar chips udhaar toh de.
borrowLoss|Pehle lender ka call utha. Gabbar hold pe hai.
second|Bas ek haath aur chahiye tha, Sardar. Sab log jootey pehen ke nikal gaye.
table|Kab se “soch raha hoon” bol raha hai. Baaki logon ka kya hoga?

sannata|Sholay|Itna sannata kyun hai, bhai?
last|Sponsor ko abhi abhi pata chala ki sponsor woh hai.
winner|Payment ki awaaz sunne ke liye bhai ne fan bhi bandh karwa diya.
even|Zero ka screenshot dekh ke family group mein kisi ko samajh nahi aaya kya reply karein.
table|Bill aaya hai. Poker face ab sabka perfect hai.

haath|Sholay|Yeh haath mujhe de de, Thakur!
lender|Haath ka kya karoge? Isi se toh loan pass ho rahe hain.
lendLoss|Ek haath se loan diya. Doosre se apni payment kar di.
repeat|“Haath nahi, usmein jo green chips hain bas woh de de.”
table|Cards ke liye bola tha. Isne handshake karke good game bol diya.

insaafi|Sholay|Bahut na-insaafi hai!
lendLoss|Chips bhi meri, haar bhi meri, profit tera?
third|Trophy ka size same tha jab tak winner ne apna emoji zoom nahi kiya tha.
loss|Chips jaate waqt koi nahi bola. Ek samosa extra liya toh sab ginne lage.
table|Dealer badal gaya. Kismat badalne ka option kidhar hai?

mogambo|Mr. India|Mogambo khush hua!
winner|Baaki sab financially dukhi hue.
borrowWin|Loan waale ko principal mil gaya. Smile saari borrower le gaya.
win|Pehle profit ka screenshot bheja. Ab sabse poochh raha hai ki caption kya daalun.
table|Chai aa gayi. Isse zyada khushi ab tak kisi hand ne nahi di.

maa|Deewaar|Mere paas maa hai.
borrowLoss|Kyunki chips aur paise toh dono khatam ho gaye.
bust|Maa ne bola tha jaldi aana. Zero stack ne baat rakh li.
second|Uske paas crown hai. Mere paas mummy ka “mere liye tu hi first hai” waala message hai.
table|Unko bolna meeting lambi chal rahi hai. Peechhe se “all in” chillana band karo.

bungla|Deewaar|Aaj mere paas buildingein hain, property hai, bank balance hai…
winner|Bhai, usmein se thoda sa mera buy-in bhi hai. Balcony pe naam likhwa dena.
win|Bas bank balance ka screenshot bahut zoom karke dekhna padega.
lender|Aur ek diary hai. Aaj kis kis ko kitne diye, woh sabse upar hai.
table|Ek extra phone charger bhi hai kya? Payment karni hai.

baazigar|Baazigar|Haar ke jeetne wale ko Baazigar kehte hain.
borrowWin|Aur doston ke paise se jeetne wale ko kamina.
loss|Dialogue ka pehla half ho gaya. Ab doosre half ki release date bata.
second|Bhai ne second aake khud ko moral winner declare kar diya.
table|Har baar showdown pe dialogue shuru kar deta hai. Pehle cards dikha.

tareekh|Damini|Tareekh pe tareekh!
repeat|Yahan udhaar pe udhaar mil raha hai. Repayment ki hearing kab hai?
lender|Friday bola tha. Saal bhi likhwa lena chahiye tha.
borrowLoss|Milord, mera client QR code scan karne ke liye teen hafte aur maangta hai.
table|“Agla hand last hai” waala case ab Supreme Court mein hai.

utha|Hera Pheri|Utha le re baba, utha le!
borrowLoss|Mere ko nahi, mera loan utha le.
last|Bhagwan ne sun liya. Poora stack utha liya.
bust|Table pe uthaane ke liye ab sirf apna glass bacha hai.
table|Host apni chadar ke liye bol raha hai. Raat ke chaar baj gaye hain.

style|Hera Pheri|Yeh Baburao ka style hai!
lendLoss|Pehle loan approve karo, phir khud balance dekh ke ro.
board|Naya stack liya. Purani receipt ko coaster bana diya.
even|Chips ko poori raat ghumaya aur subah ussi address pe chhod diya.
table|Chashma sar pe rakh ke das minute se table ke neeche dhoondh raha hai.

scheme|Phir Hera Pheri|Zor zor se bolke sabko scheme bata de!
board|Board ka bill toh pachchees minute mein double ho gaya.
repeat|Pehla loan abhi pending tha. Doosra lekar outstanding double kar diya.
borrowWin|Lender ko scheme samajh aayi tab tak Raju profit leke nikal gaya.
table|Raju, tu pehle pizza ke paise toh wapas kar.

paisa|Phir Hera Pheri|Paisa hi paisa hoga!
last|Hua bhi… baaki sabke paas.
winner|Bhai ne sirf pehla slide dikhaya tha. “Aap sabka paisa mere paas” doosre pe tha.
multi|Sabse thoda thoda liya. Scheme mein investors zyada hain, director ek.
table|Cash out ke waqt sab “change hai kya” kyun poochh rahe hain phir?

control|Welcome|Control, Uday, control.
repeat|Dost ne bas chips count karne ke liye haath uthaya. Isko laga phir de raha hai.
loss|UPI ke remarks mein jo likha hai, bhejne se pehle hata de.
winner|Itna mat muskura, bill aaya toh sab teri taraf dekhenge.
table|Kisi ne “ek aur hand” nahi bola. Tu khud hi dono taraf se baat kar raha hai.

miracle|Welcome|Aloo le lo, kanda le lo!
even|Puri raat dukaan khuli rakhi. Munafa zero. Uday bhai, kal se rate badhao.
borrowWin|Thela bhi udhaar ka tha. Aaj mandi se profit leke lauta hai.
third|Gold aur silver bik gaye. Bhai ke liye ek bronze kaanda bacha tha.
table|Yeh poker hai, mandi nahi. Har raise pe “thoda kam karo na” kyun bolta hai?

don|Don|Don ko pakadna mushkil hi nahin, namumkin hai.
borrowLoss|Udhaar dete waqt toh bilkul bagal mein baitha tha.
winner|Leaderboard pe bhi. Ab cab mein bhi. Payment aate hi nikal gaya.
second|Don ko pakadne mein sirf ek seat ki kami reh gayi.
table|Photo ke waqt mil jaata hai. Bartan uthaate waqt nahi.

palat|Dilwale Dulhania Le Jayenge|Palat… palat… palat!
second|Leaderboard refresh kiya. Dono naam wahi ke wahi rahe.
loss|Bank statement mein transaction reverse aise nahi hota, Raj.
lender|Chips chali gayi. Ek baar mudke dekh bhi nahi rahi hain.
table|Card palatne bola tha. Bhai poori chair ghuma ke baith gaya.

simran|Dilwale Dulhania Le Jayenge|Ja Simran ja, jee le apni zindagi.
lendLoss|Mere chips ko bhi itni azaadi dene ki kya zaroorat thi, Bauji?
loss|Paise ko jaane diya. Ab transaction history mein roz milenge.
winner|Bauji, jaane se pehle ek baar mere QR pe bhi nazar daal lo.
table|Darwaaze tak gaya tha. Kisi ne andar se cards shuffle kar diye. Wapas aa gaya.

allwell|3 Idiots|All is well.
even|Bas chaar ghante ki zindagi wapas chahiye.
last|Dil ko samjha diya. Ab bank ko kaun samjhayega?
win|Bhai ne profit dekha, phir fuel ka bill chhupa diya.
table|Dil pe haath rakhna tha. Isne stack pe rakh liya.
`);
  dialogues('bollywood', `
picture|Om Shanti Om|Picture abhi baaki hai mere dost.
win|Abhi toh sirf parking ka paisa nikla hai.
board|Interval mein popcorn lene gaya tha. Board se phir chips le aaya.
borrowLoss|Film khatam ho gayi. Ab end credits mein lenders ke naam aayenge.
table|Host ne lights on kar di. Isko lag raha hai interval hai.

kainaat|Om Shanti Om|Itni shiddat se maine tumhe paane ki koshish ki hai…
winner|Ki poori table ne ek ek karke apne chips de diye.
multi|Poori kainaat ne funding ki. Ab poori kainaat payment maang rahi hai.
third|Itni mehnat se bronze mila. Ab gold ke liye janam dobara lena padega?
table|Dealer ne bola, “Bhai, ek ace maangna tha. Speech kyun de raha hai?”

yaad|Om Shanti Om|Ek chutki sindoor ki keemat…
repeat|Ek chutki chips ki keemat tum kya jaano? Har baar doosri plate se lete ho.
lender|Jab se credit dena shuru kiya, ek ek chip ki keemat yaad hai.
win|Chutki bhar profit hai, lekin announcement shaadi waali hai.
table|Chutki bhar namkeen bola tha. Ab poora packet apni taraf kheench liya.

commitment|Wanted|Ek baar jo maine commitment kar di…
repeat|Uske baad “last baar” kitni baar bolun, woh meri marzi.
borrowLoss|Payment ka promise kar diya. Ab apni bhi nahi sun raha.
winner|“Aaj jaldi nikalunga” bolke sabka paisa bhi saath le gaya.
table|Raat ko barah baje ghar pahunchna tha. Kaunse din, woh fix nahi hua.

dosti|Maine Pyar Kiya|Dosti ka ek usool hai, madam.
lendLoss|No sorry, no thank you… lekin paise wapas kar.
lender|No paperwork, no collateral. Bas WhatsApp pe ek baar “haan liya” likh de.
multi|Har dost ko laga woh special hai. Phir sabne loan log dekha.
table|No cheating, no peeking. Phir chashme mein reflection kyun zoom kar raha hai?

thappad|Dabangg|Thappad se darr nahi lagta, sahib…
loss|Ab toh sirf phone ke “ding” se lagta hai.
last|Group mein “hisaab bhej raha hoon” se lagta hai.
borrowWin|Darr toh ab lender ki “profit sharing?” waali smile se lagta hai.
table|Dealer ke “tumne cards dikha diye the kya?” se lagta hai.

aayenge|Karan Arjun|Mere Karan Arjun aayenge.
lender|Mere chips bhi aayenge. Maa, tracking ID toh bhej do.
bust|Yahan toh ek chip laut aaye toh background music baj jaaye.
repeat|Do stack chale gaye. Teesre ke liye maa se nahi, phir dost se poochha.
table|Teen hand se do aces ka intezaar hai. Ab mandir ki ghanti hi baaki hai.

bikhra|Devdas|Kaun kambakht bardaasht karne ko peeta hai?
last|Hum toh apna bank balance bhoolne ke liye peete hain.
loss|Paani ka glass bhi do haath se pakad raha hai. Aaj sab kuch slip ho raha hai.
lendLoss|Pehle dosti ka ghoont, phir udhaar ka, upar se apna loss. Full tasting menu.
table|Bhai yeh jeera soda hai. Paro ko phone karne ki zaroorat nahi.

bade|Dilwale Dulhania Le Jayenge|Bade bade deshon mein aisi chhoti chhoti baatein…
loss|Senorita, dollar ko rupees mein convert karke dekho. Ab bolo chhoti baat.
win|Profit chhota hai, lekin ghar jaate jaate kahaani badi ho jayegi.
even|Itni chhoti baat ki decimal ke baad bhi kuch nahi dikh raha.
table|Baat chhoti thi. Explanation sunte sunte chips dobara gin liye.

pushpa|Amar Prem|Pushpa, I hate tears.
second|Doosre number pe bhi profit hai. Crown ki photo WhatsApp pe bhej denge.
last|Rona hai toh ro le. Face ID ko ek baar seedha dekh le pehle.
lendLoss|Rumal isko do. Jisko chips diye the woh toh hass raha hai.
table|Pyaaz kaatne ke liye bola tha. Tumne purani results file kyun khol li?

babu|Anand|Babumoshai, zindagi badi honi chahiye…
last|Loss ko yeh dialogue kisne suna diya?
win|Profit chhota hai, celebration ka guest list bada hai.
even|Raat lambi ho gayi. Balance ek inch bhi nahi badha.
table|Hand chhota rakho yaar. Baaki logon ki bhi zindagi hai.

sooraj|Kaalia|Hum jahaan khade hote hain, line wahin se shuru hoti hai.
winner|Sab haath mein phone leke khade hain. QR seedha pakad.
lender|Bhai ki kursi ke paas loan counter kab khul gaya?
third|Podium ki line iss taraf se shuru karo toh bhai first hai.
table|Sab pizza ke liye khade the. Isko laga autograph chahiye.

naam|Dil To Pagal Hai|Rahul, naam toh suna hoga.
last|Haan, sabke bank statement mein credit ke neeche.
win|Haan bhai. UPI pe naam verify kar rahe hain. Apni biography mat suna.
multi|Naam sabko pata hai. Sabka amount alag alag hai.
table|Game shuru hone se pehle hi teen baar spelling correct karwa chuka hai.

favourite|Jab We Met|Main apni favourite hoon.
winner|Baaki table se voting karwa ke mood mat kharaab karna.
loss|Self-love ka budget aaj doston mein distribute ho gaya.
even|Saara paisa apne paas hi rakh liya. Commitment dekho.
table|Apni favourite hand ki story phir suna di. Ab toh waiter ko bhi yaad hai.

geet|Jab We Met|Aap convince ho gaye ya main aur bolun?
repeat|Loan mil gaya hai. Ab pitch deck band kar sakte ho.
borrowWin|Pehle loan ke liye convince kiya. Ab profit sirf apna kyun hai, woh samjha raha hai.
second|Sab maan gaye ki tum achha khele. Pehla number phir bhi nahi milega.
table|Bas “fold” bolna tha. Kahaani Ambala tak pahunch gayi.

circuit|Munna Bhai M.B.B.S.|Bhai, tension nahi lene ka…
lender|Tension toh diya hai. Ab WhatsApp pe sirf question mark bhejta hai.
board|Har refill pe yahi bolta hai. Board wala ab cash advance maang raha hai.
bust|Zero se neeche stack jaa bhi nahi sakta. Ab sach mein tension nahi hai.
table|Pair table ke neeche itna hil raha hai ki chai mein lehar aa gayi.

sattar|Chak De! India|Sattar minute…
even|Utne mein toh break even tha. Teen ghante aur laga ke confirm kar liya.
third|Itni der se third pe tha. Baaki time position bachane mein lag gaya.
board|Itne time mein toh board waale se first-name basis pe aa gaya.
table|Coach ne poori team ko diye the. Isne ek decision mein le liye.

mall|Phir Hera Pheri|Meri Anuradha aisa nahi kar sakti!
borrowLoss|Anuradha ka pata nahi, bank ne toh “insufficient funds” bol diya.
lendLoss|Loan diya tab bhi itna hi bharosa tha. Ab statement padh le.
bust|Bhai chips khud gin le. Khaali jagah ko kitni baar count karun?
table|Probability ko Anuradha bolna bandh kar. Woh bhi kabhi kabhi dhokha deti hai.

aaya|Gadar|Hindustan zindabad tha, zindabad hai, zindabad rahega!
winner|Hand pump kya, bhai poora ATM ukhaad ke le gaya.
board|Paani nikaalne gaye the. Board se phir hazaar chips nikaal laaye.
third|Medal bronze hai, parade gold waali chahiye.
table|Hand pump chhod, pehle table ka woh hilta hua paaya theek kar.

rishte|Shahenshah|Rishte mein toh hum tumhare baap lagte hain…
lender|Tabhi pocket money ki line lagi hai. Yeh waali wapas bhi karni hai.
borrowWin|Pocket money li, profit kamaaya, ab ghar mein hissa maang raha hai.
multi|Family tree baad mein bana lena. Pehle loan waalon ka flowchart complete karo.
table|Papa, ghar se phone aaya hai. Poochh rahe hain abhi tak nikle kyun nahi.
`);

  function personalize(roast, players, lenders) {
    if (!roast.joke.includes('{')) return roast;
    return {...roast, joke: roast.joke.replace('{players}', players).replace('{lenders}', lenders)};
  }

  // Gangs of Wasseypur is a film included in both themed selections.
  function matchesStyle(r, mode) {
    if (mode === 'mixed') return !r.film;
    return r.language === mode || (mode === 'bollywood' && r.film === 'Gangs of Wasseypur');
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
    const eligible = bank.filter(r => matchesStyle(r, mode));
    // Reusing a different punchline under the same dialogue still sounds
    // repetitive. Avoid that setup for the whole table and the next draw.
    const lastTitles = new Set(eligible.filter(r => recent.get(r.id) < game.lastRoastCount).map(r => r.title));
    const films = new Set();
    const gabbar = 'dialogue-kitne-multi';
    const reserveGabbar = mode === 'bollywood' && !recent.has(gabbar) &&
      ledger.list.some(p => categories(game, p, scores).includes('multi'));
    const sorted = ledger.list.slice().sort((a, b) => b.pokerPlusLoanAdjustedCents - a.pokerPlusLoanAdjustedCents);
    return sorted.map(p => {
      const groups = categories(game, p, scores);
      const seed = game.id + '/' + p.id + '/' + (game.roastRound || 0);
      let hash = 0;
      for (const ch of seed) hash = (Math.imul(hash, 31) + ch.charCodeAt(0)) >>> 0;
      const options = eligible.filter(r => groups.includes(r.category) && !used.has(r.title)
        && !(reserveGabbar && r.id.startsWith('dialogue-kitne-') && r.id !== gabbar));
      // Prefer an unused situation-specific joke. If a category runs low,
      // rotate through the oldest lines before repeating a recent one.
      const score = r => {
        const age = recent.get(r.id);
        const priority = groups.indexOf(r.category);
        const favourite = ['borrowLoss-en-0', 'lendLoss-en-0', 'repeat-hi-0'].includes(r.id);
        let draw = hash;
        for (const ch of r.id) draw = Math.imul(draw ^ ch.charCodeAt(0), 16777619);
        const jitter = (Math.imul(draw ^ (draw >>> 16), 2246822519) >>> 0) / 4294967296;
        const cooldown = lastTitles.has(r.title) ? 100 : age === undefined ? 0 : 2 + 5 / (age + 1);
        const variety = films.has(r.film) ? 0.65 : 0;
        const highlight = r.id === gabbar && age === undefined ? -4 : 0;
        return cooldown + priority * 0.6 + variety + highlight + (favourite && age === undefined ? -1 : jitter);
      };
      let choice, best = Infinity;
      for (const r of options) {
        const weight = score(r);
        if (weight < best) { choice = r; best = weight; }
      }
      if (!choice) return null;
      used.add(choice.title);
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

  globalThis.PokerRoasts = { bank, pick, advance, personalize, matchesStyle };
})();
