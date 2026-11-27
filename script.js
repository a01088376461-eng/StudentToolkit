// ==========================================
// 1. 글자 수 계산기
// ==========================================
const charTextInput = document.getElementById("charTextInput");
const excludeSpaceCheckbox = document.getElementById("excludeSpaceCheckbox");
const charResetBtn = document.getElementById("charResetBtn");
const charCountResult = document.getElementById("charCountResult");

function updateCharCount() {
  const text = charTextInput.value;

  if (excludeSpaceCheckbox.checked) {
    const countWithoutSpaces = text.replace(/\s/g, "").length;
    charCountResult.textContent = `총 ${countWithoutSpaces}자 (공백 제외)`;
  } else {
    charCountResult.textContent = `총 ${text.length}자 (공백 포함)`;
  }
}

charTextInput.addEventListener("input", updateCharCount);
excludeSpaceCheckbox.addEventListener("change", updateCharCount);

charResetBtn.addEventListener("click", function () {
  charTextInput.value = "";
  excludeSpaceCheckbox.checked = false;
  charCountResult.textContent = "총 0자 (공백 포함)";
});

// ==========================================
// 2. D-day 계산기
// ==========================================
const ddayTitleInput = document.getElementById("ddayTitleInput");
const ddayDateInput = document.getElementById("ddayDateInput");
const ddayCalcBtn = document.getElementById("ddayCalcBtn");
const ddayResetBtn = document.getElementById("ddayResetBtn");
const ddayResult = document.getElementById("ddayResult");

function getKoreaToday() {
  const now = new Date();
  const utc = now.getTime() + now.getTimezoneOffset() * 60000;
  const kstNow = new Date(utc + 9 * 60 * 60 * 1000);
  return new Date(kstNow.getFullYear(), kstNow.getMonth(), kstNow.getDate());
}

function calculateDday() {
  const dateValue = ddayDateInput.value;

  if (!dateValue) {
    ddayResult.textContent = "목표 날짜를 먼저 선택해 주세요.";
    return;
  }

  const parts = dateValue.split("-");
  const targetDate = new Date(
    Number(parts[0]),
    Number(parts[1]) - 1,
    Number(parts[2])
  );
  const today = getKoreaToday();

  const msPerDay = 1000 * 60 * 60 * 24;
  const diffDays = Math.round((targetDate - today) / msPerDay);

  const title = ddayTitleInput.value.trim();
  const prefix = title ? `[${title}] ` : "";

  if (diffDays > 0) {
    ddayResult.textContent = `${prefix}D-${diffDays}`;
  } else if (diffDays === 0) {
    ddayResult.textContent = `${prefix}D-Day`;
  } else {
    ddayResult.textContent = `${prefix}D+${Math.abs(diffDays)}`;
  }
}

ddayDateInput.addEventListener("change", calculateDday);
ddayCalcBtn.addEventListener("click", calculateDday);

ddayResetBtn.addEventListener("click", function () {
  ddayTitleInput.value = "";
  ddayDateInput.value = "";
  ddayResult.textContent = "목표 날짜를 선택해 주세요.";
});

// ==========================================
// 3. 랜덤 순서 정하기
// ==========================================
const orderNamesInput = document.getElementById("orderNamesInput");
const orderShuffleBtn = document.getElementById("orderShuffleBtn");
const orderResult = document.getElementById("orderResult");

orderShuffleBtn.addEventListener("click", function () {
  const rawLines = orderNamesInput.value.split("\n");
  const names = [];

  for (let i = 0; i < rawLines.length; i++) {
    const trimmed = rawLines[i].trim();
    if (trimmed !== "") {
      names.push(trimmed);
    }
  }

  if (names.length === 0) {
    orderResult.textContent = "이름을 한 줄에 한 명씩 입력해 주세요.";
    return;
  }

  for (let i = names.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = names[i];
    names[i] = names[j];
    names[j] = temp;
  }

  let resultLines = "";
  for (let i = 0; i < names.length; i++) {
    resultLines += `${i + 1}번: ${names[i]}`;
    if (i < names.length - 1) {
      resultLines += "\n";
    }
  }

  orderResult.textContent = resultLines;
});

// ==========================================
// 4. 팀 구성하기
// ==========================================
const teamMembersInput = document.getElementById("teamMembersInput");
const criteriaTeamCount = document.getElementById("criteriaTeamCount");
const criteriaPerTeam = document.getElementById("criteriaPerTeam");
const teamSizeLabel = document.getElementById("teamSizeLabel");
const teamSizeInput = document.getElementById("teamSizeInput");
const teamMakeBtn = document.getElementById("teamMakeBtn");
const teamResult = document.getElementById("teamResult");

function syncTeamCriteriaLabel() {
  if (criteriaPerTeam.checked) {
    teamSizeLabel.textContent = "팀당 인원 입력";
    teamSizeInput.placeholder = "예: 2";
  } else {
    teamSizeLabel.textContent = "팀 수 입력";
    teamSizeInput.placeholder = "예: 3";
  }
}

criteriaTeamCount.addEventListener("change", syncTeamCriteriaLabel);
criteriaPerTeam.addEventListener("change", syncTeamCriteriaLabel);

teamMakeBtn.addEventListener("click", function () {
  const rawLines = teamMembersInput.value.split("\n");
  const students = [];

  for (let i = 0; i < rawLines.length; i++) {
    const name = rawLines[i].trim();
    if (name !== "") {
      students.push(name);
    }
  }

  const sizeValue = Number(teamSizeInput.value);

  if (students.length === 0) {
    teamResult.textContent = "오류: 학생 이름을 한 줄에 한 명씩 입력해 주세요.";
    return;
  }

  if (!Number.isInteger(sizeValue) || sizeValue <= 0) {
    teamResult.textContent = "오류: 1 이상의 정수를 입력해 주세요.";
    return;
  }

  if (criteriaTeamCount.checked && sizeValue > students.length) {
    teamResult.textContent = "오류: 팀 수는 입력한 학생 수보다 클 수 없습니다.";
    return;
  }

  for (let i = students.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = students[i];
    students[i] = students[j];
    students[j] = temp;
  }

  const numberOfTeams = criteriaTeamCount.checked
    ? sizeValue
    : Math.ceil(students.length / sizeValue);

  const teams = [];
  for (let t = 0; t < numberOfTeams; t++) {
    teams.push([]);
  }

  for (let i = 0; i < students.length; i++) {
    const teamIndex = i % numberOfTeams;
    teams[teamIndex].push(students[i]);
  }

  let output = "";
  for (let t = 0; t < teams.length; t++) {
    output += `${t + 1}팀 (${teams[t].length}명): ${teams[t].join(", ")}`;
    if (t < teams.length - 1) {
      output += "\n";
    }
  }

  teamResult.textContent = output;
});

// ==========================================
// 5. 발표 시간 계산기
// ==========================================
const speechScriptInput = document.getElementById("speechScriptInput");
const speechSpeedSelect = document.getElementById("speechSpeedSelect");
const speechResult = document.getElementById("speechResult");

function updateSpeechTime() {
  const scriptText = speechScriptInput.value;
  const charCountNoSpace = scriptText.replace(/\s/g, "").length;
  const charsPerMinute = Number(speechSpeedSelect.value);

  const totalSeconds = Math.round((charCountNoSpace / charsPerMinute) * 60);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  speechResult.textContent =
    `예상 발표 시간: ${minutes}분 ${seconds}초 (공백 제외 ${charCountNoSpace}자)\n` +
    `※ 예상치이며 실제 발표 시간과 다를 수 있습니다.`;
}

speechScriptInput.addEventListener("input", updateSpeechTime);
speechSpeedSelect.addEventListener("change", updateSpeechTime);

// ==========================================
// 6. 스톱워치
// ==========================================
const stopwatchDisplay = document.getElementById("stopwatchDisplay");
const stopwatchStartBtn = document.getElementById("stopwatchStartBtn");
const stopwatchStopBtn = document.getElementById("stopwatchStopBtn");
const stopwatchResetBtn = document.getElementById("stopwatchResetBtn");
const stopwatchResult = document.getElementById("stopwatchResult");

let elapsedSeconds = 0;
let timerId = null;

function formatMinutesSeconds(totalSec) {
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  const mm = String(mins).padStart(2, "0");
  const ss = String(secs).padStart(2, "0");
  return `${mm}:${ss}`;
}

function renderStopwatch() {
  const formatted = formatMinutesSeconds(elapsedSeconds);
  stopwatchDisplay.textContent = formatted;
  stopwatchResult.textContent = `기록: ${formatted}`;
}

stopwatchStartBtn.addEventListener("click", function () {
  if (timerId !== null) {
    return;
  }

  timerId = setInterval(function () {
    elapsedSeconds += 1;
    renderStopwatch();
  }, 1000);
});

stopwatchStopBtn.addEventListener("click", function () {
  if (timerId !== null) {
    clearInterval(timerId);
    timerId = null;
  }
  stopwatchResult.textContent = `정지 기록: ${formatMinutesSeconds(elapsedSeconds)}`;
});

stopwatchResetBtn.addEventListener("click", function () {
  if (timerId !== null) {
    clearInterval(timerId);
    timerId = null;
  }
  elapsedSeconds = 0;
  renderStopwatch();
});

// ==========================================
// 7. BMI 계산기
// ==========================================
const bmiHeightInput = document.getElementById("bmiHeightInput");
const bmiWeightInput = document.getElementById("bmiWeightInput");
const bmiCalcBtn = document.getElementById("bmiCalcBtn");
const bmiResult = document.getElementById("bmiResult");

bmiCalcBtn.addEventListener("click", function () {
  const heightCm = Number(bmiHeightInput.value);
  const weightKg = Number(bmiWeightInput.value);
  const disclaimer = "※ BMI는 참고용 지표이며 건강 진단이 아닙니다.";

  if (
    !bmiHeightInput.value.trim() ||
    !bmiWeightInput.value.trim() ||
    Number.isNaN(heightCm) ||
    Number.isNaN(weightKg) ||
    heightCm <= 0 ||
    weightKg <= 0
  ) {
    bmiResult.textContent = `키(cm)와 체중(kg)을 0보다 큰 숫자로 올바르게 입력해 주세요.\n${disclaimer}`;
    return;
  }

  const heightM = heightCm / 100;
  const bmi = weightKg / (heightM * heightM);
  const roundedBmi = bmi.toFixed(1);
  const bmiNum = Number(roundedBmi);

  let category = "";
  if (bmiNum < 18.5) {
    category = "저체중";
  } else if (bmiNum < 23) {
    category = "정상";
  } else if (bmiNum < 25) {
    category = "비만 전단계";
  } else if (bmiNum < 30) {
    category = "1단계 비만";
  } else if (bmiNum < 35) {
    category = "2단계 비만";
  } else {
    category = "3단계 비만";
  }

  bmiResult.textContent = `BMI: ${roundedBmi} (${category})\n${disclaimer}`;
});

// ==========================================
// 8. 준비물 체크리스트
// ==========================================
const newItemInput = document.getElementById("newItemInput");
const addItemBtn = document.getElementById("addItemBtn");
const checklistContainer = document.getElementById("checklistContainer");
const checklistResult = document.getElementById("checklistResult");

function updateChecklistCount() {
  const allItems = checklistContainer.querySelectorAll(".checklist-item");
  const checkedBoxes = checklistContainer.querySelectorAll(
    'input[type="checkbox"]:checked'
  );
  checklistResult.textContent = `전체 ${allItems.length}개 / 완료 ${checkedBoxes.length}개`;
}

function addChecklistItem(itemText) {
  const li = document.createElement("li");
  li.classList.add("checklist-item");

  const label = document.createElement("label");
  label.classList.add("checkbox-row");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";

  const span = document.createElement("span");
  span.textContent = itemText;

  checkbox.addEventListener("change", function () {
    if (checkbox.checked) {
      span.classList.add("checked-text");
    } else {
      span.classList.remove("checked-text");
    }
    updateChecklistCount();
  });

  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.classList.add("delete-item-btn");
  deleteBtn.textContent = "삭제";

  deleteBtn.addEventListener("click", function () {
    li.remove();
    updateChecklistCount();
  });

  label.append(checkbox);
  label.append(span);
  li.append(label);
  li.append(deleteBtn);
  checklistContainer.append(li);

  updateChecklistCount();
}

addItemBtn.addEventListener("click", function () {
  const value = newItemInput.value.trim();
  if (value === "") {
    return;
  }
  addChecklistItem(value);
  newItemInput.value = "";
  newItemInput.focus();
});