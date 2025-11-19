function sendAjaxRequest(event) {
    event.preventDefault();
    const name = document.getElementById('name').value;
    const mima = document.getElementById('mima').value;

    fetch('http://localhost:3000/submit', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, mima }),
    })
        .then(response => {
            if (!response.ok) {
                throw new Error('网络错误');
            }
            return response.json();
        })
        .then(data => {
            if (data.success) {
                alert('注册成功');
                window.location.href = data.redirectUrl;
            } else {
                alert(data.message || '注册失败');
            }
        })
        .catch(error => {
            console.log('发生错误:', error);
        });
}
