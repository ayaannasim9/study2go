window.onload = async function() {
    try {
        // Fetch leaderboard data from the backend
        const response = await fetch('/leaderboard/leaderboard-data');  // Adjusted path to backend route
        if (response.ok) {
            const leaderboardData = await response.json();
            const tableBody = document.querySelector('#leaderboard-table tbody');
            leaderboardData.forEach((user, index) => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${index + 1}</td>
                    <td>${user.username}</td>
                    <td>${user.totalTime}</td>
                `;
                tableBody.appendChild(row);
            });
        } else {
            console.error('Failed to load leaderboard data');
        }
    } catch (error) {
        console.error('An error occurred while fetching leaderboard data:', error);
    }
}
