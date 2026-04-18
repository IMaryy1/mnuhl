
const dictionary = {
  "سعيد": { meaning: "مسرور وفرِح", opposite: "حزين", level: "سهل" },
  "كبير": { meaning: "ضخم أو واسع", opposite: "صغير", level: "سهل" },
  "سريع": { meaning: "يتم في وقت قصير", opposite: "بطيء", level: "سهل" },
  "جميل": { meaning: "حسن الشكل", opposite: "قبيح", level: "سهل" },
  "قوي": { meaning: "شديد وصلب", opposite: "ضعيف", level: "سهل" },
  "شجاع": { meaning: "لا يخاف", opposite: "جبان", level: "سهل" },
  "صادق": { meaning: "يقول الحقيقة", opposite: "كاذب", level: "سهل" },
  "نشيط": { meaning: "مليء بالحركة", opposite: "كسول", level: "سهل" },
  "كريم": { meaning: "يعطي بسخاء", opposite: "بخيل", level: "سهل" },
  "هادئ": { meaning: "غير صاخب", opposite: "مزعج", level: "سهل" },

  "متفائل": { meaning: "ينظر إلى الأمور بإيجابية", opposite: "متشائم", level: "متوسط" },
  "غامض": { meaning: "غير واضح", opposite: "واضح", level: "متوسط" },
  "عميق": { meaning: "له عمق كبير", opposite: "سطحي", level: "متوسط" },
  "مجتهد": { meaning: "يبذل جهداً كبيراً", opposite: "مهمل", level: "متوسط" },
  "حذر": { meaning: "ينتبه ويتجنب الخطر", opposite: "متهور", level: "متوسط" },
  "منظم": { meaning: "يرتب الأشياء", opposite: "فوضوي", level: "متوسط" },
  "مبدع": { meaning: "يأتي بأفكار جديدة", opposite: "تقليدي", level: "متوسط" },
  "متفوق": { meaning: "متميز ومتقدم", opposite: "ضعيف", level: "متوسط" },
  "متعاون": { meaning: "يساعد الآخرين", opposite: "أناني", level: "متوسط" },
  "متزن": { meaning: "متوازن في تصرفاته", opposite: "متهور", level: "متوسط" },
  "متسامح": { meaning: "يسامح بسهولة", opposite: "قاسٍ", level: "متوسط" },
  "منضبط": { meaning: "يلتزم بالقوانين", opposite: "فوضوي", level: "متوسط" },
  "مشرق": { meaning: "مليء بالحيوية والنور", opposite: "مظلم", level: "متوسط" },
  "راقي": { meaning: "أنيق ورفيع", opposite: "متدنٍ", level: "متوسط" },
  "متميز": { meaning: "مختلف للأفضل", opposite: "عادي", level: "متوسط" },

  "فطن": { meaning: "شديد الذكاء وسريع الفهم", opposite: "غافل", level: "صعب" },
  "حصيف": { meaning: "حكيم في تصرفاته", opposite: "متهور", level: "صعب" },
  "ودود": { meaning: "محب للآخرين", opposite: "كاره", level: "صعب" },
  "متردد": { meaning: "غير حاسم", opposite: "حازم", level: "صعب" },
  "مُتقن": { meaning: "يؤدي العمل بإحكام", opposite: "مهمل", level: "صعب" },
  "عشوائي": { meaning: "بدون تنظيم", opposite: "منظم", level: "صعب" },
  "مبتهج": { meaning: "شديد السرور", opposite: "محزون", level: "صعب" },
  "كئيب": { meaning: "شديد الحزن", opposite: "سعيد", level: "صعب" },
  "مهيب": { meaning: "عظيم ومثير للرهبة", opposite: "هيّن", level: "صعب" },
  "بليغ": { meaning: "فصيح في الكلام", opposite: "ضعيف التعبير", level: "صعب" },
  "وقور": { meaning: "هادئ ومحترم", opposite: "مستهتر", level: "صعب" },
  "جسور": { meaning: "شجاع جداً", opposite: "جبان", level: "صعب" },
  "صارم": { meaning: "شديد وحازم", opposite: "متساهل", level: "صعب" },
  "رصين": { meaning: "ثابت وعاقل", opposite: "طائش", level: "صعب" },
  "مبهم": { meaning: "غير واضح المعنى", opposite: "واضح", level: "صعب" },
  "مرهف": { meaning: "حساس جداً", opposite: "قاسٍ", level: "صعب" },
  "دهاء": { meaning: "ذكاء شديد مع حيلة", opposite: "سذاجة", level: "صعب" },
  "متقشف": { meaning: "يعيش ببساطة ويبتعد عن الترف", opposite: "مترف", level: "صعب" }
,
"مترف": { meaning: "يعيش في رفاهية", opposite: "متقشف", level: "صعب" },
"متشائم": { meaning: "ينظر بسلبية", opposite: "متفائل", level: "متوسط" },
"مقدام": { meaning: "شجاع جداً", opposite: "جبان", level: "صعب" },
"لبق": { meaning: "حسن التصرف بالكلام", opposite: "فظ", level: "متوسط" },
"حكيم": { meaning: "يتصرف بعقل", opposite: "متهور", level: "متوسط" },
"جليل": { meaning: "عظيم القدر", opposite: "حقير", level: "صعب" },
"بارع": { meaning: "ماهر جداً", opposite: "ضعيف", level: "متوسط" },
"متين": { meaning: "قوي وثابت", opposite: "هش", level: "متوسط" },
"لين": { meaning: "سهل التعامل", opposite: "قاسٍ", level: "متوسط" },
"قاسٍ": { meaning: "شديد بدون رحمة", opposite: "لين", level: "متوسط" },
"ساذج": { meaning: "قليل الفهم", opposite: "فطن", level: "صعب" },
"حازم": { meaning: "صارم في قراره", opposite: "متردد", level: "متوسط" },
"متواضع": { meaning: "لا يتكبر", opposite: "متكبر", level: "متوسط" },
"متكبر": { meaning: "يرى نفسه أعلى", opposite: "متواضع", level: "متوسط" },
"غامر": { meaning: "يحب المخاطرة", opposite: "حذر", level: "متوسط" },
"رقيق": { meaning: "لطيف المشاعر", opposite: "قاسٍ", level: "متوسط" },
"فظ": { meaning: "سيء التعامل", opposite: "لبق", level: "متوسط" },
"مشرق": { meaning: "مليء بالنور", opposite: "مظلم", level: "متوسط" },
"مظلم": { meaning: "خالي من النور", opposite: "مشرق", level: "متوسط" },
"بطيء": { meaning: "يأخذ وقت", opposite: "سريع", level: "سهل" },
"ذكي": { meaning: "سريع الفهم", opposite: "غبي", level: "سهل" },
"غبي": { meaning: "قليل الفهم", opposite: "ذكي", level: "سهل" }};

function shuffle(array){
  const arr = [...array];
  for(let i = arr.length - 1; i > 0; i--){
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function handleSearch(){
  const input = document.getElementById("wordInput");
  const result = document.getElementById("result");
  const meaning = document.getElementById("meaning");
  const opposite = document.getElementById("opposite");
  const level = document.getElementById("level");
  if(!input || !result || !meaning || !opposite || !level) return;
  const word = input.value.trim();
  if(dictionary[word]){
    meaning.textContent = dictionary[word].meaning;
    opposite.textContent = dictionary[word].opposite;
    level.textContent = dictionary[word].level;
  }else if(word === ""){
    meaning.textContent = "يرجى إدخال كلمة أولاً";
    opposite.textContent = "ثم الضغط على زر البحث";
    level.textContent = "-";
  }else{
    meaning.textContent = "الكلمة غير موجودة في القاموس الحالي";
    opposite.textContent = "جرّبي كلمة أخرى من الكلمات المتاحة";
    level.textContent = "-";
  }
  result.style.display = "block";
}
function fillWord(word){
  const input = document.getElementById("wordInput");
  if(!input) return;
  input.value = word;
  handleSearch();
}
function clearResult(){
  const input = document.getElementById("wordInput");
  const result = document.getElementById("result");
  const meaning = document.getElementById("meaning");
  const opposite = document.getElementById("opposite");
  const level = document.getElementById("level");
  if(input) input.value = "";
  if(meaning) meaning.textContent = "";
  if(opposite) opposite.textContent = "";
  if(level) level.textContent = "";
  if(result) result.style.display = "none";
}
function populateWordList(){
  const list = document.getElementById("wordList");
  if(!list) return;
  const words = Object.keys(dictionary);
  list.innerHTML = words.map(word => `<div class="word-pill">${word}</div>`).join("");
}

/* Quiz */
const quizBank = [
  { word:"فطن", answer:"شديد الذكاء وسريع الفهم", options:["شديد الذكاء وسريع الفهم","شديد الحزن","بدون تنظيم"] },
  { word:"حصيف", answer:"حكيم في تصرفاته", options:["حكيم في تصرفاته","محب للآخرين","لا يخاف"] },
  { word:"ودود", answer:"محب للآخرين", options:["محب للآخرين","غير واضح","غير حاسم"] },
  { word:"مجتهد", answer:"يبذل جهداً كبيراً", options:["يبذل جهداً كبيراً","يتوقع الأمور السيئة","ضخم أو واسع"] },
  { word:"غامض", answer:"غير واضح", options:["غير واضح","غير صاخب","مسرور وفرِح"] },
  { word:"حذر", answer:"ينتبه ويتجنب الخطر", options:["ينتبه ويتجنب الخطر","يقول الحقيقة","يعطي بسخاء"] },
  { word:"متردد", answer:"غير حاسم", options:["غير حاسم","لا يخاف","يتم في وقت قصير"] },
  { word:"مُتقن", answer:"يؤدي العمل بإحكام", options:["يؤدي العمل بإحكام","ينظر إلى الأمور بإيجابية","له عمق كبير"] },
  { word:"مهيب", answer:"عظيم ومثير للرهبة", options:["عظيم ومثير للرهبة","فصيح في الكلام","مليء بالحيوية والنور"] },
  { word:"بليغ", answer:"فصيح في الكلام", options:["فصيح في الكلام","شديد وحازم","غير واضح المعنى"] },
  { word:"وقور", answer:"هادئ ومحترم", options:["هادئ ومحترم","يعيش ببساطة ويبتعد عن الترف","يساعد الآخرين"] },
  { word:"جسور", answer:"شجاع جداً", options:["شجاع جداً","مختلف للأفضل","فصيح في الكلام"] },
  { word:"صارم", answer:"شديد وحازم", options:["شديد وحازم","بدون تنظيم","يسامح بسهولة"] },
  { word:"رصين", answer:"ثابت وعاقل", options:["ثابت وعاقل","ضعيف التعبير","شديد السرور"] },
  { word:"مرهف", answer:"حساس جداً", options:["حساس جداً","غير صاخب","ينتبه ويتجنب الخطر"] },
  { word:"دهاء", answer:"ذكاء شديد مع حيلة", options:["ذكاء شديد مع حيلة","متميز ومتقدم","يضطرب في قراره"] }
];
let quizQuestions = [];
let quizIndex = 0;
let quizScore = 0;
let quizLocked = false;

function startQuiz(){
  if(!document.getElementById("quizWord")) return;
  quizQuestions = shuffle(quizBank).slice(0,8);
  quizIndex = 0;
  quizScore = 0;
  renderQuiz();
}
function renderQuiz(){
  const questionNo = document.getElementById("questionNo");
  const score = document.getElementById("score");
  const quizWord = document.getElementById("quizWord");
  const options = document.getElementById("options");
  const message = document.getElementById("message");
  const nextBtn = document.getElementById("nextBtn");
  const current = quizQuestions[quizIndex];
  if(!current) return;

  questionNo.textContent = `${quizIndex + 1} / ${quizQuestions.length}`;
  score.textContent = `${quizScore}`;
  quizWord.textContent = current.word;
  message.textContent = "";
  message.className = "message";
  nextBtn.style.display = "none";
  nextBtn.textContent = "التالي";
  nextBtn.onclick = nextQuestion;
  quizLocked = false;

  const mixed = shuffle(current.options);
  options.innerHTML = "";
  mixed.forEach(opt => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = opt;
    btn.onclick = () => chooseOption(btn, opt);
    options.appendChild(btn);
  });
}
function chooseOption(button, selected){
  if(quizLocked) return;
  quizLocked = true;
  const current = quizQuestions[quizIndex];
  const message = document.getElementById("message");
  const nextBtn = document.getElementById("nextBtn");
  const buttons = document.querySelectorAll(".option-btn");

  buttons.forEach(btn => {
    if(btn.textContent === current.answer) btn.classList.add("correct");
  });

  if(selected === current.answer){
    button.classList.add("correct");
    quizScore += 1;
    document.getElementById("score").textContent = quizScore;
    message.textContent = "إجابة صحيحة!";
    message.className = "message good";
  }else{
    button.classList.add("wrong");
    message.textContent = "إجابة غير صحيحة. حاولي مرة أخرى في السؤال التالي.";
    message.className = "message bad";
  }
  nextBtn.style.display = "inline-block";
}
function nextQuestion(){
  quizIndex += 1;
  if(quizIndex < quizQuestions.length){
    renderQuiz();
  }else{
    finishQuiz();
  }
}
function finishQuiz(){
  const quizWord = document.getElementById("quizWord");
  const options = document.getElementById("options");
  const message = document.getElementById("message");
  const nextBtn = document.getElementById("nextBtn");
  const questionNo = document.getElementById("questionNo");
  questionNo.textContent = "تم الانتهاء";
  quizWord.textContent = `النتيجة النهائية: ${quizScore} / ${quizQuestions.length}`;
  options.innerHTML = "";
  nextBtn.textContent = "إعادة اللعبة";
  nextBtn.style.display = "inline-block";
  nextBtn.onclick = startQuiz;

  if(quizScore >= 7){
    message.textContent = "ممتاز جداً! أداء رائع.";
    message.className = "message good";
  }else if(quizScore >= 4){
    message.textContent = "أداء جميل. يمكنك إعادة المحاولة لتحسين الدرجة.";
    message.className = "message good";
  }else{
    message.textContent = "بداية جيدة. أعيدي المحاولة لرفع النتيجة.";
    message.className = "message bad";
  }
}

/* Drag */
const dragBank = [
  {word:"شجاع", meaning:"لا يخاف"},
  {word:"جميل", meaning:"حسن الشكل"},
  {word:"فطن", meaning:"شديد الذكاء وسريع الفهم"},
  {word:"غامض", meaning:"غير واضح"},
  {word:"ودود", meaning:"محب للآخرين"},
  {word:"بليغ", meaning:"فصيح في الكلام"},
  {word:"وقور", meaning:"هادئ ومحترم"},
  {word:"جسور", meaning:"شجاع جداً"},
  {word:"صارم", meaning:"شديد وحازم"},
  {word:"مرهف", meaning:"حساس جداً"}
];
let dragCorrect = 0;

function initDragGame(){
  const wordHolder = document.getElementById("dragWords");
  const dropHolder = document.getElementById("dropZones");
  const progress = document.getElementById("dragProgress");
  if(!wordHolder || !dropHolder || !progress) return;

  dragCorrect = 0;
  progress.textContent = `عدد الإجابات الصحيحة: 0 / ${dragBank.length}`;
  wordHolder.innerHTML = shuffle(dragBank).map(item => `<div class="drag-word" draggable="true" data-word="${item.word}">${item.word}</div>`).join("");
  dropHolder.innerHTML = shuffle(dragBank).map(item => `
    <div class="drop-card">
      <div>${item.meaning}</div>
      <div class="drop-target" data-answer="${item.word}">اسحبي الكلمة هنا</div>
    </div>
  `).join("");

  let dragged = null;
  document.querySelectorAll(".drag-word").forEach(word => {
    word.addEventListener("dragstart", () => {
      if(word.classList.contains("used")) return;
      dragged = word;
    });
  });

  document.querySelectorAll(".drop-target").forEach(target => {
    target.addEventListener("dragover", (e) => {
      e.preventDefault();
      if(!target.classList.contains("correct")) target.classList.add("over");
    });
    target.addEventListener("dragleave", () => target.classList.remove("over"));
    target.addEventListener("drop", (e) => {
      e.preventDefault();
      target.classList.remove("over");
      if(!dragged || target.classList.contains("correct")) return;
      if(dragged.dataset.word === target.dataset.answer){
        target.textContent = dragged.dataset.word;
        target.classList.remove("wrong");
        target.classList.add("correct");
        dragged.classList.add("used");
        dragCorrect += 1;
        progress.textContent = `عدد الإجابات الصحيحة: ${dragCorrect} / ${dragBank.length}`;
        if(dragCorrect === dragBank.length){
          progress.textContent = `أحسنتِ! تم إنهاء اللعبة بنجاح (${dragCorrect} / ${dragBank.length})`;
        }
      }else{
        target.classList.add("wrong");
        setTimeout(() => target.classList.remove("wrong"), 700);
      }
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("wordInput");
  if(input){
    input.addEventListener("keydown", (e) => {
      if(e.key === "Enter") handleSearch();
    });
  }
  populateWordList();
  startQuiz();
  initDragGame();
});
