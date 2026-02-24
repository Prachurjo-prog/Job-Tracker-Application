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

  if (id == "interview-filter-btn") {
    allCards.classList.add("hidden");
    filterSection.classList.remove("hidden");
    renderInterview();
  } else if (id == "all-filter-btn") {
    allCards.classList.remove("hidden");
    filterSection.classList.add("hidden");
  } else if (id == "reject-filter-btn") {
    allCards.classList.add("hidden");
    filterSection.classList.remove("hidden");
    renderRejected();
  }
}

mainSection.addEventListener("click", function (e) {
  if (e.target.classList.contains("interview-btn")) {
    const parantNode = e.target.parentNode.parentNode;

    const heading = parantNode.querySelector(".heading").innerText;
    const title = parantNode.querySelector(".title").innerText;
    const time = parantNode.querySelector(".time").innerText;
    const status = parantNode.querySelector(".status").innerText;
    const des = parantNode.querySelector(".des").innerText;

    parantNode.querySelector(".status").innerText = "Interview";

    const cardInfo = {
      heading,
      title,
      time,
      status: "Interview",
      des,
    }
    const cardExist = interviewList.find(
      (item) => item.heading == cardInfo.heading,
    );

    if (!cardExist) {
      interviewList.push(cardInfo);
    }

    rejectList = rejectList.filter((item) => item.heading != cardInfo.heading);

    if (currentStatus == "reject-filter-btn") {
      renderRejected();
    }
    countCards();
  } else if (e.target.classList.contains("rejected-btn")) {
    const parenNode = e.target.parentNode.parentNode;

    const heading = parenNode.querySelector(".heading").innerText;
    const title = parenNode.querySelector(".title").innerText;
    const time = parenNode.querySelector(".time").innerText;
    const status = parenNode.querySelector(".status").innerText;
    const des = parenNode.querySelector(".des").innerText;

    parenNode.querySelector(".status").innerText = "Rejected";

    const cardInfo = {
      heading,
      title,
      time,
      status: "Rejected",
      des,
    }

    const cardExist = rejectList.find(
      (item) => item.heading == cardInfo.heading,
    );

    if (!cardExist) {
      rejectList.push(cardInfo);
    }

    interviewList = interviewList.filter(
      (item) => item.heading != cardInfo.heading,
    );

    if (currentStatus == "interview-filter-btn") {
      renderInterview();
    }
    countCards();
  }
});

function renderInterview() {
  filterSection.innerHTML = "";
  for (let interview of interviewList) {
    console.log(interview);
    let div = document.createElement("div");
    div.className = "bg-white shadow-sm rounded-lg p-5 mb-5";
    div.innerHTML = `
                 <div>
                    <div class="flex items-center justify-between">
                        <h3 class="text-lg font-medium heading">${interview.heading}</h3>
                        <span class="bg-slate-50 p-2 shadow-sm rounded-full hover:cursor-pointer"><i
                                class="fa-regular fa-trash-can"></i></span>
                    </div>
                    <p class="mb-2 title">${interview.title}</p>
                    <p class="time">${interview.time}</p>
                    <span id="indecator" class="bg-[#EEF4FF] p-1 font-medium rounded-sm mt-2 status">${interview.status}</span>
                    <p class="des">Build cross-platform mobile applications using React Native. Work on products used by millions of
                        users worldwide.</p>
                    <div class="mt-3">
                        <button id="interview-btn"
                            class=" text-green-500 font-medium border rounded-sm hover:cursor-pointer px-3">interview</button>
                        <button id="rejected-btn"
                            class="text-red-500 font-medium border rounded-sm hover:cursor-pointer px-3">Rejected</button>

                    </div>
                 </div>
                 
            `;
    filterSection.appendChild(div);
  }
}

function renderRejected() {
  filterSection.innerHTML = "";

  for (let rejected of rejectList) {
    
    let div = document.createElement("div");
    div.className = "bg-white shadow-sm rounded-lg p-5 mb-5";
    div.innerHTML = `
         <div>
                    <div class="flex items-center justify-between">
                        <h3 class="text-lg font-medium heading">${rejected.heading}</h3>
                        <span class="bg-slate-50 p-2 shadow-sm rounded-full hover:cursor-pointer"><i
                                class="fa-regular fa-trash-can"></i></span>
                    </div>
                    <p class="mb-2 title">${rejected.title}</p>
                    <p class="time">${rejected.time}</p>
                    <span id="indecator" class="bg-[#EEF4FF] p-1 font-medium rounded-sm mt-2 status">${rejected.status}</span>
                    <p class="des">Build cross-platform mobile applications using React Native. Work on products used by millions of
                        users worldwide.</p>
                    <div class="mt-3">
                        <button id="interview-btn"
                            class=" text-green-500 font-medium border rounded-sm hover:cursor-pointer px-3">interview</button>
                        <button id="rejected-btn"
                            class="text-red-500 font-medium border rounded-sm hover:cursor-pointer px-3">Rejected</button>

                    </div>
                </div>
               
        `;
    filterSection.appendChild(div);
  }
}
