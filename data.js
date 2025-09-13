const wellnessResources = {
    low: [
        "Take a short walk in nature.",
        "Practice deep breathing exercises.",
        "Listen to calming music.",
        "Talk to a friend or counselor."
    ],
    medium: [
        "Journal your thoughts.",
        "Engage in a hobby you enjoy.",
        "Get adequate sleep.",
        "Stay hydrated and eat nutritious meals."
    ],
    high: [
        "Celebrate your positive mood!",
        "Share your happiness with others.",
        "Set small goals for the day.",
        "Maintain balance with relaxation."
    ]
};

const getRecommendations = (moodScore, sentiment) => {
    let category;
    if (moodScore <= 3) category = 'low';
    else if (moodScore <= 7) category = 'medium';
    else category = 'high';

    if (sentiment < 0) category = 'low'; // Override if negative sentiment

    return wellnessResources[category];
};
