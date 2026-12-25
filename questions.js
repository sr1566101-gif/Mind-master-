
function openHistory() {
  $("homePage").hidden = true;
  $("historyMenu").hidden = false;
  $("quiz").hidden = true;
  $("result").hidden = true;
}

function startHistoryQuiz() {
  $("historyMenu").hidden = true;
  $("result").hidden = true;
  $("quiz").hidden = false;
  current = 0;
  marks = 0;
  show();
}

function backHome() {
  $("historyMenu").hidden = true;
  $("quiz").hidden = true;
  $("result").hidden = true;
  $("homePage").hidden = false;
}
