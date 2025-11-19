
const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const port = 3000;
const cors = require('cors');
app.use(cors());
const axios = require('axios');
const login = require('./route/login');
const { getAllUsers, insertUser } = require('./serives/serive');
const welcome = require('./route/welcome')

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(login);
app.use(welcome);
// 中间件：解析 JSON 请求体

// 静态文件服务
const register = require('./route/rger')
app.use(register);
app.use(express.static('public'));
//自定义中间件，设置日志
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
});
//验证自定义中间件chain
app.use((req, res, next) => {
    console.log('我是第二个');
    next();
});
// 定义 POST 接口
app.post('/submit', (req, res) => {
    const { name, mima } = req.body;
    

    if (!name || !mima) {
        return res.status(400).send('用户名或密码不能为空！');
    }
    
    res.setHeader('Content-Type', 'text/plain',charset='utf-8'); // 确保响应头中包含正确的字符集
    // 模拟处理逻辑
    res.send(`接收到的用户名: ${name}, 密码: ${mima}`);
});



// 定义一个新的 GET 接口，异步发送图片给前端
app.get('/async-img', async (req, res) => {
    try {
        const imagePath = path.join(__dirname, 'public', 'images', 'yu.jpg'); // 使用 path.join 构建路径
        res.setHeader('Content-Type', 'image/jpeg');// 设置正确的内容类型
        
        res.sendFile(imagePath, (err) => {
            if (err) {
                console.error('发送图片失败:', err);
                res.status(500).send('无法加载图片');
            }
        });
    } catch (error) {
        console.error('处理请求时出错:', error);
        res.status(500).send('服务器内部错误');
    }
});




// 定义一个新的 GET 接口，异步发送视频给前端
app.get('/async-video', async (req, res) => {
    try {
        const videoPath = path.join(__dirname, 'public', 'videos', 'yu.mp4'); // 使用 path.join 构建路径
        res.setHeader('Content-Type', 'video/mp4'); // 设置正确的内容类型
        res.sendFile(videoPath, (err) => {
            console.log('视频路径:', videoPath); // 输出视频路径)
            if (err) {
                console.error('发送视频失败:', err);
                res.status(500).send('无法加载视频');
            }
        });
    } catch (error) {
        console.error('处理请求时出错:', error);
        res.status(500).send('服务器内部错误');
    }
});
app.get('/zuche', async (req, res) => {
    try {
        const Path = path.join(__dirname, 'public', 'template', 'zuche.html'); // 使用 path.join 构建路径
        res.setHeader('Content-Type', 'text/html;charset=utf-8');// 设置正确的内容类型

        res.sendFile(Path, (err) => {
            if (err) {
                console.error('路径发生问题', err);
                res.status(500).send('路径问题');
            }
        });
    } catch (error) {
        console.error('处理请求时出错:', error);
        res.status(500).send('服务器内部错误');

    }
})


app.get('/proxy-img', async (req, res) => {
    const url = req.query.url;
    try {
        const response = await axios.get(url, { responseType: 'arraybuffer' });
        res.set('Content-Type', response.headers['content-type']);
        res.send(response.data);
    } catch (err) {
        res.status(500).send('图片获取失败');
    }
});

app.listen(port, () => {
    console.log(`服务器运行在 http://localhost:${port}`);
});
