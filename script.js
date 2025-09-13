document.addEventListener('DOMContentLoaded', () => {
    const moodForm = document.getElementById('moodForm');
    const moodChartCanvas = document.getElementById('moodChart');
    const recList = document.getElementById('recList');
    const sentimentResult = document.getElementById('sentimentResult');

    let moodHistory = JSON.parse(localStorage.getItem('moodHistory')) || [];

    const sentiment = new Sentiment();

    moodForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const mood = parseInt(document.getElementById('mood').value);
        const thoughts = document.getElementById('thoughts').value;

        let sentScore = 0;
        if (thoughts.trim()) {
            const result = sentiment.analyze(thoughts);
            sentScore = result.score;
            sentimentResult.innerHTML = `<p>Sentiment Score: ${sentScore} (${result.comparative > 0 ? 'Positive' : result.comparative < 0 ? 'Negative' : 'Neutral'})</p>`;
        } else {
            sentimentResult.innerHTML = '';
        }

        const entry = {
            date: new Date().toISOString().split('T')[0],
            mood: mood,
            sentiment: sentScore,
            thoughts: thoughts
        };

        moodHistory.push(entry);
        localStorage.setItem('moodHistory', JSON.stringify(moodHistory));

        updateChart();
        updateRecommendations(mood, sentScore);
    });

    const updateChart = () => {
        const labels = moodHistory.map(entry => entry.date);
        const data = moodHistory.map(entry => entry.mood);

        new Chart(moodChartCanvas, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Mood Score',
                    data: data,
                    borderColor: 'rgba(75, 192, 192, 1)',
                    backgroundColor: 'rgba(75, 192, 192, 0.2)',
                }]
            },
            options: {
                responsive: true,
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 10
                    }
                }
            }
        });
    };

    const updateRecommendations = (mood, sentiment) => {
        const recs = getRecommendations(mood, sentiment);
        recList.innerHTML = '';
        recs.forEach(rec => {
            const li = document.createElement('li');
            li.className = 'list-group-item';
            li.textContent = rec;
            recList.appendChild(li);
        });
    };

    // Initial load
    updateChart();
    if (moodHistory.length > 0) {
        const last = moodHistory[moodHistory.length - 1];
        updateRecommendations(last.mood, last.sentiment);
    }
});
