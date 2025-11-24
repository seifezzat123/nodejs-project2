document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();
    try {
        const res = await fetch('auth/login', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'}, 
            credentials: 'include',
            body: JSON.stringify({ email, password })
        });
        const data = await res.json();
        if (res.ok) {
            alert(data.message);
            window.location.href = 'home.html';
        } else {
            alert(data.error || 'Login failed');

        }
    } catch (error) {
        console.error(err);
        alert('Could not connect to server. try again later.');
    }   
});     
