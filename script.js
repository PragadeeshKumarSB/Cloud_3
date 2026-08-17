/* =====================================
   TRUTHLENS - FAKE NEWS DETECTOR
===================================== */


/* =========================
   ELEMENTS
========================= */

const newsInput = document.getElementById("newsInput");
const charCount = document.getElementById("charCount");

const placeholder = document.getElementById("placeholder");
const loadingResult = document.getElementById("loadingResult");
const actualResult = document.getElementById("actualResult");

const progressBar = document.getElementById("progressBar");
const analysisStep = document.getElementById("analysisStep");

const buttonText = document.getElementById("buttonText");


/* =========================
   CHARACTER COUNTER
========================= */

newsInput.addEventListener("input", function () {

    const count = newsInput.value.length;

    charCount.textContent = `${count} characters`;

});


/* =========================
   SCROLL
========================= */

function scrollToDetector() {

    document.getElementById("detector").scrollIntoView({
        behavior: "smooth"
    });

}


/* =========================
   HOW IT WORKS
========================= */

function showHowItWorks() {

    document.getElementById("about").scrollIntoView({
        behavior: "smooth"
    });

}


/* =========================
   CLEAR NEWS
========================= */

function clearNews() {

    newsInput.value = "";

    charCount.textContent = "0 characters";

    newsInput.focus();

}


/* =========================
   ANALYZE NEWS
========================= */

function analyzeNews() {

    const news = newsInput.value.trim();

    if (news.length < 20) {

        alert(
            "Please enter at least a few words of news to analyze."
        );

        newsInput.focus();

        return;
    }


    /* Show Loading */

    placeholder.style.display = "none";
    actualResult.style.display = "none";
    loadingResult.style.display = "block";

    buttonText.textContent = "Analyzing...";


    /* Reset Progress */

    progressBar.style.width = "0%";


    const steps = [

        {
            text: "Reading article content",
            progress: 20
        },

        {
            text: "Analyzing language patterns",
            progress: 45
        },

        {
            text: "Checking credibility signals",
            progress: 70
        },

        {
            text: "Calculating prediction",
            progress: 90
        },

        {
            text: "Finalizing result",
            progress: 100
        }

    ];


    let currentStep = 0;


    const interval = setInterval(() => {

        if (currentStep >= steps.length) {

            clearInterval(interval);

            generateResult(news);

            return;
        }


        analysisStep.textContent =
            steps[currentStep].text;

        progressBar.style.width =
            steps[currentStep].progress + "%";

        currentStep++;

    }, 650);

}


/* =========================
   DEMO AI RESULT
========================= */

function generateResult(news) {

    loadingResult.style.display = "none";

    actualResult.style.display = "block";

    buttonText.textContent = "Analyze News";


    /*
        TEMPORARY DEMO LOGIC

        Later we will replace this
        with your Python/FastAPI ML backend.
    */


    const suspiciousWords = [

        "shocking",
        "miracle",
        "secret",
        "100%",
        "guaranteed",
        "breaking",
        "you won't believe",
        "viral",
        "cure",
        "unbelievable",
        "hidden truth"

    ];


    const lowerNews = news.toLowerCase();

    let suspiciousCount = 0;


    suspiciousWords.forEach(word => {

        if (lowerNews.includes(word)) {
            suspiciousCount++;
        }

    });


    /*
        Generate demo prediction
    */

    let isFake = false;

    let confidence = 91;


    if (suspiciousCount >= 2) {

        isFake = true;

        confidence =
            Math.min(
                96,
                72 + suspiciousCount * 7
            );

    }
    else {

        /*
            Small random variation
            for demo purposes
        */

        confidence =
            Math.floor(
                86 + Math.random() * 10
            );

    }


    updateResult(
        isFake,
        confidence,
        suspiciousCount
    );

}


/* =========================
   UPDATE RESULT
========================= */

function updateResult(
    isFake,
    confidence,
    suspiciousCount
) {

    const resultIcon =
        document.getElementById("resultIcon");

    const resultLabel =
        document.getElementById("resultLabel");

    const resultSub =
        document.getElementById("resultSub");

    const confidenceValue =
        document.getElementById("confidenceValue");

    const confidenceBar =
        document.getElementById("confidenceBar");

    const resultMessage =
        document.getElementById("resultMessage");

    const sourceScore =
        document.getElementById("sourceScore");

    const languageScore =
        document.getElementById("languageScore");

    const clickbaitScore =
        document.getElementById("clickbaitScore");


    confidenceValue.textContent =
        confidence + "%";


    confidenceBar.style.width =
        confidence + "%";


    if (isFake) {

        /* FAKE RESULT */

        resultIcon.textContent = "!";

        resultIcon.style.color = "#fb7185";

        resultIcon.style.background =
            "rgba(251,113,133,0.1)";

        resultLabel.textContent =
            "POTENTIALLY FAKE";

        resultLabel.style.color =
            "#fb7185";

        resultSub.textContent =
            "Suspicious patterns detected";

        confidenceBar.style.background =
            "#fb7185";


        resultMessage.textContent =
            "This content contains several patterns commonly associated with misleading or potentially unreliable information. Verify the claim using trusted sources before sharing.";


        sourceScore.textContent =
            "Low";

        sourceScore.style.color =
            "#fb7185";


        languageScore.textContent =
            "Suspicious";

        languageScore.style.color =
            "#fb7185";


        clickbaitScore.textContent =
            suspiciousCount >= 3
                ? "High"
                : "Medium";

        clickbaitScore.style.color =
            "#fb7185";

    }

    else {

        /* REAL RESULT */

        resultIcon.textContent = "✓";

        resultIcon.style.color = "#4ade80";

        resultIcon.style.background =
            "rgba(74,222,128,0.1)";

        resultLabel.textContent =
            "LIKELY REAL";

        resultLabel.style.color =
            "#4ade80";

        resultSub.textContent =
            "No major suspicious patterns";

        confidenceBar.style.background =
            "#4ade80";


        resultMessage.textContent =
            "The submitted content does not show strong indicators of misleading information based on this preliminary analysis. Always verify important claims with reliable sources.";


        sourceScore.textContent =
            "High";

        sourceScore.style.color =
            "#4ade80";


        languageScore.textContent =
            "Normal";

        languageScore.style.color =
            "#4ade80";


        clickbaitScore.textContent =
            "Low";

        clickbaitScore.style.color =
            "#4ade80";

    }

}


/* =========================
   RESET RESULT
========================= */

function resetAnalysis() {

    actualResult.style.display = "none";

    placeholder.style.display = "block";

    newsInput.value = "";

    charCount.textContent =
        "0 characters";

    newsInput.focus();

}


/* =========================
   ENTER KEY SUPPORT
========================= */

newsInput.addEventListener(
    "keydown",
    function(event) {

        if (
            event.ctrlKey &&
            event.key === "Enter"
        ) {

            analyzeNews();

        }

    }
);