/* ==========================================
   SPAMGUARD AI
   Frontend Demo Logic
========================================== */


/* PAGE NAVIGATION */

const navItems = document.querySelectorAll(".nav-item");
const pages = document.querySelectorAll(".page");

const pageTitles = {
    dashboard: "Dashboard",
    analyzer: "Spam Analyzer",
    pipeline: "ML Pipeline",
    performance: "Performance",
    history: "Scan History"
};

navItems.forEach(item => {

    item.addEventListener("click", () => {

        const page = item.dataset.page;

        navItems.forEach(nav => {
            nav.classList.remove("active");
        });

        item.classList.add("active");

        pages.forEach(section => {
            section.classList.remove("active-page");
        });

        document
            .getElementById(page)
            .classList.add("active-page");

        document.getElementById("pageTitle").textContent =
            pageTitles[page];

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

});


/* OPEN ANALYZER */

function openAnalyzer() {

    document
        .querySelector('[data-page="analyzer"]')
        .click();

}


/* SAMPLE SPAM EMAIL */

function loadSpamExample() {

    document.getElementById("emailInput").value =
`CONGRATULATIONS!!!

You have been selected as our lucky winner!

You have WON $1,000,000 in our exclusive prize promotion.

CLICK NOW to claim your FREE CASH reward.

This offer expires TODAY!

Send your bank details immediately to receive your prize.`;

}


/* SAMPLE HAM EMAIL */

function loadHamExample() {

    document.getElementById("emailInput").value =
`Hi Kalai,

Just a reminder that our project meeting is scheduled for tomorrow at 10:00 AM.

Please bring the latest version of the project documentation and presentation.

Regards,
Project Team`;

}


/* CLEAR */

function clearEmail() {

    document.getElementById("emailInput").value = "";

    document.getElementById("resultPanel").innerHTML = `

        <div class="result-placeholder">

            <div class="big-icon">
                🛡️
            </div>

            <h3>Waiting for analysis</h3>

            <p>
                Submit an email to see the machine learning
                classification result.
            </p>

        </div>

    `;

}


/* ANALYSIS */

function analyzeEmail() {

    const text =
        document.getElementById("emailInput")
        .value
        .trim();


    if (!text) {

        alert("Please enter an email message first.");

        return;

    }


    /*
        DEMO SCORING

        IMPORTANT:
        This is only frontend demonstration logic.

        Real classification should be performed
        by the Python ML model.
    */

    const spamWords = [

        "free",
        "winner",
        "won",
        "prize",
        "cash",
        "claim",
        "urgent",
        "click",
        "offer",
        "money",
        "reward",
        "congratulations",
        "bank details",
        "limited time",
        "exclusive",
        "promotion",
        "million",
        "guaranteed",
        "lottery",
        "password"

    ];


    const lowerText = text.toLowerCase();

    let score = 0;

    let detectedWords = [];


    spamWords.forEach(word => {

        if (lowerText.includes(word)) {

            score += 8;

            detectedWords.push(word);

        }

    });


    /* URL detection */

    const urlMatches =
        lowerText.match(/https?:\/\/|www\./g);

    if (urlMatches) {

        score += urlMatches.length * 7;

        detectedWords.push("suspicious URL");

    }


    /* Excessive uppercase */

    const uppercase =
        text.match(/[A-Z]/g) || [];

    const letters =
        text.match(/[a-zA-Z]/g) || [];

    if (
        letters.length > 20 &&
        uppercase.length / letters.length > .45
    ) {

        score += 10;

        detectedWords.push("excessive capitalization");

    }


    score = Math.min(score, 98);


    const isSpam = score >= 35;


    const confidence = isSpam
        ? Math.max(score, 78)
        : Math.max(100 - score, 82);


    showResult(
        isSpam,
        confidence,
        detectedWords
    );


    addHistory(
        text,
        isSpam,
        confidence
    );

}


/* SHOW RESULT */

function showResult(
    isSpam,
    confidence,
    detectedWords
) {

    const panel =
        document.getElementById("resultPanel");


    const status =
        isSpam ? "SPAM" : "HAM";


    const icon =
        isSpam ? "⚠️" : "✓";


    const explanation =
        isSpam

            ? detectedWords.length

                ? `Suspicious indicators detected: ${detectedWords.join(", ")}.`
                : "The message contains patterns commonly associated with spam."

            : "No strong spam indicators were detected in this message.";


    panel.innerHTML = `

        <div>

            <div class="big-icon">
                ${icon}
            </div>

            <span class="result-label">
                CLASSIFICATION RESULT
            </span>

            <div class="result-status ${isSpam ? "spam" : "ham"}">
                ${status}
            </div>

            <div class="confidence">
                Confidence:
                <strong>${confidence.toFixed(1)}%</strong>
            </div>

            <div class="confidence-bar">

                <div
                    style="width:${confidence}%"
                ></div>

            </div>

            <div class="result-box">

                <strong>Analysis</strong>

                <br><br>

                ${explanation}

                <br><br>

                <span>
                    Pipeline: Text Cleaning → TF-IDF → ML Classification
                </span>

            </div>

        </div>

    `;

}


/* HISTORY */

function addHistory(
    message,
    isSpam,
    confidence
) {

    const list =
        document.getElementById("historyList");


    const row =
        document.createElement("div");


    row.className = "history-row";


    const shortMessage =
        message.length > 55
            ? message.substring(0,55) + "..."
            : message;


    row.innerHTML = `

        <span>
            ${escapeHTML(shortMessage)}
        </span>

        <b class="tag ${isSpam ? "spam" : "ham"}">
            ${isSpam ? "SPAM" : "HAM"}
        </b>

        <strong>
            ${confidence.toFixed(1)}%
        </strong>

        <small>
            Just now
        </small>

    `;


    list.prepend(row);


    updateCounters(isSpam);

}


/* COUNTERS */

function updateCounters(isSpam) {

    const total =
        document.getElementById("totalScanned");

    const spam =
        document.getElementById("spamCount");

    const ham =
        document.getElementById("hamCount");


    total.textContent =
        Number(total.textContent.replace(",", "")) + 1;


    if (isSpam) {

        spam.textContent =
            Number(spam.textContent) + 1;

    } else {

        ham.textContent =
            Number(ham.textContent) + 1;

    }

}


/* SECURITY */

function escapeHTML(text) {

    return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

}