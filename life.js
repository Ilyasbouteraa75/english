/* ===== مواقف من الحياة: كل رد يغير ما يحدث =====
   @رقم|كلام الشخص|معناه        > ردك|معناه|إلى أين|جودته (2 جيد، 1 مفهوم لكن، 0 غير مناسب)|ملاحظة        = نهاية */
const LIFE = [
['A1', 3, '👋', 'جار جديد', 'Tom', 'تلتقي جارا جديدا أمام باب العمارة. تعرّف عليه.', `
@1|Hello! I am your new neighbor. My name is Tom.|مرحبا! أنا جارك الجديد. اسمي توم.
>Nice to meet you, Tom. Welcome!|سررت بلقائك يا توم. أهلا بك!|2|2|
>Who are you?|من أنت؟|1b|0|قال لك اسمه للتو، فالسؤال يبدو جافا.
>Good night.|تصبح على خير.|1b|0|نقولها عند النوم أو المغادرة ليلا، لا عند التعارف.
@1b|Oh... I am Tom. I live here now.|أوه... أنا توم. أسكن هنا الآن.
>I am sorry! Welcome, Tom.|آسف! أهلا بك يا توم.|2|2|
>OK.|حسنا.|2|1|صحيح لكنه بارد. أضف Nice to meet you.
@2|Thank you! What is your name?|شكرا! ما اسمك؟
>My name is Amine.|اسمي أمين.|3|2|
>I am fine, thank you.|أنا بخير شكرا.|2b|0|هذا جواب How are you، أما هو فسأل عن اسمك.
@2b|Good! But what is your name?|جيد! لكن ما اسمك؟
>Sorry! I am Amine.|آسف! أنا أمين.|3|2|
@3|Do you live here with your family?|هل تسكن هنا مع عائلتك؟
>Yes, with my parents and my sister. And you?|نعم، مع والدي وأختي. وأنت؟|4|2|سؤال And you يجعل الحديث يستمر.
>Yes.|نعم.|4b|1|مفهوم، لكن كلمة واحدة تنهي الحديث. أضف And you?
>I live in the kitchen.|أسكن في المطبخ.|4b|0|
@4|I live alone. I do not know the city.|أسكن وحدي. ولا أعرف المدينة.
>Do you want a coffee? I can help you.|هل تريد قهوة؟ يمكنني مساعدتك.|=1|2|
>The city is big.|المدينة كبيرة.|=2|1|
@4b|I live alone. Well... goodbye.|أسكن وحدي. حسنا... مع السلامة.
>Wait! Do you want a coffee?|انتظر! هل تريد قهوة؟|=1|2|
>Goodbye.|مع السلامة.|=2|1|
=1|كسبت صديقا جديدا! جلستما في المقهى ساعة كاملة.
=2|تعارف قصير. في المرة القادمة ادعه إلى قهوة.`],
['A1', 12, '🧺', 'في السوق', 'Seller', 'معك 1000 دينار وتريد قميصا. لا تدفع أكثر من اللازم!', `
@1|Good morning! Can I help you?|صباح الخير! هل أساعدك؟
>Good morning. How much is this shirt?|صباح الخير. بكم هذا القميص؟|2|2|
>Give me the shirt.|أعطني القميص.|2r|1|أمر مباشر، يبدو فظا. قل I want this shirt, please.
>I am a shirt.|أنا قميص.|2|0|I am تعني «أنا». قل I want a shirt.
@2|This one? It is one thousand two hundred dinars.|هذا؟ بألف ومئتي دينار.
>That is too expensive. Eight hundred?|هذا غال جدا. ثمانمئة؟|3|2|
>OK, here is my money.|حسنا، هذه نقودي.|2n|0|معك 1000 فقط!
>It is very cheap.|إنه رخيص جدا.|2n|0|cheap تعني رخيص، وهو أغلى مما معك.
@2r|Hmm. It is one thousand three hundred dinars.|همم. بألف وثلاثمئة دينار.
>Sorry. Can I have a better price, please?|آسف. هل لي بسعر أفضل من فضلك؟|3|2|
>No!|لا!|=3|0|
@2n|You have only one thousand dinars, my friend.|معك ألف دينار فقط يا صديقي.
>Can I pay nine hundred, please?|هل يمكنني دفع تسعمئة من فضلك؟|3|2|
>Goodbye.|مع السلامة.|=3|1|
@3|Nine hundred and fifty. It is a good shirt.|تسعمئة وخمسون. إنه قميص جيد.
>Nine hundred, and I buy it now.|تسعمئة وأشتريه الآن.|4|2|
>OK, nine hundred and fifty.|حسنا، تسعمئة وخمسون.|=2|2|
@4|OK, OK! Nine hundred. What size do you want?|حسنا حسنا! تسعمئة. أي مقاس تريد؟
>A big one, please. Thank you!|الكبير من فضلك. شكرا!|=1|2|
>It is blue.|إنه أزرق.|=1|1|size تعني المقاس لا اللون.
=1|ممتاز! اشتريت القميص بـ 900 دينار وبقيت لك 100.
=2|اشتريت القميص بـ 950 دينارا. سعر معقول.
=3|عدت إلى البيت بلا قميص. جرّب أن تفاوض بلطف.`],
['A1', 13, '🗺️', 'تائه في المدينة', 'Woman', 'أنت في لندن، وقطارك بعد 20 دقيقة، ولا تعرف أين المحطة.', `
@1|Yes? Can I help you?|نعم؟ هل أساعدك؟
>Excuse me, where is the train station?|عذرا، أين محطة القطار؟|2|2|
>Station!|المحطة!|1b|1|ابدأ بـ Excuse me ثم اسأل بجملة كاملة.
>I am the station.|أنا المحطة.|1b|0|
@1b|Sorry, I do not understand. What do you want?|آسفة، لا أفهم. ماذا تريد؟
>Where is the train station, please?|أين محطة القطار من فضلك؟|2|2|
@2|Go straight, then turn left at the bank. It is next to the hotel.|اذهب إلى الأمام ثم انعطف يسارا عند البنك. إنها بجانب الفندق.
>Sorry, can you say it again slowly, please?|عذرا، هل يمكنك إعادتها ببطء من فضلك؟|3|2|طلب الإعادة ذكاء وليس عيبا!
>Straight, then left at the bank. Thank you!|إلى الأمام ثم يسارا عند البنك. شكرا!|4|2|إعادة ما فهمته أفضل طريقة للتأكد.
>Straight, then right. Thank you!|إلى الأمام ثم يمينا. شكرا!|=3|0|قالت left أي يسارا.
@3|Of course. Straight. Left at the bank. Next to the hotel.|بالطبع. إلى الأمام. يسارا عند البنك. بجانب الفندق.
>Thank you. Is it far?|شكرا. هل هي بعيدة؟|4|2|
>I do not like hotels.|لا تعجبني الفنادق.|4|0|
@4|It is near, five minutes. What time is your train?|إنها قريبة، خمس دقائق. على كم قطارك؟
>At ten. I am late!|على العاشرة. أنا متأخر!|5|2|
>It is a red train.|إنه قطار أحمر.|5|0|What time تسأل عن الوقت.
@5|Then run! Good luck!|إذن اركض! حظا موفقا!
>Thank you very much. Goodbye!|شكرا جزيلا. مع السلامة!|=1|2|
>OK.|حسنا.|=1|1|اشكرها، فقد ساعدتك.
=1|وصلت قبل القطار بخمس دقائق!
=3|انعطفت يمينا ووجدت نفسك أمام حديقة الحيوان. فاتك القطار.`],
['A1', 15, '🍽️', 'في المطعم', 'Waiter', 'أنت جائع، ولا تأكل السمك.', `
@1|Good evening. A table for one?|مساء الخير. طاولة لشخص واحد؟
>Yes, please. Near the window.|نعم من فضلك. قرب النافذة.|2|2|
>No, I want a chair.|لا، أريد كرسيا.|2|0|table for one تعني طاولة لشخص واحد.
@2|Here is the menu. What would you like to drink?|هذه قائمة الطعام. ماذا تريد أن تشرب؟
>Water, please.|ماء من فضلك.|3|2|
>I want eat.|أريد أكل.|3|1|الصحيح I want to eat. وهو سأل عن الشراب drink.
>Orange juice, please.|عصير برتقال من فضلك.|3|2|
@3|Today we have fish soup, or chicken with rice.|لدينا اليوم حساء السمك، أو دجاج بالأرز.
>The chicken with rice, please.|الدجاج بالأرز من فضلك.|4|2|
>The soup, please.|الحساء من فضلك.|3b|0|إنه fish soup أي حساء السمك!
>Is there fish in the rice?|هل في الأرز سمك؟|3c|2|سؤال ممتاز قبل الطلب.
@3b|Here is your fish soup. Is there a problem?|هذا حساء السمك. هل هناك مشكلة؟
>I am sorry, I do not eat fish. Can I change it?|آسف، لا آكل السمك. هل يمكنني تغييره؟|4|2|
>It is bad!|إنه سيئ!|4|1|الطعام ليس سيئا. قل I do not eat fish.
@3c|No, only chicken and vegetables.|لا، دجاج وخضر فقط.
>Great. The chicken, please.|رائع. الدجاج من فضلك.|4|2|
@4|Is everything good?|هل كل شيء جيد؟
>Yes, it is very good. The bill, please.|نعم، إنه جيد جدا. الحساب من فضلك.|5|2|
>I am finish.|أنا انتهى.|5|1|الصحيح I have finished أو I am finished.
@5|Here you are. It is fifteen pounds. Cash or card?|تفضل. خمسة عشر جنيها. نقدا أم بالبطاقة؟
>Card, please. Thank you, good night!|بالبطاقة من فضلك. شكرا، تصبح على خير!|=1|2|
>Yes.|نعم.|=2|0|سألك Cash or card، فعليك أن تختار واحدا.
=1|عشاء لذيذ، والنادل يقول: عد إلينا قريبا!
=2|انتظر النادل قليلا، ثم فهم أنك تريد الدفع بالبطاقة.`],
['A2', 4, '🩺', 'عند الطبيب', 'Doctor', 'منذ ثلاثة أيام عندك سعال وحمى، ولديك حساسية من البنسلين.', `
@1|Hello. What is the problem?|مرحبا. ما المشكلة؟
>I have a fever and a cough.|لدي حمى وسعال.|2|2|
>I am hot today.|أنا حار اليوم.|1b|1|الحمى نقول لها I have a fever.
>I have a car.|لدي سيارة.|1b|0|cough (كوف) تعني سعال، و car سيارة.
@1b|Do you feel sick? Tell me more.|هل تشعر بالمرض؟ أخبرني أكثر.
>Yes, I feel sick. I have a fever and a cough.|نعم، أشعر بالمرض. لدي حمى وسعال.|2|2|
@2|How long have you had it?|منذ متى وأنت هكذا؟
>For three days.|منذ ثلاثة أيام.|3|2|for للمدة: for three days.
>Since three days.|منذ ثلاثة أيام.|3|1|since لنقطة البداية: since Monday. وللمدة نقول for three days.
>Yes, I have.|نعم، لدي.|3|0|How long تسأل عن المدة.
@3|I will give you some medicine. Are you allergic to anything?|سأعطيك دواء. هل لديك حساسية من شيء؟
>Yes, I am allergic to penicillin.|نعم، لدي حساسية من البنسلين.|4|2|معلومة مهمة جدا، أحسنت.
>No, thank you.|لا شكرا.|3b|0|خطر! allergic تعني حساسية، وأنت لديك حساسية من البنسلين.
>What does allergic mean?|ماذا تعني allergic؟|3c|2|عند الطبيب اسأل دائما عن الكلمة التي لا تفهمها.
@3b|OK. This medicine is penicillin.|حسنا. هذا الدواء بنسلين.
>Stop! I am allergic to penicillin!|توقف! لدي حساسية من البنسلين!|4|2|
@3c|It means some food or medicine makes you sick.|تعني أن بعض الطعام أو الدواء يمرضك.
>Yes! Penicillin makes me sick.|نعم! البنسلين يمرضني.|4|2|
@4|Good to know. Take this one, two times a day, after food.|جيد أن أعرف. خذ هذا مرتين في اليوم بعد الأكل.
>Two times a day, after food. Thank you, doctor.|مرتين في اليوم بعد الأكل. شكرا دكتور.|=1|2|إعادة التعليمات تحميك من الخطأ.
>Two times a week. OK.|مرتين في الأسبوع. حسنا.|=2|0|قال a day أي في اليوم.
=1|شرحت حالتك جيدا، والطبيب فهمك.
=2|أوقفك الطبيب عند الباب: مرتين في اليوم، لا في الأسبوع!`],
['A2', 9, '💼', 'مقابلة عمل', 'Manager', 'تتقدم لعمل في فندق. اترك انطباعا جيدا.', `
@1|Good morning. Please sit down. How are you?|صباح الخير. تفضل بالجلوس. كيف حالك؟
>I am very well, thank you. And you?|أنا بخير جدا، شكرا. وأنت؟|2|2|
>Tired.|متعب.|2|1|في المقابلة ابدأ بشيء إيجابي.
@2|Fine, thanks. So, tell me about yourself.|بخير شكرا. إذن حدثني عن نفسك.
>I am twenty-five. I studied tourism and I speak three languages.|عمري 25 سنة. درست السياحة وأتكلم ثلاث لغات.|3|2|
>I like football and sleeping.|أحب كرة القدم والنوم.|2b|0|تحدث عن الدراسة والخبرة.
>Myself is good.|نفسي جيد.|2b|0|قل I am hardworking مثلا.
@2b|I see. But do you have any experience?|أفهم. لكن هل لديك خبرة؟
>Yes, I worked in a restaurant for two years.|نعم، عملت في مطعم سنتين.|3|2|
>No.|لا.|3|1|أضف: but I learn quickly.
@3|A guest is angry because his room is not ready. What do you do?|نزيل غاضب لأن غرفته ليست جاهزة. ماذا تفعل؟
>I apologize, offer him a coffee and find a solution.|أعتذر وأقدم له قهوة وأجد حلا.|4|2|
>I tell him to wait.|أقول له أن ينتظر.|4|1|ينقصه الاعتذار: First, I apologize.
>I get angry too.|أغضب أنا أيضا.|4x|0|
@4|Very good. Do you have any questions for me?|جيد جدا. هل لديك أسئلة لي؟
>Yes. What will I do on my first day?|نعم. ماذا سأفعل في يومي الأول؟|=1|2|سؤال ممتاز يظهر اهتمامك.
>How many holidays do I have?|كم عدد أيام عطلتي؟|=2|1|سؤال مشروع، لكن ليس الأول.
@4x|Hmm. That is not a good idea.|همم. هذه ليست فكرة جيدة.
>You are right. I should apologize and help him.|أنت محق. ينبغي أن أعتذر وأساعده.|4|2|
>It is his problem.|هذه مشكلته.|=3|0|
=1|مبروك! تبدأ العمل يوم الاثنين.
=2|قال المدير: سنتصل بك. إجاباتك كانت جيدة.
=3|شكرك المدير وانتهت المقابلة بسرعة.`],
['A2', 27, '🧳', 'حقيبة ضائعة', 'Agent', 'وصلت إلى المطار، لكن حقيبتك لم تصل.', `
@1|Next, please. How can I help?|التالي من فضلك. كيف أساعدك؟
>My suitcase did not arrive.|حقيبتي لم تصل.|2|2|
>My suitcase not come.|حقيبتي لا جاء.|2|1|مفهوم. الصحيح: My suitcase did not come.
>Where is my money?|أين نقودي؟|1b|0|
@1b|Your money? Did you lose your luggage?|نقودك؟ هل أضعت أمتعتك؟
>Yes, I lost my suitcase.|نعم، أضعت حقيبتي.|2|2|
@2|I am sorry. Which flight were you on?|آسف. في أي رحلة كنت؟
>The flight from Algiers, this morning.|الرحلة القادمة من الجزائر العاصمة هذا الصباح.|3|2|
>I was in the window seat.|كنت في مقعد النافذة.|3|0|سألك عن الرحلة flight لا عن المقعد.
@3|OK. What does your suitcase look like?|حسنا. كيف تبدو حقيبتك؟
>It is big and black, with a red ribbon.|كبيرة وسوداء وعليها شريط أحمر.|4|2|تفصيل صغير يسهل إيجادها.
>It is a suitcase.|إنها حقيبة.|3b|0|صفها: اللون والحجم.
>Black.|سوداء.|4|1|أغلب الحقائب سوداء! أضف الحجم أو علامة.
@3b|Yes, but is it big? What color is it?|نعم، لكن هل هي كبيرة؟ ما لونها؟
>It is big and black.|كبيرة وسوداء.|4|2|
@4|We found it. It is in Paris. It will arrive tomorrow. Where are you staying?|وجدناها. إنها في باريس. ستصل غدا. أين تقيم؟
>At the Park Hotel. Can you send it there, please?|في فندق بارك. هل يمكنك إرسالها إلى هناك من فضلك؟|=1|2|
>I want it now!|أريدها الآن!|=2|1|الغضب مفهوم، لكن اطلب إرسالها إلى الفندق.
=1|وصلت الحقيبة إلى غرفتك في الصباح.
=2|عدت غدا إلى المطار لتأخذها بنفسك.`],
['A2', 28, '🏨', 'غرفة مزعجة', 'Receptionist', 'الساعة منتصف الليل، وغرفتك فوق حفل صاخب.', `
@1|Reception, good evening.|الاستقبال، مساء الخير.
>Good evening. I am in room twelve. There is a problem.|مساء الخير. أنا في الغرفة 12. هناك مشكلة.|2|2|
>I cannot sleep!|لا أستطيع النوم!|2|1|ابدأ بالتحية ورقم الغرفة.
@2|I am sorry to hear that. What is the problem?|يؤسفني ذلك. ما المشكلة؟
>It is very noisy. There is a party under my room.|المكان مزعج جدا. هناك حفل تحت غرفتي.|3|2|
>I want to go to the party.|أريد الذهاب إلى الحفل.|2p|1|
>The room is very quiet.|الغرفة هادئة جدا.|2b|0|quiet هادئ، و noisy مزعج.
@2b|So... there is no problem?|إذن... لا توجد مشكلة؟
>Sorry, I mean it is noisy.|آسف، أقصد أنها مزعجة.|3|2|
@2p|Of course! It is a wedding. The food is free.|بالطبع! إنه عرس. والأكل مجاني.
>Great, I am coming!|رائع، أنا قادم!|=3|2|
>No, thank you. I need to sleep.|لا شكرا. أحتاج إلى النوم.|3|2|
@3|I can ask them to be quiet, or I can give you another room.|يمكنني أن أطلب منهم الهدوء، أو أعطيك غرفة أخرى.
>Another room, please. Is it more expensive?|غرفة أخرى من فضلك. هل هي أغلى؟|4|2|سؤال ذكي قبل أن توافق.
>Yes.|نعم.|3b|0|عرض عليك خيارين، فاختر واحدا.
@3b|Yes to the new room?|نعم للغرفة الجديدة؟
>Yes, the new room, please.|نعم، الغرفة الجديدة من فضلك.|4|2|
@4|No, it is the same price. It has a view of the sea.|لا، نفس السعر. ولها منظر على البحر.
>Perfect. Thank you for your help.|ممتاز. شكرا على مساعدتك.|=1|2|
>I do not like the sea.|لا يعجبني البحر.|=1|1|
=1|غرفة هادئة على البحر بنفس السعر. نوما هنيئا!
=3|رقصت حتى الثالثة صباحا، وكسبت عشرة أصدقاء جدد.`],
['A2', 37, '💊', 'في الصيدلية', 'Pharmacist', 'أختك الصغيرة عندها سعال. اشتر لها دواء وافهم التعليمات.', `
@1|Good evening. How can I help you?|مساء الخير. كيف أساعدك؟
>I need something for a cough, please.|أحتاج شيئا للسعال من فضلك.|2|2|
>Give me medicine.|أعطني دواء.|2|1|أضف please، وقل لأي مرض: for a cough.
>I need a coffee.|أحتاج قهوة.|1b|0|cough سعال، و coffee قهوة. نطقهما متقارب.
@1b|A coffee? This is a pharmacy!|قهوة؟ هذه صيدلية!
>Sorry! I mean a cough.|آسف! أقصد سعالا.|2|2|
@2|Is it for you?|هل هو لك؟
>No, it is for my little sister.|لا، إنه لأختي الصغيرة.|3|2|
>Yes.|نعم.|3x|0|الدواء لأختك! دواء الكبار قد يضر طفلة.
@3x|OK. This one is only for adults.|حسنا. هذا للبالغين فقط.
>Wait, it is for my sister. She is a child.|انتظر، إنه لأختي. هي طفلة.|3|2|
@3|How old is she?|كم عمرها؟
>She is six years old.|عمرها ست سنوات.|4|2|
>She is six o'clock.|هي الساعة السادسة.|4|0|o'clock للوقت. للعمر: She is six years old.
@4|Read the label with me, and call her doctor if she has a fever. Do you have any questions?|اقرأ الملصق معي، واتصل بطبيبها إن أصابتها حمى. هل لديك أسئلة؟
>Yes. How many times a day?|نعم. كم مرة في اليوم؟|=1|2|أهم سؤال في الصيدلية.
>No, goodbye.|لا، مع السلامة.|=2|1|اسأل دائما كم مرة في اليوم.
=1|شرح لك الصيدلي كل شيء، وكتبه على العلبة.
=2|رجعت من باب الصيدلية لتسأل: كم مرة في اليوم؟`],
['A2', 16, '🏦', 'فتح حساب في البنك', 'Clerk', 'تريد فتح حساب بلا رسوم شهرية.', `
@1|Next, please. What can I do for you?|التالي من فضلك. ماذا يمكنني أن أفعل لك؟
>I would like to open an account.|أود فتح حساب.|2|2|
>I want to open the door.|أريد فتح الباب.|2|0|حساب بالإنجليزية account.
@2|Of course. Do you have your passport?|بالطبع. هل معك جواز سفرك؟
>Yes, here it is.|نعم، تفضل.|3|2|
>No, I left it at home. Can I use another document?|لا، تركته في البيت. هل يمكنني استعمال وثيقة أخرى؟|2b|2|
@2b|An identity card is fine.|بطاقة التعريف تكفي.
>Great, here is my card.|رائع، هذه بطاقتي.|3|2|
@3|We have two accounts. The gold account is five pounds a month. The basic account is free.|لدينا حسابان. الذهبي بخمسة جنيهات في الشهر، والعادي مجاني.
>The basic account, please.|الحساب العادي من فضلك.|4|2|
>The gold account, please.|الحساب الذهبي من فضلك.|3b|0|أردت حسابا بلا رسوم، والذهبي بـ 5 في الشهر.
>What is the difference?|ما الفرق؟|3c|2|سؤال مهم قبل أن توقع.
@3b|Are you sure? You will pay five pounds every month.|هل أنت متأكد؟ ستدفع خمسة جنيهات كل شهر.
>Oh no. The free one, please.|أوه لا. المجاني من فضلك.|4|2|
>Yes, I am sure.|نعم، أنا متأكد.|=2|0|
@3c|The gold account has travel insurance. That is all.|الذهبي فيه تأمين سفر. هذا كل شيء.
>I do not need it. The basic account, please.|لا أحتاجه. العادي من فضلك.|4|2|
@4|Good. Read this and sign here, please.|جيد. اقرأ هذا ووقع هنا من فضلك.
>Can I read it first?|هل يمكنني قراءته أولا؟|=1|2|لا توقع أبدا قبل القراءة!
>OK, I sign.|حسنا، أوقع.|=1|1|اقرأ قبل أن توقع: Can I read it first?
=1|صار عندك حساب مجاني، وبطاقتك تصل بعد أسبوع.
=2|فتحت الحساب، وستدفع 60 جنيها كل سنة.`],
['B1', 27, '🔑', 'كراء شقة', 'Landlord', 'ميزانيتك 500 في الشهر، وعندك قطة.', `
@1|Come in. This is the apartment. What do you think?|تفضل. هذه هي الشقة. ما رأيك؟
>It is nice and bright. How much is the rent?|جميلة ومضيئة. كم الإيجار؟|2|2|
>It is ugly.|إنها قبيحة.|2|0|صريح أكثر من اللازم مع صاحب البيت!
@2|Five hundred and fifty a month.|خمسمئة وخمسون في الشهر.
>That is over my budget. Would you take five hundred?|هذا فوق ميزانيتي. هل تقبل بخمسمئة؟|3|2|
>Does it include water and electricity?|هل يشمل الماء والكهرباء؟|2b|2|سؤال يوفر عليك الكثير.
>OK, I take it.|حسنا، آخذها.|4|1|ميزانيتك 500! جرّب أن تفاوض.
@2b|Yes, everything is included.|نعم، كل شيء مشمول.
>Great. Would you accept five hundred?|رائع. هل تقبل بخمسمئة؟|3|2|
@3|Hmm. If you stay for one year, yes.|همم. إن بقيت سنة، نعم.
>One year is fine.|سنة مناسبة.|4|2|
>I will stay for one week.|سأبقى أسبوعا.|=3|0|
@4|Good. Do you have any pets?|جيد. هل لديك حيوانات أليفة؟
>Yes, I have a small, quiet cat. Is that a problem?|نعم، لدي قطة صغيرة هادئة. هل هذه مشكلة؟|5|2|الصدق يجنبك المشاكل لاحقا.
>No.|لا.|=2|0|سيكتشف القطة!
@5|No problem, I love cats. When would you like to move in?|لا مشكلة، أحب القطط. متى تريد الانتقال؟
>On the first of next month, if possible.|في أول الشهر القادم إن أمكن.|=1|2|
>Yesterday.|أمس.|=1|0|
=1|مبروك! الشقة لك، والقطة اختارت مكانها قرب النافذة.
=2|بعد أسبوع سمع صاحب البيت مواء... وعليك أن تشرح.
=3|شكرا على زيارتك، قال صاحب البيت وأغلق الباب.`],
['A2', 39, '📞', 'مكالمة مهمة', 'Secretary', 'اتصل بعيادة لتغيير موعدك من الاثنين إلى يوم آخر. الأربعاء مشغول.', `
@1|City Clinic, good morning.|عيادة المدينة، صباح الخير.
>Good morning. This is Amine. I have an appointment on Monday.|صباح الخير. معك أمين. لدي موعد يوم الاثنين.|2|2|
>Hello, I am Amine.|مرحبا، أنا أمين.|1b|1|على الهاتف نقول This is Amine.
>Who are you?|من أنت؟|1b|0|
@1b|Yes? How can I help you?|نعم؟ كيف أساعدك؟
>I have an appointment on Monday.|لدي موعد يوم الاثنين.|2|2|
@2|Yes, Monday at ten. Is there a problem?|نعم، الاثنين على العاشرة. هل هناك مشكلة؟
>I cannot come. Can I change it, please?|لا أستطيع المجيء. هل يمكنني تغييره من فضلك؟|3|2|
>I do not want it.|لا أريده.|=3|0|فهمت أنك تلغي الموعد!
@3|Of course. Is Wednesday at nine OK?|بالطبع. هل يناسبك الأربعاء على التاسعة؟
>Sorry, I am busy on Wednesday. Is Thursday possible?|آسف، أنا مشغول يوم الأربعاء. هل الخميس ممكن؟|4|2|
>Yes, OK.|نعم، حسنا.|=2|0|الأربعاء أنت مشغول!
>Sorry, the line is bad. Can you repeat that?|عذرا، الخط سيئ. هل يمكنك الإعادة؟|3b|2|جملة تنقذك في كل مكالمة.
@3b|Wednesday, at nine o'clock.|الأربعاء على الساعة التاسعة.
>I am busy on Wednesday. What about Thursday?|أنا مشغول يوم الأربعاء. ماذا عن الخميس؟|4|2|
@4|Thursday at half past two?|الخميس على الثانية والنصف؟
>Perfect. Thursday at half past two. Thank you!|ممتاز. الخميس على الثانية والنصف. شكرا!|=1|2|إعادة الموعد تؤكده.
>Thursday at twelve. Thank you!|الخميس على الثانية عشرة. شكرا!|=4|0|half past two تعني 2:30.
=1|تم! موعدك الخميس 2:30.
=2|حجزت يوما أنت مشغول فيه. اتصل من جديد!
=3|ألغت السكرتيرة موعدك كله.
=4|وصلت الخميس على 12، وانتظرت ساعتين ونصفا.`],
['B1', 19, '🧑‍💻', 'أول يوم في العمل', 'Emma', 'يومك الأول في شركة. اكسب زملاءك وافهم مهمتك.', `
@1|Hi! You must be the new guy. I am Emma.|مرحبا! لا بد أنك الجديد. أنا إيما.
>Hi Emma, nice to meet you. I am Yacine. What do you do here?|مرحبا إيما، سررت بلقائك. أنا ياسين. ماذا تعملين هنا؟|2|2|
>Yes.|نعم.|2|1|عرّف بنفسك واسألها سؤالا.
@2|I work in sales. We are all going for lunch at one. Do you want to join us?|أعمل في المبيعات. سنذهب كلنا للغداء على الواحدة. هل تنضم إلينا؟
>I would love to, thank you!|بكل سرور، شكرا!|3|2|
>Sorry, I already have plans. Maybe tomorrow?|آسف، لدي ارتباط. ربما غدا؟|3|2|رفض مهذب مع اقتراح بديل.
>No.|لا.|3|0|قل على الأقل: Sorry, maybe tomorrow?
@3|Great. By the way, the boss needs the report by noon.|رائع. بالمناسبة، المدير يحتاج التقرير قبل منتصف النهار.
>Which report do you mean? Can you show me?|أي تقرير تقصدين؟ هل يمكنك أن تريني؟|4|2|السؤال في اليوم الأول قوة.
>OK, no problem.|حسنا، لا مشكلة.|3b|0|أنت لا تعرف أي تقرير!
@3b|You look lost. Do you know where the file is?|تبدو تائها. هل تعرف أين الملف؟
>No, I do not. Could you help me, please?|لا، لا أعرف. هل يمكنك مساعدتي من فضلك؟|4|2|
>Yes, of course.|نعم بالطبع.|=2|0|
@4|Sure! It is in this folder. You only need to check the numbers.|أكيد! هو في هذا المجلد. عليك فقط التحقق من الأرقام.
>So I check the numbers and send it before noon. Right?|إذن أتحقق من الأرقام وأرسله قبل منتصف النهار. صحيح؟|=1|2|تلخيص المهمة يمنع الأخطاء.
>Right, I turn right.|نعم، أنعطف يمينا.|=2|0|
=1|أرسلت التقرير على 11:40، والمدير قال: Good job!
=2|وصل التقرير على الثالثة. غدا ستسأل من البداية.`]
].map(([k, u, i, n, who, goal, txt]) => {
  const N = {}, E = {}; let c;
  txt.trim().split('\n').forEach(l => { const p = l.slice(1).split('|'); if (l[0] === '@') N[p[0]] = c = { en: p[1], ar: p[2], o: [] }; else if (l[0] === '>') c.o.push({ en: p[0], ar: p[1], to: p[2], q: +p[3], note: p[4] }); else E['=' + p[0]] = p[1]; });
  return { k, u, i, n, who, goal, N, E };
});

/* شخصيتك في كل حوار، وتوقعات القصص المروية: رقم السطر الذي يسبق السؤال */
const ROLE = { 0: 'Amine', 1: 'Lina', 3: 'Yacine', 4: 'Sami', 5: 'Sara', 7: 'Karim', 9: 'Hakim' };
const GUESS = { 2: [5, 'مع من يتكلم السائح في رأيك؟', ['With a camel', 'With his friend', 'With the fox']], 6: [2, 'ماذا ستجد رانيا في الحقيبة؟', ['Her clothes', 'Something strange', 'Nothing']], 8: [4, 'إلى أين سيقودهم الكلب؟', ['To a house', 'To the road', 'To another dog']] };
