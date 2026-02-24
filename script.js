let interviewList = [];
let rejectList = [];
let currentStatus = "all";

const total = document.getElementById("total");
const interviewCount = document.getElementById("interviewCount");
const rejectCount = document.getElementById("rejectCount");

const allCards = document.getElementById("all-cards");
const mainSection = document.querySelector("main");
const filterSection = document.getElementById("filtered-section");

const allFilterBtn = document.getElementById("all-filter-btn");
const interviewFilterBtn = document.getElementById("interview-filter-btn");
const rejectFilterBtn = document.getElementById("reject-filter-btn");

function countCards() {
  const cards = allCards.children.length;
  total.innerText = cards;
  job.innerText = `${cards} jobs`;
  interviewCount.innerText = interviewList.length;
  rejectCount.innerText = rejectList.length;
}
countCards();

function toggleStyle(id) {
  allFilterBtn.classList.add("bg-white", "text-black");
  interviewFilterBtn.classList.add("bg-white", "text-black");
  rejectFilterBtn.classList.add("bg-white", "text-black");

  allFilterBtn.classList.remove("bg-sky-600", "text-white");
  interviewFilterBtn.classList.remove("bg-sky-600", "text-white");
  rejectFilterBtn.classList.remove("bg-sky-600", "text-white");

  const selected = document.getElementById(id);

  currentStatus = id
  console.log(currentStatus);

  selected.classList.remove("bg-white", "text-black");
  selected.classList.add("bg-sky-600", "text-white");

  
}

