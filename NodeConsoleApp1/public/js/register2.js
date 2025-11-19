// 问题分析：你的描述是 if (registerResult.success) 在 await fetch('http://localhost:3000/check') 还没执行完就执行了。
// 实际上，await 会等待 fetch 完成并解析 json 后才会执行 if 判断。
// 可能原因：你在调试时看到的异步行为是因为浏览器的异步日志输出或断点设置问题，代码本身不会跳过 await。
// 建议：可以加更多日志确认执行顺序。

async function register(event) {
    event.preventDefault(); // 阻止表单默认提交
    var name = document.getElementById("name").value;
    var mima = document.getElementById("mima").value;
    var queding = document.getElementById("queding").value;
    try {
        console.log('开始调用 /check');
        const wq = await fetch('http://127.0.0.1:3000/check', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, mima, queding })
        });
        console.log('/check 请求已返回，准备解析 json');
        const registerResult = await wq.json();
        console.log('registerResult:', registerResult);
        //查看 registerResult 的type
        console.log('registerResult 的类型:', typeof registerResult);

        if (registerResult.success) {
            console.log('校验通过，开始调用 /register');
            const consult = await fetch('http://127.0.0.1:3000/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    message: registerResult.message,
                    data: registerResult.data, 
                    success: registerResult.success
                })
            });
            console.log('/register 请求已返回，准备解析 json');
            const consultResult = await consult.json();
            console.log('consultResult:', consultResult);
            // 处理 consultResult
        } else {
            alert(registerResult.message);
        }

    }

    catch (err) {
 
        alert('发生错误，请稍后重试。');
    }
}