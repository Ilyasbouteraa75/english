/* محتوى إضافي: مواضيع جديدة تضاف في آخر A1 وA2 حتى لا يتغير تقدم المستخدمين القدامى.
   الصيغة: T('المرحلة','اسم الموضوع','شرح قصير','كلمة=معنى;...','جملة=معنى;...') */
(() => {
const list = s => s.split(';').map(x => x.split('=').map(y => y.trim()));
const T = (k, n, g, w, s) => DATA[k].t.push({ n, g, w: list(w), s: list(s) });

T('A1','الضمائر والإشارة','مع I نقول am، ومع he و she نقول is، ومع you و we و they نقول are.',
'you=أنت;he=هو;she=هي;we=نحن;they=هم;this=هذا;that=ذلك;these=هؤلاء;those=أولئك;here=هنا;there=هناك',
'he is my friend=هو صديقي;they are at home=هم في البيت;this is my book=هذا كتابي;we are from algeria=نحن من الجزائر;she is a doctor=هي طبيبة');
T('A1','كلمات السؤال','كلمة السؤال تأتي في أول الجملة ثم الفعل: Where is the station',
'what=ماذا;who=من;when=متى;why=لماذا;how=كيف;which=أي;how many=كم عددا;how much=بكم;because=لأن;question mark=علامة استفهام',
'who is that man=من ذلك الرجل;when do you sleep=متى تنام;why are you sad=لماذا أنت حزين;how much is this=بكم هذا;how many brothers do you have=كم أخا لديك');
T('A1','الأرقام الكبيرة','بعد العشرين نضع شرطة بين العشرات والآحاد: twenty-one.',
'eleven=أحد عشر;twelve=اثنا عشر;thirteen=ثلاثة عشر;fifteen=خمسة عشر;thirty=ثلاثون;forty=أربعون;fifty=خمسون;hundred=مئة;thousand=ألف;first=أول;last=أخير',
'my father is fifty years old=عمر أبي خمسون سنة;the bag costs forty dollars=ثمن الحقيبة أربعون دولارا;there are twelve months in a year=في السنة اثنا عشر شهرا;this is my first lesson=هذا درسي الأول;he has thirty books=لديه ثلاثون كتابا');
T('A1','أشهر السنة','أسماء الأشهر تكتب دائما بحرف كبير، ونقول in قبل الشهر: in July.',
'january=جانفي;february=فيفري;march=مارس;april=أفريل;may=ماي;june=جوان;july=جويلية;august=أوت;september=سبتمبر;october=أكتوبر;november=نوفمبر;december=ديسمبر',
'my birthday is in march=عيد ميلادي في مارس;school starts in september=تبدأ الدراسة في سبتمبر;it is hot in august=الجو حار في أوت;we travel in july=نسافر في جويلية;it is cold in january=الجو بارد في جانفي');
T('A1','الفصول والتاريخ','نقول in مع الفصل والشهر والسنة، و on مع اليوم: on Friday.',
'spring=ربيع;summer=صيف;autumn=خريف;winter=شتاء;month=شهر;year=سنة;date=تاريخ;day=يوم;calendar=رزنامة;new year=رأس السنة',
'i love the summer=أحب الصيف;it rains in winter=تمطر في الشتاء;the flowers are beautiful in spring=الأزهار جميلة في الربيع;what is the date today=ما تاريخ اليوم;this year is good=هذه السنة جيدة');
T('A1','الخضر','الاسم المنتهي بـ o يجمع غالبا بـ es: potato تصبح potatoes.',
'potato=بطاطا;tomato=طماطم;onion=بصل;carrot=جزر;garlic=ثوم;cucumber=خيار;lemon=ليمون;lettuce=خس;beans=فاصولياء;corn=ذرة;vegetable=خضرة',
'i need two onions=أحتاج بصلتين;the tomato is red=الطماطم حمراء;we buy vegetables at the market=نشتري الخضر من السوق;she does not like garlic=هي لا تحب الثوم;i drink water with lemon=أشرب الماء بالليمون');
T('A1','الفواكه والحلويات','نقول an قبل الاسم الذي يبدأ بصوت متحرك: an orange, an apple.',
'banana=موز;grapes=عنب;strawberry=فراولة;watermelon=دلاع;peach=خوخ;pear=إجاص;fig=تين;olive=زيتون;chocolate=شوكولاتة;ice cream=مثلجات;fruit=فاكهة',
'i eat a banana every morning=آكل موزة كل صباح;the watermelon is cold=الدلاع بارد;children love ice cream=الأطفال يحبون المثلجات;fruit is good for you=الفاكهة مفيدة لك;we have figs in the garden=لدينا تين في الحديقة');
T('A1','أدوات المائدة','a cup of tea تعني كوب شاي: نضع of بين الوعاء وما فيه.',
'plate=صحن;cup=فنجان;spoon=ملعقة;fork=شوكة;knife=سكين;pot=قدر;pan=مقلاة;bottle=قارورة;bowl=وعاء;napkin=منديل المائدة',
'a cup of tea please=كوب شاي من فضلك;the knife is on the table=السكين على الطاولة;i need a clean spoon=أحتاج ملعقة نظيفة;the bottle is empty=القارورة فارغة;put the soup in the bowl=ضع الحساء في الوعاء');
T('A1','غرفة النوم والحمام','',
'pillow=وسادة;blanket=بطانية;mirror=مرآة;soap=صابون;towel=منشفة;toothbrush=فرشاة أسنان;shower=دش;bathroom=حمام;bedroom=غرفة نوم;closet=خزانة;living room=غرفة الجلوس',
'the towel is in the bathroom=المنشفة في الحمام;my bedroom is small=غرفة نومي صغيرة;i need another blanket=أحتاج بطانية أخرى;the soap is near the mirror=الصابون قرب المرآة;we sit in the living room=نجلس في غرفة الجلوس');
T('A1','أدوات المدرسة','للطلب بأدب نقول can I have ثم الشيء: Can I have a pen',
'pen=قلم حبر;pencil=قلم رصاص;book=كتاب;paper=ورق;desk=طاولة مكتب;classroom=قسم;ruler=مسطرة;eraser=ممحاة;board=سبورة;page=صفحة;word=كلمة',
'can i have a pen please=هل يمكنني أخذ قلم من فضلك;open your book=افتح كتابك;look at the board=انظر إلى السبورة;write your name on the paper=اكتب اسمك على الورقة;read the first page=اقرأ الصفحة الأولى');
T('A1','روتين اليوم','مع he و she و it نضيف s للفعل: He starts, she finishes.',
'wake up=يستيقظ;wash=يغسل;brush=يفرش;get dressed=يرتدي ملابسه;go home=يعود إلى البيت;clean=ينظف;open=يفتح;close=يغلق;start=يبدأ;finish=ينهي;help=يساعد',
'i wake up at seven=أستيقظ على السابعة;she helps her mother=هي تساعد أمها;we finish work at five=ننهي العمل على الخامسة;he brushes his teeth=هو يفرش أسنانه;the shop opens at nine=يفتح المحل على التاسعة');
T('A1','أفعال أساسية','بعد want و need و like نضع to قبل الفعل: I want to learn.',
'see=يرى;hear=يسمع;speak=يتكلم;listen=يستمع;think=يفكر;know=يعرف;want=يريد;need=يحتاج;like=يعجبه;love=يحب;live=يسكن;ask=يسأل;learn=يتعلم',
'i want to learn english=أريد أن أتعلم الإنجليزية;do you speak arabic=هل تتكلم العربية;they live in oran=هم يسكنون في وهران;i need help=أحتاج مساعدة;she likes music=الموسيقى تعجبها');
T('A1','أماكن المدينة','نقول at the bakery لمكان محدد، و in the city لمكان واسع.',
'mosque=مسجد;hospital=مستشفى;bakery=مخبزة;cinema=سينما;cafe=مقهى;post office=مكتب البريد;police station=مركز الشرطة;gas station=محطة وقود;square=ساحة;farm=مزرعة;downtown=وسط المدينة',
'the bakery is near my house=المخبزة قرب بيتي;the hospital is on the left=المستشفى على اليسار;we meet at the cafe=نلتقي في المقهى;the mosque is beautiful=المسجد جميل;where is the post office=أين مكتب البريد');
T('A1','حروف المكان','in داخل الشيء، on على سطحه، under تحته.',
'in=في;on=على;under=تحت;behind=خلف;in front of=أمام;between=بين;next to=بجانب;above=فوق;inside=داخل;outside=خارج;with=مع',
'the cat is under the table=القطة تحت الطاولة;the car is in front of the house=السيارة أمام البيت;sit next to me=اجلس بجانبي;the bank is between the cafe and the school=البنك بين المقهى والمدرسة;the children play outside=الأطفال يلعبون في الخارج');
T('A1','البلدان واللغات','أسماء البلدان واللغات تكتب بحرف كبير: Algeria, Arabic.',
'algeria=الجزائر;morocco=المغرب;tunisia=تونس;egypt=مصر;france=فرنسا;spain=إسبانيا;england=إنجلترا;arabic=العربية;english=الإنجليزية;french=الفرنسية;country=بلد;language=لغة',
'i am from algeria=أنا من الجزائر;algeria is a big country=الجزائر بلد كبير;i speak arabic and french=أتكلم العربية والفرنسية;english is an easy language=الإنجليزية لغة سهلة;my uncle lives in france=عمي يسكن في فرنسا');
T('A1','الناس','جموع شاذة: man تصبح men، و woman تصبح women، و child تصبح children.',
'man=رجل;woman=امرأة;boy=ولد;girl=بنت;child=طفل;baby=رضيع;people=ناس;adult=بالغ;person=شخص;parents=والدان;tall=طويل القامة;short=قصير',
'the baby is sleeping=الرضيع نائم;the tall man is my uncle=الرجل الطويل عمي;there are many people here=هناك ناس كثيرون هنا;my parents are at home=والداي في البيت;the girl reads a story=البنت تقرأ قصة');
T('A1','صفات أكثر','الصفة في الإنجليزية تأتي قبل الاسم: a strong man.',
'long=طويل;heavy=ثقيل;light=خفيف;dirty=متسخ;easy=سهل;difficult=صعب;strong=قوي;weak=ضعيف;young=شاب;rich=غني;poor=فقير;quiet=هادئ;loud=صاخب',
'this bag is heavy=هذه الحقيبة ثقيلة;the lesson is easy=الدرس سهل;my shoes are dirty=حذائي متسخ;he is young and strong=هو شاب وقوي;the street is quiet at night=الشارع هادئ في الليل');
T('A1','كم مرة','ظرف التكرار يأتي قبل الفعل: I always drink coffee، وبعد am و is و are.',
'always=دائما;usually=عادة;often=غالبا;sometimes=أحيانا;rarely=نادرا;every day=كل يوم;again=مرة أخرى;very=جدا;also=أيضا;only=فقط',
'i always drink coffee in the morning=أشرب القهوة دائما في الصباح;she is often late=هي غالبا متأخرة;we sometimes eat outside=نأكل أحيانا في الخارج;i study english every day=أدرس الإنجليزية كل يوم;say it again please=قلها مرة أخرى من فضلك');
T('A1','حيوانات','جمع شاذ: sheep تبقى sheep، و mouse تصبح mice.',
'lion=أسد;elephant=فيل;monkey=قرد;rabbit=أرنب;sheep=خروف;cow=بقرة;goat=ماعز;chicken=دجاجة;camel=جمل;duck=بطة;mouse=فأر;fox=ثعلب',
'the camel lives in the desert=الجمل يعيش في الصحراء;the elephant is very big=الفيل كبير جدا;the farmer has ten sheep=لدى الفلاح عشرة خرفان;the fox has big ears=للثعلب أذنان كبيرتان;the cow gives milk=البقرة تعطي الحليب');
T('A1','عبارات تنفعك كل يوم','هذه عبارات جاهزة، احفظها كما هي.',
'excuse me=عذرا;of course=بالطبع;no problem=لا مشكلة;see you later=أراك لاحقا;congratulations=مبروك;good luck=حظا موفقا;take care=اعتن بنفسك;happy birthday=عيد ميلاد سعيد;well done=أحسنت;be careful=انتبه',
'i do not understand=أنا لا أفهم;can you help me=هل يمكنك مساعدتي;can you speak slowly=هل يمكنك التكلم ببطء;how do you say this in english=كيف تقول هذا بالإنجليزية;have a nice day=أتمنى لك يوما سعيدا');

T('A2','الماضي الشاذ 2','هذه أفعال لا تأخذ ed: speak تصبح spoke، و drive تصبح drove.',
'knew=عرف;thought=ظن;spoke=تكلم;drank=شرب;ran=ركض;slept=نام;wrote=كتب;drove=قاد;broke=كسر;lost=أضاع;met=التقى;began=بدأ',
'i lost my keys yesterday=أضعت مفاتيحي أمس;she wrote a long letter=كتبت رسالة طويلة;we met at the station=التقينا في المحطة;he drove to constantine=قاد إلى قسنطينة;they slept in a small hotel=ناموا في فندق صغير');
T('A2','الواجب والمسموح','بعد must و should يأتي الفعل بلا to: You should rest.',
'must=يجب;should=ينبغي;can=يستطيع;allowed=مسموح;forbidden=ممنوع;rule=قاعدة;careful=حذر;necessary=ضروري;possible=ممكن;impossible=مستحيل',
'you must wear a seat belt=يجب أن تضع حزام الأمان;you should drink more water=ينبغي أن تشرب ماء أكثر;smoking is forbidden here=التدخين ممنوع هنا;it is not necessary to pay now=ليس ضروريا أن تدفع الآن;is it possible to change the date=هل يمكن تغيير التاريخ');
T('A2','الكميات','many مع ما يعد: many books، و much مع ما لا يعد: much water.',
'some=بعض;many=كثير من المعدود;much=كثير من غير المعدود;a few=بضعة;a little=قليل;enough=كاف;kilo=كيلوغرام;piece=قطعة;half=نصف;quarter=ربع;dozen=دزينة;empty=فارغ;full=ممتلئ',
'i need a kilo of potatoes=أحتاج كيلو بطاطا;we do not have enough time=ليس لدينا وقت كاف;can i have a piece of cake=هل يمكنني أخذ قطعة كعك;the bus is full=الحافلة ممتلئة;there is a little milk in the fridge=هناك قليل من الحليب في الثلاجة');
T('A2','في المطار','',
'gate=بوابة;seat=مقعد;suitcase=حقيبة سفر;boarding pass=بطاقة الصعود;visa=تأشيرة;check in=يسجل الوصول;land=يهبط;abroad=في الخارج;pilot=طيار;delayed=متأخر عن موعده;arrive=يصل;leave=يغادر',
'the flight is delayed=الرحلة متأخرة;my seat is near the window=مقعدي قرب النافذة;the plane lands in algiers at six=تهبط الطائرة في الجزائر العاصمة على السادسة;where is gate ten=أين البوابة عشرة;she works abroad=هي تعمل في الخارج');
T('A2','في الفندق','للطلب المهذب نقول I would like بدل I want.',
'reception=استقبال;single room=غرفة لشخص واحد;double room=غرفة لشخصين;swimming pool=مسبح;view=منظر;stay=يقيم;checkout=تسجيل المغادرة;lobby=بهو;comfortable=مريح;noisy=مزعج;available=متوفر',
'i would like a single room=أود غرفة لشخص واحد;the room has a view of the sea=للغرفة منظر على البحر;we are staying for three nights=سنقيم ثلاث ليال;is breakfast included=هل الفطور مشمول;the bed is very comfortable=السرير مريح جدا');
T('A2','جسم الإنسان','للألم نقول my back hurts أو I have a pain in my back.',
'face=وجه;neck=رقبة;shoulder=كتف;back=ظهر;finger=إصبع;knee=ركبة;stomach=معدة;heart=قلب;tooth=سن;skin=جلد;brain=دماغ;blood=دم',
'my back hurts=ظهري يؤلمني;he broke his finger=كسر إصبعه;wash your face=اغسل وجهك;her heart is strong=قلبها قوي;i have a pain in my knee=لدي ألم في ركبتي');
T('A2','ملابس وإكسسوارات','pants و glasses دائما جمع: These pants are long.',
'scarf=وشاح;gloves=قفازات;belt=حزام;boots=حذاء طويل;suit=بدلة;tie=ربطة عنق;skirt=تنورة;sweater=كنزة;ring=خاتم;watch=ساعة يد;pocket=جيب;uniform=زي موحد',
'he is wearing a black suit=هو يرتدي بدلة سوداء;put the money in your pocket=ضع المال في جيبك;this scarf is too expensive=هذا الوشاح غال جدا;she lost her ring=أضاعت خاتمها;nurses wear a uniform=الممرضات يرتدين زيا موحدا');
T('A2','المواد والأشكال','made of تعني مصنوع من: The table is made of wood.',
'wood=خشب;metal=معدن;plastic=بلاستيك;glass=زجاج;gold=ذهب;silver=فضة;cotton=قطن;leather=جلد طبيعي;circle=دائرة;triangle=مثلث;soft=ناعم;hard=صلب',
'the table is made of wood=الطاولة مصنوعة من الخشب;this ring is made of gold=هذا الخاتم مصنوع من الذهب;be careful the glass is broken=انتبه الزجاج مكسور;the cotton shirt is soft=القميص القطني ناعم;draw a small circle=ارسم دائرة صغيرة');
T('A2','كيف تفعل الشيء','نضيف ly للصفة لتصبح ظرفا: slow تصبح slowly، لكن good تصبح well.',
'quickly=بسرعة;slowly=ببطء;carefully=بحذر;easily=بسهولة;loudly=بصوت عال;quietly=بهدوء;well=جيدا;suddenly=فجأة;finally=أخيرا;almost=تقريبا;together=معا;alone=وحيدا',
'please drive carefully=قد بحذر من فضلك;she speaks english well=تتكلم الإنجليزية جيدا;suddenly it started to rain=فجأة بدأ المطر;we cook together on friday=نطبخ معا يوم الجمعة;he finished his work quickly=أنهى عمله بسرعة');
T('A2','مذاق الطعام','taste تأتي بعدها صفة مباشرة: It tastes delicious.',
'spicy=حار المذاق;sweet=حلو;sour=حامض;salty=مالح;fresh=طازج;delicious=لذيذ;lamb=لحم غنم;chickpeas=حمص;olive oil=زيت الزيتون;honey=عسل;butter=زبدة;couscous=كسكس',
'we eat couscous on friday=نأكل الكسكس يوم الجمعة;the soup is too salty=الحساء مالح جدا;my grandmother makes delicious bread=جدتي تصنع خبزا لذيذا;add a little olive oil=أضف قليلا من زيت الزيتون;i like tea with honey=يعجبني الشاي بالعسل');
T('A2','أعمال المنزل','نقول do the dishes و do the laundry، لكن make the bed.',
'sweep=يكنس;iron=يكوي;laundry=غسيل;vacuum cleaner=مكنسة كهربائية;trash=قمامة;tidy=مرتب;dust=غبار;broom=مكنسة;dishes=أوان;messy=فوضوي;hang=يعلق;fold=يطوي',
'it is your turn to do the dishes=إنه دورك لغسل الأواني;take out the trash please=أخرج القمامة من فضلك;my room is messy=غرفتي فوضوية;i make my bed every morning=أرتب سريري كل صباح;he is folding his clothes=هو يطوي ملابسه');
T('A2','طباع الناس','للسؤال عن الطبع نقول What is he like، وللشكل What does he look like.',
'kind=لطيف;funny=مضحك;lazy=كسول;hardworking=مجتهد;clever=ذكي;brave=شجاع;friendly=ودود;serious=جاد;strange=غريب;famous=مشهور;helpful=خدوم;nervous=متوتر',
'our neighbor is very kind=جارنا لطيف جدا;my brother is lazy in the morning=أخي كسول في الصباح;she is a famous singer=هي مغنية مشهورة;he tells funny stories=يحكي قصصا مضحكة;i am nervous before the exam=أنا متوتر قبل الامتحان');
T('A2','وقت الفراغ','بعد enjoy نستعمل ing: I enjoy fishing.',
'theatre=مسرح;song=أغنية;singer=مغن;game=لعبة;puzzle=أحجية;picnic=نزهة;camping=تخييم;fishing=صيد السمك;chess=شطرنج;hiking=مشي في الجبال;free time=وقت فراغ;enjoy=يستمتع',
'what do you do in your free time=ماذا تفعل في وقت فراغك;we had a picnic near the river=تنزهنا قرب النهر;my grandfather plays chess=جدي يلعب الشطرنج;i enjoy fishing with my uncle=أستمتع بصيد السمك مع عمي;they went camping in the desert=ذهبوا للتخييم في الصحراء');
T('A2','عند طبيب الأسنان والإسعاف','للنصيحة: You should see a doctor.',
'dentist=طبيب أسنان;toothache=ألم الأسنان;burn=حرق;bandage=ضمادة;operation=عملية جراحية;wound=جرح;dizzy=مصاب بالدوار;sneeze=يعطس;blood pressure=ضغط الدم;healthy food=طعام صحي;breathe=يتنفس',
'i have a terrible toothache=لدي ألم أسنان شديد;you should see a dentist=ينبغي أن ترى طبيب أسنان;breathe slowly and sit down=تنفس ببطء واجلس;the nurse put a bandage on the wound=وضعت الممرضة ضمادة على الجرح;i feel dizzy=أشعر بالدوار');
T('A2','أفعال الحركة','للحدث الجاري الآن: am أو is أو are ثم الفعل مع ing: She is climbing.',
'climb=يتسلق;jump=يقفز;throw=يرمي;catch=يمسك;push=يدفع بيده;pull=يسحب;carry=يحمل بيده;drop=يسقط الشيء;kick=يركل;hold=يمسك بيده;lift=يرفع;fall=يقع',
'push the door to open it=ادفع الباب لفتحه;can you carry this box=هل يمكنك حمل هذا الصندوق;the boy is climbing the tree=الولد يتسلق الشجرة;do not drop the plates=لا تسقط الصحون;she threw the ball to me=رمت الكرة إلي');
T('A2','على الهاتف','على الهاتف نقول This is Amine ولا نقول I am Amine.',
'call=يتصل;hang up=ينهي المكالمة;charge=يشحن;connect=يربط;busy=مشغول;number=رقم;signal=إشارة;voicemail=بريد صوتي;contact=جهة اتصال;speaker=مكبر صوت;silent=صامت',
'can i speak to karim please=هل يمكنني التحدث إلى كريم من فضلك;the line is busy=الخط مشغول;i will call you back=سأعاود الاتصال بك;what is your phone number=ما رقم هاتفك;there is no signal here=لا توجد إشارة هنا');
})();

/* قواعد: [العنوان، الشرح، أمثلة، أسئلة (الجملة، الصحيح، خطأ، خطأ)] */
const GRAMMAR = [
['A1','فعل الكون: am / is / are','في العربية نقول «أنا طالب» بلا فعل، أما الإنجليزية فلا بد فيها من فعل يربط بين الجزأين.|<b>I</b> معها am. و<b>he, she, it</b> معها is. و<b>you, we, they</b> معها are.|للنفي نضيف not بعد الفعل، وللسؤال نقدم الفعل على الفاعل.',
 'I am a student.=أنا طالب.;She is not at home.=هي ليست في البيت.;Are you ready?=هل أنت جاهز؟',
 [['They ___ my friends.','are','is','am'],['I ___ from Algeria.','am','is','are'],['___ he a teacher?','Is','Are','Am'],['We ___ not hungry.','are','is','am'],['My sister ___ tired.','is','are','am']]],
['A1','a / an / the','<b>a</b> و <b>an</b> للشيء غير المحدد، مثل «كتاب» بالتنوين. و<b>the</b> للمعروف، مثل «الكتاب».|نستعمل an قبل الصوت المتحرك: an apple. والعبرة بالصوت لا بالحرف: an hour, a university.|لا نضع a أو an قبل الجمع ولا قبل ما لا يعد مثل water.',
 'I have a car.=عندي سيارة.;She eats an orange.=تأكل برتقالة.;The car is red.=السيارة حمراء.',
 [['I want ___ apple.','an','a','some of'],['He is ___ doctor.','a','an','the a'],['We waited for ___ hour.','an','a','one of'],['I bought a bag. ___ bag is black.','The','A','An'],['She drinks ___ every day.','water','a water','an water']]],
['A1','الجمع','القاعدة: نضيف s. book تصبح books.|بعد s, x, ch, sh نضيف es: bus تصبح buses. والاسم المنتهي بحرف ساكن ثم y يأخذ ies: city تصبح cities.|جموع شاذة تحفظ: men, women, children, feet, teeth, people.',
 'two boxes=صندوقان;three babies=ثلاثة رضع;many children=أطفال كثيرون',
 [['There are two ___ in the street.','buses','buss','bus'],['I have three ___.','children','childs','childrens'],['She visited many ___.','cities','citys','city'],['Brush your ___.','teeth','tooths','teeths'],['Five ___ work here.','women','womans','womens']]],
['A1','المضارع البسيط','للعادات والحقائق الثابتة: I work, you work, they work.|مع <b>he, she, it</b> نضيف s: He works. وهذا أكثر خطأ يقع فيه المبتدئون.|بعد ch, sh, s, x, o نضيف es: watches, goes. و have تصبح has.',
 'I drink tea.=أشرب الشاي.;She goes to school.=تذهب إلى المدرسة.;He has a dog.=لديه كلب.',
 [['My father ___ in a bank.','works','work','working'],['They ___ football.','play','plays','playing'],['She ___ two brothers.','has','have','haves'],['He ___ TV at night.','watches','watchs','watch'],['We ___ early.','sleep','sleeps','sleeping']]],
['A1','السؤال والنفي بـ do / does','للسؤال نبدأ بـ <b>Do</b> أو <b>Does</b>، وDoes مع he و she و it.|للنفي: do not (don\'t) أو does not (doesn\'t) قبل الفعل.|انتبه: بعد does يعود الفعل بلا s لأن does أخذتها.',
 'Do you like fish?=هل يعجبك السمك؟;She does not eat meat.=لا تأكل اللحم.;Where does he live?=أين يسكن؟',
 [['___ you speak English?','Do','Does','Are'],['She doesn\'t ___ coffee.','like','likes','liking'],['___ your brother work here?','Does','Do','Is'],['I ___ know the answer.','don\'t','doesn\'t','am not'],['What time ___ the bank open?','does','do','is']]],
['A1','can: القدرة والطلب','can تأتي قبل الفعل المجرد، ولا تتغير مع أي ضمير ولا تأخذ s.|النفي cannot أو can\'t. والسؤال: Can you…? وهو أيضا طلب مهذب.',
 'I can swim.=أستطيع السباحة.;He can\'t come today.=لا يستطيع المجيء اليوم.;Can you help me?=هل يمكنك مساعدتي؟',
 [['She can ___ three languages.','speak','speaks','to speak'],['___ I open the window?','Can','Do can','Am'],['He ___ drive. He is ten.','can\'t','doesn\'t can','not can'],['We can ___ tomorrow.','meet','to meet','meeting'],['Can you ___ me?','hear','hears','hearing']]],
['A1','الملكية','my لي، your لك، his له، her لها، our لنا، their لهم. وتأتي قبل الاسم.|مع اسم الشخص نضيف <b>\'s</b>: Karim\'s car تعني سيارة كريم. لاحظ أن الترتيب عكس العربية.',
 'This is her phone.=هذا هاتفها.;Sara\'s house is big.=بيت سارة كبير.;Our teacher is kind.=أستاذنا لطيف.',
 [['Ali loves ___ mother.','his','her','he'],['Mona is with ___ sister.','her','his','she'],['This is ___ car.','Karim\'s','Karim','of Karim'],['We like ___ school.','our','us','we'],['They sold ___ house.','their','they','them']]],
['A1','There is / There are','لنقول «يوجد» أو «هناك»: There is للمفرد، و There are للجمع.|السؤال: Is there…? و Are there…?',
 'There is a cafe here.=يوجد مقهى هنا.;There are two banks.=يوجد بنكان.;Is there a pharmacy near here?=هل توجد صيدلية قريبة؟',
 [['There ___ a book on the table.','is','are','be'],['There ___ many people.','are','is','has'],['___ there a bus today?','Is','Are','Does'],['There ___ no eggs in the fridge.','are','is','am'],['There ___ some milk.','is','are','have']]],
['A1','المضارع المستمر','لما يحدث الآن: am / is / are ثم الفعل مع <b>ing</b>.|الفعل المنتهي بـ e يحذفها: write تصبح writing. وrun تصبح running.|لا نستعمله عادة مع know, want, like, need.',
 'I am eating.=أنا آكل الآن.;They are playing.=هم يلعبون.;What are you doing?=ماذا تفعل؟',
 [['Look! It ___ raining.','is','are','does'],['She is ___ a letter.','writing','writeing','writes'],['We ___ watching a film now.','are','is','do'],['I ___ the answer now.','know','am knowing','knowing'],['What ___ you doing?','are','do','is']]],
['A2','الماضي البسيط','لحدث انتهى في وقت محدد: نضيف ed. وتوجد أفعال شاذة تحفظ مثل went و ate.|السؤال والنفي بـ <b>did</b>، وبعدها يعود الفعل إلى أصله.',
 'I visited my uncle.=زرت عمي.;Did you see him?=هل رأيته؟;She did not go.=لم تذهب.',
 [['We ___ to the beach yesterday.','went','go','goed'],['Did you ___ the film?','see','saw','seen'],['She didn\'t ___ me.','call','called','calls'],['He ___ very late last night.','arrived','arrive','arrives'],['Where ___ you born?','were','did','was']]],
['A2','المستقبل: will و going to','<b>going to</b> لخطة قررتها من قبل. و<b>will</b> لقرار في اللحظة أو وعد أو توقع.|بعد will يأتي الفعل المجرد دائما.',
 'I am going to visit Oran.=سأزور وهران (خطة).;I will help you.=سأساعدك (قرار الآن).;It will not rain.=لن تمطر.',
 [['The phone is ringing. I ___ answer it.','will','am going','going to'],['We are going ___ a house next year.','to buy','buy','buying'],['She will ___ you tomorrow.','call','calls','to call'],['Look at the clouds! It ___ rain.','is going to','goes to','will to'],['I promise I ___ be late.','won\'t','don\'t','am not']]],
['A2','المقارنة','الصفة القصيرة تأخذ <b>er</b> ثم than: taller than. والطويلة نضع قبلها <b>more</b>: more expensive than.|للتفضيل المطلق: the tallest, the most expensive.|شاذ: good, better, the best. bad, worse, the worst.',
 'Algiers is bigger than Annaba.=الجزائر العاصمة أكبر من عنابة.;This is the best cafe.=هذا أفضل مقهى.;Gold is more expensive than silver.=الذهب أغلى من الفضة.',
 [['My car is ___ than yours.','faster','more fast','fastest'],['This is the ___ day of my life.','best','better','goodest'],['English is ___ than Chinese.','easier','easyer','more easy'],['The blue bag is ___ expensive.','more','most than','er'],['She is taller ___ me.','than','that','from']]],
['A2','some, any, much, many','<b>some</b> في الإثبات، و<b>any</b> في النفي والسؤال.|<b>many</b> مع المعدود، و<b>much</b> مع غير المعدود، و a lot of مع الاثنين.',
 'I have some money.=لدي بعض المال.;Do you have any questions?=هل لديك أي أسئلة؟;How much sugar?=كم من السكر؟',
 [['There isn\'t ___ bread.','any','some','many'],['How ___ brothers do you have?','many','much','lot'],['I bought ___ apples.','some','any','much'],['We don\'t have ___ time.','much','many','some'],['She has ___ friends.','a lot of','much','any']]],
['A2','must و should و have to','<b>must</b> و <b>have to</b> للواجب، و<b>should</b> للنصيحة.|انتبه: mustn\'t تعني ممنوع، أما don\'t have to فتعني ليس ضروريا.',
 'You should sleep early.=ينبغي أن تنام مبكرا.;You mustn\'t smoke here.=ممنوع التدخين هنا.;You don\'t have to pay.=لست مضطرا للدفع.',
 [['You look tired. You ___ rest.','should','mustn\'t','don\'t have to'],['You ___ touch it! It is hot.','mustn\'t','must','should'],['It\'s free. You ___ pay.','don\'t have to','mustn\'t','must'],['He has ___ work on Saturday.','to','for','at'],['We must ___ now.','leave','to leave','leaving']]],
['A2','الماضي المستمر','لحدث كان جاريا في لحظة من الماضي: was أو were ثم ing.|نستعمله كثيرا مع when لحدث قاطع: I was sleeping when he called.',
 'I was cooking at six.=كنت أطبخ على السادسة.;They were playing when it rained.=كانوا يلعبون عندما أمطرت.;What were you doing?=ماذا كنت تفعل؟',
 [['I ___ sleeping when you called.','was','were','am'],['They ___ watching a match.','were','was','are'],['She was reading when the light ___ out.','went','goes','was going'],['What ___ you doing at ten?','were','was','did'],['He ___ listening to me.','wasn\'t','weren\'t','didn\'t']]],
['A2','المضارع التام','have أو has ثم التصريف الثالث. يربط الماضي بالحاضر: تجربة أو نتيجة ما زالت قائمة.|مع ever و never و already و yet. ولا نستعمله مع وقت محدد مثل yesterday.|<b>for</b> للمدة، و<b>since</b> لنقطة البداية.',
 'I have finished.=لقد أنهيت.;Have you ever seen the sea?=هل رأيت البحر من قبل؟;She has lived here since 2020.=تسكن هنا منذ 2020.',
 [['I ___ never been to London.','have','has','am'],['She has ___ her homework.','done','did','do'],['We have lived here ___ ten years.','for','since','from'],['I ___ him yesterday.','saw','have seen','have saw'],['Have you finished ___?','yet','never','ago']]]
].map(([k, n, e, x, q]) => ({ k, n, e: e.split('|'), x: x.split(';').map(y => y.split('=')), q }));

/* قصص وحوارات: كل سطر «المتكلم|الإنجليزية|العربية» */
const STORIES = [
['A1','☕','في المقهى','Waiter|Good morning! What would you like?|صباح الخير! ماذا تريد؟\nAmine|A coffee with milk, please.|قهوة بالحليب من فضلك.\nWaiter|Do you want sugar?|هل تريد السكر؟\nAmine|No, thank you. How much is it?|لا شكرا. بكم هي؟\nWaiter|One hundred dinars.|مئة دينار.\nAmine|Here you are. Oh no! It is salt, not sugar!|تفضل. يا إلهي! هذا ملح وليس سكرا!\nWaiter|You said no sugar!|أنت قلت بلا سكر!',
 [['ماذا طلب أمين؟','A coffee with milk','A cup of tea','A glass of juice'],['بكم القهوة؟','One hundred dinars','Two hundred dinars','Fifty dinars'],['ما المشكلة في النهاية؟','There is salt in the coffee','The coffee is cold','He has no money']]],
['A1','🔑','أين المفاتيح؟','Lina|Mom, where are my keys?|أمي، أين مفاتيحي؟\nMother|Are they on the table?|هل هي على الطاولة؟\nLina|No, they are not.|لا، ليست هناك.\nMother|Look under the bed.|انظري تحت السرير.\nLina|I see one shoe and the cat, but no keys.|أرى فردة حذاء والقطة، لكن لا مفاتيح.\nMother|Lina, what is in your hand?|لينا، ماذا في يدك؟\nLina|Oh... my keys.|أوه... مفاتيحي.',
 [['ماذا وجدت لينا تحت السرير؟','A shoe and the cat','The keys','Her phone'],['أين كانت المفاتيح؟','In her hand','On the table','In the car'],['مع من تتكلم لينا؟','Her mother','Her sister','Her teacher']]],
['A1','🦊','الثعلب فنّوك','Story|Fennouk is a small fox with very big ears.|فنّوك ثعلب صغير بأذنين كبيرتين جدا.\nStory|He lives in the desert, near Tamanrasset.|يعيش في الصحراء قرب تمنراست.\nStory|In the day it is hot, so he sleeps.|في النهار الجو حار، لذلك ينام.\nStory|At night he walks and listens.|في الليل يمشي ويستمع.\nStory|One night he hears a new word: "hello".|ذات ليلة يسمع كلمة جديدة: مرحبا.\nStory|A tourist is talking to a camel!|سائح يكلم جملا!\nStory|Fennouk smiles. "I want to learn English too."|يبتسم فنّوك: أنا أيضا أريد تعلم الإنجليزية.',
 [['أين يعيش فنّوك؟','In the desert','In the city','Near the sea'],['متى ينام؟','In the day','At night','In the evening'],['مع من كان السائح يتكلم؟','A camel','A fox','A driver']]],
['A1','🚕','في سيارة الأجرة','Driver|Hello! Where are you going?|مرحبا! إلى أين تذهب؟\nYacine|To the train station, please.|إلى محطة القطار من فضلك.\nDriver|What time is your train?|على كم قطارك؟\nYacine|At nine. Am I late?|على التاسعة. هل أنا متأخر؟\nDriver|It is eight fifty. The station is near.|إنها الثامنة وخمسون دقيقة. المحطة قريبة.\nYacine|Great! How near?|رائع! كم هي قريبة؟\nDriver|Look behind you. It is there.|انظر خلفك. إنها هناك.',
 [['إلى أين يريد ياسين الذهاب؟','To the train station','To the airport','To the hotel'],['على كم قطاره؟','At nine','At eight','At ten'],['أين المحطة؟','Behind him','Very far','Near the sea']]],
['A1','🎂','عيد الميلاد','Nour|Today is my grandfather\'s birthday.|اليوم عيد ميلاد جدي.\nSami|How old is he?|كم عمره؟\nNour|He is eighty years old.|عمره ثمانون سنة.\nSami|Do you have a gift for him?|هل لديك هدية له؟\nNour|Yes, a new phone.|نعم، هاتف جديد.\nSami|Does he like phones?|هل يحب الهواتف؟\nNour|He sends me fifty messages every day!|يرسل لي خمسين رسالة كل يوم!',
 [['كم عمر الجد؟','Eighty','Fifty','Sixty'],['ما الهدية؟','A new phone','A cake','A book'],['كم رسالة يرسل كل يوم؟','Fifty','Five','Eighty']]],
['A1','🛒','في السوق','Seller|Fresh tomatoes! Cheap tomatoes!|طماطم طازجة! طماطم رخيصة!\nSara|How much is a kilo?|بكم الكيلو؟\nSeller|Eighty dinars.|ثمانون دينارا.\nSara|That is expensive. Sixty?|هذا غال. ستون؟\nSeller|Seventy, and I give you a lemon.|سبعون، وأعطيك ليمونة.\nSara|Two lemons.|ليمونتان.\nSeller|You are good at this. OK!|أنت ماهرة في هذا. موافق!',
 [['ماذا تشتري سارة؟','Tomatoes','Potatoes','Oranges'],['ما السعر الأخير للكيلو؟','Seventy dinars','Eighty dinars','Sixty dinars'],['ماذا أخذت أيضا؟','Two lemons','One lemon','A bag']]],
['A2','✈️','الحقيبة الخطأ','Story|Rania arrived in London at midnight.|وصلت رانيا إلى لندن في منتصف الليل.\nStory|She took a black suitcase and went to her hotel.|أخذت حقيبة سوداء وذهبت إلى فندقها.\nStory|When she opened it, she found men\'s shoes and a chess set.|عندما فتحتها وجدت أحذية رجالية ولعبة شطرنج.\nStory|She called the number on the suitcase.|اتصلت بالرقم المكتوب على الحقيبة.\nMan|I have your suitcase too! It is full of couscous.|حقيبتك عندي أيضا! إنها مليئة بالكسكس.\nRania|It is a gift for my aunt. Please do not eat it!|إنها هدية لخالتي. من فضلك لا تأكلها!\nStory|They met the next morning, and he was still hungry.|التقيا في الصباح التالي، وكان ما يزال جائعا.\nStory|So Rania invited him to lunch with her aunt.|فدعته رانيا إلى الغداء مع خالتها.',
 [['ماذا وجدت رانيا في الحقيبة؟','Shoes and a chess set','Books and clothes','A camera'],['لمن الكسكس؟','For her aunt','For the man','For the hotel'],['كيف انتهت القصة؟','They had lunch together','She lost her suitcase','He ate the couscous']]],
['A2','💼','المقابلة','Manager|Thank you for coming. Tell me about yourself.|شكرا لمجيئك. حدثني عن نفسك.\nKarim|I studied computer science in Oran, and I worked in a small company for two years.|درست الإعلام الآلي في وهران وعملت سنتين في شركة صغيرة.\nManager|Why did you leave?|لماذا غادرت؟\nKarim|I wanted to learn new skills.|أردت أن أتعلم مهارات جديدة.\nManager|What is your biggest weakness?|ما أكبر نقطة ضعف لديك؟\nKarim|I am too honest.|أنا صريح أكثر من اللازم.\nManager|I do not think that is a weakness.|لا أظن أن هذه نقطة ضعف.\nKarim|I do not care what you think.|لا يهمني ما تظنه.',
 [['أين درس كريم؟','In Oran','In Algiers','In London'],['لماذا ترك عمله؟','To learn new skills','For a higher salary','Because he was sick'],['ما نقطة ضعفه؟','He is too honest','He is lazy','He is always late']]],
['A2','🏔️','ليلة في الجبل','Story|Last winter, four friends went hiking in Djurdjura.|الشتاء الماضي ذهب أربعة أصدقاء للمشي في جرجرة.\nStory|In the afternoon it started to snow, and they could not see the road.|بعد الظهر بدأ الثلج يتساقط ولم يستطيعوا رؤية الطريق.\nStory|Their phones had no signal.|لم تكن في هواتفهم إشارة.\nStory|Suddenly they heard a dog.|فجأة سمعوا كلبا.\nStory|They followed it to a small house.|تبعوه إلى بيت صغير.\nStory|An old woman opened the door. "You are late. The soup is ready."|فتحت عجوز الباب: تأخرتم، الحساء جاهز.\nStory|"Did you know we were coming?" they asked.|سألوا: هل كنت تعرفين أننا قادمون؟\nStory|"No," she said, "but the dog always brings somebody."|قالت: لا، لكن الكلب يحضر أحدا دائما.',
 [['لماذا ضاعوا؟','Because of the snow','Because it was night','Because they had no map'],['من قادهم إلى البيت؟','A dog','An old man','A light'],['ماذا كان جاهزا؟','The soup','The tea','The beds']]],
['A2','🩺','عند الطبيب','Doctor|What is the problem?|ما المشكلة؟\nHakim|Everything hurts. My head, my knee, my stomach.|كل شيء يؤلمني: رأسي وركبتي ومعدتي.\nDoctor|Show me. Touch your head.|أرني. المس رأسك.\nHakim|Ouch!|آي!\nDoctor|Now touch your knee.|الآن المس ركبتك.\nHakim|Ouch! It is terrible, doctor.|آي! هذا فظيع يا دكتور.\nDoctor|Mr Hakim, your knee is fine. Your finger is broken.|سيد حكيم، ركبتك سليمة. إصبعك هو المكسور.',
 [['ما المشكلة الحقيقية؟','His finger is broken','His knee is broken','He has a headache'],['ماذا طلب الطبيب أولا؟','Touch your head','Touch your knee','Sit down'],['ما حال ركبته؟','It is fine','It is broken','It is burned']]]
].map(([k, i, n, l, q]) => ({ k, i, n, l: l.split('\n').map(x => x.split('|')), q }));
