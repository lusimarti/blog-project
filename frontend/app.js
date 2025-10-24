async function login() {
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
    });

    const result = await response.json();
    
    if (result.message === 'Login successful') {
        document.getElementById('blogApp').style.display = 'block';
        alert('Login successful!');
    } else {
        alert('Login failed: ' + result.error);
    }
}

function createPost() {
    alert('This will create a new post! We will build this next.');
}